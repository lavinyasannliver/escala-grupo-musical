const CACHE_NAME = "escala-musical-v3";
const ASSETS_To_CACHE = [
    "./index.html",
    "./js/app.js",
    "./css/styles.css",
    "./js/services/storage.js",
    "./js/services/firebase-config.js",
    "./js/components/auth.js",
    "./js/components/cantores.js",
    "./js/components/hinos.js",
    "./js/components/escalas.js"
];

self.addEventListener("install", (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(ASSETS_To_CACHE);
        })
    );
});

self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((response) => {
            return response || fetch(event.request);
        })
    );
});

\nself.addEventListener("activate", (event) => {
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key)))
        )
    );
});

