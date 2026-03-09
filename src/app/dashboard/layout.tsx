import React from "react";
import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { LayoutDashboard, FileArchive, Settings, Search, Bell } from "lucide-react";
import Image from "next/image";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-background flex">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-white/5 hidden md:flex flex-col">
                <div className="h-16 flex items-center px-6 border-b border-white/5">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.jpg" alt="NoDocs Logo" width={32} height={32} className="rounded-lg object-cover shadow-lg shadow-primary/20" />
                        <span className="font-bold text-xl tracking-tight">NoDocs</span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 py-6 flex flex-col gap-2">
                    <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-white/10 text-foreground font-medium transition-colors">
                        <LayoutDashboard className="w-5 h-5 text-primary" />
                        Projects
                    </Link>
                    <Link href="/dashboard/templates" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-foreground font-medium transition-colors">
                        <FileArchive className="w-5 h-5" />
                        Templates
                    </Link>
                    <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted-foreground hover:bg-white/5 hover:text-foreground font-medium transition-colors mt-auto">
                        <Settings className="w-5 h-5" />
                        Settings
                    </Link>
                </nav>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col">
                {/* Top Navbar */}
                <header className="h-16 border-b border-white/5 bg-background/50 backdrop-blur-md sticky top-0 z-40 px-6 flex items-center justify-between">
                    <div className="flex-1 flex items-center max-w-md">
                        <div className="relative w-full">
                            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search documentation..."
                                className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-foreground"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4 ml-auto">
                        <button className="p-2 text-muted-foreground hover:text-foreground transition-colors relative">
                            <Bell className="w-5 h-5" />
                            <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full" />
                        </button>
                        <div className="w-px h-6 bg-white/10" />
                        <UserButton appearance={{ elements: { avatarBox: "w-8 h-8 rounded-full border border-white/10" } }} />
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 p-6 md:p-8 overflow-auto gradient-bg">
                    {children}
                </main>
            </div>
        </div>
    );
}
