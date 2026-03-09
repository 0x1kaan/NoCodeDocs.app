"use client";

import React from "react";
import { FileArchive, Plus, Code, Book, Rocket, Users } from "lucide-react";
import { useRouter } from "next/navigation";

export default function TemplatesPage() {
    const router = useRouter();

    const templates = [
        { id: 0, name: "NoDocs Official Docs Template", desc: "The official guide and documentation for NoDocs, packed with examples.", label: "Official", icon: Book },
        { id: 1, name: "Docs", desc: "A clean slate for standard documentation.", label: "Popular", icon: Book },
        { id: 2, name: "API Reference", desc: "A standard setup for documenting REST APIs with code blocks.", label: "Developer", icon: Code },
        { id: 3, name: "Product Changelog", desc: "Timeline layout to showcase recent product updates and fixes.", label: "Essential", icon: FileArchive },
        { id: 4, name: "Product Roadmap", desc: "Kanban-ready boards to share what you're building next.", label: "Planning", icon: Rocket },
        { id: 5, name: "Team Wiki", desc: "Organized categories for team onboarding and company policies.", label: "Culture", icon: Users }
    ];

    const handleUseTemplate = (templateName: string) => {
        // Mock create project with template
        router.push(`/projects/proj_${Date.now()}?template=${encodeURIComponent(templateName)}`);
    };

    return (
        <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1">Templates</h1>
                    <p className="text-muted-foreground">Start your project quickly using predefined setups.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((tpl) => {
                    const Icon = tpl.icon;
                    return (
                        <div key={tpl.id} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-primary/50 transition-colors group cursor-pointer flex flex-col items-start gap-4 h-full">
                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center text-primary mb-2">
                                <Icon className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-2">
                                    <h3 className="text-xl font-bold">{tpl.name}</h3>
                                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/20 text-primary">{tpl.label}</span>
                                </div>
                                <p className="text-muted-foreground text-sm">{tpl.desc}</p>
                            </div>

                            <div className="mt-auto pt-6 w-full">
                                <button onClick={() => handleUseTemplate(tpl.name)} className="w-full py-2 bg-white/5 hover:bg-white/10 text-foreground font-semibold rounded-lg text-sm flex items-center justify-center transition-colors border border-white/10">
                                    <Plus className="w-4 h-4 mr-2" /> Use Template
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
