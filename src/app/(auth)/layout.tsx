import React from "react";
import Link from "next/link";
import { FileText } from "lucide-react";
import Image from "next/image";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col md:flex-row relative overflow-hidden bg-background">
            {/* Left side: branding/marketing */}
            <div className="hidden md:flex md:w-1/2 bg-white/5 border-r border-white/10 flex-col justify-between p-12 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/20 blur-[100px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[100px] rounded-full pointer-events-none translate-x-1/4 translate-y-1/4" />

                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2 mb-12 inline-flex">
                        <Image src="/logo.jpg" alt="NoDocs Logo" width={32} height={32} className="rounded-lg object-cover shadow-lg shadow-primary/20" />
                        <span className="font-bold text-xl tracking-tight">NoDocs</span>
                    </Link>

                    <div className="max-w-md">
                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-foreground">
                            <FileText className="w-6 h-6" />
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight mb-4">
                            Create beautiful documentation without code using our intuitive editor.
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Join thousands of makers shipping clean, powerful docs seamlessly.
                        </p>
                    </div>
                </div>

                <div className="relative z-10 text-sm text-muted-foreground font-medium">
                    &copy; 2026 NoDocs by Aghazada LLC
                </div>
            </div>

            {/* Right side: auth block */}
            <div className="flex-1 flex items-center justify-center p-6 md:p-12 relative">
                <div className="absolute inset-0 bg-background/50 border-y border-white/5 backdrop-blur-xl md:hidden" />
                <div className="relative z-10 w-full max-w-md flex flex-col items-center">
                    {/* Mobile logo */}
                    <Link href="/" className="md:hidden flex items-center gap-2 mb-8">
                        <Image src="/logo.jpg" alt="NoDocs Logo" width={32} height={32} className="rounded-lg object-cover shadow-lg shadow-primary/20" />
                        <span className="font-bold text-xl tracking-tight">NoDocs</span>
                    </Link>
                    {children}
                </div>
            </div>
        </div>
    );
}
