import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Rocket, Star, Zap, Users, Globe } from 'lucide-react'

export const metadata: Metadata = {
    title: 'NoDocs — Launching on Product Hunt',
    description: 'We\'re launching NoDocs on Product Hunt! The no-code documentation builder for modern teams. Upvote us and be part of history.',
    openGraph: {
        title: 'NoDocs is Launching on Product Hunt 🚀',
        description: 'No-code docs builder for modern teams. Built with real-time collaboration and AI-powered suggestions. Coming soon — follow to get notified!',
        images: ['/og-product-hunt.png'],
    },
}

const features = [
    { icon: Rocket, label: 'No-code editor', desc: 'Ship docs without touching code' },
    { icon: Zap, label: 'Real-time sync', desc: 'Collaborate live with your team' },
    { icon: Star, label: 'AI suggestions', desc: 'Smart task & table generation' },
    { icon: Users, label: 'Team workspaces', desc: 'Multi-user project management' },
    { icon: Globe, label: 'Custom domains', desc: 'Publish to your own domain' },
]

const screenshots = [
    { label: 'Editor', desc: 'Word-style ribbon toolbar with AI tools' },
    { label: 'Kanban Board', desc: 'Drag & drop task management' },
    { label: 'Dashboard', desc: 'Projects overview with logo & metadata' },
]

export default function ProductHuntPage() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden relative">
            {/* Ambient glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[500px] bg-[#ff6154]/10 blur-[140px] rounded-full pointer-events-none" />

            {/* Nav */}
            <nav className="border-b border-white/5 bg-background/50 backdrop-blur-md sticky top-0 z-40">
                <div className="container mx-auto px-6 h-14 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.jpg" alt="NoDocs" width={28} height={28} className="rounded-md object-cover" />
                        <span className="font-bold tracking-tight">NoDocs</span>
                    </Link>
                    <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">← Back to Home</Link>
                </div>
            </nav>

            <main className="flex-1 flex flex-col items-center justify-start pt-24 pb-32 px-6 relative z-10">

                {/* Hero */}
                <div className="text-center max-w-3xl mb-20">
                    {/* PH Badge */}
                    <a
                        href="https://www.producthunt.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 px-5 py-2.5 bg-[#ff6154]/10 hover:bg-[#ff6154]/20 border border-[#ff6154]/30 rounded-full mb-8 transition-all group"
                    >
                        <span className="text-2xl">🐱</span>
                        <div className="text-left">
                            <p className="text-[#ff6154] font-bold text-sm leading-tight">Launching on Product Hunt</p>
                            <p className="text-[#ff6154]/60 text-xs">Follow us to get notified</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#ff6154] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>

                    <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/40">
                        Docs. <span className="text-[#ff6154]">Reimagined.</span>
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto">
                        NoDocs is the no-code documentation builder for modern teams. Build beautiful wikis, API docs, and knowledge bases — with real-time collaboration and AI.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a
                            href="https://www.producthunt.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 bg-[#ff6154] hover:bg-[#ff6154]/90 text-white font-bold rounded-full text-base shadow-xl shadow-[#ff6154]/20 transition-all active:scale-95 flex items-center gap-2"
                        >
                            <span className="text-xl">👆</span> Upvote on Product Hunt
                        </a>
                        <Link href="/sign-up" className="px-8 py-4 bg-white/5 hover:bg-white/10 text-foreground border border-white/10 font-semibold rounded-full text-base transition-all active:scale-95 flex items-center gap-2">
                            Try NoDocs Free <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="w-full max-w-4xl mb-20">
                    <h2 className="text-center text-2xl font-bold mb-8 text-muted-foreground">What makes NoDocs special?</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {features.map(({ icon: Icon, label, desc }, i) => (
                            <div key={i} className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors flex items-start gap-4">
                                <div className="p-2 bg-[#ff6154]/10 rounded-xl text-[#ff6154] shrink-0">
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-semibold text-sm text-foreground mb-1">{label}</p>
                                    <p className="text-xs text-muted-foreground">{desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Screenshots Placeholder Carousel */}
                <div className="w-full max-w-4xl mb-20">
                    <h2 className="text-center text-2xl font-bold mb-8 text-muted-foreground">See it in action</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {screenshots.map(({ label, desc }, i) => (
                            <div key={i} className="rounded-2xl aspect-video bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center gap-2 overflow-hidden relative group hover:border-[#ff6154]/30 transition-colors">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#ff6154]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <span className="text-3xl">🖥️</span>
                                <p className="font-semibold text-sm text-foreground">{label}</p>
                                <p className="text-xs text-muted-foreground text-center px-4">{desc}</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-center text-xs text-muted-foreground/50 mt-4">Screenshots from live product</p>
                </div>

                {/* Final CTA */}
                <div className="text-center max-w-2xl">
                    <h2 className="text-3xl font-bold mb-4">Be part of the launch 🚀</h2>
                    <p className="text-muted-foreground mb-8">Follow us on Product Hunt to get notified the moment we go live. Your support means the world to us.</p>
                    <a
                        href="https://www.producthunt.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-10 py-4 bg-[#ff6154] hover:bg-[#ff6154]/90 text-white font-bold rounded-full text-lg shadow-xl shadow-[#ff6154]/30 transition-all active:scale-95 inline-flex items-center gap-3"
                    >
                        <span className="text-2xl">🐱</span> Follow on Product Hunt
                    </a>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 py-6 text-center text-xs text-muted-foreground">
                © 2026 NoDocs by Aghazada LLC. All rights reserved.
            </footer>
        </div>
    )
}
