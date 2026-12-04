/* Star RangerFx service worker - by Ved Games Production
   Caches the game so it opens fast and keeps working offline after the first visit. */
const VERSION = 'star-rangerfx-v1';
const CORE = ['./', 'index.html', 'site.webmanifest', 'favicon.svg', 'favicon.ico', 'favicon-32.png', 'favicon-48.png',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'logo.svg'];
// Third-party files the game needs (three.js and fonts) are cached the first time they load.
const CDN = ['cdnjs.cloudflare.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Pages: network first so updates arrive quickly, cached copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone(); caches.open(VERSION).then(c => c.put('index.html', copy)); return res;
    }).catch(() => caches.match('index.html')));
    return;
  }

  // Our own files and the CDN files: serve the cached copy, refresh it in the background.
  if (url.origin === location.origin || CDN.includes(url.hostname)) {
    e.respondWith(caches.match(req).then(hit => {
      const fresh = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => hit);
      return hit || fresh;
    }));
  }
});
