"use client"

import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    FileText, Play, Layers, Globe, PenTool, UploadCloud, Sparkles, Menu, X, ArrowRight
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { SignedIn, SignedOut } from "@clerk/nextjs"
import { TextShimmer } from "@/components/ui/text-shimmer"
import { Testimonials } from "@/components/ui/testimonials"
import { Pricing } from "@/components/ui/pricing"

// Video Modal
const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
                        onClick={onClose}
                    />
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                            className="bg-card w-full max-w-4xl p-6 rounded-2xl shadow-xl pointer-events-auto border border-white/10"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold">{title}</h3>
                                <button onClick={onClose} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition">
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                            {children}
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    )
}

export default function Home() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isVideoOpen, setIsVideoOpen] = useState(false)

    const features = [
        { title: "No-Code Docs Builder", description: "Design beautiful documentation sites without writing a single line of code.", icon: <FileText className="w-5 h-5" /> },
        { title: "Multi-Page Projects", description: "Organize the most complex platforms into simple, readable chapters and categories.", icon: <Layers className="w-5 h-5" /> },
        { title: "Custom Domain Support", description: "Publish directly to your own custom domain or use our blazing-fast subdomains.", icon: <Globe className="w-5 h-5" /> },
        { title: "Notion-Like Editor", description: "Familiar block-based editing experience for maximum productivity and speed.", icon: <PenTool className="w-5 h-5" /> },
        { title: "One-Click Publishing", description: "Update your documentation instantly with a single click across all regions.", icon: <UploadCloud className="w-5 h-5" /> },
        { title: "AI-Powered Suggestions", description: "Smart autocompletion and structural recommendations tailored for technical docs.", icon: <Sparkles className="w-5 h-5" />, badge: "Soon" }
    ]

    return (
        <div className="min-h-screen flex flex-col gradient-bg relative overflow-hidden">

            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

            {/* Navbar */}
            <nav className="border-b border-white/5 bg-background/50 backdrop-blur-md sticky top-0 z-40">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <Image src="/logo.jpg" alt="NoDocs Logo" width={32} height={32} className="rounded-lg object-cover shadow-lg shadow-primary/20" />
                        <span className="font-bold text-xl tracking-tight">NoDocs</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8">
                        <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Home</Link>
                        <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
                        <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
                        <a
                            href="/product-hunt"
                            className="flex items-center gap-1.5 px-2.5 py-1 bg-[#ff6154]/10 hover:bg-[#ff6154]/20 border border-[#ff6154]/20 rounded-full text-[#ff6154] text-xs font-semibold transition-all"
                        >
                            🐱 Product Hunt
                        </a>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <SignedOut>
                            <Link href="/sign-in" className="text-sm font-medium hover:text-primary transition-colors">Login</Link>
                            <Link
                                href="/sign-up"
                                className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-medium rounded-full transition-all shadow-lg shadow-primary/20 hover:shadow-primary/40 active:scale-95 flex items-center gap-2"
                            >
                                Get Started <ArrowRight className="w-4 h-4" />
                            </Link>
                        </SignedOut>
                        <SignedIn>
                            <Link
                                href="/dashboard"
                                className="px-4 py-2 bg-foreground text-background hover:bg-foreground/90 text-sm font-medium rounded-full transition-all flex items-center gap-2"
                            >
                                Go to Dashboard <ArrowRight className="w-4 h-4" />
                            </Link>
                        </SignedIn>
                    </div>

                    <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden border-b border-white/5 bg-background/95 backdrop-blur-lg z-30"
                    >
                        <div className="container mx-auto px-6 py-4 flex flex-col gap-4">
                            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Home</Link>
                            <Link href="#features" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Features</Link>
                            <Link href="/pricing" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
                            <div className="w-full h-px bg-white/10 my-2" />
                            <SignedOut>
                                <Link href="/sign-in" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-sm font-medium text-left hover:text-primary transition-colors">Login</Link>
                                <Link
                                    href="/sign-up"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="w-full py-3 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                                >
                                    Get Started Free <ArrowRight className="w-4 h-4" />
                                </Link>
                            </SignedOut>
                            <SignedIn>
                                <Link
                                    href="/dashboard"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="w-full py-3 bg-foreground hover:bg-foreground/90 text-background text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2"
                                >
                                    Dashboard <ArrowRight className="w-4 h-4" />
                                </Link>
                            </SignedIn>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <main className="flex-1 flex flex-col">
                {/* Hero Section */}
                <section className="container mx-auto px-6 pt-32 pb-24 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider mb-8">
                            <Sparkles className="w-3.5 h-3.5" />
                            <TextShimmer duration={2.5}>NoDocs is now available</TextShimmer>
                        </div>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/60"
                    >
                        No-Code <br className="hidden md:block" /> Documentation Builder
                    </motion.h1>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-xl md:text-2xl font-medium text-muted-foreground mb-4"
                    >
                        Built for Makers. Powered by Simplicity.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="text-muted-foreground max-w-2xl mx-auto mb-10 text-lg leading-relaxed"
                    >
                        NoDocs helps you ship clean, powerful docs without touching code. Fast, smart, and simple.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.4 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <SignedOut>
                            <Link
                                href="/sign-up"
                                className="w-full sm:w-auto px-8 py-4 bg-foreground text-background hover:bg-foreground/90 font-semibold rounded-full shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                            >
                                Get Started for free
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </SignedOut>
                        <SignedIn>
                            <Link
                                href="/dashboard"
                                className="w-full sm:w-auto px-8 py-4 bg-foreground text-background hover:bg-foreground/90 font-semibold rounded-full shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                            >
                                Go to Dashboard
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </SignedIn>
                        <button
                            onClick={() => setIsVideoOpen(true)}
                            className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-foreground border border-white/10 font-semibold rounded-full transition-all active:scale-95 flex items-center justify-center gap-2 backdrop-blur-md"
                        >
                            <Play className="w-4 h-4 fill-foreground" />
                            Watch 45s demo
                        </button>
                    </motion.div>
                </section>

                {/* Features Section */}
                <section id="features" className="py-24 relative">
                    <div className="absolute inset-0 bg-background/50 border-y border-white/5 backdrop-blur-xl" />
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Everything you need.</h2>
                            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Create world-class documentation experiences faster than ever.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                            {features.map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 transition-all overflow-hidden"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="relative z-10">
                                        <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-foreground group-hover:text-primary transition-colors">
                                            {feature.icon}
                                        </div>
                                        <div className="flex items-center justify-between mb-3">
                                            <h3 className="text-xl font-bold">{feature.title}</h3>
                                            {feature.badge && (
                                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full bg-primary/20 text-primary">{feature.badge}</span>
                                            )}
                                        </div>
                                        <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <section className="py-24 relative border-t border-white/5">
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Loved by Makers.</h2>
                            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">See what others are saying about the NoDocs experience.</p>
                        </div>
                        <Testimonials />
                    </div>
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="py-24 relative border-t border-white/5 bg-background/50 backdrop-blur-sm">
                    <div className="container mx-auto px-6 relative z-10">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Simple, transparent pricing.</h2>
                            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Start for free, upgrade when you need more power.</p>
                        </div>
                        <Pricing />
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-32 relative text-center">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="max-w-4xl mx-auto bg-gradient-to-b from-white/10 to-transparent border border-white/10 p-12 md:p-20 rounded-[3rem] shadow-2xl relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/30 blur-[100px] rounded-full pointer-events-none" />
                            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 blur-[100px] rounded-full pointer-events-none" />

                            <div className="relative z-10 w-16 h-16 mx-auto bg-primary rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-primary/30">
                                <FileText className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Ready to Build Beautiful Docs?</h2>
                            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">Join the new era of documentation. Ship faster, look better, and convert more.</p>

                            <SignedOut>
                                <Link
                                    href="/sign-up"
                                    className="px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full text-lg shadow-xl shadow-primary/20 transition-all active:scale-95 inline-flex items-center gap-2"
                                >
                                    Get Started Now <ArrowRight className="w-5 h-5" />
                                </Link>
                            </SignedOut>
                            <SignedIn>
                                <Link
                                    href="/dashboard"
                                    className="px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full text-lg shadow-xl shadow-primary/20 transition-all active:scale-95 inline-flex items-center gap-2"
                                >
                                    Go to Dashboard <ArrowRight className="w-5 h-5" />
                                </Link>
                            </SignedIn>
                        </motion.div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="border-t border-white/5 bg-background text-sm pb-10 pt-16 mt-auto">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center gap-2">
                            <Image src="/logo.jpg" alt="NoDocs Logo" width={24} height={24} className="rounded-md object-cover" />
                            <span className="font-bold tracking-tight">NoDocs</span>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-4 text-muted-foreground font-medium">
                            <Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
                            <div className="hidden md:block w-1 h-1 bg-white/20 rounded-full" />
                            <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
                        </div>
                        <div className="text-muted-foreground">
                            &copy; 2026 NoDocs by Aghazada LLC. All rights reserved.
                        </div>
                    </div>
                </div>
            </footer>

            <Modal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} title="Demo">
                <div className="aspect-video bg-black/50 rounded-lg flex items-center justify-center border border-white/10 mt-2 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-purple-500/10 backdrop-blur-3xl">
                        <Play className="w-12 h-12 text-white/50" />
                        <p className="absolute bottom-4 text-xs font-medium text-white/50 tracking-widest uppercase">Video Player Simulation</p>
                    </div>
                </div>
            </Modal>
        </div>
    )
}
