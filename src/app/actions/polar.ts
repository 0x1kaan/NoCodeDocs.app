'use server'

import { polar } from '@/lib/polar'
import { auth } from '@clerk/nextjs/server'
import { createClient } from '@supabase/supabase-js'
import { logger } from '@/lib/logger'

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || ''
)

interface CreateCheckoutSessionParams {
    productId: string
    planName: 'pro' | 'team'
}

export async function createCheckoutSession({ productId, planName }: CreateCheckoutSessionParams) {
    const { userId } = await auth()
    if (!userId) throw new Error('Unauthorized')

    if (!productId || productId.includes('placeholder') || productId.includes('replace_me')) {
        logger.error('[Polar] Invalid or placeholder Product ID used:', { productId })
        throw new Error(`Invalid Product ID for ${planName} plan. Please set a real Product ID in .env.local.`)
    }

    try {
        const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'

        // Fetch user from Supabase to get email
        const { data: userData, error: userError } = await supabaseAdmin
            .from('users')
            .select('email')
            .eq('clerk_id', userId)
            .single()

        if (userError) {
            logger.error('[Polar] Error fetching user from Supabase:', userError)
            // Proceed without email if fetch fails, Polar might ask
        }

        // If the ID represents a checkout link rather than a product
        if (productId.startsWith('polar_cl_')) {
            const url = new URL(`https://buy.polar.sh/${productId}`)
            if (userData?.email) url.searchParams.append('customer_email', userData.email)
            url.searchParams.append('metadata[clerk_id]', userId)
            url.searchParams.append('metadata[plan]', planName)
            url.searchParams.append('success_url', `${appUrl}/dashboard?upgrade=success&plan=${planName}`)
            return { url: url.toString() }
        }

        const checkout = await polar.checkouts.custom.create({
            productId: productId,
            customerEmail: userData?.email || undefined,
            metadata: {
                clerk_id: userId,
                plan: planName
            },
            successUrl: `${appUrl}/dashboard?upgrade=success&plan=${planName}`,
        })

        return { url: checkout.url }
    } catch (error: any) {
        logger.error('[Polar] Checkout creation failed:', error)
        throw new Error(error.message || 'Failed to start checkout session.')
    }
}
