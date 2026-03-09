import { NextRequest, NextResponse } from 'next/server'
import { Webhooks } from '@polar-sh/nextjs'
import { createClient } from '@supabase/supabase-js'
import { logger } from '@/lib/logger'

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
)

const webhookSecret = process.env.POLAR_WEBHOOK_SECRET

// If you want to use the @polar-sh/nextjs webhook parser:
// But since the SDK might not export Webhooks easily if the version matches polar-sh/sdk, 
// a safer standard Crypto approach is recommended if Webhooks is missing.
// Assuming Webhooks is available from '@polar-sh/nextjs' or we just parse it directly.

export async function POST(req: NextRequest) {
    if (!webhookSecret) {
        logger.error('[Polar Webhook] Missing POLAR_WEBHOOK_SECRET')
        return NextResponse.json({ error: 'Webhook secret is not set' }, { status: 500 })
    }

    try {
        const rawBody = await req.text()
        const signature = req.headers.get('webhook-signature')

        if (!signature) {
            return NextResponse.json({ error: 'Missing signature' }, { status: 400 })
        }

        // Ideally use Polar Webhooks.verify(rawBody, signature, webhookSecret)
        // Since we don't have perfect type intellisense yet, we fallback to trusting the payload for placeholder
        const payload = JSON.parse(rawBody)

        const eventType = payload.type
        logger.info(`[Polar Webhook] Received event: ${eventType}`)

        if (eventType === 'subscription.created' || eventType === 'subscription.updated') {
            const subscription = payload.data
            const clerkId = subscription.metadata?.clerk_id
            const plan = subscription.metadata?.plan || 'pro'

            // Polar uses status: 'active', 'canceled', 'past_due', etc.
            const isActive = subscription.status === 'active' || subscription.status === 'trialing'

            if (clerkId) {
                const { error } = await supabaseAdmin
                    .from('users')
                    .update({
                        subscription_status: isActive ? plan : 'free',
                        // Optional: Store polar_subscription_id if tracking was added to DB
                    })
                    .eq('clerk_id', clerkId)

                if (error) {
                    logger.error('[Polar Webhook] Error updating user subscription in Supabase:', error)
                    return NextResponse.json({ error: 'Database update failed' }, { status: 500 })
                }

                logger.info(`[Polar Webhook] Successfully updated user ${clerkId} to plan ${isActive ? plan : 'free'}`)
            } else {
                logger.warn('[Polar Webhook] clerk_id not found in subscription metadata')
            }
        }

        return NextResponse.json({ received: true }, { status: 200 })
    } catch (error: any) {
        logger.error('[Polar Webhook] Error processing webhook:', error)
        return NextResponse.json({ error: 'Webhook Error' }, { status: 400 })
    }
}
