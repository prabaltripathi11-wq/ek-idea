// Keeps the app working offline once it has been opened.
// Change VERSION whenever you change cards.js or situations.js so phones get the new cards.
const VERSION = "ekidea-v10";
const FILES = ["./", "./index.html", "./cards.js", "./situations.js", "./videos.js", "./books.js", "./ads.js", "./manifest.webmanifest", "./privacy.html", "./icons/icon-192.png", "./icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  if (e.request.headers.has("range") || e.request.url.endsWith(".mp4")) return; // let videos stream from the network
  e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
