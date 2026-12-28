// İnternetsiz işləmək üçün: fayllar (şifrəli halda) telefonda saxlanır. blok.json heç vaxt saxlanmır.
const V = "ih-9065ea33d103", F = ["./","kilid.js","app.js","s.bin","manifest.webmanifest","ikon.png","i/muzey-69.bin","i/muzey-70.bin","i/muzey-71.bin","i/muzey-72.bin","i/muzey-73.bin","i/muzey-74.bin","i/muzey-75.bin","i/muzey-76.bin","i/muzey-77.bin","i/muzey-78.bin","i/muzey-79.bin","i/muzey-80.bin","i/muzey-81.bin","i/muzey-82.bin","i/muzey-83.bin","i/muzey-84.bin","i/muzey-85.bin"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/blok.json')) return;
  e.respondWith(caches.open(V).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
