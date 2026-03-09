import React from 'react';
import { Check } from 'lucide-react';
import Link from 'next/link';

export function Pricing() {
    return (
        <div className="w-full max-w-5xl mx-auto py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 w-full px-6">

                {/* Free Plan */}
                <div className="relative flex flex-col p-10 rounded-[2.5rem] bg-card border border-border shadow-sm transition-all hover:shadow-md">
                    <div className="mb-6 text-left">
                        <h3 className="text-2xl font-bold tracking-tight">Hobby</h3>
                        <p className="text-sm text-muted-foreground mt-2">Get started for personal projects and small docs.</p>
                    </div>
                    <div className="mb-8">
                        <span className="text-5xl font-extrabold tracking-tight">$0</span>
                        <span className="text-muted-foreground">/mo</span>
                    </div>
                    <ul className="flex flex-col gap-4 mb-10 flex-1">
                        <li className="flex items-center gap-3 text-sm text-foreground/80"><Check className="w-5 h-5 text-primary" /> Up to 3 projects</li>
                        <li className="flex items-center gap-3 text-sm text-foreground/80"><Check className="w-5 h-5 text-primary" /> Basic editor blocks</li>
                        <li className="flex items-center gap-3 text-sm text-foreground/80"><Check className="w-5 h-5 text-primary" /> NoCodeDocs.io subdomain</li>
                    </ul>
                    <Link href="/sign-up" className="w-full flex items-center justify-center p-4 rounded-full text-sm font-bold border-2 border-input hover:bg-muted transition-colors">
                        Get Started
                    </Link>
                </div>

                {/* Pro Plan */}
                <div className="relative flex flex-col p-10 rounded-[2.5rem] bg-foreground text-background shadow-2xl transition-all hover:shadow-primary/20 hover:scale-[1.01]">
                    <div className="absolute top-0 right-8 transform -translate-y-1/2">
                        <span className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-primary/20">
                            Most Popular
                        </span>
                    </div>
                    <div className="mb-6 text-left">
                        <h3 className="text-2xl font-bold tracking-tight">Pro</h3>
                        <p className="text-sm text-background/70 mt-2">For professional makers who want everything unlocked.</p>
                    </div>
                    <div className="mb-8">
                        <span className="text-5xl font-extrabold tracking-tight">$15</span>
                        <span className="text-background/70">/mo</span>
                    </div>
                    <ul className="flex flex-col gap-4 mb-10 flex-1 text-background/90">
                        <li className="flex items-center gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Unlimited projects</li>
                        <li className="flex items-center gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Relational databases</li>
                        <li className="flex items-center gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Custom domains</li>
                        <li className="flex items-center gap-3 text-sm"><Check className="w-5 h-5 text-primary" /> Remove branding</li>
                    </ul>
                    <Link href="/sign-up" className="w-full flex items-center justify-center p-4 rounded-full text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                        Upgrade to Pro
                    </Link>
                </div>

            </div>
        </div>
    );
}
