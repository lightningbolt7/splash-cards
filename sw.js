// Bump VERSION (and APP_VERSION in index.html) whenever you change any file, so phones pick up the update.
const VERSION = 'splash-v15';
const FILES = [
  './',
  './index.html',
  './bg-worker.js',
  './fonts.css',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  "./fonts/anton-latin-400-normal.woff2",
  "./fonts/audiowide-latin-400-normal.woff2",
  "./fonts/bangers-latin-400-normal.woff2",
  "./fonts/bebas-neue-latin-400-normal.woff2",
  "./fonts/black-ops-one-latin-400-normal.woff2",
  "./fonts/chakra-petch-latin-500-normal.woff2",
  "./fonts/chakra-petch-latin-600-normal.woff2",
  "./fonts/chakra-petch-latin-700-normal.woff2",
  "./fonts/cinzel-decorative-latin-900-normal.woff2",
  "./fonts/cinzel-latin-700-normal.woff2",
  "./fonts/inter-latin-400-normal.woff2",
  "./fonts/inter-latin-500-normal.woff2",
  "./fonts/inter-latin-600-normal.woff2",
  "./fonts/kaushan-script-latin-400-normal.woff2",
  "./fonts/metal-mania-latin-400-normal.woff2",
  "./fonts/monoton-latin-400-normal.woff2",
  "./fonts/orbitron-latin-900-normal.woff2",
  "./fonts/permanent-marker-latin-400-normal.woff2",
  "./fonts/press-start-2p-latin-400-normal.woff2",
  "./fonts/rubik-glitch-latin-400-normal.woff2",
  "./fonts/russo-one-latin-400-normal.woff2",
  "./fonts/silkscreen-latin-400-normal.woff2",
  "./fonts/silkscreen-latin-700-normal.woff2",
  "./fonts/unifrakturcook-latin-700-normal.woff2",
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // Page: network first so updates show up, cache when offline. Everything else: cache first.
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); return r; }).catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
