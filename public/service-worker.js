
const CACHE_NAME = "edusafe-cache-v3";

const urlsToCache = [
    "/offline.html",
    "/manifest.json",
    "/css/project.css",
    "/js/project.js",
    "/icons/icon-192.png",
    "/icons/icon-512.png"
];

// Install Service Worker and cache verified resources
self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(urlsToCache);
        })
    );

    self.skipWaiting();
});

// Activate Service Worker and remove outdated caches
self.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames
                    .filter((cacheName) => cacheName !== CACHE_NAME)
                    .map((cacheName) => caches.delete(cacheName))
            );
        })
    );

    self.clients.claim();
});

// Serve cached resources or show offline fallback
self.addEventListener("fetch", (event) => {
    if (event.request.method !== "GET") return;

    event.respondWith(
        fetch(event.request)
            .then((response) => {
                return response;
            })
            .catch(async () => {
                const cachedResponse = await caches.match(event.request);

                if (cachedResponse) {
                    return cachedResponse;
                }

                if (event.request.mode === "navigate") {
                    return caches.match("/offline.html");
                }
            })
    );
});
