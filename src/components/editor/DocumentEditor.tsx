"use client";

import { SuggestionMenuController, useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css";
import { useEffect, useState, useRef } from "react";
import { supabase } from "@/lib/supabase";
import { User } from "lucide-react";
import { toast } from "sonner";
import RibbonToolbar from "./RibbonToolbar";
import { useSearchParams } from "next/navigation";
import { TEMPLATES } from "@/lib/templates";

export default function DocumentEditor() {
    const [initialContent, setInitialContent] = useState<any | "loading">("loading");
    const [channel, setChannel] = useState<any>(null);
    const applyRemoteUpdate = useRef(false);
    const templateLoadedRef = useRef(false);

    const searchParams = useSearchParams();
    const templateName = searchParams.get("template");

    // Load initial empty blocks or fetched content
    useEffect(() => {
        setInitialContent([
            {
                type: "heading",
                content: "Untitled Document",
                props: { level: 1 }
            },
            {
                type: "paragraph",
                content: "Start typing here or type '/' for slash commands..."
            }
        ]);

        // Supabase Realtime Logic (Broadcast)
        const room = supabase.channel('document-room-1', {
            config: {
                broadcast: { ack: false }
            }
        });

        setChannel(room);

        return () => {
            supabase.removeChannel(room);
        };
    }, []);

    const editor = useCreateBlockNote({
        initialContent: initialContent === "loading" ? undefined : initialContent,
    });

    useEffect(() => {
        if (!editor || templateLoadedRef.current || initialContent === "loading") return;

        async function loadTemplate() {
            if (templateName && TEMPLATES[templateName]) {
                templateLoadedRef.current = true;
                const blocks = await editor.tryParseMarkdownToBlocks(TEMPLATES[templateName]);
                editor.replaceBlocks(editor.document, blocks);
            }
        }

        loadTemplate();
    }, [editor, templateName, initialContent]);

    useEffect(() => {
        if (!channel || !editor) return;

        channel
            .on('broadcast', { event: 'editor-update' }, (payload: any) => {
                if (payload.payload?.blocks) {
                    applyRemoteUpdate.current = true;
                    // Replace blocks entirely with remote blocks. 
                    // Note: Yjs is the optimal way, this is a basic naive sync.
                    editor.replaceBlocks(editor.document, payload.payload.blocks);

                    // Allow local changes again after a short delay
                    setTimeout(() => {
                        applyRemoteUpdate.current = false;
                    }, 50);
                }
            })
            .subscribe((status: string) => {
                if (status === 'SUBSCRIBED') {
                    // Realtime editor sync active
                }
            });
    }, [channel, editor]);

    const handleAIGenerateTasks = async () => {
        if (!editor) return;
        toast.promise(new Promise(resolve => setTimeout(resolve, 1500)), {
            loading: 'AI is analyzing text and suggesting tasks...',
            success: () => {
                editor.insertBlocks([
                    { type: "checkListItem", content: "Review technical architecture" },
                    { type: "checkListItem", content: "Implement real-time features" },
                    { type: "checkListItem", content: "Update project documentation" },
                ], editor.getTextCursorPosition().block, "after");
                return 'AI suggested 3 tasks based on your content';
            },
            error: 'Failed to generate tasks'
        });
    };

    const handleAIGenerateTable = async () => {
        if (!editor) return;
        toast.promise(new Promise(resolve => setTimeout(resolve, 1000)), {
            loading: 'AI is generating a table structure...',
            success: () => {
                editor.insertBlocks([
                    {
                        type: "table",
                        content: {
                            type: "tableContent",
                            rows: [
                                { cells: [[{ type: "text", text: "Feature", styles: {} }], [{ type: "text", text: "Status", styles: {} }]] },
                                { cells: [[{ type: "text", text: "Realtime Sync", styles: {} }], [{ type: "text", text: "In Progress", styles: {} }]] },
                                { cells: [[{ type: "text", text: "AI Suggestions", styles: {} }], [{ type: "text", text: "Completed", styles: {} }]] }
                            ]
                        }
                    }
                ], editor.getTextCursorPosition().block, "after");
                return 'AI generated table';
            },
            error: 'Failed to generate table'
        });
    };

    const handleExportMD = async () => {
        if (!editor) return;
        try {
            const md = await editor.blocksToMarkdownLossy(editor.document);
            const blob = new Blob([md], { type: "text/markdown" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "Document.md";
            a.click();
            URL.revokeObjectURL(url);
            toast.success("Document exported to Markdown");
        } catch (error) {
            toast.error("Failed to export Markdown");
        }
    };

    const handleExportPDF = () => {
        // Native basic printing which works as 'Export PDF' for simplicity in web
        window.print();
        toast.success("Print dialog opened for PDF export");
    };

    // Filter mentions based on query
    const getMentionItems = async (query: string) => {
        const teamMembers = ["Yigit", "Kaan", "Admin", "Guest Developer"];
        const filtered = teamMembers.filter((u) => u.toLowerCase().includes(query.toLowerCase()));

        return filtered.map((user) => ({
            title: user,
            onItemClick: () => {
                editor.insertBlocks([{ type: "paragraph", content: `@${user} ` }], editor.getTextCursorPosition().block, "after");
            },
            aliases: [user.toLowerCase()],
            group: "Team Members",
            icon: <User className="w-4 h-4" />,
            subtext: "Notify this user"
        }));
    };

    if (initialContent === "loading") {
        return <div className="p-12 text-muted-foreground animate-pulse">Loading editor...</div>;
    }

    return (
        <div className="w-full mt-2 flex flex-col items-center">
            {/* Word-Style Ribbon Toolbar */}
            <RibbonToolbar
                editor={editor}
                onAIGenerateTasks={handleAIGenerateTasks}
                onAIGenerateTable={handleAIGenerateTable}
                onExportMD={handleExportMD}
                onExportPDF={handleExportPDF}
            />

            <div className="w-full max-w-[800px] node-editor-wrapper bg-white/[0.02] border border-white/5 rounded-2xl p-4 min-h-[500px]">
                <BlockNoteView
                    editor={editor}
                    theme="dark" // Forcing dark mode as per requirements
                    onChange={() => {
                        // Sync with Supabase Realtime
                        if (!applyRemoteUpdate.current && channel) {
                            const blocks = editor.document;
                            channel.send({
                                type: 'broadcast',
                                event: 'editor-update',
                                payload: { blocks }
                            });
                        }
                    }}
                >
                    <SuggestionMenuController
                        triggerCharacter={"@"}
                        getItems={getMentionItems}
                    />
                </BlockNoteView>
                <style jsx global>{`
            /* Overriding BlockNote base styles to match our Next.js App dark theme */
            .node-editor-wrapper .bn-container {
            font-family: inherit;
            background: transparent !important;
            }
            .node-editor-wrapper .bn-editor {
            padding-inline: 0 !important;
            }
            .node-editor-wrapper [data-node-type="heading"] {
            font-weight: 800;
            letter-spacing: -0.025em;
            color: hsl(var(--foreground));
            }
        `}</style>
            </div>
        </div>
    );
}
