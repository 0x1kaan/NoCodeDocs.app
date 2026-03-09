import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import DocumentEditor from "@/components/editor/DocumentEditor";
import Image from "next/image";

// Mock fetching the published project content
async function getPublishedProject(slug: string) {
    return {
        name: "API Reference v2",
        company: "Acme Corp",
        pro: false // If false, show 'Powered by NoDocs'
    };
}

export default async function PublicViewerPage({ params }: { params: { slug: string } }) {
    const project = await getPublishedProject(params.slug);

    return (
        <div className="min-h-screen bg-background flex flex-col selection:bg-primary/30">
            <header className="h-16 border-b border-white/5 bg-background/95 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between px-6 md:px-12">
                <div className="flex items-center gap-3">
                    <Image src="/logo.jpg" alt="NoDocs Logo" width={32} height={32} className="rounded-lg object-cover shadow-lg border border-white/10" />
                    <span className="font-bold text-lg">{project.company} <span className="text-muted-foreground ml-2 font-medium">Docs</span></span>
                </div>

                <div className="flex items-center gap-4">
                    <div className="relative w-64 hidden md:block">
                        <input
                            type="text"
                            placeholder="Search..."
                            className="w-full bg-white/5 border border-white/10 rounded-full px-4 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all font-mono"
                        />
                    </div>
                    <button className="px-4 py-2 bg-foreground text-background font-bold text-sm rounded-full active:scale-95 transition-all">
                        Go to App <ArrowUpRight className="w-3.5 h-3.5 inline ml-1" />
                    </button>
                </div>
            </header>

            <div className="flex flex-1 max-w-7xl w-full mx-auto relative">
                <aside className="w-64 border-r border-white/5 hidden lg:block sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-6 font-medium text-sm">
                    <div className="text-muted-foreground mb-4 font-semibold uppercase tracking-wider text-xs">Getting Started</div>
                    <ul className="space-y-3 mb-8">
                        <li className="text-primary font-bold">Introduction</li>
                        <li className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Authentication</li>
                        <li className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Errors</li>
                    </ul>

                    <div className="text-muted-foreground mb-4 font-semibold uppercase tracking-wider text-xs">Resources</div>
                    <ul className="space-y-3">
                        <li className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Users</li>
                        <li className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Projects</li>
                        <li className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors">Webhooks</li>
                    </ul>
                </aside>

                <main className="flex-1 p-8 md:p-16 lg:p-24 bg-gradient-to-br from-background via-background to-primary/5 relative">
                    <div className="max-w-3xl mx-auto w-full prose prose-invert prose-p:text-muted-foreground">
                        <h1 className="text-5xl font-extrabold tracking-tight mb-8">Introduction</h1>
                        <p className="text-xl mb-12 leading-relaxed">
                            Welcome to the official documentation. Here you will find everything you need to integrate and build with our platform.
                        </p>

                        {/* Real Public Editor Rendering View would go here (Read-only) */}
                        <div className="pointer-events-none">
                            <DocumentEditor />
                        </div>
                    </div>
                </main>
            </div>

            {!project.pro && (
                <a
                    href="https://nocodedocs.io"
                    target="_blank"
                    rel="noreferrer"
                    className="fixed bottom-6 right-6 px-4 py-2 rounded-full bg-background border border-white/10 shadow-2xl flex items-center gap-2 hover:bg-white/5 transition-colors z-50 text-xs font-medium text-muted-foreground group"
                >
                    <Image src="/logo.jpg" alt="NoDocs Logo" width={20} height={20} className="rounded object-cover" />
                    Powered by <span className="font-bold text-foreground group-hover:text-primary transition-colors">NoCodeDocs</span>
                </a>
            )}
        </div>
    );
}
