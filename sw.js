const CACHE = 'golden-sky-hotel-v6f082cf1ef';
const BERKAS = ["./","assets/index-Chbnb11K.css","assets/index-DMlbkdSo.js","assets/limelight-latin-400-normal-TyVNdGFU.woff2","assets/plus-jakarta-sans-extra-wght-normal-BRlk4pgH.woff2","assets/plus-jakarta-sans-latin-ext-wght-normal-lDTdmkD6.woff2","assets/plus-jakarta-sans-latin-wght-normal-CR8a237g.woff2","hotel.json","ikon/ikon-192.png","ikon/ikon-512.png","ikon/ikon-maskable-512.png","index.html","manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(BERKAS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
// Cache Storage dipakai bersama semua app di domain yang sama: hanya hapus cache milik game ini.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^golden-sky-hotel-v/.test(n) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const simpan = q => { if (q.ok) { const s = q.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(r.mode === 'navigate' ? './' : r, s))); } return q; };
  if (r.mode === 'navigate' || /(hotel|mitra\/[^/]+)\.json$/.test(u.pathname)) e.respondWith(fetch(r).then(simpan).catch(() => caches.match(r.mode === 'navigate' ? './' : r, { cacheName: CACHE }).then(q => q || Response.error())));
  else e.respondWith(caches.match(r, { cacheName: CACHE }).then(q => q || fetch(r).then(simpan)));
});
