// ChronoBlast v10 service worker. Scope-relative cache keys support project pages.
const CACHE_NAME = 'chronoblast-v10';
const APP = './ChronoBlast_V10.html';
const SHELL = ['./', APP, './sw.js'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('chronoblast-') && k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const url = new URL(req.url);
  const shellRequest = SHELL.some(path => new URL(path, self.registration.scope).pathname === url.pathname);
  if (!shellRequest) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const fresh = await fetch(req);
      if (fresh.ok) await cache.put(req, fresh.clone());
      return fresh;
    } catch (_) {
      return (await cache.match(req)) || (await cache.match(new URL(APP, self.registration.scope).href)) || Response.error();
    }
  })());
});
self.addEventListener('message', event => { if (event.data === 'skipWaiting') self.skipWaiting(); });
