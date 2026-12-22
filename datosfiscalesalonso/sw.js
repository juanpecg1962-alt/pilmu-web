// Guarda la página en el móvil para que se abra sin cobertura.
// Con conexión siempre usa la versión de internet.
const CACHE = 'factura';
const ARCHIVOS = ['./', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const r = await fetch(e.request);
      if (r.ok) await cache.put(e.request, r.clone());
      return r;
    } catch (err) {
      const guardada = await cache.match(e.request, { ignoreSearch: true });
      return guardada || (e.request.mode === 'navigate' && await cache.match('./')) || Response.error();
    }
  })());
});
