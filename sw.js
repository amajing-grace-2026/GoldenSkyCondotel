const CACHE = 'golden-sky-hotel-v24b520c1d2';
const BERKAS = ["./","assets/index-CCXA5HQU.js","assets/index-DYUPt6Kn.css","assets/limelight-latin-400-normal-TyVNdGFU.woff2","assets/pesan-BKmuhaKk.css","assets/pesan-DypBRNWy.js","assets/plus-jakarta-sans-extra-wght-normal-BRlk4pgH.woff2","assets/plus-jakarta-sans-latin-ext-wght-normal-lDTdmkD6.woff2","assets/plus-jakarta-sans-latin-wght-normal-CR8a237g.woff2","assets/tanya-DDDCBk80.js","assets/tanya-DVkaJBNx.css","hotel.json","ikon/ikon-192.png","ikon/ikon-512.png","ikon/ikon-maskable-512.png","index.html","kamar/deluxe.jpg","kamar/gedung.jpg","kamar/studio.jpg","kamar/suite.jpg","manifest.webmanifest","pesan.html"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(BERKAS.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
// Cache Storage dipakai bersama semua app di domain yang sama: hanya hapus cache milik game ini.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^golden-sky-hotel-v/.test(n) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const nav = r.mode === 'navigate', kunci = nav ? (u.pathname.endsWith('/pesan.html') ? './pesan.html' : './') : r;
  const simpan = q => { if (q.ok) { const s = q.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(kunci, s))); } return q; };
  if (nav || /(hotel|mitra\/[^/]+)\.json$/.test(u.pathname)) e.respondWith(fetch(r).then(simpan).catch(() => caches.match(kunci, { cacheName: CACHE, ignoreVary: true }).then(q => q || Response.error())));
  else e.respondWith(caches.match(r, { cacheName: CACHE, ignoreVary: true }).then(q => q || fetch(r).then(simpan)));
});
