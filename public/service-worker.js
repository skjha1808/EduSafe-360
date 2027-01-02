
const CACHE_NAME = "edusafe-cache-v4";
const CACHE_PREFIX = "edusafe-cache-";

const urlsToCache = [
    "/offline.html",
    "/manifest.json",
    "/css/project.css",
    "/js/project.js",
    "/icons/icon-192.png",
    "/icons/icon-512.png"
];

// Install Service Worker and cache essential resources
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then((cache) => cache.addAll(urlsToCache))
    );

    self.skipWaiting();
});

// Activate Service Worker and remove outdated project caches
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys()
            .then((cacheNames) => {
                return Promise.all(
                    cacheNames
                        .filter((cacheName) =>
                            cacheName.startsWith(CACHE_PREFIX) &&
                            cacheName !== CACHE_NAME
                        )
                        .map((cacheName) => caches.delete(cacheName))
                );
            })
            .then(() => self.clients.claim())
    );
});

// Handle network requests with offline fallback
self.addEventListener("fetch", (event) => {
    const request = event.request;

    if (request.method !== "GET") return;

    // Handle page navigation
    if (request.mode === "navigate") {
        event.respondWith(
            fetch(request)
                .then((response) => response)
                .catch(async () => {
                    return await caches.match(request) ||
                        await caches.match("/offline.html");
                })
        );

        return;
    }

    // Handle static resources
    const requestURL = new URL(request.url);

    if (requestURL.origin !== self.location.origin) return;

    event.respondWith(
        fetch(request)
            .then(async (response) => {
                if (response.ok && response.type === "basic") {
                    const cache = await caches.open(CACHE_NAME);
                    await cache.put(request, response.clone());
                }

                return response;
            })
            .catch(async () => {
                return await caches.match(request) ||
                    Response.error();
            })
    );
});
