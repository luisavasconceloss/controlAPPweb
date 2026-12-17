const V = 'control-v49';
const SHELL = ['./', './index.html', './styles.css', './app.js', './pipo.js', './pipo.png', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(n => n !== V).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const isCore = req.mode === 'navigate' || ['document', 'style', 'script'].includes(req.destination);
  if (isCore) {
    e.respondWith(
      fetch(req, { cache: 'no-store' })
        .then(r => {
          if (r && r.ok) {
            const cp = r.clone();
            caches.open(V).then(c => c.put(req, cp));
          }
          return r;
        })
        .catch(() => caches.match(req))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(r => {
      if (r && (r.ok || r.type === 'opaque')) {
        const cp = r.clone();
        caches.open(V).then(c => c.put(req, cp));
      }
      return r;
    }))
  );
});
