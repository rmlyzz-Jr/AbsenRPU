// Service worker: cache aset statis; data (Apps Script) selalu dari jaringan.
const CACHE = 'absen-v1';          // naikkan (v2, v3 ...) setiap index.html diubah
const ASET = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASET); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(function (r) {
      const salinan = r.clone();
      caches.open(CACHE).then(function (c) { c.put(e.request, salinan); });
      return r;
    }).catch(function () { return caches.match(e.request); })
  );
});
