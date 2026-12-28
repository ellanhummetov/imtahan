// İnternetsiz işləmək üçün: fayllar (şifrəli halda) telefonda saxlanır. blok.json heç vaxt saxlanmır.
const V = "ih-96d4d7cc47c5", F = ["./","kilid.js","app.js","s.bin","sekil.bin","manifest.webmanifest","ikon.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/blok.json')) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
