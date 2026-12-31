const CACHE_NAME = "rseen-shell-v22";
const APP_SHELL = ["/", "/index.html", "/styles.css?v=rseen-2027-overview-student-image-20261231-v1", "/app.js?v=rseen-2027-overview-student-image-20261231-v1", "/manifest.json", "/assets/file_000000009e009210a5c4a2741a91a7b1.png?v=rseen-official-crest-20261231-v2", "/assets/classroom-illustration.svg" , "/assets/file_000000005c4891f4be5e1d3ed83db0ab.png"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  // Always try the live deployment first so old installed copies cannot keep showing stale login screens.
  event.respondWith(fetch(request).then(response => {
    if (response.ok && !request.url.includes("service-worker.js")) {
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
    }
    return response;
  }).catch(() => caches.match(request).then(cached => cached || caches.match("/index.html"))));
});
