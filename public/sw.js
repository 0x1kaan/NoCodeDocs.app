// Phase 9: PWA Service Worker
// Place this file at: public/sw.js
// Next.js serves this automatically from the public directory

const CACHE_NAME = 'nodocs-v1'
const STATIC_ASSETS = [
    '/',
    '/offline',
    '/site.webmanifest',
    '/logo.jpg',
]

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS))
    )
    self.skipWaiting()
})

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
        )
    )
    self.clients.claim()
})

self.addEventListener('fetch', (event) => {
    // Cache-first strategy for static assets
    if (event.request.method !== 'GET') return

    event.respondWith(
        caches.match(event.request).then((cached) => {
            if (cached) return cached
            return fetch(event.request).then((response) => {
                // Cache successful responses for static assets
                if (response.status === 200 && event.request.url.includes('/static/')) {
                    const clone = response.clone()
                    caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone))
                }
                return response
            }).catch(() => caches.match('/offline'))
        })
    )
})
