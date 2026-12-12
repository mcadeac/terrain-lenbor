/* Appli Terrain : ouverture instantanée. Les fichiers de l'appli sont servis tout de suite depuis la copie du téléphone,
 * puis mis à jour en arrière-plan (la nouvelle version s'affiche à l'ouverture suivante). Les appels au script ne passent pas par ici. */
var CACHE = 'terrain-v2';
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (k) { return k.addAll(['./', 'index.html', 'config.js', 'manifest.webmanifest', 'logo.png', 'icon-192.png']).catch(function () {}); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (L) { return Promise.all(L.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url), polices = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== 'GET' || (u.origin !== self.location.origin && !polices)) return;
  e.respondWith(caches.open(CACHE).then(function (k) {
    return k.match(e.request, { ignoreSearch: !polices }).then(function (copie) {
      var frais = fetch(e.request, polices ? {} : { cache: 'no-cache' }).then(function (r) { if (r && (r.ok || r.type === 'opaque')) k.put(e.request, r.clone()); return r; });
      if (copie) { e.waitUntil(frais.catch(function () {})); return copie; }
      return frais;
    });
  }));
});
