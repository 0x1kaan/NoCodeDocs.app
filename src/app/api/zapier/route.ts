import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { logger } from '@/lib/logger'

// Phase 12: Zapier Integration Webhook Endpoint  
// Configure in Zapier: POST to https://your-domain.app/api/zapier
// Supported events: document.updated, task.created, task.completed

export async function POST(req: NextRequest) {
    const { userId } = auth()
    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const apiKey = req.headers.get('x-api-key')
    if (!apiKey || apiKey !== process.env.ZAPIER_API_KEY) {
        return NextResponse.json({ error: 'Invalid API key' }, { status: 403 })
    }

    const body = await req.json()
    const { event, data } = body

    // Log the event (in production, forward to registered Zapier hooks)
    logger.info(`[Zapier Webhook] Event: ${event}`, data)

    // TODO: Store event in webhook_events table
    // TODO: Forward to user-configured Zapier webhook URLs

    return NextResponse.json({
        received: true,
        event,
        timestamp: new Date().toISOString(),
    })
}

// Zapier Discovery endpoint
export async function GET() {
    return NextResponse.json({
        name: 'NoDocs Zapier Integration',
        version: '1.0.0',
        events: [
            { name: 'document.updated', description: 'Fires when a document is updated' },
            { name: 'task.created', description: 'Fires when a task is created' },
            { name: 'task.completed', description: 'Fires when a task is marked done' },
            { name: 'project.created', description: 'Fires when a new project is created' },
        ]
    })
}
