/* Copie hors ligne de l'appli Terrain : version en ligne d'abord, la copie si pas de réseau. Les appels au script ne passent pas par ici. */
var CACHE = 'terrain-v1';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(function (r) {
    var c = r.clone(); caches.open(CACHE).then(function (k) { k.put(e.request, c); }); return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); }));
});
