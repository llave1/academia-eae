/* Academia EAE: app instalable y modo sin señal.
   Páginas y código: primero internet (siempre la versión nueva), si no hay señal usa la copia guardada.
   Fotos, audios y fuentes: se guardan la primera vez que se usan y luego cargan al instante. */
const V = 'eae-v104';
const CARAS = 'eae-caras-1'; // fotos de Jesús y Lina: no se borran al actualizar (llevan ?v= cuando cambian)
const esCara = u => /\/fotos\/(j[st]_|lina3_|mano3_)/.test(u.pathname);
const BASE = ['./', 'index.html', 'claude-bridge.js', 'cursos/cursos.css', 'cursos/portada.js', 'cursos/idioma.js', 'cursos/permiso-ia.js', 'cursos/invitado.js', 'cursos/hub.js', 'cursos/lina-hub.js', 'cursos/tarjetas.js', 'manifest.json', 'icono-192.png', 'icono-512.png', 'icono-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== CARAS && k !== 'eae-curso' && k !== 'eae-modulos').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return; // el servidor de la academia y Google Fonts van directo
  const fresco = r.mode === 'navigate' || /\.(html|js|css|json)$/.test(u.pathname) || u.pathname.endsWith('/');
  if (fresco) {
    e.respondWith(fetch(u.href, { cache: 'no-cache', credentials: 'same-origin' }).then(res => {
      if (res.ok) { const c = res.clone(); caches.open(V).then(k => k.put(r, c)); }
      return res;
    }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return;
  }
  /* audios: el iPhone los pide por partes. Si el módulo está guardado, la parte sale del teléfono; si no, de internet */
  if (r.headers.has('range')) {
    e.respondWith(caches.match(u.href).then(async m => {
      const g = m && m.status === 200 && /bytes=(\d*)-(\d*)/.exec(r.headers.get('range') || '');
      if (!g) return fetch(r);
      const b = await m.arrayBuffer(), n = b.byteLength, a = g[1] === '' ? Math.max(0, n - +g[2]) : +g[1], z = g[1] === '' || g[2] === '' ? n - 1 : Math.min(+g[2], n - 1);
      if (a >= n) return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + n } });
      return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': m.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': 'bytes ' + a + '-' + z + '/' + n, 'Content-Length': String(z - a + 1), 'Accept-Ranges': 'bytes' } });
    }));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => {
    if (res.status === 200) { const c = res.clone(); caches.open(esCara(u) ? CARAS : V).then(k => k.put(r, c)); }
    return res;
  })));
});

/* Avisos al teléfono (Web Push): llegan aunque la app esté cerrada o la pantalla apagada. */
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data ? e.data.text() : '' }; }
  const title = d.title || 'Academia EAE';
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || '', icon: 'icono-192.png', badge: 'icono-192.png', tag: d.tag || 'eae',
    data: { url: d.url || './#clases' }, renotify: true
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || './#clases', self.registration.scope).href;
  const hash = new URL(target).hash;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const adm = new URL(target).pathname.startsWith('/admin/');
    list.sort((a, b) => (new URL(b.url).pathname.startsWith('/admin/') === adm) - (new URL(a.url).pathname.startsWith('/admin/') === adm));
    for (const c of list) {
      if (new URL(c.url).origin === self.location.origin && new URL(c.url).pathname.startsWith('/admin/') === adm && 'focus' in c) {
        return c.focus().then(w => { const cl = w || c; if (hash && 'navigate' in cl) return cl.navigate(target).catch(() => cl); return cl; });
      }
    }
    return self.clients.openWindow(target);
  }));
});
