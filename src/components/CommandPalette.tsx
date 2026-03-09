"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, LayoutDashboard, FileText, Settings, Plus, LayoutTemplate } from "lucide-react";

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const router = useRouter();

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };

        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, []);

    const runCommand = (command: () => void) => {
        setOpen(false);
        command();
    };

    const actions = [
        { id: "dashboard", icon: <LayoutDashboard className="w-4 h-4" />, label: "Go to Dashboard", action: () => router.push("/dashboard") },
        { id: "new-project", icon: <Plus className="w-4 h-4" />, label: "Create New Project", action: () => router.push("/dashboard") }, // Should trigger modal ideally
        { id: "templates", icon: <LayoutTemplate className="w-4 h-4" />, label: "Browse Templates", action: () => router.push("/dashboard/templates") },
        { id: "pricing", icon: <Settings className="w-4 h-4" />, label: "View Pricing", action: () => router.push("/pricing") },
    ];

    const filteredActions = query === ""
        ? actions
        : actions.filter((action) => action.label.toLowerCase().includes(query.toLowerCase()));

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] sm:pt-[25vh]">
            <div
                className="fixed inset-0 bg-background/80 backdrop-blur-sm transition-opacity"
                onClick={() => setOpen(false)}
            />
            <div className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-background border border-border shadow-2xl ring-1 ring-white/10 mx-4 sm:mx-0 animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center border-b border-border px-4 py-3">
                    <Search className="mr-3 h-5 w-5 text-muted-foreground shrink-0" />
                    <input
                        autoFocus
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Type a command or search..."
                        className="flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-0 truncate"
                        onKeyDown={(e) => {
                            if (e.key === 'Escape') setOpen(false);
                            if (e.key === 'Enter' && filteredActions.length > 0) {
                                runCommand(filteredActions[0].action);
                            }
                        }}
                    />
                    <kbd className="hidden sm:inline-flex h-5 items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                        ESC
                    </kbd>
                </div>
                <div className="max-h-[300px] overflow-y-auto p-2 scroll-smooth">
                    {filteredActions.length === 0 ? (
                        <div className="py-6 text-center text-sm text-muted-foreground">
                            No results found.
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {filteredActions.map((action, i) => (
                                <button
                                    key={action.id}
                                    onClick={() => runCommand(action.action)}
                                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors hover:bg-white/5 focus:bg-white/5 focus:outline-none ${i === 0 && query !== "" ? 'bg-white/5' : ''}`}
                                >
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-muted-foreground">
                                        {action.icon}
                                    </div>
                                    <span className="font-medium">{action.label}</span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
                <div className="border-t border-border px-4 py-3 text-xs text-muted-foreground flex justify-between">
                    <span>Protip: Press <kbd className="px-1 py-0.5 rounded bg-white/10 text-[10px] mx-0.5">Enter</kbd> to select</span>
                    <span>NoCodeDocs v3</span>
                </div>
            </div>
        </div>
    );
}
