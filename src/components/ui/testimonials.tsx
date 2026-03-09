'use client';

import React from 'react';
import { cn } from '@/lib/utils';

const reviews = [
    { name: 'Alex M.', role: 'Founder', body: "NoDocs completely changed how we build documentation. It's wildly fast and intuitive." },
    { name: 'Sarah L.', role: 'Engineering Lead', body: "I love the customizable UI. Looks absolutely gorgeous straight out of the box." },
    { name: 'James K.', role: 'Product Manager', body: "One-click publish is a game-changer. Our team is pushing updates so much faster now." },
    { name: 'Emily R.', role: 'Designer', body: "The glassmorphism and beautiful typography feel incredibly premium." },
    { name: 'David B.', role: 'CTO', body: "Supabase real-time sync works like magic. Excellent technical foundation." },
    { name: 'Chloe T.', role: 'Developer', body: "The BlockNote editor is simply the best rich text experience out there." },
];

export function Testimonials() {
    const row = [...reviews, ...reviews];

    return (
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-background py-8">
            <div className="group flex overflow-hidden p-2 [--gap:1rem] [gap:var(--gap)] flex-row [--duration:60s]">
                <div className="flex shrink-0 justify-around [gap:var(--gap)] animate-marquee flex-row group-hover:[animation-play-state:paused]">
                    {row.map((review, i) => (
                        <div
                            key={i}
                            className={cn(
                                "relative w-72 cursor-pointer overflow-hidden rounded-2xl border p-6 transition-all",
                                "border-border bg-card/50 hover:bg-card hover:shadow-lg dark:hover:bg-white/5",
                            )}
                        >
                            <div className="flex flex-row items-center gap-3">
                                <div className="flex flex-col">
                                    <figcaption className="text-sm font-bold text-foreground">{review.name}</figcaption>
                                    <p className="text-xs font-medium text-muted-foreground">{review.role}</p>
                                </div>
                            </div>
                            <blockquote className="mt-4 text-sm leading-relaxed text-foreground/80">"{review.body}"</blockquote>
                        </div>
                    ))}
                </div>
            </div>
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-background"></div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-background"></div>
        </div>
    );
}
