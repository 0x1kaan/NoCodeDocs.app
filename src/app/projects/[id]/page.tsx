"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Settings, Share, AlignLeft, Search, PlusCircle, CheckSquare, BarChart, Bug, MessageSquare, Trash2, GripVertical, MessageSquarePlus } from "lucide-react";
import dynamic from "next/dynamic";
const DocumentEditor = dynamic(() => import("@/components/editor/DocumentEditor"), {
    ssr: false,
    loading: () => <div className="p-12 text-muted-foreground animate-pulse flex items-center justify-center min-h-[500px]">Loading editor engine...</div>
});
import FeedbackModal from "@/components/editor/FeedbackModal";
import { toast } from "sonner";
import { useState, useEffect, useMemo } from "react";
import { supabase } from "@/lib/supabase";

export type Task = { id: string; title: string; status: 'todo' | 'in-progress' | 'done'; priority: 'low' | 'medium' | 'high' };
export type Comment = { id: string; author: string; text: string; time: string };

export default function ProjectEditorPage({ params }: { params: { id: string } }) {
    const [activeTab, setActiveTab] = useState("document");
    const [projectDetails, setProjectDetails] = useState<{ name: string, logo_url: string | null } | null>(null);
    const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

    // Shared State for Realtime
    const [tasks, setTasks] = useState<Task[]>([
        { id: '1', title: 'Build authentication flow', status: 'in-progress', priority: 'high' },
        { id: '2', title: 'Design system setup', status: 'done', priority: 'medium' },
        { id: '3', title: 'Realtime Sync', status: 'todo', priority: 'high' }
    ]);

    const [comments, setComments] = useState<Comment[]>([
        { id: 'c1', author: 'Yigit', text: "Let's make sure the BlockNote editor covers all edge cases for MD imports.", time: '2h ago' }
    ]);

    const [newComment, setNewComment] = useState("");

    // View Settings State
    const [searchQuery, setSearchQuery] = useState("");
    const [filterPriority, setFilterPriority] = useState<string>("all");
    const [sortBy, setSortBy] = useState<string>("default");
    const [groupBy, setGroupBy] = useState<string>("status");

    const processedTasks = useMemo(() => {
        return tasks
            .filter(t => t.title.toLowerCase().includes(searchQuery.toLowerCase()))
            .filter(t => filterPriority === 'all' || t.priority === filterPriority)
            .sort((a, b) => {
                if (sortBy === 'priority') {
                    const p = { high: 3, medium: 2, low: 1 };
                    return p[b.priority] - p[a.priority];
                }
                if (sortBy === 'title') {
                    return a.title.localeCompare(b.title);
                }
                return 0;
            });
    }, [tasks, searchQuery, filterPriority, sortBy]);

    const columns = useMemo(() => {
        return groupBy === 'status' ? ['todo', 'in-progress', 'done'] : ['high', 'medium', 'low'];
    }, [groupBy]);

    // Setup Supabase Realtime Broadcast for Tasks and Comments
    useEffect(() => {
        const room = supabase.channel(`project-${params.id}-room`, {
            config: { broadcast: { ack: false } }
        });

        room.on('broadcast', { event: 'state-update' }, (payload) => {
            if (payload.payload.tasks) setTasks(payload.payload.tasks);
            if (payload.payload.comments) setComments(payload.payload.comments);
        }).subscribe();

        // Fetch Project Details
        supabase.from('projects').select('name, logo_url').eq('id', params.id).single().then(({ data, error }) => {
            if (data && !error) {
                setProjectDetails(data as any);
            }
        });

        return () => {
            supabase.removeChannel(room);
        };
    }, [params.id]);

    const broadcastState = (newTasks: Task[], newComments: Comment[]) => {
        supabase.channel(`project-${params.id}-room`).send({
            type: 'broadcast',
            event: 'state-update',
            payload: { tasks: newTasks, comments: newComments }
        });
    };

    const handlePublish = () => {
        toast.success("Document published successfully!", {
            description: `Project has been deployed to ${params.id}.nocodedocs.io`,
            action: {
                label: "View Live",
                onClick: () => window.open(`http://${params.id}.nocodedocs.io`, "_blank")
            }
        });
    };

    const addComment = () => {
        if (!newComment.trim()) return;
        const comment: Comment = {
            id: Date.now().toString(),
            author: 'You',
            text: newComment,
            time: 'Just now'
        };
        const updatedComments = [...comments, comment];
        setComments(updatedComments);
        broadcastState(tasks, updatedComments);
        setNewComment("");
    };

    const updateTaskStatus = (taskId: string, newStatus: Task['status']) => {
        const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, status: newStatus } : t);
        setTasks(updatedTasks);
        broadcastState(updatedTasks, comments);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col overflow-hidden">
            {/* Top Header */}
            <header className="h-14 border-b border-white/5 flex items-center justify-between px-4 bg-background/90 backdrop-blur-xl sticky top-0 z-40">
                <div className="flex items-center gap-4">
                    <Link href="/dashboard" className="p-2 hover:bg-white/5 rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="w-4 h-4" />
                    </Link>
                    <div className="w-px h-4 bg-white/10" />
                    {projectDetails?.logo_url && (
                        <Image src={projectDetails.logo_url} alt="Logo" width={24} height={24} className="w-6 h-6 rounded-md object-cover border border-white/10" />
                    )}
                    <span className="text-sm font-medium pr-2">{projectDetails?.name || "Untitled Project"}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/5 text-muted-foreground border border-white/10">Edited just now</span>
                </div>

                <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                        <Settings className="w-4 h-4" />
                    </button>
                    <button className="px-3 py-1.5 text-sm font-medium bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors flex items-center gap-2">
                        <Share className="w-4 h-4" /> Share
                    </button>
                    <button
                        onClick={handlePublish}
                        className="px-3 py-1.5 text-sm font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95"
                    >
                        Publish
                    </button>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden relative">
                {/* Left Side: Main Content (Editor or Database) */}
                <div className="flex-1 flex flex-col overflow-y-auto w-full relative">

                    {/* Subtle Background Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

                    {/* Database / Document View Tabs */}
                    <div className="border-b border-white/5 sticky top-0 z-30 bg-background/80 backdrop-blur-lg px-8 py-2 flex items-center gap-6 text-sm font-medium overflow-x-auto">
                        <button
                            onClick={() => setActiveTab("document")}
                            className={`flex items-center gap-2 pb-2 -mb-[9px] border-b-2 whitespace-nowrap transition-colors ${activeTab === "document" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                            <AlignLeft className="w-4 h-4" /> Document
                        </button>
                        <button
                            onClick={() => setActiveTab("kanban")}
                            className={`flex items-center gap-2 pb-2 -mb-[9px] border-b-2 whitespace-nowrap transition-colors ${activeTab === "kanban" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                            <BarChart className="w-4 h-4 rotate-90" /> Tasks Kanban
                        </button>
                        <button
                            onClick={() => setActiveTab("features")}
                            className={`flex items-center gap-2 pb-2 -mb-[9px] border-b-2 whitespace-nowrap transition-colors ${activeTab === "features" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                            <CheckSquare className="w-4 h-4" /> Features List
                        </button>
                        <button
                            onClick={() => setActiveTab("bugs")}
                            className={`flex items-center gap-2 pb-2 -mb-[9px] border-b-2 whitespace-nowrap transition-colors ${activeTab === "bugs" ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
                        >
                            <Bug className="w-4 h-4" /> Bugs DB
                        </button>
                        <button className="flex items-center gap-1 whitespace-nowrap text-muted-foreground hover:text-foreground transition-colors ml-auto text-xs">
                            <PlusCircle className="w-3.5 h-3.5" /> Add View
                        </button>
                    </div>

                    {/* Editor Content Area */}
                    {activeTab === "document" ? (
                        <div className="flex-1 max-w-4xl mx-auto w-full p-8 md:p-12 pb-32">
                            {/* Top Meta Area */}
                            <div className="mb-6">
                                <div className="flex gap-2 text-xs mb-8 overflow-x-auto pb-2">
                                    <div className="px-2 py-1 bg-primary/20 text-primary border border-primary/30 rounded-md font-mono flex items-center gap-1 whitespace-nowrap">
                                        <span className="w-2 h-2 rounded-full bg-primary" /> v1.0.0
                                    </div>
                                    <div className="px-2 py-1 bg-white/5 text-muted-foreground border border-white/10 rounded-md flex items-center gap-1 whitespace-nowrap">
                                        Environment: Production
                                    </div>
                                </div>
                            </div>

                            {/* Advanced BlockNote Editor Integration */}
                            <DocumentEditor />
                        </div>
                    ) : activeTab === "kanban" ? (
                        <div className="flex-1 overflow-hidden flex flex-col">
                            {/* Kanban View Toolbar */}
                            <div className="px-8 py-4 border-b border-white/5 flex flex-wrap gap-4 items-center bg-white/[0.02]">
                                <div className="relative flex-1 min-w-[200px] max-w-xs">
                                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Search tasks..."
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                        className="w-full bg-background border border-white/10 rounded-lg pl-9 pr-3 py-1.5 text-sm focus:border-primary focus:outline-none transition-colors"
                                    />
                                </div>
                                <select
                                    value={filterPriority}
                                    onChange={e => setFilterPriority(e.target.value)}
                                    className="bg-background border border-white/10 rounded-lg px-3 py-1.5 text-sm outline-none text-muted-foreground focus:border-primary transition-colors cursor-pointer"
                                >
                                    <option value="all">All Priorities</option>
                                    <option value="high">High</option>
                                    <option value="medium">Medium</option>
                                    <option value="low">Low</option>
                                </select>
                                <select
                                    value={sortBy}
                                    onChange={e => setSortBy(e.target.value)}
                                    className="bg-background border border-white/10 rounded-lg px-3 py-1.5 text-sm outline-none text-muted-foreground focus:border-primary transition-colors cursor-pointer"
                                >
                                    <option value="default">Default Sort</option>
                                    <option value="priority">Sort by Priority</option>
                                    <option value="title">Sort by Title</option>
                                </select>
                                <select
                                    value={groupBy}
                                    onChange={e => setGroupBy(e.target.value)}
                                    className="bg-background border border-white/10 rounded-lg px-3 py-1.5 text-sm outline-none text-muted-foreground focus:border-primary transition-colors cursor-pointer"
                                    title="Group By"
                                >
                                    <option value="status">Group by Status</option>
                                    <option value="priority">Group by Priority</option>
                                </select>
                            </div>

                            <div className="flex-1 p-8 overflow-x-auto flex gap-6 items-start">
                                {columns.map((column: string) => (
                                    <div key={column} className="flex-1 min-w-[280px] bg-white/5 border border-white/5 rounded-xl p-4 flex flex-col">
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-sm capitalize">{column.replace('-', ' ')}</h3>
                                            <span className="text-xs text-muted-foreground bg-white/10 px-2 py-0.5 rounded-full">
                                                {processedTasks.filter((t: Task) => (groupBy === 'status' ? t.status : t.priority) === column).length}
                                            </span>
                                        </div>
                                        <div className="flex flex-col gap-3 min-h-[100px]"
                                            onDragOver={(e) => e.preventDefault()}
                                            onDrop={(e) => {
                                                const taskId = e.dataTransfer.getData("taskId");
                                                if (taskId) {
                                                    if (groupBy === 'status') {
                                                        updateTaskStatus(taskId, column as any);
                                                    } else {
                                                        const updatedTasks = tasks.map((t: Task) => t.id === taskId ? { ...t, priority: column as any } : t);
                                                        setTasks(updatedTasks);
                                                        broadcastState(updatedTasks, comments);
                                                    }
                                                }
                                            }}>
                                            {processedTasks.filter((t: Task) => (groupBy === 'status' ? t.status : t.priority) === column).map((task: Task) => (
                                                <div key={task.id}
                                                    draggable
                                                    onDragStart={(e) => e.dataTransfer.setData("taskId", task.id)}
                                                    className="bg-background border border-white/10 rounded-lg p-3 cursor-grab active:cursor-grabbing hover:border-primary/50 transition-colors shadow-sm relative group">
                                                    <div className="flex justify-between items-start mb-2">
                                                        <p className="font-medium text-sm leading-tight pr-4">{task.title}</p>
                                                        <GripVertical className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 absolute right-2 top-3" />
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-[10px] font-mono text-muted-foreground">#TASK-{task.id}</span>
                                                        <span className={`w-2 h-2 rounded-full ${task.priority === 'high' ? 'bg-red-400' : task.priority === 'medium' ? 'bg-yellow-400' : 'bg-blue-400'}`} />
                                                        <span className="text-[10px] text-muted-foreground ml-auto capitalize">{task.status.replace('-', ' ')}</span>
                                                    </div>
                                                </div>
                                            ))}
                                            {processedTasks.filter((t: Task) => (groupBy === 'status' ? t.status : t.priority) === column).length === 0 && (
                                                <div className="text-center text-xs text-muted-foreground opacity-50 py-4 border border-dashed border-white/10 rounded-lg">Drop cards here</div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="flex-1 p-8 text-center text-muted-foreground flex flex-col items-center justify-center">
                            <BarChart className="w-12 h-12 mb-4 opacity-50" />
                            <h2 className="text-xl font-bold mb-2 text-foreground">Database View: {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
                            <p className="max-w-md">Table functionalities will be included in Phase 6 database optimization step.</p>
                        </div>
                    )}
                </div>

                {/* Right Sidebar: Context & Relations */}
                <aside className="w-80 border-l border-white/5 bg-white/5 flex flex-col shrink-0">
                    <div className="p-4 border-b border-white/5 text-sm font-semibold flex items-center justify-between text-foreground">
                        <div className="flex items-center gap-2">
                            {projectDetails?.logo_url && (
                                <Image src={projectDetails.logo_url} alt="Logo" width={20} height={20} className="w-5 h-5 rounded-full object-cover border border-white/10" />
                            )}
                            Page Highlights
                        </div>
                        <Search className="w-4 h-4 text-muted-foreground" />
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 text-sm">
                        {/* Properties omitted for brevity but remain structurally identical */}
                        <div>
                            <h4 className="font-semibold text-muted-foreground mb-3 text-xs uppercase tracking-wider">Properties</h4>
                            <div className="flex flex-col gap-3">
                                <div className="flex justify-between items-center group cursor-pointer">
                                    <span className="text-muted-foreground">Status</span>
                                    <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs font-medium border border-blue-500/30">In Progress</span>
                                </div>
                            </div>
                        </div>

                        <div className="h-px w-full bg-white/5" />

                        <div>
                            <h4 className="font-semibold text-muted-foreground mb-3 text-xs uppercase tracking-wider flex justify-between items-center">
                                Linked Tasks ({tasks.length})
                                <button
                                    onClick={() => {
                                        const newTask: Task = { id: Date.now().toString(), title: "New auto task", status: "todo", priority: "medium" };
                                        const updated = [...tasks, newTask];
                                        setTasks(updated);
                                        broadcastState(updated, comments);
                                    }}
                                    className="hover:text-foreground cursor-pointer"><PlusCircle className="w-3.5 h-3.5" /></button>
                            </h4>
                            <div className="flex flex-col gap-2">
                                {tasks.map(task => (
                                    <div key={task.id} className={`p-2.5 bg-background border border-border rounded-lg hover:border-primary/50 cursor-pointer transition-colors shadow-sm ${task.status === 'done' ? 'opacity-50' : ''}`}>
                                        <div className="flex items-center justify-between mb-1">
                                            <div className="flex items-center gap-2">
                                                <span className={`text-xs font-mono text-muted-foreground ${task.status === 'done' ? 'line-through' : ''}`}>#TASK-{task.id}</span>
                                                <span className={`w-2 h-2 rounded-full ${task.priority === 'high' ? 'bg-red-400' : task.priority === 'medium' ? 'bg-yellow-400' : 'bg-blue-400'}`} />
                                            </div>
                                            <button onClick={(e) => {
                                                e.stopPropagation();
                                                const updated = tasks.filter(t => t.id !== task.id);
                                                setTasks(updated);
                                                broadcastState(updated, comments);
                                            }} className="hover:text-destructive opacity-0 hover:opacity-100 transition-opacity"><Trash2 className="w-3 h-3" /></button>
                                        </div>
                                        <p className={`font-medium text-foreground text-xs leading-tight ${task.status === 'done' ? 'line-through' : ''}`}>{task.title}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="h-px w-full bg-white/5" />

                        <div>
                            <h4 className="font-semibold text-muted-foreground mb-3 text-xs uppercase tracking-wider">Comments</h4>
                            <div className="flex flex-col gap-3">
                                {comments.map(c => (
                                    <div key={c.id} className="flex gap-3 relative group">
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-primary to-purple-500 shrink-0 flex items-center justify-center text-[10px] font-bold text-white">{c.author.charAt(0)}</div>
                                        <div className="bg-background border border-border rounded-lg rounded-tl-none p-3 shadow-sm w-full relative">
                                            <p className="text-muted-foreground mb-1">
                                                <span className="font-medium text-foreground">{c.author}</span>
                                                <span className="text-[10px] opacity-50 ml-2">{c.time}</span>
                                            </p>
                                            <p className="text-foreground leading-relaxed text-xs">{c.text}</p>
                                            <button onClick={() => {
                                                const updated = comments.filter(cb => cb.id !== c.id);
                                                setComments(updated);
                                                broadcastState(tasks, updated);
                                            }} className="absolute -top-2 -right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"><Trash2 className="w-3 h-3" /></button>
                                        </div>
                                    </div>
                                ))}
                                <div className="flex gap-2 mt-2 items-center">
                                    <input
                                        type="text"
                                        value={newComment}
                                        onChange={(e) => setNewComment(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && addComment()}
                                        placeholder="Add a comment..."
                                        className="flex-1 bg-background border border-border rounded-lg px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:outline-none"
                                    />
                                    <button onClick={addComment} className="p-1.5 bg-primary/20 text-primary rounded-lg hover:bg-primary hover:text-white transition-colors">
                                        <MessageSquare className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Feedback Button */}
                        <div className="p-4 border-t border-white/5 mt-auto">
                            <button
                                onClick={() => setIsFeedbackOpen(true)}
                                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-sm text-muted-foreground hover:text-foreground transition-all group"
                            >
                                <MessageSquarePlus className="w-4 h-4 group-hover:text-primary transition-colors" />
                                <span className="font-medium">Share Feedback</span>
                            </button>
                        </div>
                    </div>
                    <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
                </aside>
            </div>
        </div>
    );
}
