'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Star, Send, Loader2, MessageSquarePlus } from 'lucide-react'
import { submitFeedback } from '@/app/actions/feedback'
import { toast } from 'sonner'

interface FeedbackModalProps {
    isOpen: boolean
    onClose: () => void
}

export default function FeedbackModal({ isOpen, onClose }: FeedbackModalProps) {
    const [rating, setRating] = useState(0)
    const [hovered, setHovered] = useState(0)
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async () => {
        if (!message.trim()) {
            toast.error('Please write something before submitting.')
            return
        }
        setLoading(true)
        try {
            await submitFeedback({ message: message.trim(), rating: rating || undefined })
            toast.success('Thank you for your feedback! 🙏')
            setMessage('')
            setRating(0)
            onClose()
        } catch (err) {
            toast.error('Failed to submit. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 pointer-events-none">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.92, y: 20 }}
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="w-full max-w-md bg-card border border-white/10 rounded-3xl shadow-2xl shadow-black/50 overflow-hidden pointer-events-auto"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-white/5">
                                <div className="flex items-center gap-2">
                                    <div className="p-1.5 bg-primary/10 rounded-lg">
                                        <MessageSquarePlus className="w-4 h-4 text-primary" />
                                    </div>
                                    <h3 className="font-semibold text-sm text-foreground">Share Feedback</h3>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="p-1.5 hover:bg-white/5 rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="px-6 py-5 flex flex-col gap-5">
                                {/* Stars */}
                                <div>
                                    <p className="text-xs text-muted-foreground mb-3 font-medium uppercase tracking-wider">How would you rate NoDocs?</p>
                                    <div className="flex gap-1.5">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                onClick={() => setRating(star)}
                                                onMouseEnter={() => setHovered(star)}
                                                onMouseLeave={() => setHovered(0)}
                                                className="p-1 transition-transform hover:scale-110 active:scale-95"
                                            >
                                                <Star
                                                    className={`w-7 h-7 transition-colors ${star <= (hovered || rating)
                                                            ? 'fill-yellow-400 text-yellow-400'
                                                            : 'text-white/20 fill-transparent'
                                                        }`}
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Textarea */}
                                <div>
                                    <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wider">What do you think?</p>
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="I love the ribbon toolbar but wish it had..."
                                        rows={4}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none focus:ring-1 focus:ring-primary/50 focus:border-primary/50 transition-colors"
                                    />
                                    <p className="text-right text-[10px] text-muted-foreground/50 mt-1">{message.length}/500</p>
                                </div>
                            </div>

                            {/* Footer */}
                            <div className="px-6 pb-6 flex gap-3">
                                <button
                                    onClick={onClose}
                                    className="flex-1 py-2.5 text-sm font-medium bg-white/5 hover:bg-white/10 text-foreground rounded-xl transition-colors border border-white/5"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSubmit}
                                    disabled={loading || !message.trim()}
                                    className="flex-1 py-2.5 text-sm font-medium bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <>
                                            <Send className="w-4 h-4" /> Submit
                                        </>
                                    )}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </>
            )}
        </AnimatePresence>
    )
}
