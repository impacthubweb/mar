/* Service worker mínimo: permite instalar o site como aplicativo.
   Sempre busca a versão mais nova na internet; só usa a cópia guardada se estiver sem conexão. */
const CACHE = 'mar-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(resp => {
    const copia = resp.clone(); caches.open(CACHE).then(c => c.put(r, copia)).catch(() => {});
    return resp;
  }).catch(() => caches.match(r)));
});
