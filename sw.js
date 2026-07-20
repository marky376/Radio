const CACHE_NAME = 'huru-radio-v1.2.0';
const APP_SHELL = [
    './',
    './index.html',
    './styles.css',
    './app.js',
    './manifest.json',
    './privacy.html',
    './icons/launchericon-48x48.png',
    './icons/launchericon-72x72.png',
    './icons/launchericon-96x96.png',
    './icons/launchericon-144x144.png',
    './icons/launchericon-192x192.png',
    './icons/launchericon-512x512.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
    );
    self.skipWaiting();
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((names) =>
            Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
        )
    );
    self.clients.claim();
});

// Stale-while-revalidate for the app shell only. Radio streams and any
// other cross-origin requests are left completely alone - we never want
// to intercept or cache live audio.
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    if (url.origin !== self.location.origin) return;
    if (event.request.method !== 'GET') return;

    event.respondWith(
        caches.match(event.request).then((cached) => {
            const fetchPromise = fetch(event.request)
                .then((response) => {
                    if (response && response.status === 200) {
                        const clone = response.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
                    }
                    return response;
                })
                .catch(() => {
                    // Offline and nothing cached for this exact request - if this was a
                    // page navigation, fall back to the cached app shell instead of a
                    // browser error page. Streaming audio obviously still needs a live
                    // connection, but the UI itself should still load.
                    if (event.request.mode === 'navigate') {
                        return caches.match('./index.html');
                    }
                    return cached;
                });
            return cached || fetchPromise;
        })
    );
});
