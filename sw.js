/**
 * Service Worker PWA (100% Offline)
 * Estrategia Network-First para código (.html, .js, .css) y Cache-First para iconos.
 */

const CACHE_NAME = "hys-simulador-v1.9.1";

const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./assets/css/main.css",
  "./assets/css/components.css",
  "./assets/css/modes.css",
  "./assets/css/print.css",
  "./assets/icons/icon.svg",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./src/main.js",
  "./src/app.js",
  "./src/core/dom.js",
  "./src/core/exporter.js",
  "./src/core/state.js",
  "./src/core/storage.js",
  "./src/core/timer.js",
  "./src/core/grader.js",
  "./src/core/math.js",
  "./src/core/icons.js",
  "./src/data/laws-radar.js",
  "./src/data/generators.js",
  "./src/data/questions-tf.js",
  "./src/data/questions-definitions.js",
  "./src/data/exam-builder.js",
  "./src/components/navbar.js",
  "./src/components/filter-sheet.js",
  "./src/components/radar-view.js",
  "./src/components/svg-3fn.js",
  "./src/components/drill-renderer.js",
  "./src/components/drills-view.js",
  "./src/components/quiz-renderer.js",
  "./src/components/tf-view.js",
  "./src/components/definitions-view.js",
  "./src/components/exam-view.js"
];

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => (key !== CACHE_NAME ? caches.delete(key) : null))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (event.request.cache === "only-if-cached" && event.request.mode !== "same-origin") return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  const isCodeOrHtml =
    event.request.mode === "navigate" ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith("/") ||
    url.search.includes("v=");

  if (isCodeOrHtml) {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
        .catch(() => caches.match(event.request, { ignoreSearch: true }))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(
      (cached) =>
        cached ||
        fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const clone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return networkResponse;
        })
    )
  );
});
