const V = 'mac-966ea1955ce2';
const PRE = ["css/stile.css?v=b9ea2dc2", "font/caveat-600-normal.woff2", "font/cormorant-garamond-500-italic.woff2", "font/cormorant-garamond-500-normal.woff2", "font/cormorant-garamond-700-italic.woff2", "font/cormorant-garamond-700-normal.woff2", "font/lora-400-italic.woff2", "font/lora-400-normal.woff2", "font/lora-600-normal.woff2", "font/special-elite-400-normal.woff2", "img/apple-touch-icon.png", "img/biglietto.jpg", "img/favicon-32.png", "img/icon-192.png", "img/icon-512.png", "index.html", "lingue/en.json", "lingue/es.json", "js/app.js?v=9c089413", "manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(PRE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('mac-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r.url, { cache: 'no-cache' }).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(ch => ch.put('index.html', c)); } return x; }).catch(() => caches.match('index.html')));
    return;
  }
  if (u.pathname.includes('/dati/')) {
    e.respondWith(caches.open(V).then(async ch => {
      const hit = await ch.match(r);
      const rete = fetch(r).then(x => { if (x.ok) ch.put(r, x.clone()); return x; }).catch(() => null);
      return hit || (await rete) || Response.error();
    }));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(ch => ch.put(r, c)); } return x; })));
});
