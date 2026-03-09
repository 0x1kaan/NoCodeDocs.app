'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TextShimmerProps {
    children: string;
    className?: string;
    duration?: number;
}

export function TextShimmer({ children, className, duration = 2.5 }: TextShimmerProps) {
    return (
        <motion.span
            className={cn(
                'inline-block bg-[length:200%_100%] bg-clip-text text-transparent',
                'bg-[linear-gradient(110deg,#a1a1a1,45%,#171717,55%,#a1a1a1)]',
                'dark:bg-[linear-gradient(110deg,#525252,45%,#fafafa,55%,#525252)]',
                className
            )}
            animate={{ backgroundPosition: ["200% 0", "-200% 0"] } as any}
            transition={{ repeat: Infinity, duration, ease: "linear" }}
        >
            {children}
        </motion.span>
    );
}
