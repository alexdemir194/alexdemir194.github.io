const C = 'fit2-bd9162e408', FILES = ["./", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.json", "photos/ex-sprite.jpg", "support.js"];
addEventListener('install', (e) => e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith(C.split('-')[0] + '-') && x !== C).map((x) => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', (e) => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = u.pathname.endsWith('/index.html') ? './' : e.request; e.respondWith(caches.open(C).then((c) => c.match(key, { ignoreSearch: true })).then((r) => r || fetch(e.request))); });
