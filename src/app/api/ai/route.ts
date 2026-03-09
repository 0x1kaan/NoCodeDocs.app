import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

// Phase 10: Real OpenAI AI Slash Command endpoint
// Install: npm install openai
// Then set: OPENAI_API_KEY in .env.local

export async function POST(req: NextRequest) {
    const { userId } = auth()
    if (!userId) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { command, context } = await req.json()

    // --- REAL OPENAI INTEGRATION (uncomment when OPENAI_API_KEY is set) ---
    // import OpenAI from 'openai'
    // const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    //
    // if (command === 'suggest-tasks') {
    //     const completion = await openai.chat.completions.create({
    //         model: 'gpt-4o-mini',
    //         messages: [
    //             { role: 'system', content: 'You are a project manager AI. Generate 5 actionable tasks for the given documentation context. Return a JSON array of task titles.' },
    //             { role: 'user', content: context }
    //         ],
    //         response_format: { type: 'json_object' }
    //     })
    //     const tasks = JSON.parse(completion.choices[0].message.content || '{"tasks":[]}')
    //     return NextResponse.json(tasks)
    // }
    //
    // if (command === 'generate-table') {
    //     const completion = await openai.chat.completions.create({
    //         model: 'gpt-4o-mini',
    //         messages: [
    //             { role: 'system', content: 'Generate a markdown table from the context. Return only the markdown table, nothing else.' },
    //             { role: 'user', content: context }
    //         ]
    //     })
    //     return NextResponse.json({ table: completion.choices[0].message.content })
    // }

    // --- PLACEHOLDER RESPONSES (remove when OpenAI is connected) ---
    if (command === 'suggest-tasks') {
        return NextResponse.json({
            tasks: [
                'Write introduction section',
                'Add code examples for main API endpoints',
                'Create Getting Started guide',
                'Add FAQ section',
                'Review and proofread all content',
            ]
        })
    }

    if (command === 'generate-table') {
        return NextResponse.json({
            table: `| Feature | Free | Pro | Team |\n|---------|------|-----|------|\n| Projects | 3 | Unlimited | Unlimited |\n| AI Tools | ❌ | ✅ | ✅ |\n| Custom Domain | ❌ | ✅ | ✅ |\n| Team Members | 1 | 1 | Unlimited |`
        })
    }

    return NextResponse.json({ error: 'Unknown command' }, { status: 400 })
}
