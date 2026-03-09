'use server'

import { auth } from '@clerk/nextjs/server'
import { createClient } from '@supabase/supabase-js'
import { logger } from '@/lib/logger';

const supabaseAdmin = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || 'service-role-key-not-set'
)

interface FeedbackPayload {
    message: string
    rating?: number
}

export async function submitFeedback({ message, rating }: FeedbackPayload) {
    const { userId } = await auth()
    if (!userId) throw new Error('Unauthorized')


    // Get internal user id from clerk_id
    const { data: user } = await supabaseAdmin
        .from('users')
        .select('id')
        .eq('clerk_id', userId)
        .single()

    const { error } = await supabaseAdmin.from('feedbacks').insert({
        user_id: user?.id ?? null,
        message,
        rating: rating ?? null,
    })

    if (error) throw new Error(error.message)

    // Placeholder: send email notification
    // In production, replace with real SendGrid call:
    // await sendgrid.send({ to: 'you@nodocs.app', subject: `New Feedback ⭐${rating}`, text: message })
    logger.info(`[Feedback] User ${userId} submitted: rating=${rating}, message="${message}"`)

    return { success: true }
}
