"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Folder, Calendar, PenTool, Trash2, LayoutTemplate, Zap } from "lucide-react";
import { deleteProject } from "@/app/actions/project";
import { useRouter } from "next/navigation";
import NewProjectModal from "@/components/dashboard/NewProjectModal";

// Since we're client side or mixed, we simulate the fetch for demonstration,
// In a real app this Page would be a Server Component to fetch the projects,
// and 'delete' would be a server action attached to a form.

// Creating a Client Component wrapper for the Dashboard Content
export default function DashboardClient({ initialProjects }: { initialProjects: any[] }) {
    const router = useRouter();

    // We manage optimistic state here since this is a mock showcase
    const [projects, setProjects] = useState(initialProjects);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleDelete = async (formData: FormData) => {
        const id = formData.get('projectId') as string;
        setProjects(prev => prev.filter(p => p.id !== id));
        await deleteProject(formData);
    };

    const handleCreateClick = () => {
        setIsModalOpen(true);
    };

    return (
        <div className="max-w-6xl mx-auto w-full">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1">Welcome back</h1>
                    <p className="text-muted-foreground">Manage your documentation projects and settings.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Link
                        href="/pricing"
                        className="px-4 py-2 bg-gradient-to-r from-primary/80 to-purple-600/80 hover:from-primary hover:to-purple-600 text-primary-foreground text-sm font-semibold rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center gap-2 border border-primary/30"
                    >
                        <Zap className="w-4 h-4" />
                        Upgrade to Pro
                    </Link>
                    <button
                        onClick={handleCreateClick}
                        className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" />
                        New Project
                    </button>
                </div>
            </div>

            <div className="mb-6 flex items-center gap-2">
                <Folder className="w-5 h-5 text-primary" />
                <h2 className="text-xl font-bold">Your Projects</h2>
            </div>

            {projects.length === 0 ? (
                <div className="w-full bg-white/5 border border-white/10 border-dashed rounded-3xl p-12 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-muted-foreground">
                        <Folder className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Henüz projen yok</h3>
                    <p className="text-muted-foreground mb-8 max-w-md">
                        Create your first project to start building beautiful documentation without writing code.
                    </p>
                    <button
                        onClick={handleCreateClick}
                        className="px-6 py-3 bg-foreground text-background font-bold rounded-xl transition-all hover:bg-foreground/90 active:scale-95 flex items-center gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        New Project
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project: any) => (
                        <div key={project.id} className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-primary/50 transition-colors group relative flex flex-col">

                            {/* Thumbnail Area */}
                            <div className="w-full h-32 bg-white/5 rounded-xl border border-white/5 mb-4 flex items-center justify-center relative overflow-hidden">
                                <LayoutTemplate className="w-8 h-8 text-white/20" />
                                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold truncate pr-4">{project.name}</h3>

                                {/* Delete Button */}
                                <form action={handleDelete}>
                                    <input type="hidden" name="projectId" value={project.id} />
                                    <button type="submit" className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </form>
                            </div>

                            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                                <Calendar className="w-3 h-3" />
                                Updated {new Date(project.updated_at || project.created_at).toLocaleDateString()}
                            </div>

                            <div className="mt-auto">
                                <Link
                                    href={`/projects/${project.id}`}
                                    className="w-full py-2 bg-primary/10 hover:bg-primary/20 text-primary font-semibold rounded-lg text-sm flex items-center justify-center transition-colors border border-primary/20"
                                >
                                    <PenTool className="w-4 h-4 mr-2" /> Open Editor
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            <NewProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
