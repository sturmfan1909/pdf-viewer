// Offline-Speicher: App-Dateien werden zwischengespeichert und im Hintergrund aktualisiert.
const CACHE = 'pdf-viewer-v10';
const FILES = ['./', './index.html', './manifest.webmanifest', './lib/pdf.min.mjs', './lib/pdf.worker.min.mjs',
  './lib/pdf-lib.esm.min.js', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const key = req.mode === 'navigate' ? './index.html' : req;
    const cached = await cache.match(key, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res.ok) cache.put(key, res.clone()); return res; }).catch(() => null);
    return cached || (await net) || new Response('Offline', { status: 503 });
  }));
});
