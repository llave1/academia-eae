/* Academia EAE: app instalable y modo sin señal.
   Páginas y código: primero internet (siempre la versión nueva), si no hay señal usa la copia guardada.
   Fotos, audios y fuentes: se guardan la primera vez que se usan y luego cargan al instante. */
const V = 'eae-v1';
const BASE = ['./', 'index.html', 'claude-bridge.js', 'manifest.json', 'icono-192.png', 'icono-512.png', 'icono-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return; // el servidor de la academia y Google Fonts van directo
  const fresco = r.mode === 'navigate' || /\.(html|js|json)$/.test(u.pathname) || u.pathname.endsWith('/');
  if (fresco) {
    e.respondWith(fetch(r).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(V).then(k => k.put(r, c)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return;
  }
  if (r.headers.has('range')) return; // audios por partes: directo
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.status === 200) { const c = res.clone(); caches.open(V).then(k => k.put(r, c)); }
    return res;
  })));
});
