'use client'

import React, { useState, useEffect } from 'react'
import { Check, ShieldCheck, Zap, Sparkles, Loader2, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { createCheckoutSession } from '@/app/actions/polar'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

const POLAR_PRODUCTS = {
    pro: process.env.NEXT_PUBLIC_POLAR_PRO_PRODUCT_ID || 'polar_product_placeholder_pro',
    team: process.env.NEXT_PUBLIC_POLAR_TEAM_PRODUCT_ID || 'polar_product_placeholder_team',
}

function PlanButton({ priceId, plan, children, variant = 'secondary' }: {
    priceId: string
    plan: 'pro' | 'team'
    children: React.ReactNode
    variant?: 'primary' | 'secondary'
}) {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleClick = async () => {
        setLoading(true)
        try {
            const result = await createCheckoutSession({ productId: priceId, planName: plan })
            if (result?.url) {
                // For embedded checkout to work properly, we either link directly or router.push
                window.location.href = result.url
            }
        } catch (error: any) {
            const message = error?.message || 'Failed to start checkout. Please try again.'
            if (message.includes('Unauthorized')) {
                toast.error('Please sign in to upgrade your plan')
                router.push('/sign-in')
            } else {
                toast.error(message)
            }
        } finally {
            setLoading(false)
        }
    }

    const base = 'w-full py-3 px-4 rounded-xl font-bold transition-all duration-200 flex items-center justify-center gap-2 text-sm'
    const styles = variant === 'primary'
        ? 'bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 relative z-10'
        : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'

    return (
        <button onClick={handleClick} disabled={loading} className={`${base} ${styles}`}>
            {loading ? <Loader2 className='w-4 h-4 animate-spin' /> : children}
        </button>
    )
}

const plans = [
    {
        name: 'Free',
        price: '$0',
        period: '/forever',
        desc: 'Perfect for solo creators just getting started.',
        cta: null,
        ctaLabel: 'Get Started Free',
        ctaHref: '/sign-up',
        featured: false,
        features: [
            '3 projects max',
            'Basic real-time sync',
            '5 standard templates',
            'Markdown export',
            'NoDocs subdomain',
        ],
        limits: ['No custom domain', 'No AI tools', 'No team collabo'],
    },
    {
        name: 'Pro',
        price: '$9',
        period: '/month',
        desc: 'For professionals who ship and iterate fast.',
        cta: 'pro' as const,
        ctaLabel: 'Upgrade to Pro',
        ctaHref: null,
        featured: true,
        features: [
            'Unlimited projects',
            'Full AI tools (tasks, tables)',
            'All premium templates',
            'PDF & Markdown export',
            'Custom domain support',
            'Priority support',
        ],
        limits: [],
    },
    {
        name: 'Team',
        price: '$29',
        period: '/month',
        desc: 'For teams collaborating on complex documentation.',
        cta: 'team' as const,
        ctaLabel: 'Upgrade to Team',
        ctaHref: null,
        featured: false,
        features: [
            'Everything in Pro',
            'Multi-user workspaces',
            'Invite by email',
            'Advanced analytics',
            'SSO & SAML',
            'Dedicated 24/7 support',
        ],
        limits: [],
    },
]

export default function PricingPage() {
    // Inject Polar script for embedded checkout support
    useEffect(() => {
        const script = document.createElement('script')
        script.src = 'https://cdn.polar.sh/checkout.js'
        script.defer = true
        script.setAttribute('data-auto-init', 'true')
        document.body.appendChild(script)
        return () => {
            document.body.removeChild(script)
        }
    }, [])

    return (
        <div className='min-h-screen bg-background text-foreground flex flex-col items-center justify-center py-20 px-6 overflow-hidden relative selection:bg-primary/30'>

            {/* Glow */}
            <div className='absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none opacity-50' />

            <div className='text-center mb-16 relative z-10 max-w-2xl'>
                <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-6'>
                    <Sparkles className='w-4 h-4 text-primary' />
                    <span className='text-primary font-semibold tracking-wide uppercase text-xs'>Simple Pricing</span>
                </div>
                <h1 className='text-5xl md:text-6xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-br from-white to-white/40'>
                    Plans for every team.
                </h1>
                <p className='text-lg text-muted-foreground leading-relaxed font-light'>
                    No hidden fees. Start free and upgrade only when you need more power.
                </p>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl relative z-10'>
                {plans.map((plan) => (
                    <div
                        key={plan.name}
                        className={`rounded-3xl p-8 flex flex-col transition-all ${plan.featured
                            ? 'bg-black border border-primary/30 shadow-[0_0_50px_-12px_rgba(124,58,237,0.3)] relative overflow-hidden'
                            : 'bg-white/[0.02] border border-white/5 hover:border-white/10 backdrop-blur-3xl'
                            }`}
                    >
                        {plan.featured && (
                            <>
                                <div className='absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50 pointer-events-none' />
                                <div className='absolute top-0 right-8 transform -translate-y-1/2'>
                                    <span className='bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest py-1 px-3 rounded-full shadow-lg'>
                                        Most Popular
                                    </span>
                                </div>
                            </>
                        )}

                        <div className='mb-8 relative z-10'>
                            <h2 className='text-2xl font-bold mb-2'>{plan.name}</h2>
                            <p className='text-muted-foreground text-sm'>{plan.desc}</p>
                        </div>
                        <div className='mb-8 relative z-10'>
                            <span className='text-5xl font-extrabold'>{plan.price}</span>
                            <span className='text-muted-foreground ml-2'>{plan.period}</span>
                        </div>

                        <ul className='space-y-3 mb-4 flex-1 relative z-10'>
                            {plan.features.map((f, i) => (
                                <li key={i} className='flex items-start gap-3 text-sm text-foreground/90'>
                                    <div className={`p-1 rounded mt-0.5 shrink-0 ${plan.featured ? 'bg-primary/20 text-primary' : 'bg-white/10'}`}>
                                        <Check className='w-3 h-3' />
                                    </div>
                                    {f}
                                </li>
                            ))}
                            {plan.limits.map((l, i) => (
                                <li key={`l${i}`} className='flex items-start gap-3 text-sm text-muted-foreground/50 line-through'>
                                    <div className='p-1 rounded mt-0.5 shrink-0 bg-white/5'>
                                        <Check className='w-3 h-3' />
                                    </div>
                                    {l}
                                </li>
                            ))}
                        </ul>

                        <div className='mt-6 relative z-10'>
                            {plan.cta ? (
                                <PlanButton priceId={POLAR_PRODUCTS[plan.cta]} plan={plan.cta} variant={plan.featured ? 'primary' : 'secondary'}>
                                    {plan.featured && <Zap className='w-4 h-4' />} {plan.ctaLabel}
                                </PlanButton>
                            ) : (
                                <Link href='/sign-up' className='w-full py-3 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold transition-all border border-white/10 text-sm flex items-center justify-center gap-2'>
                                    {plan.ctaLabel} <ArrowRight className='w-4 h-4' />
                                </Link>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className='mt-16 flex items-center gap-2 text-sm text-muted-foreground'>
                <ShieldCheck className='w-4 h-4' /> Secure payments via Polar. Cancel anytime.
            </div>
            <div className='mt-6'>
                <Link href='/dashboard' className='text-sm text-primary hover:underline underline-offset-4'>
                    Return to Dashboard
                </Link>
            </div>
        </div>
    )
}
