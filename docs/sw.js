/* GE.S.MEZ. - service worker: fa funzionare l'app anche senza connessione.
   A ogni nuova versione cambia VERSIONE: l'app avvisa e si aggiorna.
   Tocca solo le cache che iniziano con "gesmez-": quelle delle altre app restano. */
const VERSIONE = '1.0';
const CACHE = 'gesmez-cache-' + VERSIONE;
const FILE = ['./', 'index.html', 'manifest.webmanifest', 'icona-180.png', 'icona-192.png', 'icona-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE.map(u => new Request(u, {cache: 'reload'})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('gesmez-cache-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'aggiorna') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  if (req.mode === 'navigate') {
    e.respondWith(caches.match('index.html', {cacheName: CACHE}).then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, {cacheName: CACHE, ignoreSearch: true}).then(r => r || fetch(req)));
});
