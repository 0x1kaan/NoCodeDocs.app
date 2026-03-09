import React from "react";
import { Globe, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="max-w-4xl mx-auto w-full">
            <div className="mb-10">
                <h1 className="text-3xl font-bold tracking-tight mb-1">Settings</h1>
                <p className="text-muted-foreground">Manage your account, billing, and custom domains.</p>
            </div>

            <div className="grid gap-8">
                {/* Custom Domain Section */}
                <section className="bg-white/5 border border-white/10 rounded-2xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

                    <div className="flex items-center gap-3 mb-6 relative z-10">
                        <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                            <Globe className="w-5 h-5" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold">Custom Domain</h2>
                            <p className="text-sm text-muted-foreground">Publish your docs to your own domain instead of .nodocs.io</p>
                        </div>
                    </div>

                    <div className="bg-background/50 border border-white/5 rounded-xl p-6 relative z-10 flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                            <label className="text-sm font-medium mb-2 block">Domain Name</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="docs.yourcompany.com"
                                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/50 font-mono text-sm"
                                />
                                <button className="px-6 py-2.5 bg-foreground text-background font-bold rounded-lg transition-all active:scale-95">
                                    Verify
                                </button>
                            </div>
                        </div>

                        <div className="h-px md:h-24 md:w-px bg-white/10" />

                        <div className="flex-1">
                            <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                                <ShieldCheck className="w-4 h-4 text-primary" /> DNS Configuration
                            </h4>
                            <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-xs font-mono flex flex-col gap-2">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Type</span>
                                    <span className="text-foreground">CNAME</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Name</span>
                                    <span className="text-foreground">docs</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Value</span>
                                    <span className="text-primary font-bold">cname.nodocs.io</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Branding Options (Pro Plan) */}
                <section className="bg-white/5 border border-white/10 rounded-2xl p-8">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-xl font-bold">Branding & White-label</h2>
                            <p className="text-sm text-muted-foreground">Remove "Made with NoDocs" badge from published sites.</p>
                        </div>
                        <span className="px-3 py-1 bg-yellow-500/20 text-yellow-500 text-xs font-bold uppercase tracking-wider border border-yellow-500/30 rounded-full">
                            Pro Feature
                        </span>
                    </div>

                    <div className="flex items-center justify-between p-4 border border-white/10 rounded-xl bg-background/50 opacity-60 grayscale cursor-not-allowed">
                        <div className="flex items-center gap-3">
                            <CheckCircle2 className="w-5 h-5 text-muted-foreground" />
                            <span>Hide "Powered by NoDocs" badge</span>
                        </div>
                        <div className="w-10 h-6 bg-white/10 rounded-full cursor-not-allowed" />
                    </div>
                </section>
            </div>
        </div>
    );
}
