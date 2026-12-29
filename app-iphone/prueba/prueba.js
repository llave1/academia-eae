/* AUTOPRUEBA: solo entra en el armado de prueba (PRUEBA=1), nunca en la app que se manda a Apple. No usa cuentas de verdad: la sesion y el panel son de mentira. */
(function () {
  var N = window.EAE_NATIVO, C = window.Capacitor; if (!N || !C) return;
  var paso = +localStorage.getItem('zp') || 0, R = {}; try { R = JSON.parse(localStorage.getItem('zr')) || {}; } catch (e) {}
  var W = 'https://academia.elaprendizelectrico.com/', API = 'https://academia-eae-api.eae-aprendiz.workers.dev', w = function (t) { return new Promise(function (r) { setTimeout(r, t); }); };
  var errores = []; addEventListener('error', function (e) { if (e.message) errores.push(e.message.slice(0, 140)); }); addEventListener('unhandledrejection', function (e) { errores.push('promesa: ' + String(e.reason && e.reason.message || e.reason).slice(0, 140)); });
  function guarda() { localStorage.setItem('zr', JSON.stringify(R)); return C.Plugins.Filesystem.writeFile({ directory: 'DATA', path: 'prueba.json', data: JSON.stringify(R, null, 1), encoding: 'utf8' }).catch(function (e) { document.title = String(e); }); }
  function ve(n) { R['pantalla ' + n] = { titulo: (document.querySelector('.hub-title,#eaeGate h2,h1') || {}).textContent || '', ancho: document.documentElement.scrollWidth - innerWidth, fotosRotas: [].filter.call(document.images, function (i) { return i.complete && !i.naturalWidth && i.getClientRects().length; }).map(function (i) { return i.src.slice(-50); }).slice(0, 5), errores: errores.slice(0, 6) }; return guarda(); }
  async function p(n, f, t) { try { R[n] = await Promise.race([f(), w(t || 12000).then(function () { return 'SE TARDO'; })]); } catch (e) { R[n] = 'FALLA ' + String(e && e.message || e).slice(0, 160); } await guarda(); }
  function suena(u) { return new Promise(function (s) { var a = new Audio(u); a.muted = true; a.onloadedmetadata = function () { a.play().then(function () { setTimeout(function () { s('suena ' + a.duration.toFixed(1) + 's, va en ' + a.currentTime.toFixed(1) + ' desde ' + (a.currentSrc || a.src).slice(0, 46)); a.pause(); }, 1500); }, function (e) { s('carga ' + a.duration.toFixed(1) + 's, no arranca solo: ' + e.name); }); }; a.onerror = function () { s('FALLA ' + (a.error && a.error.code) + ' ' + a.src.slice(0, 70)); }; a.load(); }); }
  async function pruebas() {
    R.version = navigator.userAgent.slice(0, 120); R.origen = location.origin;
    await p('caches', async function () { var c = await caches.open('zz'); await c.put('/z', new Response('hola', { headers: { 'X-Tag': '1' } })); var m = await c.match('/z'); return (await m.text()) + ' tag ' + m.headers.get('X-Tag'); });
    await p('servidor', async function () { var r = await fetch(API + '/api/health'); return r.status + ' ' + (await r.text()).slice(0, 60); });
    await p('servidor con permiso', async function () { var r = await fetch(API + '/api/app', { headers: { Authorization: 'Bearer x' } }); return r.status; });
    await p('lina', async function () { localStorage.setItem('eaeIA', '1'); var r = await fetch('https://lina-ia.eae-aprendiz.workers.dev/cerebro', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer x' }, body: '{"q":"hola"}' }); localStorage.removeItem('eaeIA'); return r.status + ' ' + (await r.text()).slice(0, 80); });
    await p('voz de internet', function () { return suena('audio/emtv/c9c0767085.mp3'); });
    await p('guardar voz', async function () { var t = Date.now(), b = await N.baja('audio/emtv/c9c0767085.mp3'); return b + ' bytes en ' + (Date.now() - t) + ' ms'; }, 25000);
    await p('voz guardada', function () { return suena('audio/emtv/c9c0767085.mp3'); });
    await p('quitar voz', async function () { await N.quita('audio/emtv/c9c0767085.mp3'); return localStorage.getItem('eaeNatAudios'); });
    await p('video de introduccion', function () { return new Promise(function (s) { var v = document.createElement('video'); v.muted = true; v.src = 'audio/ivcine/queselec.mp4'; v.onloadedmetadata = function () { s(v.videoWidth + 'x' + v.videoHeight + ' ' + v.duration.toFixed(0) + 's'); }; v.onerror = function () { s('FALLA ' + (v.error && v.error.code)); }; v.load(); }); });
    await p('microfono y camara', async function () { return [!!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia), typeof MediaRecorder, 'reconocer voz ' + !!(window.SpeechRecognition || window.webkitSpeechRecognition)].join(' '); });
    await p('recordatorios', async function () { var a = await C.Plugins.LocalNotifications.checkPermissions(); return JSON.stringify(a) + ' ' + Notification.permission; });
    await p('letras', async function () { await document.fonts.ready; return [].map.call(document.fonts, function (f) { return f.family + ' ' + f.status; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(', '); });
    await p('compartir', async function () { return typeof navigator.share + ' ' + navigator.canShare({}); });
    await p('orientacion', async function () { return typeof DeviceOrientationEvent + ' pide permiso ' + (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission); });
  }
  var F = window.fetch;
  if (paso > 0) window.fetch = function (u, o) { var s = typeof u === 'string' ? u : u.url; if (/workers\.dev/.test(s)) return Promise.resolve(new Response(JSON.stringify(/api\/curso/.test(s) ? { ok: true, activo: 'emt', libre: false, fin: { elec: 1 }, hechos: { elec: 8, emt: 2 }, cambia: false, av: { elec: 100, emt: 45 }, prox: {}, cert: {}, mods: {}, bv: true, nombre: 'Ana Prueba' } : { ok: true }), { headers: { 'Content-Type': 'application/json' } })); return F.apply(window, arguments); };
  var V = ['', '', 'herr', 'logros', 'cuenta'];
  addEventListener('load', async function () {
    await w(9000); R.paso = paso;
    if (paso === 0) { await ve('entrada'); await pruebas(); localStorage.setItem('eaeBridge2_session', JSON.stringify({ token: 'a.b', role: 'student', uid: 'prueba', email: 'ana@example.com', name: 'Ana Prueba', keep: true })); localStorage.setItem('eaeAcademy1', '{"bv":1,"alias":"Ana Prueba","email":"ana@example.com"}'); }
    else await ve(['', 'cursos', 'herramientas', 'logros', 'cuenta'][paso]);
    if (paso < 4) { localStorage.setItem('zp', paso + 1); sessionStorage.setItem('eaeHubV', V[paso + 1] || ''); location.hash = '#hub'; location.reload(); return; }
    var i = document.createElement('iframe'); i.src = 'https://www.youtube-nocookie.com/embed/y_lnUvarUxx?rel=0'; i.style.cssText = 'position:fixed;left:0;right:0;top:120px;width:100%;height:240px;border:0;z-index:99999;background:#000'; document.body.appendChild(i); await w(9000); R['video de youtube'] = i.src.slice(0, 70); R.fin = 1; await guarda();
  });
})();
