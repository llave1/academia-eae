/* El Aprendiz Eléctrico Academy — Hub Ultra-Limpio de 6 Cursos + BETA Gate (Solo Instructor) + Motor Curso 1 */
(function () {
  'use strict';

  var API = 'https://academia-eae-api.eae-aprendiz.workers.dev';
  var SK = 'eaeBridge2_session';
  var CK = 'eae-curso';
  var CU = '/__curso__';
  var BOLT_SVG = '<svg class="bolt" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#facc15"/><path d="M18 4 8 18h7l-2 10 11-15h-7z" fill="#0f172a"/></svg>';

  function getSession() {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(SK)); } catch (e) {}
    if (s && s.keep === false) {
      var al = null;
      try { al = sessionStorage.getItem('eaeAlive'); } catch (e) {}
      if (!al) s = null;
    }
    return (s && s.token) ? s : null;
  }

  /* BETA Gate: SOLO el instructor (Jesús) autenticado con role === 'instructor' puede abrir Cursos 2-6 */
  function isInstructor() {
    var s = getSession();
    return !!(s && s.role === 'instructor' && s.token);
  }

  function userKey() {
    var s = getSession();
    return (s && s.uid) ? String(s.uid) : 'guest';
  }

  function lsGet(k, def) {
    try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtBold(text) {
    return esc(text).replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  }

  function getProg(courseId) {
    var key = 'eae_prog2_' + courseId + '_' + userKey();
    var p = lsGet(key, { doneSteps: {}, quizScores: {}, examBest: null });
    if (!p.doneSteps || typeof p.doneSteps !== 'object') p.doneSteps = {};
    if (!p.quizScores || typeof p.quizScores !== 'object') p.quizScores = {};
    return p;
  }
  function saveProg(courseId, p) {
    lsSet('eae_prog2_' + courseId + '_' + userKey(), p);
  }
  function getCoursePct(courseId, totalMods) {
    var p = getProg(courseId);
    var doneCount = 0;
    for (var i = 1; i <= totalMods; i++) {
      if (p.quizScores['m' + i] >= 80 || p.doneSteps['m' + i + '_done']) doneCount++;
    }
    return Math.min(100, Math.round((doneCount / totalMods) * 100));
  }
  function getCourse1Pct() {
    var p = lsGet('eaeAcademy1', null);
    if (!p || typeof p !== 'object') return 0;
    var done = Array.isArray(p.done) ? p.done.length : (p.done ? Object.keys(p.done).length : 0);
    var g = Number(localStorage.getItem('eaeC1Pct')) || 0; /* el mismo numero que muestra el curso */
    var m = Array.isArray(p.done) ? done : (p.done ? Object.keys(p.done).filter(function (k) { return k !== 'videos' && p.done[k]; }).length : 0);
    return Math.min(100, Math.max(g, Math.round((m / 8) * 100)));
  }

  function mountZoomLightbox(innerHtml, caption, isSvg) {
    var old = document.getElementById('eaeLightbox');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'eaeLightbox';
    ov.className = 'eae-lightbox';
    var zoom = 1;
    ov.innerHTML =
      '<div class="eae-lb-tools">' +
      '<button type="button" class="eae-lb-z" data-z="dec" aria-label="Alejar">−</button>' +
      '<button type="button" class="eae-lb-z on" data-z="1">1×</button>' +
      '<button type="button" class="eae-lb-z" data-z="2">2×</button>' +
      '<button type="button" class="eae-lb-z" data-z="3">3×</button>' +
      '<button type="button" class="eae-lb-z" data-z="inc" aria-label="Acercar">+</button>' +
      '<button type="button" class="btn-pri" id="eaeLbClose" style="margin-left:auto">✕ Cerrar</button>' +
      '</div>' +
      '<div class="eae-lb-stage" id="eaeLbStage"><div class="eae-lb-inner' + (isSvg ? ' is-svg' : '') + '" id="eaeLbInner">' + innerHtml + '</div></div>' +
      '<div class="eae-lightbox-bar"><span>' + esc(caption || '') + ' · ↔ Desliza con el dedo al hacer zoom</span></div>';
    function applyZoom(z) {
      zoom = Math.max(1, Math.min(4, Math.round(z * 10) / 10));
      var inn = ov.querySelector('#eaeLbInner');
      if (inn) {
        inn.style.width = (zoom * 100) + '%';
        inn.style.minWidth = zoom > 1 ? Math.round(zoom * 360) + 'px' : '';
      }
      ov.querySelectorAll('.eae-lb-z').forEach(function (b) {
        var v = b.getAttribute('data-z');
        b.classList.toggle('on', Number(v) === zoom);
      });
    }
    ov.querySelectorAll('.eae-lb-z').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        var v = b.getAttribute('data-z');
        if (v === 'dec') applyZoom(zoom - 0.5);
        else if (v === 'inc') applyZoom(zoom + 0.5);
        else applyZoom(Number(v));
      });
    });
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.id === 'eaeLbClose') ov.remove();
    });
    document.body.appendChild(ov);
    applyZoom(1);
  }

  function openLightbox(src, caption) {
    mountZoomLightbox('<img src="' + esc(src) + '" alt="' + esc(caption || 'Plano') + '">', caption, false);
  }

  function openSvgLightbox(svgHtml, caption) {
    mountZoomLightbox('<div class="eae-lb-svg">' + svgHtml + '</div>', caption, true);
  }

  function showBetaNotice(courseTitle) {
    var old = document.getElementById('eaeBetaModal');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'eaeBetaModal';
    ov.className = 'eae-lightbox';
    ov.innerHTML =
      '<div class="short-card" style="max-width:360px;width:92%;text-align:center">' +
      '<div style="font-size:38px;margin-bottom:6px">🔒</div>' +
      '<h2 style="font-size:24px;margin-bottom:8px">' + esc(courseTitle || 'Curso en BETA') + '</h2>' +
      '<p style="margin:0 0 14px;color:#334155"><b>Curso en versión BETA — disponible próximamente.</b><br>Mientras tanto, sigue con Electricidad básica o Doblado de EMT.</p>' +
      '<button type="button" class="btn-pri" id="eaeBetaOk" style="width:100%">Entendido</button>' +
      '</div>';
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.id === 'eaeBetaOk') ov.remove();
    });
    document.body.appendChild(ov);
  }

  function borrarCursoCache() {
    try { if (window.caches) caches.delete(CK); } catch (e) {}
  }

  function injectCourse1BackButton(html) {
    var noSplash = '<style id="eaeNoDupSplash">#splash,.splash,#splashScreen,.splash-screen,[id*="splash" i],[class*="splash" i]{display:none!important;opacity:0!important;visibility:hidden!important;pointer-events:none!important;}</style>';
    var snippet =
      '<style>#eaeHubBackC1[hidden]{display:none!important}#eaeHubBackC1{position:fixed;bottom:78px;right:12px;z-index:99999;background:#facc15;color:#0f172a;border:2px solid #0f172a;border-radius:999px;padding:8px 14px;font:800 13px Montserrat,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(15,23,42,.35)}body.lina-open #eaeHubBackC1,#linabox:not([hidden]) ~ #eaeHubBackC1{display:none!important}</style>' +
      '<script>(function(){function v(){var b=document.getElementById("eaeHubBackC1");if(b)b.hidden=!/^(#?|#inicio)$/.test(location.hash)}addEventListener("hashchange",v);addEventListener("load",v);setTimeout(v,0);function q(){var b=document.getElementById("eaeHubBackC1"),r=document.getElementById("ruta");if(b&&r&&b.nextElementSibling!==r){b.style.cssText="position:static;display:inline-block;margin:20px 0 0;padding:10px 16px;box-shadow:none;border:0;font-size:15px";r.parentNode.insertBefore(b,r)}}addEventListener("load",q);setTimeout(q,300)})()<\/script>' +
      '<button id="eaeHubBackC1" type="button" onclick="location.href=location.pathname+\'#hub\';location.reload();">‹ Cursos</button>';
    /* la portada del curso se queda puesta hasta que el curso termina de armarse: nada de pantalla en blanco */
    var tm = document.documentElement.dataset.theme === 'dark', cg = document.querySelector('.hub-carga-in');
    var tapa = '<div id="eaeTapa" style="position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;padding:20px 16px;box-sizing:border-box;background:' + (tm ? '#0b1220' : '#f8fafc') + '"><style>#eaeTapa img{display:block;width:100%;height:auto;border-radius:20px}#eaeTapa h1{margin:18px 0 0;font:400 27px/1.2 Anton,Montserrat,sans-serif;color:' + (tm ? '#f1f5f9' : '#0f172a') + '}#eaeTapa p{margin:6px 0 16px;font:600 16px Montserrat,sans-serif;color:' + (tm ? '#b6c2d4' : '#475569') + '}#eaeTapa span{display:block;height:8px;border-radius:8px;background:' + (tm ? '#2c3d5e' : '#e2e8f0') + ';overflow:hidden}#eaeTapa i{display:block;width:70%;height:100%;border-radius:8px;background:#facc15}#eaeTapa button{visibility:hidden;min-height:48px;margin-top:14px}</style><div style="width:100%;max-width:420px;text-align:center">' + (cg ? cg.innerHTML : '') + '</div></div>' +
      '<script>(function(){var t=Date.now(),k=setInterval(function(){var v=document.querySelector(".view.on"),l=document.querySelector("#ptb .ptc-go")||(v&&v.id!=="v-inicio");if(l||Date.now()-t>9000){clearInterval(k);var e=document.getElementById("eaeTapa");if(e)e.remove()}},50)})()<\/script>';
    var out = html.replace(/<body([^>]*)>/i, function (m) { return m + tapa; });
    if (out.indexOf('</head>') !== -1) out = out.replace('</head>', noSplash + '</head>');
    else out = noSplash + out;
    return out.indexOf('</body>') !== -1 ? out.replace('</body>', snippet + '</body>') : (out + snippet);
  }

  function launchBridgeLogin() {
    document.documentElement.dataset.theme = 'light'; document.documentElement.style.colorScheme = 'light';
    var root = document.getElementById('eaeHubRoot');
    if (root) root.style.display = 'none';
    var pub = document.getElementById('eaePub');
    if (pub) pub.style.display = '';
    if (!document.getElementById('eaeBridgeBackBar')) {
      var bar = document.createElement('div');
      bar.id = 'eaeBridgeBackBar';
      bar.innerHTML = '<button type="button" id="eaeBackFromLogin">‹ Cursos</button>';
      document.body.appendChild(bar);
      document.getElementById('eaeBackFromLogin').onclick = function () {
        location.hash = '#hub';
        location.reload();
      };
    }
    if (!window.__eaeBridgeLoaded) {
      window.__eaeBridgeLoaded = true;
      borrarCursoCache();
      var b = document.createElement('script');
      b.src = 'claude-bridge.js?v=58';
      document.body.appendChild(b);
    }
  }

  /* el curso anterior (completo) se retiro el 27-12-2026 · 'elec' = Electricidad basica · 'emt' = Doblado de EMT. Sin decir nada, sigue en el que estaba */
  /* mientras baja el curso se ve su portada, no una pantalla vacía */
  function cargaCurso(k, id, pagina) {
    var T = { elec: 'Electricidad Básica', emt: 'Doblado de Tubo EMT', planos: 'Lectura de Planos Residenciales', ind: 'Planos Comerciales e Industriales' };
    return '<div class="hub-carga"><div class="hub-carga-in">' + (pagina ? '<h1>' + pagina + '</h1>' : T[k] ? '<img src="fotos/portada-' + k + '-640.webp' + (k === 'emt' ? '?v=6' : '') + '" width="1280" height="720" alt=""><h1>' + T[k] + '</h1>' : '') + '<p id="' + id + '" role="status">' + (pagina ? 'Abriendo…' : 'Abriendo tu curso…') + '</p><span class="hub-carga-b" aria-hidden="true"><i></i></span><button type="button" onclick="window.EAE_HUB.goHub()">‹ Mis cursos</button></div></div>';
  }
  function openCourse1(curso, pagina, prueba) {
    if (pagina !== 'Tu bienvenida') { try { sessionStorage.removeItem('eaeBienv'); } catch (e) {} }
    try { if (typeof curso === 'string') { if (curso) sessionStorage.setItem('eaeCurso', curso); else sessionStorage.removeItem('eaeCurso'); if (prueba) sessionStorage.setItem('eaePrueba', prueba); else sessionStorage.removeItem('eaePrueba'); } } catch (e) {}
    var s = getSession();
    if (!s || !s.token) { launchBridgeLogin(); return; }
    try { sessionStorage.setItem('eaeEnC1', '1'); } catch (e) {}
    var root = document.getElementById('eaeHubRoot');
    if (root) {
      root.innerHTML = cargaCurso(curso || (function () { try { return sessionStorage.getItem('eaeCurso'); } catch (e) { return ''; } })(), 'eaeC1LoadT', pagina); temaHub();
    }
    function mostrar(h) { var o = injectCourse1BackButton(h); document.open(); document.write(o); document.close(); }
    function guardado() { return window.caches ? caches.open(CK).then(function (c) { return c.match(CU); }) : Promise.resolve(null); }
    guardado().catch(function () { return null; }).then(function (m) {
      var tag = m && m.headers.get('X-Tag');
      var hd = { Authorization: 'Bearer ' + s.token };
      if (tag) hd['If-None-Match'] = tag;
      return fetch(API + '/api/app', { headers: hd, cache: 'no-store' }).then(function (r) {
        if (r.status === 401 || r.status === 403) { sesionVencida(); return; }
        if (r.status === 304 && m) return m.text().then(mostrar);
        if (!r.ok) throw new Error('http ' + r.status);
        var et = r.headers.get('ETag') || '';
        return r.text().then(function (h) {
          try { if (window.caches) caches.open(CK).then(function (c) { return c.put(CU, new Response(h, { headers: { 'Content-Type': 'text/html', 'X-Tag': et } })); }); } catch (e) {}
          mostrar(h);
        });
      }).catch(function () {
        if (m) return m.text().then(mostrar);
        var t = document.getElementById('eaeC1LoadT');
        if (t) t.textContent = 'Sin conexión. Revisa tu internet.';
      });
    });
  }

  /* un curso a la vez: el servidor dice cuál está activo, cuáles terminó y si todavía puede cambiar */
  function leeCurso1() { var s = getSession(), e = lsGet('eaeCurso1', null); return s && e && e.uid === (s.uid || '') ? e : {}; }
  function guardaCurso1(e) { var s = getSession(); if (e && e.ok && s) { e.uid = s.uid || ''; try { localStorage.setItem('eaeCurso1', JSON.stringify(e)); } catch (x) {} } return e; }
  function llamaCurso1(op) { var s = getSession(); if (!s || !s.token) return Promise.resolve(null); op = op || {}; op.cache = 'no-store'; op.headers = { Authorization: 'Bearer ' + s.token, 'Content-Type': 'application/json' }; return fetch(API + '/api/curso', op).then(function (r) { if (r.status === 401) { sesionVencida(); return null; } return r.json(); }).catch(function () { return null; }); }
  /* al abrir: la sesion se renueva sola y queda con copia en la galleta del sitio (el iPhone borra lo demas a los 7 dias) */
  function respaldoSesion(a) {
    try { if (a === 'sale') localStorage.setItem('eaeSalio', '1'); if (!/elaprendizelectrico\.com$/.test(location.hostname) && !window.__pruebaSesion) return; var s = getSession(); if (a === 'guarda' && (!s || !s.uid || s.role !== 'student' || s.keep === false)) return; var c = []; try { c = JSON.parse(localStorage.getItem('eaeCorreos') || '[]'); } catch (e) {} if (s && s.email && c.indexOf(s.email) < 0) { c.unshift(s.email); localStorage.setItem('eaeCorreos', JSON.stringify(c.slice(0, 5))); }
      fetch('/sesion', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a: a, s: a === 'guarda' ? s : undefined, c: c.slice(0, 5) }) }).catch(function () {}); } catch (e) {}
  }
  setTimeout(function () { var s = getSession(); if (!s || s.role !== 'student') return; fetch(API + '/api/me', { cache: 'no-store', headers: { Authorization: 'Bearer ' + s.token } }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { var n = getSession(); if (!j || !j.ok || !n || n.token !== s.token) return; if (j.token) { n.token = j.token; localStorage.setItem(SK, JSON.stringify(n)); } respaldoSesion('guarda'); }).catch(function () {}); try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {} }, 1500);
  /* la sesion ya no sirve (vencio, cambio de contraseña o acceso cerrado): se dice y se pide entrar otra vez */
  function sesionVencida() {
    var s = getSession(); if (!s) return; try { if (s.role !== 'instructor') sessionStorage.setItem('eaeVencio', s.email || ''); localStorage.removeItem(SK); } catch (e) {}
    borrarCursoCache(); launchBridgeLogin();
  }
  /* alumno nuevo: la bienvenida sale sola al abrir la academia, una sola vez, despues del aviso de agregar a inicio */
  function bienvenida(e) {
    if (e.bv !== false || isInstructor()) return false; var P = lsGet('eaeAcademy1', {}) || {}, n = 0;
    try { if (P.bv || localStorage.getItem('eaeAcademy1_bienv')) return false; n = +sessionStorage.getItem('eaeBienvN') || 0; } catch (x) { return false; }
    if (n >= 2) return false;
    if (document.getElementById('eaeInstPaso')) { setTimeout(function () { if (document.querySelector('.cat')) bienvenida(e); }, 700); return false; }
    if (!document.querySelector('.cat')) return false;
    try { sessionStorage.setItem('eaeBienvN', String(n + 1)); sessionStorage.setItem('eaeBienv', '1'); sessionStorage.removeItem('eaeFuera'); history.replaceState(null, '', '#inicio'); } catch (x) {}
    openCourse1('elec', 'Tu bienvenida'); return true;
  }
  /* el instructor puede ver todo como lo ve un alumno */
  function comoAlumno() { try { return localStorage.getItem('eaeAsStu') === '1'; } catch (e) { return false; } }
  function traeCurso1() { window.__c1ok = 1; llamaCurso1().then(function (e) { if (!e || !e.ok) return; if (bienvenida(e)) return; var a = JSON.stringify(leeCurso1()); guardaCurso1(e); if (JSON.stringify(leeCurso1()) !== a && document.querySelector('.cat')) renderHub(); }); setTimeout(function () { window.__c1ok = 0; }, 4000); }
  function pideCurso1(k) { return llamaCurso1({ method: 'POST', body: JSON.stringify({ curso: k }) }).then(function (e) { return e && e.activo !== undefined ? (guardaCurso1(Object.assign({}, e, { ok: true })), e) : e; }); }
  function marcaFoco() { document.querySelectorAll('[data-foco]').forEach(function (e) { e.removeAttribute('data-foco'); }); var a = document.activeElement; if (a && a.setAttribute && a !== document.body) a.setAttribute('data-foco', ''); }
  function escCierra(o) { var de = document.querySelector('[data-foco]'); function f(e) { if (!o.isConnected) { document.removeEventListener('keydown', f); return; } if (e.key === 'Escape') { o.remove(); document.removeEventListener('keydown', f); if (de) de.focus(); } } document.addEventListener('keydown', f); }
  function avisoCurso(t, x, si, f, no) {
    var o = document.getElementById('eaeCxAviso'); if (o) o.remove(); marcaFoco(); o = document.createElement('div'); o.id = 'eaeCxAviso'; o.className = 'cx-av'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true');
    o.innerHTML = '<div><h2>' + t + '</h2><p>' + x + '</p><button type="button" class="si">' + si + '</button><button type="button" class="no">' + no + '</button></div>';
    o.addEventListener('click', function (e) { if (e.target === o || e.target.className === 'no') o.remove(); else if (e.target.className === 'si') { e.target.disabled = true; o.remove(); f(); } });
    document.body.appendChild(o); o.querySelector('.si').focus({ preventScroll: true }); escCierra(o);
  }

  /* === modo dia o noche: el mismo horario del sol y la misma eleccion que usan los cursos === */
  function temaSol(d){d=d||new Date();let z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}
   const C={'America/New_York':[35.2,-80.8],'America/Detroit':[42.3,-83],'America/Indiana':[39.8,-86.2],'America/Kentucky':[38.2,-85.8],'America/Chicago':[32.8,-96.8],'America/Denver':[39.7,-105],'America/Boise':[43.6,-116.2],'America/Phoenix':[33.4,-112],'America/Los_Angeles':[34,-118.2],'America/Anchorage':[61.2,-149.9],'Pacific/Honolulu':[21.3,-157.9],'America/Puerto_Rico':[18.4,-66.1]};
   const k=Object.keys(C).find(x=>z.indexOf(x)===0);const off=d.getTimezoneOffset();const [la,lo]=k?C[k]:[35,-(off/60-(d.getMonth()>2&&d.getMonth()<10?1:0))*15];
   const r=Math.PI/180,n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5),g=2*Math.PI/365*(n-1);
   const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
   const de=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
   const c=Math.cos(90.833*r)/(Math.cos(la*r)*Math.cos(de))-Math.tan(la*r)*Math.tan(de);const ha=Math.acos(Math.max(-1,Math.min(1,c)))/r;
   return [(720-4*(lo+ha)-eq-off)/60,(720-4*(lo-ha)-eq-off)/60]}
  function temaDia(d){d=d||new Date();const h=d.getHours()+d.getMinutes()/60;let s;try{s=temaSol(d)}catch(e){s=[7,18]}if(!(s[0]>0&&s[1]<24))s=[7,18];return h>=s[0]&&h<s[1]}
  function temaAuto(){return temaDia()?'light':'dark'}
  function temaSlot(){const d=new Date(),dia=temaDia(d);if(!dia&&d.getHours()<12)d.setDate(d.getDate()-1);return d.toDateString()+(dia?'d':'n')}
  function temaGuard(){let t=null;try{t=localStorage.getItem('eaeTema')}catch(e){}if(!t||t==='auto')return temaAuto();const p=t.split('|');return p[1]!==temaSlot()?temaAuto():p[0]}
  function temaHub() { var r = document.documentElement, t = document.querySelector('.cat,.hub-carga') ? temaGuard() : 'light'; if (r.dataset.theme !== t) { r.dataset.theme = t; r.style.colorScheme = t; } var b = document.getElementById('hubTema'); if (b) { b.textContent = t === 'dark' ? '🌙' : '☀️'; b.setAttribute('aria-label', t === 'dark' ? 'Cambiar a modo día' : 'Cambiar a modo noche'); } }
  setInterval(function () { if (document.querySelector('.cat')) temaHub(); }, 60000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && document.querySelector('.cat')) temaHub(); });

  /* === HUB ULTRA-LIMPIO DE 6 CURSOS === */
  function renderHub() {
    try { var hv = sessionStorage.getItem('eaeHubV'); window.__hubV = /^(logros|herr|cuenta)$/.test(hv) ? hv : ''; } catch (e) {}
    window.EAE_LINA_CTX = { curso: 'hub', loc: 'Mis cursos', pageTitle: '', pageText: '' };
    var root = document.getElementById('eaeHubRoot');
    if (!root) return;
    root.style.display = '';
    root.className = 'hub-mode';
    var pub = document.getElementById('eaePub');
    if (pub) pub.style.display = 'none';

    var s = getSession();
    var jefe = isInstructor(), admin = jefe && !comoAlumno();
    var p1 = getCourse1Pct();
    var p2 = 0; try { p2 = +localStorage.getItem('eaePlanosPct') || 0; } catch (e) {}
    var p3 = 0; try { p3 = +localStorage.getItem('eaePlanosIndPct') || 0; } catch (e) {}
    var p4 = getCoursePct('datacenters', 7);
    var p5 = getCoursePct('foreman', 8);
    var p6 = getCoursePct('licencia_usa', 6);

    p2 = (function () { try { return Math.max(0, Math.min(100, Number(localStorage.getItem('eaePlanosPct')) || 0)); } catch (e) { return 0; } })();
    var pl = function (k) { try { return Math.max(0, Math.min(100, Number(localStorage.getItem(k)) || 0)); } catch (e) { return 0; } };
    var courses = [
      { id: 'c1a', title: 'Electricidad Básica', desc: 'Domina los fundamentos de la electricidad, aprende a utilizar herramientas e identifica los componentes de una instalación eléctrica.', sub: '8 módulos', pct: pl('eaeElecPct'), action: 'openElec', beta: false, color: '#facc15', ico: 'M27 8 14 27h9l-3 14 15-20h-9l3-13z' },
      { id: 'c1b', title: 'Doblado de Tubo EMT', desc: 'Aprende a medir, calcular y realizar dobleces de tubería EMT mediante lecciones prácticas, simuladores interactivos y calculadoras.', sub: '5 módulos', pct: pl('eaeEmtPct'), action: 'openEmt', beta: false, color: '#fb923c', ico: 'M10 40h12a10 10 0 0 0 10-10V8M10 34h12a4 4 0 0 0 4-4V8M26 8h6' },
      { id: 'c2', title: 'Lectura de Planos Residenciales', desc: 'Aprende a interpretar planos eléctricos residenciales, identificar símbolos y comprender la distribución de circuitos, iluminación y receptacles.', sub: '7 módulos', pct: p2, action: 'planos-residenciales', beta: false, color: '#38bdf8', ico: 'M8 22 24 9l16 13M12 20v19h24V20M20 39V28h8v11' },
      { id: 'c3', title: 'Planos Comerciales e Industriales', desc: 'Power plan, one-line, fire alarm y control industrial.', sub: '8 módulos', pct: p3, action: 'planos-industriales', beta: true, color: '#8b5cf6', ico: 'M8 40V20l10 7v-7l10 7V9h12v31zM14 33h4M23 33h4M32 33h4' },
      { id: 'c4', title: 'Data Centers', desc: 'Del utility al rack: UPS, PDU, busway y cooling.', sub: '7 módulos', pct: p4, action: 'datacenters', beta: true, color: '#2563eb', ico: 'M12 8h24v9H12zM12 20h24v9H12zM12 32h24v9H12zM17 12.500h.1M17 24.500h.1M17 36.500h.1M24 12.500h8M24 24.500h8M24 36.500h8' },
      { id: 'c5', title: 'Electrical Foreman', desc: 'Dirige cuadrillas, planea la obra y habla con el cliente.', sub: '8 módulos', pct: p5, action: 'foreman', beta: true, color: '#fb923c', ico: 'M9 31h30M12 31v-4a12 12 0 0 1 24 0v4M20 16v8M28 16v8M12 37h24' },
      { id: 'c6', title: 'Preparación para la Licencia', desc: 'Práctica del NEC para el examen de tu estado.', sub: '6 módulos', pct: p6, action: 'licencia-usa', beta: true, color: '#4ade80', ico: 'M10 9h28v22H10zM16 16h16M16 22h10M29 31v10l4-3 4 3V31' }
    ];
    /* [avance de la cuenta] en un telefono nuevo el guardado local está vacío */
    var AV = admin ? {} : (leeCurso1().av || {}), CE = admin ? {} : (leeCurso1().cert || {}), PX = admin ? {} : (leeCurso1().prox || {}), KA = { openElec: 'elec', openEmt: 'emt', 'planos-residenciales': 'planos' };
    courses.forEach(function (c) { var k = KA[c.action]; if (k) c.pct = Math.max(c.pct || 0, Math.min(100, +AV[k] || 0)); });
    /* catalogo (Jesús, 27-12-2026): portada, nivel y avance por curso; un curso a la vez */
    var act = null, EST = jefe ? { libre: true } : leeCurso1();
    /* [nivel, clave, horas, módulos, lo que ganas] */
    var NV = {
      openElec: ['Desde cero', 'elec', 16, ['Electricidad y circuitos', 'Seguridad en la obra', 'Herramientas y multímetro', 'Medidas y matemáticas', 'Cables, panel y ground', 'Switches, receptacles y luces', 'Motores, solar, EV y bajo voltaje', 'Fallas, código y tu trabajo'], ['2 h 15 min', '1 h 35 min', '2 h', '1 h 15 min', '2 h 25 min', '2 h 40 min', '1 h 25 min', '2 h']],
      openEmt: ['Desde cero', 'emt', 8, ['Conceptos', 'Materiales', 'Taller de dobleces', 'Simulador de doblado', 'Corrige e instala'], ['2 h 10 min', '50 min', '2 h 20 min', '1 h 15 min', '1 h 5 min'], 'Las 8 horas no cuentan la Videoteca: son 17 videos opcionales, 2 h 50 min.'],
      'planos-residenciales': ['Intermedio', 'planos', 13, ['Planos y símbolos', 'Electricidad y seguridad', 'Switches y lights', 'Receptacles y protección', 'Panel, service y conduit', 'Low voltage', 'Del plano a la inspección']]
    };
    var LOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>';
    var OKI = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    function estado(c) { var k = NV[c.action][1]; if (EST.libre) return 'libre'; if (EST.fin && EST.fin[k]) return 'fin'; if (EST.activo === k) return 'act'; return EST.activo ? 'lk' : 'libre'; }
    var NOM = { elec: 'Electricidad Básica', emt: 'Doblado de Tubo EMT', planos: 'Lectura de Planos Residenciales' };
    /* ruta recomendada: solo mientras escoge curso */
    function ruta(k, st) { if (jefe || st !== 'libre' || EST.libre) return ''; var O = ['elec', 'emt', 'planos'], F = EST.fin || {}, n = O.filter(function (x) { return !F[x]; })[0]; return '<span class="cx-ru' + (k === n ? ' uno' : '') + '">' + (k === n ? (F.elec || F.emt || F.planos ? 'Te toca este' : 'Empieza por aquí') : 'Curso ' + (O.indexOf(k) + 1) + ' de la ruta') + '</span>'; }
    function datos(c) { var k = NV[c.action]; return '<span class="cx-m"><span>' + k[0] + '</span><span>' + k[2] + ' horas</span><span>' + esc(c.sub) + '</span></span>'; }
    function boton(st, pct, k) { return !s ? 'Crear cuenta gratis' : st === 'fin' ? 'Repasar curso' : st === 'lk' ? (EST.cambia ? 'Cambiar a este curso' : (((EST.mods || {})[k] || [])[0] ? 'Repasar el módulo 1' : 'Probar el módulo 1')) : pct && (st === 'act' || EST.libre) ? 'Continuar' : 'Comenzar curso'; }
    function portada(k, i) { return '<img src="fotos/portada-' + k + '-640.webp' + (k === 'emt' ? '?v=6' : '') + '" srcset="fotos/portada-' + k + '-640.webp' + (k === 'emt' ? '?v=6' : '') + ' 640w, fotos/portada-' + k + '-1280.webp' + (k === 'emt' ? '?v=6' : '') + ' 1280w" sizes="(min-width:1024px) 400px, (min-width:700px) 48vw, 94vw" width="1280" height="720" alt=""' + (i > 1 ? ' loading="lazy"' : '') + '>'; }
    function sigue(c, st, pct) {
      var k = NV[c.action], n = PX[k[1]];
      if (st === 'fin' || st === 'lk' || !pct || n === undefined || n === null) return '';
      return '<p class="cx-si"><b>Sigue:</b> ' + (k[3][n] ? 'Módulo ' + (n + 1) + ' · ' + esc(k[3][n]) : 'Examen final') + '</p>';
    }
    function CourseCard(c, i) {
      var st = estado(c), pct = !s ? 0 : st === 'fin' ? 100 : st === 'act' || EST.libre ? Math.min(99, Math.round(c.pct || 0)) : 0, k = NV[c.action];
      var at = ' data-act="' + c.action + '" data-title="' + esc(c.title) + '" data-beta="0" data-st="' + st + '" data-k="' + k[1] + '"';
      return '<article class="cx ' + st + '" style="--i:' + i + '">' +
        '<div class="cx-c">' + portada(k[1], i) +
        (st === 'lk' ? '<i class="cx-k">' + LOCK + '</i>' : st === 'fin' ? '<i class="cx-k ok">' + OKI + '</i>' : '') + '</div>' +
        '<div class="cx-b">' + ruta(k[1], st) + '<h2>' + esc(c.title) + '</h2><p class="cx-d">' + esc(c.desc) + '</p>' + datos(c) +
        '<div class="cx-i"><img src="admin/insignia-' + k[1] + '.webp" width="44" height="44" alt=""><span>' + (CE[k[1]] ? 'Certificado e insignia listos' : st === 'fin' ? 'Insignia ganada' : 'Certificado e insignia') + '</span></div>' +
        sigue(c, st, pct) + (st === 'lk' ? '<p class="cx-ab">' + LOCK + '<span>Se abre cuando termines <b>' + NOM[EST.activo] + '</b>.' + (c.pct > 0 ? ' Lo que ya hiciste está guardado.' : '') + '</span></p>' : '') +
        (st === 'act' || st === 'fin' || pct ? '<div class="cx-n"><span class="cx-p" role="progressbar" aria-label="Avance" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><i style="width:' + pct + '%"></i></span>' + pct + '%</div>' : '') +
        '<button type="button" class="cx-go"' + at + '>' + boton(st, pct, k[1]) + '</button>' +
        '<button type="button" class="cx-te" data-temario="' + c.action + '">Ver temario</button></div></article>';
    }
    function pronto(c, i) {
      return '<article class="cx pr" style="--i:' + i + '"><div class="cx-c">' + portada('ind', i) + '</div><div class="cx-b"><h2>' + esc(c.title) + '</h2><p class="cx-d">' + esc(c.desc) + '</p>' + (EST.libre && !jefe ? '<button type="button" class="cx-go" data-act="planos-industriales" data-title="' + esc(c.title) + '" data-beta="0">Abrir curso</button>' : '<span class="cx-pr">Próximamente</span>') + '</div></article>';
    }
    function temario(c) {
      var k = NV[c.action], o = document.getElementById('eaeCxAviso'); if (o) o.remove(); marcaFoco(); o = document.createElement('div'); o.id = 'eaeCxAviso'; o.className = 'cx-av te'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Temario de ' + c.title);
      o.innerHTML = '<div><h2>' + esc(c.title) + '</h2>' + datos(c) + '<p class="te-d">' + esc(c.desc) + '</p><ol>' + k[3].map(function (m, i) { return '<li>' + esc(m) + (k[4] && k[4][i] ? ' <small style="margin-left:auto;white-space:nowrap;opacity:.7">' + k[4][i] + '</small>' : '') + '</li>'; }).join('') + '</ol>' + (k[5] ? '<p class="te-d">' + k[5] + '</p>' : '') + '<div class="cx-i"><img src="admin/insignia-' + k[1] + '.webp" width="60" height="60" alt=""><span>Al final: examen, práctica, certificado firmado e insignia.</span></div><div class="cx-i te-in"><img src="fotos/instructor-eae.webp" width="60" height="60" alt=""><span><b>Tu instructor: Jesús Moreno</b><br>Le puedes escribir desde Mi cuenta.</span></div><button type="button" class="si">' + boton(estado(c), Math.round(c.pct || 0), k[1]) + '</button><button type="button" class="no">Cerrar</button></div>';
      o.addEventListener('click', function (e) { var si = e.target.className === 'si'; if (e.target !== o && !si && e.target.className !== 'no') return; o.remove(); if (si) { var b = root.querySelector('.cx-go[data-act="' + c.action + '"]'); if (b) b.click(); } });
      document.body.appendChild(o); var d1 = o.firstChild; d1.tabIndex = -1; d1.style.outline = 'none'; d1.focus({ preventScroll: true }); escCierra(o);
    }
    var VI = window.__hubV || 'cursos'; if (!s && VI !== 'herr') VI = 'cursos'; /* sin cuenta no hay logros, ni Lina, ni Mi cuenta: solo ver los cursos y las herramientas libres */
    /* lo que es de toda la academia vive afuera; cada fila abre su pagina y el Atras vuelve aqui */
    function filaU(d) {
      var t = '<svg viewBox="0 0 24 24" aria-hidden="true">' + d.i + '</svg><span class="hu-t"><b>' + d.t + '</b>' + (d.s ? '<small>' + d.s + '</small>' : '') + '</span>' + (d.n ? '<b class="hub-n hu-n" data-n="' + d.n + '" hidden></b>' : '') + '<svg class="hu-c" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
      return d.u ? '<a class="hu" href="' + d.u + '" target="_blank" rel="noopener">' + t + '</a>' : '<button type="button" class="hu" data-abre="' + d.h + '"' + (d.tab ? ' data-tab="' + d.tab + '"' : '') + '>' + t + '</button>';
    }
    /* mi resume (29-12-2026): se arma en español y sale en inglés; el archivo se baja solo al abrirlo */
    var RESU = { h: 'resume', t: 'Mi resume en inglés', s: 'Marca lo que sabes y sale el PDF para mandar', i: '<path d="M6 3h9l4 4v14H6zM15 3v4h4"/><circle cx="10.500" cy="10.500" r="1.800"/><path d="M8 15.500c.5-1.700 4.500-1.700 5 0M15 12h1.500M9 18.500h7"/>' };
    /* sin cuenta: calculadora, nivel e ingles de obra (cursos/invitado.js) */
    function abreInv(b, t) { var ya = window.EAE_INV ? Promise.resolve() : new Promise(function (r, j) { var e = document.createElement('script'); e.src = 'cursos/invitado.js?v=1'; e.onload = r; e.onerror = j; document.head.appendChild(e); }); ya.then(function () { EAE_INV.abre(t); }).catch(function () { avisoCurso('No se pudo abrir', 'Revisa tu internet y vuelve a intentar.', 'Entendido', function () {}, 'Cerrar'); }); }
    function abreResume(b) {
      var ya = window.eaeResume ? Promise.resolve() : new Promise(function (r, j) { var e = document.createElement('script'); e.src = 'cursos/resume.js?v=1'; e.onload = r; e.onerror = j; document.head.appendChild(e); });
      b.disabled = true; ya.then(function () { b.disabled = false; window.eaeResume({ nombre: String((s || {}).name || leeCurso1().nombre || '').trim().slice(0, 60), correo: (s || {}).email || '', hechos: jefe ? {} : MO || {}, fin: jefe ? {} : EST.fin || {} }); }).catch(function () { b.disabled = false; avisoCurso('No se pudo abrir', 'Revisa tu internet y vuelve a intentar.', 'Entendido', function () {}, 'Cerrar'); });
    }
    function sinCuenta() { return '<section class="cx-sc"><h2>Crea tu cuenta gratis</h2><p>Con tu cuenta abres los cursos completos, hablas con Lina y guardas tu avance.</p><button type="button" class="cx-go" data-login>Crear mi cuenta</button><button type="button" class="cx-te" data-login>Ya tengo cuenta</button></section>'; }
    function herramientas() {
      if (!s) return '<h1 class="hub-title">Herramientas gratis</h1><p class="cx-s">Estas las puedes usar sin cuenta.</p><div class="hu-g">' + [
        { h: 'calc', t: 'Calculadora de dobleces', s: 'Marcas, shrink y deduct para tubo EMT', i: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.500 7h7M8.500 12h.1M12 12h.1M15.500 12h.1M8.500 16h.1M12 16h.1M15.500 16h.1"/>' },
        { h: 'invitado', t: 'El teléfono como nivel', s: 'Apóyalo en el tubo y lee los grados', i: '<rect x="3" y="9" width="18" height="6" rx="2"/><path d="M10 9v6M14 9v6"/>' },
        { h: 'ingles', t: 'Inglés de obra', s: 'Frases para escuchar y repetir', i: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 13l2.500-5.500L14 13M10 11.300h3"/>' }, RESU
      ].map(filaU).join('') + '</div>' + sinCuenta();
      return '<h1 class="hub-title">Herramientas</h1>' + '<h2 class="hu-h">Practica en 3D</h2><div class="hu-g">' + filaU({ h: 'taller3d', t: 'Taller EMT', s: 'Dobla tubo en 3D con Lina, como en un juego', i: '<path d="M3 20h8q6 0 6-6V4"/><path d="M14 7h6M14 11h6"/>' }) + '</div><h2 class="hu-h">Inglés para la obra</h2><div class="hu-g">' + [
        { h: 'ingles', t: 'Inglés de obra', s: 'Oye la frase, dila tú y Lina te corrige', i: '<path d="M4 5h16v11H9l-5 4z"/><path d="M9 13l2.500-5.500L14 13M10 11.300h3"/>' },
        { h: 'buscar', t: 'Diccionario de obra', s: 'Busca en inglés o español y escúchalo', i: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.500-4.500"/>' }
      ].map(filaU).join('') + '</div><h2 class="hu-h">Para trabajar</h2><div class="hu-g">' + [
        { h: 'nec', t: 'Libro del NEC', s: 'Artículos y tablas explicados en español', i: '<path d="M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a1 1 0 0 0-1 1M14 20a2 2 0 0 1 2-2h4V4"/>' },
        { h: 'calc', t: 'Calculadora de dobleces', s: 'Marcas, shrink y deduct para tubo EMT', i: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.500 7h7M8.500 12h.1M12 12h.1M15.500 12h.1M8.500 16h.1M12 16h.1M15.500 16h.1"/>' }
      ].map(filaU).join('') + '</div><h2 class="hu-h">Para conseguir trabajo</h2><div class="hu-g">' + [
        RESU,
        { h: 'staffing', t: 'Examen de empresas', s: 'Lo que te preguntan para contratarte, en inglés', i: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.500 10h7M8.500 14h7M8.500 17.500h4"/>' }
      ].map(filaU).join('') + '</div>';
    }
    function cuenta() {
      return '<div id="cxIdi" class="cx-idi"><b data-noidi>Idioma / Language</b></div><h1 class="hub-title">Mi cuenta</h1>' + (s ? '<p class="cx-s">' + esc(s.name || leeCurso1().nombre || (jefe ? 'Instructor' : '')) + (s.email ? '<br>' + esc(s.email) : '') + '</p>' : '') +
        '<h2 class="hu-h">Tu instructor</h2><div class="hu-g">' + [
        { h: 'clases', tab: 'vivo', n: 'vivo', t: 'Clases en vivo', s: 'Entra a la clase o mira cuándo es la próxima', i: '<rect x="3" y="6" width="12" height="12" rx="2"/><path d="M15 10.500l6-3v9l-6-3z"/>' },
        { u: 'https://wa.me/17047055449?text=' + encodeURIComponent('Hola, te escribo desde la Academia El Aprendiz Eléctrico.'), t: 'WhatsApp', s: 'Habla con un asesor', i: '<path d="M12 3a9 9 0 0 0-7.700 13.600L3 21l4.500-1.200A9 9 0 1 0 12 3zM9 8.500c0 4 2.500 6.500 6.500 6.500"/>' },
        { h: 'clases', tab: 'msg', n: 'msj', t: 'Mensajes con un asesor', s: 'Tu chat dentro de la academia', i: '<path d="M4 5h16v11H9l-5 4z"/>' },
        { h: 'clases', tab: 'avisos', n: 'avi', t: 'Avisos', s: 'Noticias de la academia', i: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>' }
      ].map(filaU).join('') + '</div><h2 class="hu-h">Tus datos</h2><div class="hu-g">' + [
        { h: 'perfil', t: 'Mi perfil', s: 'Foto, cuaderno, contraseña y recordatorios', i: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>' },
        { h: 'permisoia', t: 'Lina y mis datos', s: 'Qué se envía y cómo quitar tu permiso', i: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4"/>' },
        { u: 'https://elaprendizelectrico.com/terms.html', t: 'Términos', i: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>' },
        { u: 'https://elaprendizelectrico.com/privacy.html?lang=' + (window.EAE_IDIOMA && EAE_IDIOMA.en ? 'en' : 'es'), t: 'Privacidad', i: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>' }
      ].map(filaU).join('') + '</div>';
    }
    /* mensajes, avisos y clase en vivo sin ver (los mismos datos que usa el curso) */
    function nuevos() {
      if (!s || !s.token || jefe) return;
      var pide = function (p) { return fetch(API + '/api/db/doc?path=' + encodeURIComponent(p), { headers: { Authorization: 'Bearer ' + s.token }, cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { return j && (j.data || (j.doc && j.doc.data) || null); }).catch(function () { return null; }); };
      Promise.all([pide('msjin/' + s.uid), pide('acceso/lista')]).then(function (R) {
        var P = lsGet('eaeAcademy1', {}) || {}, v = 0; try { v = +localStorage.getItem('eae_avisos_visto') || 0; } catch (e) {}
        var L = R[1] || {}, vi = L.vivo, N = { msj: ((R[0] && R[0].m) || []).filter(function (m) { return (m.t || 0) > (P.msgSeen || 0); }).length, avi: (L.avisos || []).filter(function (a) { return a && a.id && (a.at || 0) > v; }).length, vivo: vi && vi.url && vi.on && Date.now() - (vi.at || 0) < 144e5 ? 1 : 0 };
        var z = root.querySelector('.cx-vivo'); if (z) z.hidden = !N.vivo;
        var t = N.msj + N.avi + N.vivo, b = root.querySelector('.hub-nav .hub-n'); if (b) { b.hidden = !t; b.textContent = t; }
        root.querySelectorAll('.hu-n').forEach(function (e) { var n = N[e.getAttribute('data-n')]; e.hidden = !n; e.textContent = e.getAttribute('data-n') === 'vivo' ? '¡Ahora!' : n; });
      });
    }
    /* celebra una sola vez cada curso que pasa a terminado (la primera vez en este telefono solo toma nota) */
    function festeja() {
      if (!EST.fin) return; var F = Object.keys(EST.fin).filter(function (k) { return EST.fin[k]; }), V = lsGet('eaeFinV', null);
      try { localStorage.setItem('eaeFinV', JSON.stringify(F)); } catch (e) { return; }
      if (!V) return; var k = F.filter(function (x) { return V.indexOf(x) < 0; })[0]; if (!k) return;
      var c = courses.filter(function (x) { return KA[x.action] === k; })[0];
      avisoCurso('¡Terminaste ' + esc(c.title) + '!', 'Ganaste la insignia. Sigue con tu práctica para recibir el certificado.', 'Ver mis logros', function () { try { sessionStorage.setItem('eaeHubV', 'logros'); } catch (e) {} renderHub(); }, 'Cerrar');
      var o = document.getElementById('eaeCxAviso'); if (o) { o.className += ' fi'; o.firstChild.insertAdjacentHTML('afterbegin', '<img src="admin/insignia-' + k + '.webp" width="120" height="120" alt="">'); }
    }
    /* diseño de Jesús (27-12-2026): Mis cursos con pestañas y barra de abajo */
    function misCursos() {
      var f = window.__hubF || 'todos', L = courses.slice(0, 3), O = { act: 0, libre: 1, fin: 2, lk: 3 };
      var va = function (c) { var st = estado(c), p = c.pct || 0; return f === 'todos' || (f === 'prog' ? st === 'act' || (EST.libre && p > 0 && p < 100) : st === 'fin' || (st === 'libre' && p >= 100)); };
      var V = L.filter(va).map(function (c, i) { return [c, i]; }).sort(function (a, b) { return O[estado(a[0])] - O[estado(b[0])] || a[1] - b[1]; }).map(function (x) { return x[0]; });
      var tab = function (k, t) { return '<button type="button" data-f="' + k + '" aria-pressed="' + (f === k) + '">' + t + '</button>'; };
      var no = String(leeCurso1().nombre || (s && s.name) || '').trim().split(/\s+/)[0];
      return (jefe ? '' : '<button type="button" class="cx-vivo" data-abre="clases" data-tab="vivo" hidden><i aria-hidden="true"></i><span><b>Jesús está en vivo ahora</b><small>Entra a la clase</small></span><u>Entrar</u></button>') + (no && !admin ? '<p class="cx-h">Hola, ' + esc(no) + '</p>' : '') + '<h1 class="hub-title">' + (s ? 'Mis cursos' : 'Cursos') + '</h1>' + (s ? '' : '<p class="cx-s">Mira lo que vas a aprender. Para entrar a las lecciones crea tu cuenta gratis.</p>') + '<div class="cx-tabs"' + (s ? '' : ' hidden') + ' role="group" aria-label="Filtrar cursos">' + tab('todos', 'Todos') + tab('prog', 'En progreso') + tab('fin', 'Completados') + '</div>' +
        (V.length || f === 'todos' ? '<div class="cx-g">' + V.map(CourseCard).join('') + (f === 'todos' && !admin ? pronto(courses[3], 3) : '') + '</div>' + (jefe ? '' : '<div class="cx-wa"><img src="fotos/logo-redondo3.webp" width="64" height="64" alt=""><p><b>¿Tienes una duda?</b>Habla con un asesor.</p><a href="https://wa.me/17047055449?text=' + encodeURIComponent('Hola, soy alumno de la academia y tengo una duda.') + '" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.700 13.600L3 21l4.500-1.200A9 9 0 1 0 12 3zM9 8.500c0 4 2.500 6.500 6.500 6.500"/></svg>Escribir por WhatsApp</a></div>') + (s ? '' : sinCuenta())
          : '<div class="cx-v"><p>' + (f === 'prog' ? 'Todavía no has empezado un curso.' : 'Aquí aparecen los cursos que termines.') + '</p><button type="button" data-f="todos">Ver todos los cursos</button></div>') +
        (admin && f === 'todos' ? '<details class="hf-mas"><summary>En preparación <span>Solo los ves tú</span></summary>' + courses.slice(3).map(fila).join('') + '</details>' : '');
    }
    /* tarjeta en ingles con lo que ya termino, para mostrarsela al jefe */
    var MO = jefe ? null : leeCurso1().mods;
    function tarjeton() {
      if (jefe || !s) return ''; var n = MO ? [].concat(MO.elec, MO.emt, MO.planos).filter(Boolean).length : 0;
      return '<section class="tf"><div><h2>Tu tarjeta para el foreman</h2><p>' + (n ? 'Una imagen en inglés con lo que ya terminaste. Mándasela a tu jefe.' : 'Termina tu primer módulo y te la hago en inglés para tu jefe.') + '</p></div>' + (n ? '<button type="button" id="hubTarjeta">Crear mi tarjeta</button>' : '') + '</section>';
    }
    function abreTarjeta(b) {
      b.disabled = true; b.textContent = 'Creando…'; var fin = function () { b.disabled = false; b.textContent = 'Crear mi tarjeta'; };
      var ya = window.eaeTarjeta ? Promise.resolve() : new Promise(function (r, j) { var e = document.createElement('script'); e.src = 'cursos/tarjeta.js?v=1'; e.onload = r; e.onerror = j; document.head.appendChild(e); });
      ya.then(function () { return window.eaeTarjeta({ nombre: String(s.name || leeCurso1().nombre || 'Student').trim().slice(0, 60), hechos: MO, fin: EST.fin || {}, cert: CE }); }).then(function (c) { return new Promise(function (r) { c.toBlob(function (B) { r(B); }, 'image/png'); }); }).then(function (B) {
        fin(); var F = new File([B], 'training-record.png', { type: 'image/png' }), u = URL.createObjectURL(B), pu = !!(navigator.canShare && navigator.canShare({ files: [F] }));
        avisoCurso('Tu tarjeta', '<img class="tf-i" src="' + u + '" alt="Tarjeta en inglés con tus módulos terminados">', pu ? 'Compartir' : 'Descargar', function () { if (pu) navigator.share({ files: [F] }).catch(function () {}); else { var a = document.createElement('a'); a.href = u; a.download = 'training-record.png'; a.click(); } }, 'Cerrar');
        var o = document.getElementById('eaeCxAviso'); if (o) o.className += ' tf-o';
      }).catch(function () { fin(); avisoCurso('No se pudo crear', 'Revisa tu internet y vuelve a intentar.', 'Entendido', function () {}, 'Cerrar'); });
    }
    function logros() {
      var L = courses.slice(0, 3), n = L.filter(function (c) { return estado(c) === 'fin'; }).length;
      return '<h1 class="hub-title">Mis logros</h1><p class="cx-s">' + (n ? 'Llevas ' + n + ' de 3 insignias.' : 'Cada examen final que apruebes te da una insignia.') + '</p><div class="lg-g">' + L.map(function (c) {
        var k = NV[c.action], fin = estado(c) === 'fin', p = Math.round(c.pct || 0);
        return '<article class="lg' + (fin ? ' ok' : '') + '"><img src="admin/insignia-' + k[1] + '.webp" width="96" height="96" alt=""><div><h2>' + esc(c.title) + '</h2><p>' + (CE[k[1]] ? 'Insignia y certificado listos' : fin ? 'Insignia ganada. Te falta la práctica para el certificado.' : (p ? 'Vas en ' + p + '%. ' : '') + 'Se gana al aprobar el examen final.') + '</p>' + (!fin && p ? '<span class="lg-b" role="img" aria-label="' + p + ' por ciento"><i style="width:' + p + '%"></i></span>' : '') + (fin ? '<button type="button" data-cert="' + k[1] + '">' + (CE[k[1]] ? 'Ver mi certificado' : 'Ver qué me falta') + '</button>' : '') + (k[1] !== 'planos' && (p || fin) ? '<button type="button" class="lg-m" data-abre="avance" data-cu="' + k[1] + '">Mis medallas</button>' : '') + '</div></article>';
      }).join('') + '</div><h2 class="hu-h">Para mostrarle a tu jefe</h2>' + tarjeton() + '<div class="hu-g">' + filaU(RESU) + '</div>';
    }
    /* inicio sencillo (Jesús, 27-12-2026): sin portada, una fila corta por curso */
    function fila(c) {
      var pct = Math.round(c.pct || 0);
      return '<button type="button" class="hf" style="--hc:' + c.color + '" data-act="' + c.action + '" data-title="' + esc(c.title) + '" data-beta="' + (c.beta ? '1' : '0') + '">' +
        '<svg class="hf-i" viewBox="0 0 48 48" aria-hidden="true"><path d="' + c.ico + '" fill="' + (c.id === 'c1a' ? c.color : 'none') + '" stroke="' + c.color + '" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
        '<span class="hf-t"><b>' + esc(c.title) + '</b><small>' + esc(c.sub) + (pct ? ' · ' + pct + '%' : '') + '</small>' +
        (pct ? '<span class="hf-p"><i style="width:' + pct + '%"></i></span>' : '') + '</span>' +
        '<svg class="hf-c" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>';
    }
    root.innerHTML =
      '<header class="top"><div class="top-in">' +
      '<button type="button" class="brand-btn" data-go-hub><img class="bolt lgr" src="fotos/logo-redondo3.webp" width="44" height="44" alt="">' +
      '<span class="bt">El Aprendiz<span>Eléctrico</span></span></button>' +
      '<button type="button" class="hbtn hub-tema" id="hubTema"></button>' +
      (s
        ? '<button type="button" class="hbtn" id="hubLogout">Salir</button>'
        : '<button type="button" class="hbtn" id="hubLogin">Entrar</button>') +
      '</div></header>' +
      '<main class="cwrap hub2 cat' + (window.__hubYa === (window.__hubV || '') + (window.__hubF || '') ? '' : ' entra') + '">' + (jefe ? '<div class="cx-ver' + (admin ? '' : ' on') + '"><span>' + (admin ? 'Entraste como instructor' : 'Estás viendo la academia como alumno') + '</span><button type="button" id="hubVer">' + (admin ? 'Ver como alumno' : 'Volver a instructor') + '</button></div>' : '') + (VI === 'logros' ? logros() : VI === 'herr' ? herramientas() : VI === 'cuenta' ? cuenta() : misCursos()) + '</main>' +
      '<nav class="hub-nav" aria-label="Menú">' + [
        ['cursos', 'Cursos', '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 8.500C13.500 6.300 10 5.500 4 5.500v19c6 0 9.500.8 12 3 2.500-2.200 6-3 12-3v-19c-6 0-9.500.8-12 3zM16 8.500v19"/></svg>'],
        ['logros', 'Logros', '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="12.500" r="9.500"/><path d="M16 7.800l1.500 3 3.300.5-2.400 2.300.6 3.300-3-1.600-3 1.600.6-3.300-2.400-2.300 3.300-.5zM10 20l-3.500 7 4-.5 2 3.500 3.500-8M22 20l3.500 7-4-.5-2 3.500-3.500-8"/></svg>'],
        ['herr', 'Herramientas', '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M20.500 5.500a7 7 0 0 0-6.800 9L5 23.200a2.700 2.700 0 0 0 3.800 3.800l8.700-8.700a7 7 0 0 0 9-6.800l-.3-2.200-4 4-3.600-.9-.9-3.600 4-4z"/></svg>'],
        ['lina', 'Lina', '<img src="fotos/lina2_cara.webp" alt="">'],
        ['cuenta', 'Mi cuenta', '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="11" r="6"/><path d="M4.500 27.500c1.500-6 6-8.500 11.500-8.500s10 2.500 11.500 8.500"/></svg>']
      ].filter(function (b) { return s || b[0] === 'cursos' || b[0] === 'herr'; }).concat(s ? [] : [['login', 'Entrar', '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M18 5h8v22h-8M5 16h14M14 10l6 6-6 6"/></svg>']]).map(function (b) { return '<button type="button" data-v="' + b[0] + '"' + (VI === b[0] ? ' aria-current="page"' : '') + '>' + b[2] + '<span>' + b[1] + '</span>' + (b[0] === 'cuenta' ? '<b class="hub-n" hidden></b>' : '') + '</button>'; }).join('') + '</nav>';

    root.classList.toggle('sin-cuenta', !s); root.querySelectorAll('[data-login]').forEach(function (b) { b.addEventListener('click', launchBridgeLogin); });
    temaHub();
    document.getElementById('hubTema').addEventListener('click', function () { try { localStorage.setItem('eaeTema', (temaGuard() === 'dark' ? 'light' : 'dark') + '|' + temaSlot()); } catch (e) {} temaHub(); });
    window.__hubYa = (window.__hubV || '') + (window.__hubF || '');
    if (!admin) festeja();
    root.querySelectorAll('[data-f]').forEach(function (b) { b.addEventListener('click', function () { window.__hubF = b.getAttribute('data-f'); renderHub(); }); });
    root.querySelectorAll('.hub-nav [data-v]').forEach(function (b) { b.addEventListener('click', function () { var v = b.getAttribute('data-v'); if (v === 'login') { launchBridgeLogin(); return; } if (v === 'lina') { var l = document.getElementById('eaeLinaFab'); if (l) l.click(); return; } try { sessionStorage.setItem('eaeHubV', v); } catch (e) {} renderHub(); }); });
    root.querySelectorAll('[data-abre]').forEach(function (b) { b.addEventListener('click', function () {
      if (b.getAttribute('data-abre') === 'invitado') return abreInv(b, 'nivel');
      if (!s || !s.token) { var q = b.getAttribute('data-abre'); if (q === 'calc' || q === 'ingles') return abreInv(b, q); if (q === 'resume') return abreResume(b); if (q === 'permisoia') { if (window.EAE_IA) EAE_IA.pide(); return; } launchBridgeLogin(); return; }
      if (b.getAttribute('data-abre') === 'resume') return abreResume(b);
      if (b.getAttribute('data-abre') === 'permisoia') { if (window.EAE_IA) EAE_IA.pide(); return; }
      var h = b.getAttribute('data-abre'), k = b.getAttribute('data-cu') || (h === 'calc' || h === 'taller3d' ? 'emt' : EST.activo === 'emt' ? 'emt' : 'elec');
      try { sessionStorage.setItem('eaeFuera', h); if (b.getAttribute('data-tab')) sessionStorage.setItem('eaeClTab', b.getAttribute('data-tab')); history.replaceState(null, '', '#' + h); } catch (e) {}
      openCourse1(k, { nec: 'Libro del NEC', calc: 'Calculadora de dobleces', staffing: 'Examen de empresas', ingles: 'Inglés de obra', buscar: 'Diccionario de obra', perfil: 'Mi perfil', clases: 'Mensajes y clases', avance: 'Mis medallas' }[h]);
    }); });
    { var tb = document.getElementById('hubTarjeta'); if (tb) tb.addEventListener('click', function () { abreTarjeta(tb); }); }
    nuevos();
    root.querySelectorAll('[data-cert]').forEach(function (b) { b.addEventListener('click', function () { var k = b.getAttribute('data-cert'); if (k === 'planos') { goCourse('planos-residenciales'); return; } try { history.replaceState(null, '', '#certificado'); } catch (e) {} openCourse1(k); }); });
    root.querySelectorAll('[data-temario]').forEach(function (b) { b.addEventListener('click', function () { temario(courses.filter(function (c) { return c.action === b.getAttribute('data-temario'); })[0]); }); });
    root.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-act'); if (!s || !s.token) { launchBridgeLogin(); return; }
        var isBeta = btn.getAttribute('data-beta') === '1';
        var st = btn.getAttribute('data-st'), k = btn.getAttribute('data-k'), abre = function () { if (act === 'openElec' || act === 'openEmt') { var kk = act === 'openEmt' ? 'emt' : 'elec', sg = ''; try { sg = localStorage.getItem('eaeSig_' + kk) || ''; } catch (e) {} if (st === 'act' && !admin && /^[a-z0-9]+(\/\d+)?$/.test(sg)) { try { history.replaceState(null, '', '#' + sg); } catch (e) {} } openCourse1(kk); } else goCourse(act); };
        if (k) {
          var T = { elec: 'Electricidad Básica', emt: 'Doblado de Tubo EMT', planos: 'Lectura de Planos Residenciales' }, ti = btn.getAttribute('data-title');
          if (jefe || EST.libre || !s || !s.token || st === 'act' || st === 'fin') { abre(); return; }
          var toma = function () { return pideCurso1(k).then(function (r) { if (!getSession()) return; if (!r) { avisoCurso('No se pudo abrir', 'Revisa tu internet y vuelve a intentar.', 'Entendido', function () {}, 'Cerrar'); return; } if (r.ok === false) { renderHub(); return; } abre(); }); };
          if (st === 'lk' && !EST.cambia) { avisoCurso('Prueba el módulo 1', 'Vas bien con <b>' + T[EST.activo] + '</b>: termínalo y se te abre el curso completo de <b>' + esc(ti) + '</b>. Mientras tanto, puedes ver su primer módulo. Tu avance queda guardado.', 'Abrir el módulo 1', function () { if (act === 'planos-residenciales') openPlanos(root, '/api/planos?prueba=1'); else openCourse1(k, '', EST.activo); }, 'Seguir con mi curso'); return; }
          if (st === 'lk') { avisoCurso('¿Cambiar de curso?', 'Estás en <b>' + T[EST.activo] + '</b>. Todavía puedes cambiar porque no has terminado su segundo módulo. Lo que hiciste se guarda.', 'Cambiar a ' + esc(ti), toma, 'Quedarme donde estoy'); return; }
          avisoCurso('Vas a comenzar ' + esc(ti), (k !== 'elec' && !(EST.fin && EST.fin.elec) ? 'Si eres nuevo, te recomiendo empezar por <b>Electricidad Básica</b>: ahí están los fundamentos y la seguridad. ' : '') + 'Vas un curso a la vez: cuando lo termines se abre el siguiente. Puedes cambiar antes de terminar su segundo módulo, y tu avance queda guardado.', 'Comenzar curso', toma, 'Ver los otros');
          return;
        }
        if (isBeta && !isInstructor()) {
          showBetaNotice(btn.getAttribute('data-title'));
          return;
        }
        goCourse(act);
      });
    });
    if (s && s.token && !jefe && !window.__c1ok) traeCurso1();
    var vr = document.getElementById('hubVer');
    if (vr) vr.addEventListener('click', function () { try { if (comoAlumno()) localStorage.removeItem('eaeAsStu'); else localStorage.setItem('eaeAsStu', '1'); } catch (e) {} renderHub(); });
    var lg = document.getElementById('hubLogin');
    if (lg) lg.addEventListener('click', launchBridgeLogin);
    var lo = document.getElementById('hubLogout');
    if (lo) lo.addEventListener('click', function () {
      avisoCurso('¿Quieres salir?', 'Tu avance queda guardado. Para volver vas a necesitar ' + (jefe ? 'tu PIN' : 'tu correo y tu contraseña') + '.', 'Quedarme', function () {}, 'Salir de mi cuenta');
      var n = document.querySelector('#eaeCxAviso .no');
      if (n) n.addEventListener('click', function () { try { localStorage.removeItem(SK); sessionStorage.removeItem('eaeAlive'); respaldoSesion('sale'); } catch (e) {} borrarCursoCache(); renderHub(); });
    });
    window.scrollTo(0, 0);
  }

  /* === MOTOR EXACTO DEL MODELO CURSO 1 === */
  function buildShortPages(mod) {
    var pages = [];
    if (mod.objective || mod.subtitle) {
      pages.push({ kind: 'intro', title: mod.title, text: mod.objective || mod.subtitle, tip: mod.fieldTip || '' });
    }
    // Planos vectoriales CAD ultra-nítidos (1 página dedicada por plano)
    (mod.vectorBlueprints || []).forEach(function (bpKey) {
      var bp = window.EAE_BLUEPRINTS_SVG && window.EAE_BLUEPRINTS_SVG[bpKey];
      if (bp) {
        pages.push({ kind: 'svgbp', title: bp.title, svgHtml: bp.svg, caption: bp.caption });
      }
    });
    // Imágenes PNG solo si se pasan explícitamente
    (mod.images || []).forEach(function (im, idx) {
      pages.push({ kind: 'blueprint', title: 'Plano ' + (idx + 1) + ' · ' + mod.title, file: im.file, caption: im.caption });
    });
    // Diagrama SVG propio del módulo
    if (mod.svgHtml) {
      pages.push({ kind: 'svg', title: 'Esquema visual · Módulo ' + mod.num, svgHtml: mod.svgHtml });
    }
    // Secciones divididas en páginas cortas (1 concepto / 1 tabla / 1 ejemplo por paso)
    (mod.sections || []).forEach(function (sec) {
      if (sec.body || (sec.bullets && sec.bullets.length)) {
        pages.push({
          kind: 'lesson',
          title: sec.heading,
          text: sec.body || '',
          bullets: sec.bullets || null,
          tip: (!sec.table && sec.callout) ? sec.callout : ''
        });
      }
      if (sec.table) {
        pages.push({ kind: 'table', title: sec.heading + ' · Tabla', table: sec.table, tip: sec.callout || '' });
      }
      if (sec.html) {
        pages.push({ kind: 'rich', title: sec.heading || ('Módulo ' + mod.num), html: sec.html });
      }
    });
    return pages;
  }


  /* ===== v12: Bienvenida, Cierre/Graduación y Tabla Rápida de Referencia ===== */
  var V12_INFO = {
    'planos-residenciales': {
      name: 'Lectura de Planos Residenciales (EE. UU.)',
      scope: 'NEC (NFPA 70) · planos residenciales 120/240V · GFCI/AFCI · Art. 210, 220, 250, 314',
      master: ['Leer la planta eléctrica residencial, símbolos, escalas imperiales y alturas AFF.', 'Aplicar las reglas NEC de tomas 210.52, GFCI 210.8 y AFCI 210.12 por habitación.', 'Interpretar circuitos 3-Way/4-Way, calibres NM-B y llenado de cajas 314.16.', 'Verificar acometida 200A, puesta a tierra Art. 250 y cálculo de cargas Art. 220.'],
      take: ['Verificar escala y revisión del plano antes de medir.', 'Revisar GFCI, AFCI, TR y Nail Plates antes de la inspección Rough-in.', 'Documentar cambios en Redlines / As-Builts el mismo día.'],
      cheat: { title: 'Tabla Rápida · Residencial EE. UU. (NEC)', headers: ['Tema', 'Regla clave', 'NEC'], rows: [
        ['Tomas en paredes', 'Ningún punto a más de 6 ft de una toma; pared ≥ 2 ft requiere toma', '210.52(A)'],
        ['Encimera de cocina', 'Ningún punto a más de 24" de una toma; 2 circuitos 20A', '210.52(C)'],
        ['GFCI vivienda', 'Baños, garaje, exterior, cocina, lavandería, sótano', '210.8(A)'],
        ['AFCI vivienda', 'Dormitorios, salas, comedores, cocinas, pasillos, closets', '210.12(A)'],
        ['Box Fill #14 / #12 / #10', '2.00 / 2.25 / 2.50 in³ por conductor', 'T. 314.16(B)'],
        ['NM-B cobre (60°C)', '#14 = 15A · #12 = 20A · #10 = 30A', '334.80 / 240.4(D)'],
        ['Altura breaker', 'Máx. 6 ft 7 in al centro de la palanca', '404.8(A)'],
        ['Servicio 200A', '2/0 Cu o 4/0 Al · GEC #4 Cu', 'T. 310.12 / 250.66']
      ] }
    },
    'planos-industriales': {
      name: 'Lectura de Planos Industriales (EE. UU.)',
      scope: 'NEC · NEMA · ANSI · NFPA 79 · UL 508A · comercial/industrial 120/208V y 277/480V · MCC · PLC · VFD · Switchgear · NFPA 72 · TIA-568/942',
      master: ['Navegar un set completo: Cover Sheet, Title Block, índices y escalas.', 'Leer Power Plans, Panel Schedules, One-Line Diagrams y Lighting Plans.', 'Interpretar planos de telecom, low voltage y Fire Alarm.', 'Leer diagramas escalera NEMA, VFD PowerFlex y PLC en tableros 480V.'],
      take: ['Cruzar planos E con A, S, M y P antes de instalar.', 'Verificar revisión, Addenda y nubes de cambio.', 'Levantar RFI con referencia, foto y solución propuesta.'],
      cheat: { title: 'Tabla Rápida · Industrial EE. UU. (NEMA / NEC)', headers: ['Tema', 'Referencia', 'Norma'], rows: [
        ['Colores 120/208V', 'Negro · Rojo · Azul · Neutro blanco', 'Práctica EE. UU.'],
        ['Colores 277/480V', 'Café · Naranja · Amarillo · Neutro gris', 'Práctica EE. UU.'],
        ['Control industrial', 'AC rojo · DC azul · Tierra verde', 'NFPA 79'],
        ['Conduit Fill', '1 cond. 53% · 2 cond. 31% · 3+ cond. 40% · nipple ≤24" 60%', 'Ch. 9 T. 1'],
        ['Envolventes NEMA', '1 interior · 3R lluvia · 4/4X intemperie/corrosión · 12 polvo', 'NEMA 250'],
        ['Motor: conductor', '125% de FLC de tabla', '430.22 / T. 430.250'],
        ['Motor: breaker', 'Hasta 250% FLC (tiempo inverso)', 'T. 430.52'],
        ['Soporte EMT', 'A 3 ft de cada caja y cada 10 ft', '358.30']
      ] }
    },
    'datacenters': {
      name: 'Infraestructura Eléctrica para Data Centers',
      scope: 'Uptime Institute Tiers · ASHRAE TC 9.9 · TIA-942 · NFPA 75/76/2001 · IEEE',
      master: ['Entender Tiers I–IV y redundancia N, N+1, 2N y 2N+1.', 'Seguir la cadena Utility → Switchgear → UPS → PDU → Racks.', 'Relacionar enfriamiento, contención Hot/Cold Aisle y PUE.', 'Conocer detección/supresión de incendios, BMS/DCIM y commissioning.'],
      take: ['La carga IT nunca debe perder energía: UPS en 0 ms.', 'Separar pasillo frío y caliente reduce PUE.', 'Probar secuencias de emergencia antes de entregar.'],
      cheat: { title: 'Tabla Rápida · Data Centers (Tiers y PUE)', headers: ['Nivel', 'Redundancia típica', 'Disponibilidad aprox.'], rows: [
        ['Tier I', 'N (sin redundancia)', '99.671%'],
        ['Tier II', 'N+1 en componentes', '99.741%'],
        ['Tier III', 'N+1 · mantenimiento concurrente', '99.982%'],
        ['Tier IV', '2N / 2N+1 · tolerante a fallas', '99.995%'],
        ['PUE', 'Energía total ÷ energía IT (ideal ≈ 1.0)', 'Métrica de eficiencia'],
        ['ASHRAE TC 9.9', 'Suministro recomendado 18–27 °C (64.4–80.6 °F)', 'ASHRAE'],
        ['Conversión', '1 TR ≈ 3.517 kW · 1 TR ≈ 400 CFM aprox.', 'HVAC']
      ] }
    },
    'foreman': {
      name: 'Electrical Foreman (Líder Eléctrico EE. UU.)',
      scope: 'OSHA 29 CFR 1926 Subpart K · OSHA 1910.147 (LOTO) · NFPA 70E · NEC',
      master: ['Liderar la cuadrilla con liderazgo situacional y delegación clara.', 'Planificar con 3-Week Look-Ahead y logística sin tiempos muertos.', 'Proteger el contrato con RFIs, T&M Tickets y Change Orders.', 'Controlar horas con Performance Factor y cerrar con QA/QC y Punch List.'],
      take: ['Seguridad primero: LOTO y Live-Dead-Live siempre.', 'Nunca ejecutar extras sin firma diaria.', 'Daily Log con fotos protege ante Backcharges.'],
      cheat: { title: 'Tabla Rápida · Foreman (OSHA / Gestión)', headers: ['Tema', 'Regla clave', 'Referencia'], rows: [
        ['LOTO', '6 pasos + verificación Live-Dead-Live; 1 persona = 1 candado', 'OSHA 1910.147'],
        ['Trabajo energizado', 'Solo con EEWP, análisis Arc Flash y PPE', 'NFPA 70E'],
        ['Construcción eléctrica', 'GFCI temporal, escaleras no conductivas', 'OSHA 1926 Subpart K'],
        ['Performance Factor', 'Horas ganadas ÷ horas reales; < 1.00 = diagnosticar', 'Control de Labor'],
        ['Retrabajo', 'Cuesta 3× a 5× después del Rough-in', 'Productividad'],
        ['Look-Ahead', 'Semana 1 ejecución · 2 preparación · 3 restricciones', 'Planificación'],
        ['Toolbox Talk', '5–10 min sobre el riesgo del día + asistencia firmada', 'OSHA']
      ] }
    },
    'licencia-usa': {
      name: 'Licencia de Electricista EE. UU. (NEC)',
      scope: 'NEC (NFPA 70) · PSI · ICC R16/R17 · Prometric · NCBEEC (North Carolina)',
      master: ['Navegar el libro NEC con la regla 90.3, pestañas e índice.', 'Resolver los 9 cálculos obligatorios con ejemplos resueltos.', 'Dominar Art. 250, 310, 314, 430 y 450 en preguntas de examen.', 'Aplicar la estrategia de 3 pasadas en examen cronometrado.'],
      take: ['Buscar primero por sustantivo clave en el índice.', 'Leer excepciones y notas de tablas.', 'Nunca dejar preguntas en blanco.'],
      cheat: { title: 'Tabla Rápida · Examen NEC', headers: ['Tema', 'Dato clave', 'NEC'], rows: [
        ['Ampacidad Cu 75°C', '#14=20A · #12=25A · #10=35A · #8=50A · #6=65A', 'T. 310.16'],
        ['Conductores pequeños', '#14=15A · #12=20A · #10=30A breaker máx.', '240.4(D)'],
        ['Agrupamiento', '4–6 = 80% · 7–9 = 70% · 10–20 = 50%', '310.15(C)(1)'],
        ['Box Fill', '#14=2.00 · #12=2.25 · #10=2.50 · #8=3.00 in³', 'T. 314.16(B)'],
        ['EGC', '15A=#14 · 20A=#12 · 60A=#10 · 100A=#8 Cu', 'T. 250.122'],
        ['GEC', '2/0 Cu → #4 Cu · tope varilla #6 Cu · tope Ufer #4 Cu', 'T. 250.66'],
        ['Working Space', 'Ancho mín. 30" · profundidad 3–4 ft según condición', '110.26'],
        ['Caída de voltaje', 'Recomendado ≤ 3% ramal · ≤ 5% total', '210.19 / 215.2']
      ] }
    }
  };

  var V12_ALIAS = { planos_res: 'planos-residenciales', planos: 'planos-industriales' };
  function v12Info(cfg) { return V12_INFO[cfg.id] || V12_INFO[V12_ALIAS[cfg.id]] || null; }
  function v12VideoSlot(kind) {
    var isIntro = kind === 'intro';
    return '<div class="v12-video" role="img" aria-label="' + (isIntro ? 'Video de bienvenida' : 'Video de finalización') + '">'
      + '<div class="v12-play">▶</div>'
      + '<div class="v12-vtxt"><b>' + (isIntro ? 'Video de Bienvenida' : 'Video de Finalización del Instructor') + '</b>'
      + '<span>' + (isIntro ? 'Próximamente' : 'Listo para publicar') + '</span></div>'
      + '<span class="v12-badge">🎬 Espacio reservado</span></div>';
  }

  function v12IntroCard(cfg) {
    var info = v12Info(cfg);
    if (!info) return '';
    return '<details class="v12-card v12-intro" open><summary><span class="v12-k">👋 INTRODUCCIÓN DEL CURSO</span><b>' + esc(info.name) + '</b></summary>'
      + '<p class="v12-by">Por <b>Jesús Moreno</b> · Fundador e Instructor Principal · El Aprendiz Eléctrico</p>'
      + v12VideoSlot('intro')
      + '<p class="v12-h">Lo que vas a dominar</p><ul class="v12-ul">' + info.master.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'
      + '<div class="v12-scope"><b>Alcance normativo EE. UU.:</b> ' + esc(info.scope) + '</div></details>';
  }

  function v12CheatCard(cfg) {
    var info = v12Info(cfg);
    if (!info || !info.cheat) return '';
    var c = info.cheat;
    return '<details class="v12-card v12-cheat"><summary><span class="v12-k">📋 REFERENCIA RÁPIDA</span><b>' + esc(c.title) + '</b></summary>'
      + '<div class="md-rich"><div class="t-wrap"><table class="t-tbl"><thead><tr>' + c.headers.map(function (h) { return '<th>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>'
      + c.rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; }).join('')
      + '</tbody></table></div></div></details>';
  }

  function v12CloseCard(cfg) {
    var info = v12Info(cfg);
    if (!info) return '';
    return '<section class="v12-card v12-close"><span class="v12-k">🏁 CIERRE Y VIDEO DE FINALIZACIÓN</span><b class="v12-title">Graduación · ' + esc(info.name) + '</b>'
      + v12VideoSlot('close')
      + '<p class="v12-h">Checklist final</p><ul class="v12-ul">' + info.take.map(function (t) { return '<li>✅ ' + esc(t) + '</li>'; }).join('') + '</ul>'
      + '<button type="button" class="btn-pri v12-exam" id="v12ExamBtn">🎓 Ir al Examen Final ›</button>'
      + '<p class="v12-note">Aprueba el Examen Final con 80% o más para completar el curso.</p></section>';
  }

  var DATA_CACHE = {};
  function mountCourse(root, cfg) {
    if (cfg && cfg.dataFile && !cfg._dataLoaded) {
      if (DATA_CACHE[cfg.dataFile]) {
        var cached = DATA_CACHE[cfg.dataFile];
        cfg = Object.assign({}, cfg, {
          _dataLoaded: true,
          modules: (cfg.modules || []).map(function (m) {
            var extra = cached[String(m.num)] || [];
            return Object.assign({}, m, { sections: (m.sections || []).concat(extra) });
          })
        });
      } else {
        root.innerHTML = '<header class="c1-hdr"><div class="c1-hdr-in"><button type="button" class="back-pill" id="ldBack">‹ Atrás</button><div class="c1-brand"><div class="c1-bolt">⚡</div><div><b>' + esc(cfg.shortTitle || cfg.title || 'Curso') + '</b><small>Cargando contenido completo...</small></div></div></div></header>' +
          '<main class="cwrap"><div class="short-card" style="text-align:center;padding:36px 20px"><div style="font-size:34px;margin-bottom:8px">⚡</div><h2 style="margin:0 0 6px">Cargando curso completo...</h2><p style="margin:0;color:#64748b;font-size:14px">Preparando todos los módulos, tablas y simuladores.</p></div></main>';
        var lb = root.querySelector('#ldBack');
        if (lb) lb.addEventListener('click', function () { showHub(); });
        fetch('./cursos/data/' + cfg.dataFile + '?v=18')
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
          .then(function (data) {
            DATA_CACHE[cfg.dataFile] = data;
            mountCourse(root, Object.assign({}, cfg, {
              _dataLoaded: true,
              modules: (cfg.modules || []).map(function (m) {
                var extra = data[String(m.num)] || [];
                return Object.assign({}, m, { sections: (m.sections || []).concat(extra) });
              })
            }));
          })
          .catch(function () {
            mountCourse(root, Object.assign({}, cfg, { _dataLoaded: true }));
          });
        return;
      }
    }
    // Seguridad extra: si no es instructor, bloquear acceso directo por URL/hash
    if (!isInstructor()) {
      renderHub();
      showBetaNotice(cfg.shortTitle);
      return;
    }

    root.style.display = '';
    root.className = '';
    var pub = document.getElementById('eaePub');
    if (pub) pub.style.display = 'none';

    var modPages = cfg.modules.map(buildShortPages);
    var st = { nav: 'inicio', view: 'home', modIdx: 0, stepIdx: 0, simIdx: 0, qState: null };

    function modPct(mIdx) {
      var m = cfg.modules[mIdx];
      var p = getProg(cfg.id);
      if (p.quizScores['m' + m.num] >= 80 || p.doneSteps['m' + m.num + '_done']) return 100;
      var total = modPages[mIdx].length, seen = 0;
      for (var i = 0; i < total; i++) if (p.doneSteps['m' + m.num + '_' + i]) seen++;
      return total ? Math.round((seen / total) * 80) : 0;
    }

    function totalCoursePct() {
      var sum = 0;
      for (var i = 0; i < cfg.modules.length; i++) sum += modPct(i);
      return Math.round(sum / cfg.modules.length);
    }

    function startQuiz(questions, quizId, isExam, title) {
      st.view = 'quiz';
      st.qState = { questions: questions, idx: 0, correct: 0, chosen: null, quizId: quizId, isExam: isExam, title: title };
      render();
      window.scrollTo(0, 0);
    }

    function renderHeader() {
      var backLabel = (st.view === 'home' && st.nav === 'inicio') ? '‹ Cursos' : '‹ Atrás';
      return '<header class="top"><div class="top-in">' +
        '<button type="button" class="hback" id="c1BackBtn">' + backLabel + '</button>' +
        '<button type="button" class="brand-btn" id="c1BrandBtn">' + BOLT_SVG +
        '<span class="bt">' + esc(cfg.shortTitle) + '<span>El Aprendiz Eléctrico · BETA</span></span></button>' +
        '</div></header>';
    }

    function renderBottomNav() {
      var items = [
        ['inicio', '🏠', 'Inicio'],
        ['practica', '🛠️', 'Práctica'],
        ['avance', '📊', 'Mi avance'],
        ['examen', '🎓', 'Examen']
      ];
      return '<nav class="bnav">' + items.map(function (it) {
        return '<button type="button" class="' + (st.nav === it[0] ? 'on' : '') + '" data-bnav="' + it[0] + '"><span class="bi">' + it[1] + '</span><span>' + it[2] + '</span></button>';
      }).join('') + '</nav>';
    }

    function renderHome() {
      var pct = totalCoursePct();
      var nextIdx = 0;
      for (var i = 0; i < cfg.modules.length; i++) { if (modPct(i) < 100) { nextIdx = i; break; } }
      var nextMod = cfg.modules[nextIdx];
      return '<section class="c1-darkband"><div class="cwrap">' +
        '<div class="c1-progcard">' +
        '<div class="c1-progrow"><span class="c1-kicker">PROGRESO TOTAL</span><span class="c1-pct">' + pct + '%</span></div>' +
        '<div class="c1-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="c1-nextrow"><div><small>TU SIGUIENTE PASO</small><b>Módulo ' + nextMod.num + ' · ' + esc(nextMod.title) + '</b></div>' +
        '<button type="button" class="btn-pri" id="c1ContinueBtn">' + (pct > 0 ? 'Seguir ▸' : 'Empezar ▸') + '</button></div>' +
        '</div></div></section>' +
        '<main class="cwrap">' +
        '<p class="rutak">🗺️ TU RUTA EN LA OBRA</p>' +
        '<h1 class="rutah">' + esc(cfg.routeTitle) + ' <span>' + esc(cfg.routeAccent) + '</span></h1>' +
        '<p class="rutas">' + cfg.modules.length + ' módulos completos en pasos cortos.</p>' +
        v12IntroCard(cfg) +
        '<div class="c-search-wrap"><input type="search" id="eaeCourseSearch" class="c-search-inp" placeholder="🔍 Buscar tema, tabla, norma o término en este curso..." autocomplete="off"><div id="eaeCourseSearchRes" class="c-search-res"></div></div>' +
        '<div class="mod-list">' +
        cfg.modules.map(function (m, idx) {
          var mp = modPct(idx);
          return '<button type="button" class="mod-item ' + (idx === nextIdx ? 'active-mod' : '') + ' ' + (mp === 100 ? 'done-mod' : '') + '" data-open-m="' + idx + '">' +
            '<div class="mod-ic">' + (m.icon || '⚡') + '</div>' +
            '<div class="mod-txt"><b>' + m.num + '. ' + esc(m.title) + '</b><span>' + modPages[idx].length + ' pasos cortos · Quiz</span></div>' +
            '<div class="ring ' + (mp === 100 ? 'ok' : '') + '">' + (mp === 100 ? '✓' : mp + '%') + '</div>' +
            '</button>';
        }).join('') +
        '</div>' + (window.EAE_V14 ? window.EAE_V14.cards(cfg) : '') + (window.EAE_BIM ? window.EAE_BIM.card(cfg) : '') + v12CheatCard(cfg) + v12CloseCard(cfg) + '</main>';
    }


    function v13ChapKey(t) {
      return String(t || '').replace(/\s*\(Parte\s+\d+\)\s*$/i, '').replace(/\s+/g, ' ').trim();
    }
    function v13Chapters(pages) {
      var runs = [];
      pages.forEach(function (pg, i) {
        var k = v13ChapKey(pg.title) || ('Paso ' + (i + 1));
        var last = runs[runs.length - 1];
        if (last && last.key === k) last.end = i; else runs.push({ key: k, start: i, end: i });
      });
      var merged = [];
      runs.forEach(function (r) {
        var last = merged[merged.length - 1];
        var len = r.end - r.start + 1;
        if (last) {
          var ll = last.end - last.start + 1;
          if ((ll < 12 || len < 6) && ll + len <= 34) { last.end = r.end; return; }
        }
        merged.push({ key: r.key, start: r.start, end: r.end });
      });
      if (merged.length > 1) {
        var lastM = merged[merged.length - 1], prevM = merged[merged.length - 2];
        if (lastM.end - lastM.start + 1 < 6 && (prevM.end - prevM.start + 1) + (lastM.end - lastM.start + 1) <= 40) { prevM.end = lastM.end; merged.pop(); }
      }
      var out = [];
      merged.forEach(function (g) {
        var len = g.end - g.start + 1;
        if (len <= 40) { out.push(g); return; }
        var parts = Math.ceil(len / 25), size = Math.ceil(len / parts);
        for (var s = g.start, n = 1; s <= g.end; s += size, n++) {
          out.push({ key: g.key + ' · Parte ' + n + '/' + parts, start: s, end: Math.min(g.end, s + size - 1) });
        }
      });
      return out;
    }

    function renderModuleTimeline() {
      var m = cfg.modules[st.modIdx], pages = modPages[st.modIdx], p = getProg(cfg.id), mp = modPct(st.modIdx);
      var firstUnseen = 0;
      for (var i = 0; i < pages.length; i++) { if (!p.doneSteps['m' + m.num + '_' + i]) { firstUnseen = i; break; } }
      var qScore = p.quizScores['m' + m.num];

        function v13Row(pg, idx) {
          var isDone = !!p.doneSteps['m' + m.num + '_' + idx];
          var isCur = idx === firstUnseen && !isDone;
          return '<div class="tl-row">' +
            '<div class="tl-num ' + (isDone ? 'done' : (isCur ? 'cur' : '')) + '">' + (isDone ? '✓' : (idx + 1)) + '</div>' +
            '<button type="button" class="tl-card ' + (isCur ? 'cur' : '') + '" data-open-step="' + idx + '">' +
            '<div><b>' + esc(pg.title) + '</b><div class="tl-tags">' +
            '<span class="tl-tag">' + (pg.kind === 'svgbp' ? '📐 Plano CAD HD' : pg.kind === 'blueprint' ? '🗺️ Plano real' : pg.kind === 'svg' ? '📐 Diagrama' : '📖 Paso corto') + '</span>' +
            (isCur ? '<span class="tl-tag here">Sigue aquí</span>' : '') +
            (isDone ? '<span class="tl-tag done">Visto</span>' : '') +
            '</div></div><span style="font-size:20px;color:#64748b">›</span>' +
            '</button></div>';
        }
        var v13List;
        if (pages.length > 24) {
          var chaps = v13Chapters(pages);
          var activeChap = 0;
          for (var ci = 0; ci < chaps.length; ci++) { if (firstUnseen >= chaps[ci].start && firstUnseen <= chaps[ci].end) { activeChap = ci; break; } }
          v13List = '<div class="v13-chaps-h"><b>📚 ' + chaps.length + ' sub-capítulos</b><span>' + pages.length + ' pasos · toca un sub-capítulo para abrirlo</span></div>' +
            chaps.map(function (c, n) {
              var seen = 0, tot = c.end - c.start + 1;
              for (var j = c.start; j <= c.end; j++) if (p.doneSteps['m' + m.num + '_' + j]) seen++;
              var pct = Math.round(seen / tot * 100);
              var rows = '';
              for (var k = c.start; k <= c.end; k++) rows += v13Row(pages[k], k);
              return '<details class="v13-chap' + (n === activeChap ? ' active' : '') + '"' + (n === activeChap ? ' open' : '') + '>' +
                '<summary><span class="v13-chap-n">' + (n + 1) + '</span><span class="v13-chap-t"><b>' + esc(c.key) + '</b>' +
                '<small>Págs. ' + (c.start + 1) + '–' + (c.end + 1) + ' · ' + tot + ' pasos' + (n === activeChap ? ' · Estás aquí' : '') + '</small></span>' +
                '<span class="v13-chap-p' + (pct === 100 ? ' ok' : '') + '">' + (pct === 100 ? '✓' : pct + '%') + '</span></summary>' +
                '<div class="timeline v13-chap-body">' + rows + '</div></details>';
            }).join('');
        } else {
          v13List = '<div class="timeline">' + pages.map(v13Row).join('') + '</div>';
        }
      return '<main class="cwrap">' +
        '<button type="button" class="back-pill" id="mBackHome">‹ Inicio</button>' +
        '<h1 style="font-size:30px;margin:4px 0 8px">' + esc(m.title) + '</h1>' +
        '<div class="mod-banner"><div><small>MÓDULO ' + m.num + '</small><h2>' + esc(m.title) + '</h2></div><span style="font-size:36px">' + (m.icon || '⚡') + '</span></div>' +
        '<button type="button" class="mod-start" id="mStartFirst">' +
        '<div class="ring-dark">' + mp + '%</div>' +
        '<div><b style="display:block;font-size:15px">' + (mp > 0 ? 'Continuar' : 'Empezar') + ' · Paso ' + (firstUnseen + 1) + '</b><span style="font-size:12.5px;color:#94a3b8">' + esc(pages[firstUnseen].title) + '</span></div>' +
        '<div class="play-dot">▶</div>' +
        '</button>' +
        v13List + (pages.length > 24 ? '<div class="timeline v13-quizrow">' : '<div class="timeline">') +
        '<div class="tl-row">' +
        '<div class="tl-num ' + (qScore >= 80 ? 'done' : '') + '">' + (qScore >= 80 ? '✓' : '★') + '</div>' +
        '<button type="button" class="tl-card" id="mOpenQuiz">' +
        '<div><b>Quiz del Módulo ' + m.num + '</b><div class="tl-tags"><span class="tl-tag">📝 ' + (m.quiz || []).length + ' preguntas</span>' +
        (qScore != null ? '<span class="tl-tag done">Mejor: ' + qScore + '%</span>' : '') +
        '</div></div><span style="font-size:20px;color:#64748b">›</span>' +
        '</button></div></div></main>';
    }

    function renderShortStep() {
      var m = cfg.modules[st.modIdx], pages = modPages[st.modIdx], pg = pages[st.stepIdx];
      var total = pages.length, pct = Math.round(((st.stepIdx + 1) / total) * 100);
      var p = getProg(cfg.id);
      p.doneSteps['m' + m.num + '_' + st.stepIdx] = true;
      saveProg(cfg.id, p);

      var inner = '<h2>' + esc(pg.title) + '</h2>';
      if (pg.kind === 'svgbp') {
        inner += '<div class="bp-box" data-svg-zoom="1">' +
          '<div class="bp-svg-wrap">' + pg.svgHtml + '</div>' +
          '<div class="bp-cap"><span>' + esc(pg.caption) + '</span><span class="bp-z">🔍 Ampliar HD</span></div></div>';
      } else if (pg.kind === 'blueprint') {
        inner += '<div class="bp-box" data-lb-src="' + esc(pg.file) + '" data-lb-cap="' + esc(pg.caption) + '">' +
          '<img src="' + esc(pg.file) + '" alt="' + esc(pg.caption) + '">' +
          '<div class="bp-cap"><span>' + esc(pg.caption) + '</span><span class="bp-z">🔍 Ampliar</span></div></div>';
      } else if (pg.kind === 'svg') {
        inner += pg.svgHtml;
      } else if (pg.kind === 'table' && pg.table) {
        inner += '<div class="t-wrap"><table class="t-tbl"><thead><tr>' +
          pg.table.headers.map(function (th) { return '<th>' + esc(th) + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          pg.table.rows.map(function (r) {
            return '<tr>' + r.map(function (c) { return '<td>' + fmtBold(c) + '</td>'; }).join('') + '</tr>';
          }).join('') +
          '</tbody></table></div>';
      } else if (pg.kind === 'rich') {
        inner += '<div class="md-rich">' + pg.html + '</div>';
      } else {
        if (pg.text) inner += '<p>' + fmtBold(pg.text) + '</p>';
        if (pg.bullets && pg.bullets.length) {
          inner += '<ul>' + pg.bullets.map(function (b) { return '<li>' + fmtBold(b) + '</li>'; }).join('') + '</ul>';
        }
      }
      if (pg.tip) inner += '<div class="short-tip"><b>💡 En obra EE. UU.:</b> ' + fmtBold(pg.tip) + '</div>';

      var isLast = st.stepIdx >= total - 1;
      return '<main class="cwrap">' +
        '<div class="step-head">' +
        '<button type="button" class="back-pill" style="margin:0" id="stepBackMod">‹ Módulo ' + m.num + '</button>' +
        '<span class="step-count">' + (st.stepIdx + 1) + ' / ' + total + '</span>' +
        '</div>' +
        '<div class="step-bar"><i style="width:' + pct + '%"></i></div>' +
        '<article class="short-card">' + inner + '</article>' +
        '<div class="step-nav">' +
        '<button type="button" class="btn-sec" id="stepPrev"' + (st.stepIdx === 0 ? ' disabled' : '') + '>‹ Anterior</button>' +
        '<button type="button" class="btn-pri" id="stepNext">' + (isLast ? 'Ir al Quiz ›' : 'Siguiente ›') + '</button>' +
        '</div></main>';
    }

    function renderQuizOneByOne() {
      var qs = st.qState, total = qs.questions.length;
      if (qs.idx >= total) {
        var score = Math.round((qs.correct / total) * 100), passed = score >= 80;
        var p = getProg(cfg.id);
        if (qs.isExam) { if (p.examBest == null || score > p.examBest) p.examBest = score; }
        else {
          if (p.quizScores[qs.quizId] == null || score > p.quizScores[qs.quizId]) p.quizScores[qs.quizId] = score;
          if (passed) p.doneSteps[qs.quizId + '_done'] = true;
        }
        saveProg(cfg.id, p);
        return '<main class="cwrap"><article class="short-card" style="text-align:center">' +
          '<div style="font-size:48px">' + (passed ? '🏆' : '🔁') + '</div>' +
          '<h2>' + (passed ? '¡Aprobado!' : 'Sigue practicando') + '</h2>' +
          '<p style="font-size:28px;font-family:Anton,Impact,sans-serif;color:#0f172a;margin:6px 0">' + score + '% (' + qs.correct + ' / ' + total + ')</p>' +
          '<p>' + (passed ? 'Superaste el mínimo de 80%.' : 'Necesitas 80% para aprobar.') + '</p>' +
          '<div class="step-nav"><button type="button" class="btn-sec" id="qRetry">Repetir</button>' +
          '<button type="button" class="btn-pri" id="qFinish">' + (qs.isExam ? 'Volver al inicio' : 'Siguiente módulo ›') + '</button></div></article></main>';
      }
      var item = qs.questions[qs.idx], ansIdx = (typeof item.a === 'number' ? item.a : item.ans), pct = Math.round(((qs.idx + 1) / total) * 100), locked = qs.chosen !== null;
      return '<main class="cwrap">' +
        '<div class="step-head"><span class="step-count">' + esc(qs.title) + '</span><span class="step-count">' + (qs.idx + 1) + ' / ' + total + '</span></div>' +
        '<div class="step-bar"><i style="width:' + pct + '%"></i></div>' +
        '<article class="short-card">' +
        '<h2 style="font-family:Montserrat,sans-serif;font-weight:800;font-size:17.5px;line-height:1.35">' + esc(item.q) + '</h2>' +
        '<div class="q-opts">' +
        item.opts.map(function (txt, oi) {
          var cls = 'q-opt';
          if (locked) { if (oi === ansIdx) cls += ' ok'; else if (oi === qs.chosen) cls += ' bad'; }
          return '<button type="button" class="' + cls + '" data-qopt="' + oi + '"' + (locked ? ' disabled' : '') + '>' + String.fromCharCode(65 + oi) + ') ' + esc(txt) + '</button>';
        }).join('') +
        '</div>' +
        (locked && item.exp ? '<div class="q-exp"><b>' + (qs.chosen === ansIdx ? '✅ Correcto: ' : '❌ Explicación: ') + '</b>' + esc(item.exp) + '</div>' : '') +
        (locked ? '<div class="step-nav"><button type="button" class="btn-pri" id="qNextBtn">' + (qs.idx === total - 1 ? 'Ver resultado ›' : 'Siguiente ›') + '</button></div>' : '') +
        '</article></main>';
    }

    function renderPractice() {
      var sims = cfg.simulators || [];
      return '<main class="cwrap"><h1 style="font-size:28px;margin-bottom:10px">Práctica interactiva</h1>' +
        '<div class="chip-row">' +
        sims.map(function (sm, i) { return '<button type="button" class="chip ' + (i === st.simIdx ? 'on' : '') + '" data-sim-tab="' + i + '">' + esc(sm.label || sm.title) + '</button>'; }).join('') +
        '</div><div id="simMountBox" class="short-card"></div></main>';
    }

    function renderAvance() {
      var p = getProg(cfg.id), pct = totalCoursePct();
      var extra = cfg.renderExtra ? '<div id="avExtra" style="margin-top:14px"></div>' : '';
      return '<main class="cwrap"><h1 style="font-size:28px;margin-bottom:10px">Mi avance</h1>' +
        '<div class="short-card" style="margin-bottom:14px"><div class="c1-progrow"><b>Progreso del curso</b><b style="font-size:22px">' + pct + '%</b></div>' +
        '<div class="step-bar" style="margin-top:8px"><i style="width:' + pct + '%"></i></div>' +
        '<p style="margin:6px 0 0;font-size:13.5px;color:#475569">Examen Final: <b>' + (p.examBest != null ? p.examBest + '%' : 'Pendiente') + '</b></p></div>' +
        '<div class="mod-list">' +
        cfg.modules.map(function (m, i) {
          var mp = modPct(i);
          return '<button type="button" class="mod-item" data-open-m="' + i + '"><div class="mod-ic">' + (m.icon || '⚡') + '</div>' +
            '<div class="mod-txt"><b>' + m.num + '. ' + esc(m.title) + '</b><span>Quiz: ' + (p.quizScores['m' + m.num] != null ? p.quizScores['m' + m.num] + '%' : 'Sin hacer') + '</span></div>' +
            '<div class="ring ' + (mp === 100 ? 'ok' : '') + '">' + mp + '%</div></button>';
        }).join('') + '</div>' + extra + '</main>';
    }

    function render() {
      var content = '';
      if (st.nav === 'practica') content = renderPractice();
      else if (st.nav === 'avance') content = renderAvance();
      else if (st.view === 'quiz') content = renderQuizOneByOne();
      else if (st.view === 'step') content = renderShortStep();
      else if (st.view === 'mod') content = renderModuleTimeline();
      else content = renderHome();

      var _cidMap = { planos_res: 'curso-2', 'planos-residenciales': 'curso-2', planos: 'curso-3', 'planos-industriales': 'curso-3', datacenters: 'curso-4', foreman: 'curso-5', licencia_usa: 'curso-6', 'licencia-usa': 'curso-6' };
      var _curPg = (st.view === 'step' && modPages[st.modIdx] && modPages[st.modIdx][st.stepIdx]) ? modPages[st.modIdx][st.stepIdx] : null;
      var _curMod = cfg.modules[st.modIdx];
      window.EAE_LINA_CTX = { curso: _cidMap[cfg.id] || 'hub', loc: cfg.title + (_curMod && (st.view === 'mod' || st.view === 'step') ? ' › Módulo ' + _curMod.num + ' · ' + _curMod.title : ''), pageTitle: _curPg ? (_curPg.title || '') : '', pageText: _curPg ? String(_curPg.body || _curPg.html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 1100) : '' };
      root.innerHTML = renderHeader() + content + renderBottomNav();

      document.getElementById('c1BackBtn').addEventListener('click', function () {
        if (st.nav !== 'inicio') { st.nav = 'inicio'; st.view = 'home'; render(); return; }
        if (st.view === 'step' || (st.view === 'quiz' && !st.qState.isExam)) { st.view = 'mod'; render(); return; }
        if (st.view === 'mod' || st.view === 'quiz') { st.view = 'home'; render(); return; }
        goHub();
      });
      document.getElementById('c1BrandBtn').addEventListener('click', function () { st.nav = 'inicio'; st.view = 'home'; render(); });

      root.querySelectorAll('[data-bnav]').forEach(function (b) {
        b.addEventListener('click', function () {
          var t = b.getAttribute('data-bnav');
          st.nav = t;
          if (t === 'inicio') st.view = 'home';
          else if (t === 'examen') { st.nav = 'examen'; startQuiz((cfg.finalExam || cfg.exam || []), 'final', true, 'Examen Final'); return; }
          render(); window.scrollTo(0, 0);
        });
      });

      var v12x = document.getElementById('v12ExamBtn');
      if (v12x) v12x.addEventListener('click', function () { st.nav = 'examen'; startQuiz((cfg.finalExam || cfg.exam || []), 'final', true, 'Examen Final'); });
      var cBtn = document.getElementById('c1ContinueBtn');
      if (cBtn) cBtn.addEventListener('click', function () {
        var nextIdx = 0;
        for (var i = 0; i < cfg.modules.length; i++) { if (modPct(i) < 100) { nextIdx = i; break; } }
        st.modIdx = nextIdx; st.view = 'mod'; render(); window.scrollTo(0, 0);
      });
      var srch = root.querySelector('#eaeCourseSearch');
      var srchRes = root.querySelector('#eaeCourseSearchRes');
      if (srch && srchRes) {
        srch.addEventListener('input', function () {
          var q = (srch.value || '').trim().toLowerCase();
          if (q.length < 2) { srchRes.innerHTML = ''; return; }
          var hits = [];
          (cfg.modules || []).forEach(function (m, mi) {
            var steps = modPages[mi] || [];
            steps.forEach(function (sp, si) {
              var raw = ((sp.title || '') + ' ' + (sp.body || '') + ' ' + (sp.html || '').replace(/<[^>]+>/g, ' ') + ' ' + (sp.bullets || []).join(' ')).toLowerCase();
              if (raw.indexOf(q) !== -1) {
                var pos = raw.indexOf(q);
                var snip = raw.slice(Math.max(0, pos - 35), pos + 85).replace(/\s+/g, ' ').trim();
                hits.push({ mi: mi, si: si, mnum: m.num, title: sp.title || m.title, snip: snip });
              }
            });
          });
          if (!hits.length) {
            srchRes.innerHTML = '<div class="c-srch-empty">Sin coincidencias para "' + esc(q) + '".</div>';
            return;
          }
          srchRes.innerHTML = hits.slice(0, 8).map(function (h) {
            return '<button type="button" class="c-srch-hit" data-jump-m="' + h.mi + '" data-jump-s="' + h.si + '">' +
              '<b>Módulo ' + h.mnum + ' · ' + esc(h.title) + '</b>' +
              '<span>…' + esc(h.snip) + '…</span></button>';
          }).join('');
          srchRes.querySelectorAll('[data-jump-m]').forEach(function (jb) {
            jb.addEventListener('click', function () {
              st.nav = 'inicio';
              st.modIdx = Number(jb.getAttribute('data-jump-m'));
              st.stepIdx = Number(jb.getAttribute('data-jump-s'));
              st.view = 'step';
              render();
              window.scrollTo(0, 0);
            });
          });
        });
      }
      root.querySelectorAll('[data-open-m]').forEach(function (b) {
        b.addEventListener('click', function () { st.nav = 'inicio'; st.modIdx = Number(b.getAttribute('data-open-m')); st.view = 'mod'; render(); window.scrollTo(0, 0); });
      });

      var mbh = document.getElementById('mBackHome');
      if (mbh) mbh.addEventListener('click', function () { st.view = 'home'; render(); });
      var msf = document.getElementById('mStartFirst');
      if (msf) msf.addEventListener('click', function () {
        var m = cfg.modules[st.modIdx], pages = modPages[st.modIdx], p = getProg(cfg.id), idx = 0;
        for (var i = 0; i < pages.length; i++) { if (!p.doneSteps['m' + m.num + '_' + i]) { idx = i; break; } }
        st.stepIdx = idx; st.view = 'step'; render(); window.scrollTo(0, 0);
      });
      root.querySelectorAll('[data-open-step]').forEach(function (b) {
        b.addEventListener('click', function () { st.stepIdx = Number(b.getAttribute('data-open-step')); st.view = 'step'; render(); window.scrollTo(0, 0); });
      });
      var moq = document.getElementById('mOpenQuiz');
      if (moq) moq.addEventListener('click', function () { var m = cfg.modules[st.modIdx]; startQuiz(m.quiz || [], 'm' + m.num, false, 'Quiz Módulo ' + m.num); });

      var sbm = document.getElementById('stepBackMod');
      if (sbm) sbm.addEventListener('click', function () { st.view = 'mod'; render(); });
      var sp = document.getElementById('stepPrev');
      if (sp) sp.addEventListener('click', function () { if (st.stepIdx > 0) { st.stepIdx--; render(); window.scrollTo(0, 0); } });
      var sn = document.getElementById('stepNext');
      if (sn) sn.addEventListener('click', function () {
        var pages = modPages[st.modIdx];
        if (st.stepIdx < pages.length - 1) { st.stepIdx++; render(); window.scrollTo(0, 0); }
        else { var m = cfg.modules[st.modIdx]; startQuiz(m.quiz || [], 'm' + m.num, false, 'Quiz Módulo ' + m.num); }
      });

      root.querySelectorAll('[data-lb-src]').forEach(function (el) {
        el.addEventListener('click', function () { openLightbox(el.getAttribute('data-lb-src'), el.getAttribute('data-lb-cap')); });
      });
      root.querySelectorAll('[data-svg-zoom]').forEach(function (el) {
        el.addEventListener('click', function () {
          var pg = modPages[st.modIdx][st.stepIdx];
          if (pg && pg.svgHtml) openSvgLightbox(pg.svgHtml, pg.caption || pg.title);
        });
      });

      root.querySelectorAll('[data-qopt]').forEach(function (b) {
        b.addEventListener('click', function () {
          if (st.qState.chosen !== null) return;
          var oi = Number(b.getAttribute('data-qopt'));
          st.qState.chosen = oi;
          if (oi === st.qState.questions[st.qState.idx].a) st.qState.correct++;
          render();
        });
      });
      var qnb = document.getElementById('qNextBtn');
      if (qnb) qnb.addEventListener('click', function () { st.qState.idx++; st.qState.chosen = null; render(); window.scrollTo(0, 0); });
      var qr = document.getElementById('qRetry');
      if (qr) qr.addEventListener('click', function () { startQuiz(st.qState.questions, st.qState.quizId, st.qState.isExam, st.qState.title); });
      var qf = document.getElementById('qFinish');
      if (qf) qf.addEventListener('click', function () {
        if (st.qState.isExam) { st.nav = 'inicio'; st.view = 'home'; render(); return; }
        if (st.modIdx < cfg.modules.length - 1) { st.modIdx++; st.view = 'mod'; } else { st.view = 'home'; }
        render(); window.scrollTo(0, 0);
      });

      root.querySelectorAll('[data-sim-tab]').forEach(function (b) {
        b.addEventListener('click', function () { st.simIdx = Number(b.getAttribute('data-sim-tab')); render(); });
      });
      var smBox = document.getElementById('simMountBox');
      if (smBox && cfg.simulators && cfg.simulators[st.simIdx]) {
        var _sm = cfg.simulators[st.simIdx];
        if (typeof _sm.render === 'function') _sm.render(smBox);
        else if (typeof _sm.mount === 'function') _sm.mount(smBox);
        else if (_sm.html) {
          smBox.innerHTML = (_sm.title ? '<h3 style="margin:0 0 6px">' + esc(_sm.title) + '</h3>' : '') +
            (_sm.desc ? '<p style="font-size:13px;color:#475569;margin:0 0 10px">' + esc(_sm.desc) + '</p>' : '') + _sm.html;
          if (typeof _sm.bind === 'function') _sm.bind(smBox);
        }
      }
      var avEx = document.getElementById('avExtra');
      if (avEx && typeof cfg.renderExtra === 'function') cfg.renderExtra(avEx);
    }

    render();
  }

  function goHub() {
    if (location.hash !== '#hub') {
      try { history.replaceState(null, '', '#hub'); } catch (e) { location.hash = '#hub'; }
    }
    renderHub();
  }

  /* Curso 2: el contenido vive en el servidor privado y solo se entrega con sesión de instructor */
  function openPlanos(root, ruta) {
    var s = getSession();
    if (!s || !s.token) { launchBridgeLogin(); return; }
    root.innerHTML = cargaCurso(/-ind/.test(ruta || '') ? 'ind' : 'planos', 'eaeC2LoadT'); temaHub();
    fetch(API + (ruta || '/api/planos'), { headers: { Authorization: 'Bearer ' + s.token }, cache: 'no-store' }).then(function (r) {
      if (r.status === 401) { sesionVencida(); return; }
      if (r.status === 409) { window.__c1ok = 0; goHub(); return; }
      if (!r.ok) throw new Error('http ' + r.status);
      return r.text().then(function (h) { try { history.replaceState(null, '', location.pathname + '#'); } catch (e) {} document.open(); document.write(h); document.close(); });
    }).catch(function () { var t = document.getElementById('eaeC2LoadT'); if (t) t.textContent = 'No se pudo abrir. Revisa tu internet y vuelve a intentar.'; });
  }

  function goCourse(id) {
    var root = document.getElementById('eaeHubRoot');
    if (!root) return;
    if (!isInstructor() && id !== 'planos-residenciales' && !(id === 'planos-industriales' && leeCurso1().libre)) {
      renderHub();
      showBetaNotice('Curso en BETA');
      return;
    }
    if (location.hash !== '#' + id) {
      try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = '#' + id; }
    }
    if (id === 'planos-industriales' || id === 'planos') { openPlanos(root, '/api/planos-ind'); return; }
    /* los cursos en preparacion solo se bajan cuando el instructor los abre */
    if (id !== 'planos-residenciales' && !window.EAE_COURSE_LICENCIA) {
      root.innerHTML = '<p style="padding:60px 20px;text-align:center;font-weight:700">Abriendo…</p>';
      var FL = ['blueprints-svg', 'interactivos', 'v12-sims', 'v13-pro', 'v13-bim', 'v14-pro', 'planos', 'datacenters', 'foreman', 'licencia-usa'];
      (function sig(i) { if (i >= FL.length) { goCourse(id); return; } var e = document.createElement('script'); e.src = 'cursos/' + FL[i] + '.js?v=18'; e.onload = function () { sig(i + 1); }; e.onerror = function () { renderHub(); }; document.body.appendChild(e); })(0);
      return;
    }
    if (id === 'planos-residenciales') openPlanos(root);
    else if ((id === 'planos-industriales' || id === 'planos') && window.EAE_COURSE_PLANOS) window.EAE_COURSE_PLANOS.mount(root);
    else if (id === 'datacenters' && window.EAE_COURSE_DC) window.EAE_COURSE_DC.mount(root);
    else if (id === 'foreman' && window.EAE_COURSE_FOREMAN) window.EAE_COURSE_FOREMAN.mount(root);
    else if (id === 'licencia-usa' && window.EAE_COURSE_LICENCIA) window.EAE_COURSE_LICENCIA.mount(root);
    else renderHub();
    window.scrollTo(0, 0);
  }

  function showInitialSplash(done) {
    var seen = false;
    try { seen = sessionStorage.getItem('eaeSplashDone') === '1'; } catch (e) {}
    if (seen) { done(); return; }
    try { sessionStorage.setItem('eaeSplashDone', '1'); } catch (e) {}
    var sp = document.createElement('div');
    sp.id = 'eaeAppSplash';
    sp.className = 'eae-app-splash';
    sp.innerHTML =
      '<div class="eae-sp-bolt">' + BOLT_SVG + '</div>' +
      '<div class="eae-sp-title">El Aprendiz <span>Eléctrico</span></div>' +
      '<div class="eae-sp-sub">ACADEMY</div>';
    document.body.appendChild(sp);
    done();
    setTimeout(function () {
      sp.classList.add('out');
      setTimeout(function () { if (sp.parentNode) sp.remove(); }, 340);
    }, 850);
  }

  /* === Agregar la academia a la pantalla de inicio: primer paso al crear la cuenta === */
  var INSTEV = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); INSTEV = e; var b = document.getElementById('ipUno'); if (b) b.hidden = false; });
  function instPaso() {
    var s = getSession(), u = navigator.userAgent || '', ios = /iPhone|iPad|iPod/i.test(u) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), and = /Android/i.test(u);
    if (!s || !s.token || s.role !== 'student' || (!ios && !and)) return;
    var solo = false; try { solo = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches; } catch (e) {}
    var K1 = 'eaeInst_' + (s.uid || 'x'), v = null; try { v = localStorage.getItem(K1); } catch (e) {}
    /* la llave del curso, para que no lo pida dos veces */
    var marca = function (x) { try { localStorage.setItem(K1, x); localStorage.setItem('eaeAcademy1_inst', x); } catch (e) {} };
    if (solo) { marca('solo'); return; }
    if (v && !/^later:/.test(v)) return;
    if (v && Date.now() - (+v.slice(6) || 0) < 864e5) return;
    if (document.getElementById('eaeInstPaso')) return;
    var red = /Instagram/.test(u) ? 'Instagram' : /FBAN|FBAV|FB_IAB/.test(u) ? 'Facebook' : /musical_ly|TikTok|Bytedance/i.test(u) ? 'TikTok' : /WhatsApp/.test(u) ? 'WhatsApp' : /GSA\//.test(u) ? 'Google' : /; wv\)/.test(u) ? 'otra aplicación' : '';
    var cromo = ios && /CriOS|FxiOS|EdgiOS/.test(u), W = 'academia.elaprendizelectrico.com', nav = ios ? 'Safari' : 'Chrome';
    var IC = { com: '<svg viewBox="0 0 40 40"><path d="M12 17v15h16V17M20 25V6M14 12l6-6 6 6" fill="none" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>', mas: '<svg viewBox="0 0 40 40"><rect x="7" y="7" width="26" height="26" rx="7" fill="none" stroke="#0f172a" stroke-width="3"/><path d="M20 14v12M14 20h12" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/></svg>', ok: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#16a34a"/><path d="M13 20l5 5 9-10" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', pun: '<svg viewBox="0 0 40 40"><g fill="#0f172a"><circle cx="20" cy="9" r="3.4"/><circle cx="20" cy="20" r="3.4"/><circle cx="20" cy="31" r="3.4"/></g></svg>' };
    var P = ios ? [[IC.com, 'Toca <b>Compartir</b>', cromo ? 'Está arriba, junto a la dirección' : 'Está abajo. Si no lo ves, toca primero los tres puntos (•••)'], [IC.mas, 'Toca <b>Agregar a inicio</b>', 'Baja un poco en la lista para encontrarlo'], [IC.ok, 'Toca <b>Agregar</b>', 'Listo: queda el ícono ⚡ en tu teléfono']]
      : [[IC.pun, 'Toca los <b>tres puntos</b>', 'Están arriba a la derecha'], [IC.mas, 'Toca <b>Instalar app</b>', 'O “Agregar a la pantalla principal”'], [IC.ok, 'Toca <b>Instalar</b>', 'Listo: queda el ícono ⚡ en tu teléfono']];
    var d = document.createElement('div'); d.id = 'eaeInstPaso'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
    d.innerHTML = '<div class="ip"><img class="ip-i" src="icono-192.png" alt=""><h2>Agrega la academia a tu teléfono</h2><p class="ip-s">Así entras con un toque, como cualquier aplicación.</p>' +
      (red ? '<div class="ip-w"><b>Abriste la academia dentro de ' + red + '.</b> Desde aquí no se puede agregar. Ábrela en ' + nav + ' y entra con tu correo y tu contraseña.<div class="ip-r"><a class="btn-pri" href="' + (ios ? 'x-safari-https://' + W + '/' : 'intent://' + W + '/#Intent;scheme=https;package=com.android.chrome;end') + '">Abrir en ' + nav + '</a><button type="button" data-ip="copia">Copiar enlace</button></div></div>' : '') +
      '<button type="button" class="ip-u" id="ipUno"' + (INSTEV ? '' : ' hidden') + '>Instalar con un toque</button>' +
      '<ol>' + P.map(function (x, i) { return '<li><i>' + (i + 1) + '</i>' + x[0] + '<span>' + x[1] + '<small>' + x[2] + '</small></span></li>'; }).join('') + '</ol>' +
      '<p class="ip-n">Al abrir el ícono por primera vez, entra con <b>tu correo y tu contraseña</b>. Tu avance sigue igual.</p>' +
      '<button type="button" class="ip-ok" data-ip="ya">Ya la agregué</button><button type="button" class="ip-l" data-ip="luego">Hacerlo después</button></div>';
    document.body.appendChild(d); document.documentElement.style.overflow = 'hidden';
    var fin = function (x) { marca(x); d.remove(); document.documentElement.style.overflow = ''; };
    d.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ip],#ipUno'); if (!b) return;
      if (b.id === 'ipUno') { if (INSTEV) { INSTEV.prompt(); INSTEV.userChoice.then(function (r) { INSTEV = null; if (r && r.outcome === 'accepted') fin(String(Date.now())); else b.hidden = true; }); } return; }
      if (b.dataset.ip === 'copia') { var L = 'https://' + W + '/', bien = function () { b.textContent = '✓ Copiado'; }; if (navigator.clipboard) navigator.clipboard.writeText(L).then(bien, function () { prompt('Copia este enlace:', L); }); else prompt('Copia este enlace:', L); return; }
      fin(b.dataset.ip === 'ya' ? String(Date.now()) : 'later:' + Date.now());
    });
  }

  function bootHub() {
    var loader = document.getElementById('eaeLoad');
    if (loader) loader.remove();
    var h = (location.hash || '').toLowerCase();
    /* el boton del correo manda siempre: aunque haya otra sesion abierta, se termina el registro y se crea la contraseña */
    if (h === '#instructor' || /^#vcode-/.test(h)) { launchBridgeLogin(); return; }
    /* pide al telefono que no borre la sesion guardada */
    try { if (getSession() && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
    if (h === '#curso1') {
      try { sessionStorage.setItem('eaeSplashDone', '1'); } catch (e) {}
      try { history.replaceState(null, '', '#hub'); } catch (e) {}
      h = '#hub';
    }
    if (['#planos-residenciales', '#planos-industriales', '#planos', '#datacenters', '#foreman', '#licencia-usa'].indexOf(h) !== -1) {
      try { sessionStorage.setItem('eaeSplashDone', '1'); } catch (e) {}
      goCourse(h.slice(1));
      return;
    }
    /* recargó en medio de una lección: vuelve a esa misma lección */
    try {
      if (h === '#hub') sessionStorage.removeItem('eaeEnC1');
      else if (h && sessionStorage.getItem('eaeEnC1') && getSession() && getSession().token && !/^#(vcode|verificar|panel)/.test(h)) { sessionStorage.setItem('eaeSplashDone', '1'); openCourse1(); return; }
    } catch (e) {}
    /* sin cuenta: primero la bienvenida (Soy nuevo / Ya tengo cuenta). Con sesion, directo a los cursos */
    var ses = getSession();
    showInitialSplash((ses && ses.token) || h === '#hub' ? function () { renderHub(); instPaso(); } : launchBridgeLogin);
  }

  window.EAE_HUB = {
    esc: esc,
    fmtBold: fmtBold,
    isInstructor: isInstructor,
    entrar: launchBridgeLogin,
    openLightbox: openLightbox,
    openSvgLightbox: openSvgLightbox,
    mountCourse: mountCourse,
    goHub: goHub,
    goCourse: goCourse,
    openCourse1: openCourse1,
    boot: bootHub
  };

  window.addEventListener('hashchange', function () {
    var h = (location.hash || '').toLowerCase();
    if (['#planos-residenciales', '#planos-industriales', '#planos', '#datacenters', '#foreman', '#licencia-usa'].indexOf(h) !== -1) goCourse(h.slice(1));
    else if (h === '#hub' || h === '') renderHub();
  });
})();
