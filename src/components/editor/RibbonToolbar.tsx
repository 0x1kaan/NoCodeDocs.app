"use client";

import {
    Bold, Italic, Underline, Strikethrough,
    AlignLeft, AlignCenter, AlignRight,
    List, ListOrdered,
    Type, ChevronDown,
    Sparkles, Table, FileJson, FileText
} from "lucide-react";
import { BlockNoteEditor } from "@blocknote/core";
import { useState, useRef, useEffect } from "react";

interface RibbonToolbarProps {
    editor: BlockNoteEditor | null;
    onAIGenerateTasks: () => void;
    onAIGenerateTable: () => void;
    onExportMD: () => void;
    onExportPDF: () => void;
}

const RibbonDivider = () => <div className="w-px h-5 bg-white/10 mx-1 shrink-0" />;

function ToolbarBtn({ onClick, icon: Icon, label, active = false }: { onClick: () => void; icon: any; label: string; active?: boolean }) {
    return (
        <button
            onClick={onClick}
            title={label}
            className={`p-1.5 rounded transition-all duration-150 ${active ? "bg-white/15 text-foreground" : "text-muted-foreground hover:bg-white/10 hover:text-foreground"}`}
        >
            <Icon className="w-3.5 h-3.5" />
        </button>
    );
}

interface TextStyleDropdownProps {
    onSelect: (type: string) => void;
}

function TextStyleDropdown({ onSelect }: TextStyleDropdownProps) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", handler);
        return () => document.removeEventListener("mousedown", handler);
    }, []);

    const items = [
        { label: "Normal Text", value: "paragraph", className: "text-sm" },
        { label: "Heading 1", value: "h1", className: "text-base font-bold" },
        { label: "Heading 2", value: "h2", className: "text-sm font-semibold" },
        { label: "Heading 3", value: "h3", className: "text-sm font-medium" },
    ];

    return (
        <div className="relative shrink-0" ref={ref}>
            <button
                onClick={() => setOpen(v => !v)}
                className="flex items-center gap-1 px-2 py-1.5 hover:bg-white/10 text-muted-foreground hover:text-foreground rounded transition-colors text-xs font-medium"
            >
                <Type className="w-3.5 h-3.5" />
                <span>Style</span>
                <ChevronDown className="w-3 h-3" />
            </button>
            {open && (
                <div className="absolute top-full left-0 mt-1 w-40 rounded-lg border border-white/10 bg-black/90 backdrop-blur-xl shadow-xl z-50 py-1">
                    {items.map(item => (
                        <button
                            key={item.value}
                            onClick={() => { onSelect(item.value); setOpen(false); }}
                            className={`w-full text-left px-3 py-2 hover:bg-white/10 transition-colors text-foreground ${item.className}`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

export default function RibbonToolbar({ editor, onAIGenerateTasks, onAIGenerateTable, onExportMD, onExportPDF }: RibbonToolbarProps) {
    if (!editor) return null;

    const toggleStyle = (style: "bold" | "italic" | "underline" | "strike") => {
        editor.toggleStyles({ [style]: true });
        editor.focus();
    };

    const handleTextStyle = (type: string) => {
        try {
            const current = editor.getTextCursorPosition().block;
            if (type === "paragraph") {
                editor.updateBlock(current, { type: "paragraph" });
            } else if (type === "h1") {
                editor.updateBlock(current, { type: "heading", props: { level: 1 } });
            } else if (type === "h2") {
                editor.updateBlock(current, { type: "heading", props: { level: 2 } });
            } else if (type === "h3") {
                editor.updateBlock(current, { type: "heading", props: { level: 3 } });
            }
        } catch (e) {
            // cursor not in editor yet
        }
        editor.focus();
    };

    const handleAlignment = (alignment: "left" | "center" | "right") => {
        try {
            const current = editor.getTextCursorPosition().block;
            editor.updateBlock(current, { props: { textAlignment: alignment } } as any);
        } catch (e) { }
        editor.focus();
    };

    const handleList = (listType: "bulletListItem" | "numberedListItem") => {
        try {
            const current = editor.getTextCursorPosition().block;
            if (current.type === listType) {
                editor.updateBlock(current, { type: "paragraph" });
            } else {
                editor.updateBlock(current, { type: listType });
            }
        } catch (e) { }
        editor.focus();
    };

    return (
        <div className="w-full max-w-[800px] mb-4">
            <div className="flex items-center justify-between gap-1 px-2 py-1.5 bg-white/5 border border-white/10 rounded-xl overflow-x-auto overflow-y-visible" style={{ scrollbarWidth: "none" }}>

                {/* Left: Format Controls */}
                <div className="flex items-center gap-0.5 shrink-0">
                    <TextStyleDropdown onSelect={handleTextStyle} />

                    <RibbonDivider />

                    <ToolbarBtn onClick={() => toggleStyle("bold")} icon={Bold} label="Bold (Ctrl+B)" />
                    <ToolbarBtn onClick={() => toggleStyle("italic")} icon={Italic} label="Italic (Ctrl+I)" />
                    <ToolbarBtn onClick={() => toggleStyle("underline")} icon={Underline} label="Underline (Ctrl+U)" />
                    <ToolbarBtn onClick={() => toggleStyle("strike")} icon={Strikethrough} label="Strikethrough" />

                    <RibbonDivider />

                    <ToolbarBtn onClick={() => handleAlignment("left")} icon={AlignLeft} label="Align Left" />
                    <ToolbarBtn onClick={() => handleAlignment("center")} icon={AlignCenter} label="Align Center" />
                    <ToolbarBtn onClick={() => handleAlignment("right")} icon={AlignRight} label="Align Right" />

                    <RibbonDivider />

                    <ToolbarBtn onClick={() => handleList("bulletListItem")} icon={List} label="Bullet List" />
                    <ToolbarBtn onClick={() => handleList("numberedListItem")} icon={ListOrdered} label="Numbered List" />
                </div>

                {/* Right: AI + Export */}
                <div className="flex items-center gap-1.5 shrink-0 pl-2">
                    <RibbonDivider />
                    <button
                        onClick={onAIGenerateTasks}
                        className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                    >
                        <Sparkles className="w-3.5 h-3.5" /> AI Tasks
                    </button>
                    <button
                        onClick={onAIGenerateTable}
                        className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
                    >
                        <Table className="w-3.5 h-3.5" /> Table
                    </button>
                    <RibbonDivider />
                    <ToolbarBtn onClick={onExportMD} icon={FileJson} label="Export Markdown" />
                    <ToolbarBtn onClick={onExportPDF} icon={FileText} label="Export PDF" />
                </div>
            </div>
        </div>
    );
}
