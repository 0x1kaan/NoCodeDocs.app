import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
    const baseUrl = 'https://nodocs.app' // update with real domain when live

    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: ['/dashboard', '/projects', '/api'],
        },
        sitemap: `${baseUrl}/sitemap.xml`,
    }
}
