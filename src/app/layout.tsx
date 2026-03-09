import type { Metadata } from 'next'
import { ClerkProvider } from '@clerk/nextjs'
import { dark } from '@clerk/themes'
import { Toaster } from 'sonner'
import { Analytics } from '@vercel/analytics/react'
import CommandPalette from '@/components/CommandPalette'
import './globals.css'

const APP_NAME = 'NoDocs'
const APP_DESCRIPTION = 'No-code documentation builder for modern teams. Build beautiful docs, wikis, and knowledge bases with real-time collaboration — no coding required.'
const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://nodocs.app'

export const metadata: Metadata = {
    metadataBase: new URL(APP_URL),
    title: {
        default: `${APP_NAME} — No-Code Documentation Builder`,
        template: `%s | ${APP_NAME}`,
    },
    description: APP_DESCRIPTION,
    applicationName: APP_NAME,
    keywords: ['documentation', 'no-code', 'wiki', 'knowledge base', 'real-time collaboration', 'docs builder', 'team docs'],
    authors: [{ name: 'NoDocs Team' }],
    creator: 'NoDocs',
    publisher: 'NoDocs',
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
        },
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: APP_URL,
        siteName: APP_NAME,
        title: `${APP_NAME} — No-Code Documentation Builder`,
        description: APP_DESCRIPTION,
        images: [
            {
                url: '/og-image.png',
                width: 1200,
                height: 630,
                alt: 'NoDocs — No-Code Documentation Builder',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: `${APP_NAME} — No-Code Documentation Builder`,
        description: APP_DESCRIPTION,
        images: ['/og-image.png'],
        creator: '@nodocs',
    },
    icons: {
        icon: '/favicon.ico',
        shortcut: '/favicon-16x16.png',
        apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    alternates: {
        canonical: APP_URL,
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <ClerkProvider appearance={{ baseTheme: dark }}>
            <html lang="en" className="dark">
                <body className={`min-h-screen bg-background text-foreground antialiased selection:bg-primary/30 flex flex-col font-sans`}>
                    {children}
                    <CommandPalette />
                    <Toaster theme="dark" position="bottom-right" richColors />
                    <Analytics />
                </body>
            </html>
        </ClerkProvider>
    )
}
