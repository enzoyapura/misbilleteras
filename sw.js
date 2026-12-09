// Guarda la app en el dispositivo para que abra rápido y sin conexión. Si cambiás la app, subí el número de V.
const V = "billeteras-v3";
const ARCH = ["./", "index.html", "manifest.json", "icon-192.png", "icon-512.png", "pdf.min.mjs", "pdf.worker.min.mjs", "pdf_min.mjs", "pdf_worker_min.mjs"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => Promise.all(ARCH.map(a => c.add(a).catch(() => {})))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const cp = r.clone(); caches.open(V).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
