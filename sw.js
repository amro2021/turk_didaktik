// Turk Didaktik offline cache: app pages and word lists; PDFs are cached when opened.
const CACHE = 'turk-didaktik-v1';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'assets/logo.svg', 'assets/icon-192.png', 'assets/icon-512.png',
  'en/', 'en/index.html', 'en/words.json', 'ar/', 'ar/index.html', 'ar/words.json'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok && new URL(e.request.url).origin === location.origin) {
        const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return r;
    }).catch(() => caches.match(e.request))
  );
});
