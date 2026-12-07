const CACHE = 'caja-conducta-v6';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png','./logo.jpg',
  './fonts/barlow-condensed-latin-600-normal.woff2','./fonts/barlow-condensed-latin-700-normal.woff2','./fonts/barlow-condensed-latin-800-normal.woff2',
  './fonts/atkinson-hyperlegible-latin-400-normal.woff2','./fonts/atkinson-hyperlegible-latin-700-normal.woff2',
  './fonts/cinzel-latin-700-normal.woff2','./fonts/cinzel-latin-800-normal.woff2','./fonts/alegreya-sans-latin-400-normal.woff2','./fonts/alegreya-sans-latin-800-normal.woff2','./fonts/alegreya-sans-latin-400-italic.woff2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
});
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      if (r.ok && new URL(e.request.url).origin === location.origin) caches.open(CACHE).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
