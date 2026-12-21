/* claude-bridge.js — Academia EAE, versión de prueba fuera de Claude (Fase 2).
   Reemplaza window.claude.use(...) con:
   - acceso: alumno nuevo (registro con código de 6 dígitos), alumno con código, instructor con PIN (guardado en la nube)
   - base de datos en la nube (Cloudflare D1) a través del Worker academia-eae-api, con copia local para carga instantánea
   - Lina con IA a través de /api/lina (si no hay conexión, busca en el curso)
   - voz y micrófono del navegador, descargas directas, correos desactivados (se usa WhatsApp)
   Este archivo NO contiene llaves ni contraseñas. */
(function () {
  'use strict';
  if (window.claude && typeof window.claude.use === 'function' && !window.claude.__bridge) return; // dentro de Claude no se toca nada

  var CFG = window.EAE_BRIDGE_CONFIG || {};
  var API = String(CFG.apiBase || 'https://academia-eae-api.eae-aprendiz.workers.dev').replace(/\/+$/, '');
  var POLL_MS = CFG.pollMs || 12000;
  var K = { sess: 'eaeBridge2_session', cacheP: 'eaeBridge2_cache_', prog: 'eaeAcademy1' };

  function lsGet(k, def) { try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function norm(e) { return String(e || '').replace(/\s+/g, '').toLowerCase(); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }

  /* ======================= Sesión ======================= */
  var session = lsGet(K.sess, null); // {role, token, uid, email, name, phone, referrer}
  if (session && !session.token) session = null;
  var sessionWaiters = [];
  function saveSession(s) { session = s; if (s) lsSet(K.sess, s); else { try { localStorage.removeItem(K.sess); } catch (e) {} } }
  function releaseSession() { sessionWaiters.splice(0).forEach(function (f) { f(session); }); }

  function api(path, opts) {
    opts = opts || {};
    var h = { 'Content-Type': 'application/json' };
    if (opts.auth !== false && session && session.token) h.Authorization = 'Bearer ' + session.token;
    return fetch(API + path, { method: opts.method || 'GET', headers: h, body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.__status = r.status; return j; }); });
  }

  /* ======================= Base de datos en la nube ======================= */
  var listeners = []; // {kind:'doc'|'col', path, cb, last}
  var watchedDocs = {}, watchedCols = {};
  function cacheKey() { return K.cacheP + (session ? (session.role === 'instructor' ? 'inst' : session.uid) : 'anon'); }
  var cache = null, cacheFor = '';
  function getCache() { var k = cacheKey(); if (!cache || cacheFor !== k) { cache = lsGet(k, {}) || {}; cacheFor = k; } return cache; }
  function saveCache() { lsSet(cacheFor || cacheKey(), cache || {}); }
  function splitPath(p) { var a = String(p).split('/').filter(Boolean); if (a.length !== 2) throw new Error('Ruta no válida: ' + p); return a; }
  function cachedDoc(path) { var a = splitPath(path), c = getCache(), col = c[a[0]] || {}; var has = Object.prototype.hasOwnProperty.call(col, a[1]); return { has: has, data: has ? col[a[1]] : undefined }; }
  function setCachedDoc(path, exists, data) { var a = splitPath(path), c = getCache(); c[a[0]] = c[a[0]] || {}; if (exists) c[a[0]][a[1]] = clone(data); else delete c[a[0]][a[1]]; saveCache(); }
  function docSnap(path, fromCache) { var d = cachedDoc(path); var data = clone(d.data); return { id: splitPath(path)[1], exists: d.has, data: function () { return clone(data); }, metadata: { fromCache: !!fromCache } }; }
  function colSnap(name, fromCache) {
    var c = getCache(), col = c[name] || {};
    var docs = Object.keys(col).map(function (id) { var d = clone(col[id]); return { id: id, exists: true, data: function () { return clone(d); }, metadata: { fromCache: !!fromCache } }; });
    return { docs: docs, size: docs.length, empty: !docs.length, metadata: { fromCache: !!fromCache }, forEach: function (f) { docs.forEach(f); } };
  }
  function emitDoc(path) {
    var snapStr = JSON.stringify(cachedDoc(path));
    listeners.slice().forEach(function (l) { if (l.kind === 'doc' && l.path === path && l.last !== snapStr) { l.last = snapStr; try { l.cb(docSnap(path)); } catch (e) { console.warn('bridge listener', e); } } });
    var col = splitPath(path)[0];
    emitCol(col);
  }
  function emitCol(name) {
    var s = JSON.stringify(getCache()[name] || {});
    listeners.slice().forEach(function (l) { if (l.kind === 'col' && l.path === name && l.last !== s) { l.last = s; try { l.cb(colSnap(name)); } catch (e) { console.warn('bridge listener', e); } } });
  }
  function fetchDoc(path) {
    if (!session) return Promise.resolve(false);
    return api('/api/db/doc?path=' + encodeURIComponent(path)).then(function (j) {
      if (!j.ok) return false;
      var before = JSON.stringify(cachedDoc(path));
      setCachedDoc(path, !!j.exists, j.data);
      if (JSON.stringify(cachedDoc(path)) !== before) emitDoc(path);
      return true;
    }).catch(function () { return false; });
  }
  function fetchCol(name) {
    if (!session) return Promise.resolve(false);
    return api('/api/db/col?name=' + encodeURIComponent(name)).then(function (j) {
      if (!j.ok || !Array.isArray(j.docs)) return false;
      var c = getCache(), before = JSON.stringify(c[name] || {}), next = {};
      j.docs.forEach(function (d) { next[d.id] = d.data; });
      c[name] = next; saveCache();
      if (JSON.stringify(next) !== before) {
        var ids = {}; Object.keys(JSON.parse(before)).concat(Object.keys(next)).forEach(function (i) { ids[i] = 1; });
        Object.keys(ids).forEach(function (i) {
          var p = name + '/' + i, s = JSON.stringify(cachedDoc(p));
          listeners.slice().forEach(function (l) { if (l.kind === 'doc' && l.path === p && l.last !== s) { l.last = s; try { l.cb(docSnap(p)); } catch (e) {} } });
        });
        emitCol(name);
      }
      return true;
    }).catch(function () { return false; });
  }
  function pollAll() {
    if (!session || document.hidden) return;
    Object.keys(watchedCols).forEach(function (n) { if (watchedCols[n] > 0) fetchCol(n); });
    Object.keys(watchedDocs).forEach(function (p) { if (watchedDocs[p] > 0 && !(watchedCols[splitPath(p)[0]] > 0)) fetchDoc(p); });
    if (session.role === 'instructor') refreshStudents();
  }
  setInterval(pollAll, POLL_MS);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) pollAll(); });

  var DB = {
    doc: function (path) {
      splitPath(path);
      return {
        path: path,
        get: async function () { var ok = await fetchDoc(path); return docSnap(path, !ok); },
        set: async function (data, opts) {
          var prev = cachedDoc(path);
          var d = (opts && opts.merge && prev.has && prev.data && typeof prev.data === 'object') ? Object.assign({}, prev.data, clone(data)) : clone(data);
          setCachedDoc(path, true, d); emitDoc(path);
          if (!session) return;
          try {
            var j = await api('/api/db/doc?path=' + encodeURIComponent(path), { method: 'PUT', body: { data: d, merge: !!(opts && opts.merge) } });
            if (!j.ok) console.warn('No se pudo guardar en la nube', path, j.error || j.__status);
            if (session.role === 'instructor' && path === 'acceso/lista') setTimeout(refreshStudents, 300);
          } catch (e) { console.warn('Sin conexión: guardado solo en este teléfono', path); }
        },
        delete: async function () {
          setCachedDoc(path, false); emitDoc(path);
          if (session && session.role === 'instructor') { try { await api('/api/db/doc?path=' + encodeURIComponent(path), { method: 'DELETE' }); } catch (e) {} }
        },
        onSnapshot: function (cb, err) {
          var l = { kind: 'doc', path: path, cb: cb, last: null }; listeners.push(l);
          watchedDocs[path] = (watchedDocs[path] || 0) + 1;
          setTimeout(function () {
            l.last = JSON.stringify(cachedDoc(path));
            try { cb(docSnap(path, true)); } catch (e) { err && err(e); }
            fetchDoc(path).then(function (ok) { if (!ok && !cachedDoc(path).has) { try { cb(docSnap(path, true)); } catch (e) {} } });
          }, 0);
          return function () { listeners = listeners.filter(function (x) { return x !== l; }); watchedDocs[path]--; };
        }
      };
    },
    collection: function (name) {
      return {
        onSnapshot: function (cb, err) {
          var l = { kind: 'col', path: name, cb: cb, last: null }; listeners.push(l);
          watchedCols[name] = (watchedCols[name] || 0) + 1;
          setTimeout(function () {
            l.last = JSON.stringify(getCache()[name] || {});
            try { cb(colSnap(name, true)); } catch (e) { err && err(e); }
            fetchCol(name);
          }, 0);
          return function () { listeners = listeners.filter(function (x) { return x !== l; }); watchedCols[name]--; };
        }
      };
    }
  };

  /* ======================= Pantalla de acceso ======================= */
  var CSS = '#eaeGate{position:fixed;inset:0;z-index:2147483000;background:#0f172a;color:#eef2f7;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:max(14px,env(safe-area-inset-top)) 14px 24px;font:16px/1.5 Montserrat,system-ui,sans-serif;-webkit-overflow-scrolling:touch}' +
    '#eaeGate .eg{width:100%;max-width:430px;background:#131b2e;border:1px solid #24314d;border-radius:18px;padding:18px 16px;margin-top:2vh;box-shadow:0 10px 40px rgba(0,0,0,.35)}' +
    '#eaeGate .eglogo{display:flex;align-items:center;gap:10px;margin-bottom:12px}#eaeGate .eglogo img{width:46px;height:46px;border-radius:12px}' +
    '#eaeGate h2{font:400 28px/1.05 Anton,Impact,sans-serif;color:#facc15;margin:0}#eaeGate p{margin:.3em 0 .8em;color:#cbd5e1}' +
    '#eaeGate .egtabs{display:flex;gap:6px;background:#0b1222;border-radius:12px;padding:4px;margin-bottom:12px}' +
    '#eaeGate .egtabs button{flex:1;min-height:46px;border:0;border-radius:9px;background:transparent;color:#cbd5e1;font:800 15px Montserrat,system-ui,sans-serif;cursor:pointer}' +
    '#eaeGate .egtabs button.on{background:#facc15;color:#0f172a}' +
    '#eaeGate label{display:block;font-weight:700;margin:10px 0 4px;color:#eef2f7}' +
    '#eaeGate select{width:100%;box-sizing:border-box;font-size:17px;padding:12px;border-radius:10px;border:1px solid #334155;background:#0b1222;color:#fff;-webkit-appearance:none;appearance:none;background-image:linear-gradient(45deg,transparent 50%,#facc15 50%),linear-gradient(135deg,#facc15 50%,transparent 50%);background-position:calc(100% - 20px) 52%,calc(100% - 14px) 52%;background-size:6px 6px;background-repeat:no-repeat}#eaeGate select:invalid,#eaeGate select option[value=""]{color:#94a3b8}#eaeGate input{width:100%;box-sizing:border-box;font-size:17px;padding:12px;border-radius:10px;border:1px solid #334155;background:#0b1222;color:#fff}' +
    '#eaeGate input.code{letter-spacing:.35em;text-align:center;font-weight:800;font-size:22px}' +
    '#eaeGate button.pri{width:100%;margin-top:16px;min-height:54px;border:0;border-radius:12px;background:#facc15;color:#0f172a;font-weight:800;font-size:17px;cursor:pointer}' +
    '#eaeGate button.pri[disabled]{opacity:.6}' +
    '#eaeGate button.sec{width:100%;margin-top:10px;min-height:50px;border:1px solid #334155;border-radius:12px;background:#1e293b;color:#fff;font-weight:800;font-size:16px;cursor:pointer}' +
    '#eaeGate button.lnk{background:none;border:0;color:#93c5fd;text-decoration:underline;font-size:14px;cursor:pointer;padding:8px 0}' +
    '#eaeGate .egerr{color:#fca5a5;font-weight:700;min-height:1.2em;margin:8px 0 0}#eaeGate .egmut{font-size:13px;color:#94a3b8}' +
    '#eaeGate .egfoot{display:flex;justify-content:center;align-items:center;margin-top:12px}' +
    '#eaeGate .egcode{font:800 52px/1.1 Montserrat,system-ui,sans-serif;letter-spacing:.18em;text-align:center;color:#facc15;background:#0b1222;border:2px dashed #facc15;border-radius:14px;padding:14px 6px;margin:10px 0}' +
    '#eaeGate .egok{text-align:center;font:400 30px/1.05 Anton,Impact,sans-serif;color:#fff;margin:4px 0 6px}' +
    '#eaeSalir{position:fixed;left:8px;bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:2147482000;background:rgba(15,23,42,.85);color:#fff;border:1px solid #334155;border-radius:99px;padding:6px 10px;font:700 12px Montserrat,system-ui,sans-serif;cursor:pointer;opacity:.8}' +
    '.eaeStuBox{margin:6px 0;padding:8px 10px;border-radius:10px;background:rgba(148,163,184,.12);font-size:14px}.eaeStuBox .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:6px}.eaeStuBox button{font-weight:700}.eaeStuBox .off{color:#f87171;font-weight:800}.eaeStuBox .on{color:#4ade80;font-weight:800}';


  var CSS2 = '#eaeGate .egstep{display:flex;gap:6px;margin:4px 0 6px}#eaeGate .egstep i{flex:1;height:6px;border-radius:9px;background:#e2e8f0}#eaeGate .egstep i.on{background:#facc15}' +
    '#eaeGate .egpl{font-size:12px;font-weight:800;letter-spacing:.05em;text-transform:uppercase;color:#64748b;margin:0 0 6px}' +
    '#eaeGate .egbig{font-family:Anton,Impact,sans-serif;font-size:30px;line-height:1.1;margin:6px 0 8px;color:#facc15}' +
    '#eaeGate .egwel{text-align:center}#eaeGate .egwel .pri,#eaeGate .egwel .sec{width:100%;min-height:58px;font-size:18px;margin-top:10px}' +
    '#eaeGate .egcode6{font-size:34px!important;letter-spacing:12px;text-align:center;font-weight:900}' +
    '#eaeGate .egnote{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.45;margin:12px 0 4px;color:#cbd5e1}#eaeGate .egnote .lnk:disabled{opacity:.55}' +
    '#eaeGate .egpw{position:relative}#eaeGate .egpw input{padding-right:48px}#eaeGate .egeye{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;font-size:20px;min-height:40px;min-width:40px;cursor:pointer;filter:grayscale(1) brightness(2)}#eaeGate .egfoot .lnk{display:block;margin:8px auto}' +
    '#eaeGate .egchk{margin:4px 0;font-size:14px;color:#94a3b8}#eaeGate .egpl{color:#94a3b8!important}#eaeGate .egchk.ok{color:#16a34a;font-weight:700}' +
    '#eaeGate .egkeep{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:700;margin:14px 0 4px;color:#e2e8f0}#eaeGate .egkeep input{width:22px;height:22px;accent-color:#16a34a;margin:0}#eaeGate .egpaste{width:100%;margin-top:8px}#eaeGate #egInst{display:none!important}.eaeTmp{margin-top:8px;padding:10px;border-radius:10px;background:#fef9c3;color:#0f172a}.eaeTmp b{display:block;font-size:24px;letter-spacing:2px;margin:4px 0}.eaeTmp .row{display:flex;gap:8px;flex-wrap:wrap}.eaeTmp a,.eaeTmp button{padding:8px 12px;border-radius:9px;border:0;background:#16a34a;color:#fff;font-weight:700;text-decoration:none}';
  function injectCss() { if (document.getElementById('eaeBridgeCss')) return; var s = document.createElement('style'); s.id = 'eaeBridgeCss'; s.textContent = CSS + CSS2; (document.head || document.documentElement).appendChild(s); }
  function gate() { return document.getElementById('eaeGate'); }
  function closeGate() { if (window.EAE_SHELL && session) { location.reload(); return; } var g = gate(); if (g) g.remove(); document.documentElement.style.overflow = ''; addSalir(); }
  /* Cuadros de código: al pegar, busca los números dentro de todo lo que se copió del correo */
  function digitsOf(t, n) { t = String(t || ''); if (n === 6) { var m = t.match(/(?:^|\D)(\d{6})(?!\d)/) || t.replace(/\s+/g, '').match(/(\d{6})/); if (m) return m[1]; } var d = t.replace(/\D/g, ''); return n === 4 ? d.slice(-4) : d.slice(0, n); }
  document.addEventListener('paste', function (e) { var i = e.target; if (!i || !i.matches || !i.matches('#eaeGate input[data-n]')) return; var t = ''; try { t = (e.clipboardData || window.clipboardData).getData('text'); } catch (x) {} if (!t) return; e.preventDefault(); i.value = digitsOf(t, +i.dataset.n); i.dispatchEvent(new Event('input', { bubbles: true })); }, true);
  document.addEventListener('input', function (e) { var i = e.target; if (!i || !i.matches || !i.matches('#eaeGate input[data-n]')) return; var n = +i.dataset.n, v = i.value; if (/\D/.test(v) || v.length > n) { var c = digitsOf(v, n); if (c !== v) i.value = c; } }, true);
  function openGate(inner) {
    injectCss(); var g = gate(); if (!g) { g = document.createElement('div'); g.id = 'eaeGate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); (document.body || document.documentElement).appendChild(g); }
    document.documentElement.style.overflow = 'hidden';
    g.innerHTML = '<div class="eg"><div class="eglogo"><img src="icono-192.png" alt=""><h2>Academia<br>El Aprendiz Eléctrico</h2></div>' + inner + '</div>';
    return g;
  }
  function addSalir() {
    if (document.getElementById('eaeSalir') || !session) return;
    var b = document.createElement('button'); b.id = 'eaeSalir'; b.type = 'button'; b.textContent = session.role === 'instructor' ? '⎋ Salir (instructor)' : '⎋ Salir';
    b.title = 'Cerrar sesión en este teléfono';
    b.onclick = function () { if (confirm('¿Cerrar sesión en este teléfono? Tu avance queda guardado en la nube.')) { saveSession(null); try { localStorage.removeItem(K.prog); } catch (e) {} location.hash = ''; location.reload(); } };
    document.body.appendChild(b);
  }
  function tabs(active) {
    return '<div class="egtabs" role="tablist"><button type="button" role="tab" id="egTabNew" class="' + (active === 'new' ? 'on' : '') + '">Soy nuevo</button><button type="button" role="tab" id="egTabCode" class="' + (active === 'code' ? 'on' : '') + '">Ya tengo cuenta</button></div>';
  }
  function wireTabs(g) { g.querySelector('#egTabNew').onclick = newStudentForm; g.querySelector('#egTabCode').onclick = loginForm; }
  function netErr(e) { return 'No pudimos conectar. Revisa tu internet e intenta otra vez.'; }

  // Guarda nombre y correo en el avance local para que la app no vuelva a pedirlos.
  function primeProgress(name, email) {
    try { var p = JSON.parse(localStorage.getItem(K.prog) || 'null'); if (!p || typeof p.xp !== 'number') p = { xp: 0, done: {} }; if (name) p.alias = String(name).slice(0, 60); if (email) p.email = norm(email); localStorage.setItem(K.prog, JSON.stringify(p)); } catch (e) {}
  }

  function newStudentForm() {
    var g = openGate(tabs('new') + '<p>Crea tu cuenta y <b>entra de una vez</b> al curso. Es gratis.</p>' +
      '<label for="egName">Nombre completo <small class="egmut">(sale en tu certificado)</small></label><input id="egName" autocomplete="name" maxlength="60" placeholder="Ej.: Juan Pérez">' +
      '<label for="egMail">Correo electrónico</label><input id="egMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Ej.: juan@gmail.com">' +
      '<label for="egTel">Número de teléfono</label><input id="egTel" type="tel" inputmode="tel" autocomplete="tel" maxlength="25" placeholder="Ej.: 704 555 1234">' +
      '<label for="egRef">¿Cómo nos conociste?</label><select id="egRef"><option value="" disabled selected>Toca para escoger…</option><option>YouTube</option><option>TikTok</option><option>Facebook</option><option>Instagram</option><option>WhatsApp</option><option>Un amigo o familiar</option><option>Un compañero de trabajo</option><option>Google</option><option>Otro</option></select>' +
      '<div id="egRefMore" hidden><label for="egRefName" id="egRefLbl">¿Cómo se llama?</label><input id="egRefName" maxlength="50" placeholder="Ej.: Carlos Gómez"></div>' +
      '<label for="egPw">Crea tu contraseña</label><div class="egpw"><input id="egPw" type="password" autocomplete="new-password" maxlength="100" placeholder="Mínimo 8, con letras y un número"><button type="button" class="egeye" aria-label="Mostrar contraseña">👁</button></div>' +
      '<p class="egchk" id="egC1">○ Mínimo 8 caracteres, con letras y al menos un número</p>' +
      '<label class="egkeep"><input type="checkbox" id="egKeep" checked> Mantener la sesión abierta en este teléfono</label>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p>' +
      '<button class="pri" id="egGo" type="button">Crear mi cuenta</button>' +
      '<p class="egmut" style="margin-top:10px">Tu nombre, correo y teléfono solo los ve tu instructor.</p>' +
      '<div class="egfoot"><button class="lnk" id="egInst" type="button">Soy el instructor</button></div>');
    wireTabs(g);
    var errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    var pw = g.querySelector('#egPw'), c1 = g.querySelector('#egC1');
    var pwOk = function () { var a = pw.value, ok = a.length >= 8 && /\d/.test(a) && /[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(a); c1.textContent = (ok ? '✓ ' : '○ ') + 'Mínimo 8 caracteres, con letras y al menos un número'; c1.classList.toggle('ok', ok); return ok; };
    pw.oninput = pwOk; g.querySelector('.egeye').onclick = function () { pw.type = pw.type === 'password' ? 'text' : 'password'; };
    var rs = g.querySelector('#egRef'), rm = g.querySelector('#egRefMore'), rl = g.querySelector('#egRefLbl'), ri = g.querySelector('#egRefName');
    rs.required = true; rs.onchange = function () { var v = rs.value, need = /amigo|compañero|Otro/.test(v); rm.hidden = !need; ri.value = ''; g.querySelector('#egErr').textContent = '';
      rl.textContent = v === 'Otro' ? '¿Cómo nos conociste?' : '¿Cómo se llama? (si quieres)'; ri.placeholder = v === 'Otro' ? 'Cuéntanos en pocas palabras' : 'Ej.: Carlos Gómez'; if (!need) ri.value = ''; else setTimeout(function () { ri.focus(); }, 50); };
    var go = async function () {
      var refSel, refMore; var name = g.querySelector('#egName').value.replace(/\s+/g, ' ').trim(), email = norm(g.querySelector('#egMail').value), phone = g.querySelector('#egTel').value.trim(), refSel = g.querySelector('#egRef').value, refMore = g.querySelector('#egRefName').value.replace(/\s+/g, ' ').trim(), referrer = (refSel && refMore ? refSel + ': ' + refMore : refSel).slice(0, 80);
      errEl.textContent = '';
      if (name.length < 3 || name.indexOf(' ') < 0) { errEl.textContent = 'Escribe tu nombre completo (nombre y apellido).'; return; }
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) { errEl.textContent = 'Escribe tu correo completo (ej.: juan@gmail.com).'; return; }
      if (phone.replace(/\D/g, '').length < 7) { errEl.textContent = 'Escribe tu número de teléfono (ej.: 704 555 1234).'; return; }
      if (!refSel) { errEl.textContent = 'Escoge cómo nos conociste.'; return; }
      if (refSel === 'Otro' && refMore.length < 2) { errEl.textContent = 'Cuéntanos cómo nos conociste.'; return; }
      if (!pwOk()) { errEl.textContent = 'Tu contraseña necesita mínimo 8 caracteres, con letras y al menos un número.'; return; }
      btn.disabled = true; btn.textContent = 'Creando tu cuenta…';
      var j;
      try { j = await api('/api/auth/register', { method: 'POST', auth: false, body: { name: name, email: email, phone: phone, referrer: referrer, password: pw.value } }); }
      catch (e) { btn.disabled = false; btn.textContent = 'Crear mi cuenta'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = 'Crear mi cuenta';
      if (!j.ok) {
        errEl.textContent = j.error || 'No se pudo registrar. Intenta otra vez.';
        if (j.code === 'exists') { var l = document.createElement('button'); l.type = 'button'; l.className = 'lnk'; l.textContent = 'Ir a «Ya tengo cuenta»'; l.onclick = function () { loginForm(email); }; errEl.appendChild(document.createElement('br')); errEl.appendChild(l); }
        return;
      }
      saveSession({ role: 'student', eok: 0, token: j.token, uid: j.student.uid, email: j.student.email, name: j.student.name, phone: j.student.phone, referrer: j.student.referrer, keep: g.querySelector('#egKeep').checked });
      try { sessionStorage.setItem('eaeAlive', '1'); localStorage.removeItem('eaePend'); lsSet('eaeNewAcct', 1); } catch (e) {}
      primeProgress(j.student.name, j.student.email);
      location.hash = ''; location.reload();
    };
    btn.onclick = go; wireEnter(g, go);
    g.querySelector('#egInst').onclick = instructorForm;
  }

  function successScreen(code, name) {
    var g = openGate('<div class="egok">🎉 ¡Listo, ' + esc(String(name || '').split(' ')[0]) + '!</div>' +
      '<p style="text-align:center">Tu registro quedó completo. <b>Este es tu código de acceso:</b></p>' +
      '<div class="egcode" id="egCode">' + esc(code) + '</div>' +
      '<button class="sec" id="egCopy" type="button">📋 Copiar código</button>' +
      '<p class="egmut" style="text-align:center;margin-top:10px">Guárdalo (captura de pantalla o nota). Lo vas a usar con tu correo la próxima vez que entres desde <b>Ya tengo código</b>.</p>' +
      '<button class="pri" id="egEnter" type="button">Entrar a la academia ahora</button>');
    g.querySelector('#egCopy').onclick = async function () { try { await navigator.clipboard.writeText(String(code)); g.querySelector('#egCopy').textContent = '✅ Código copiado'; } catch (e) { g.querySelector('#egCopy').textContent = 'Copia el código de arriba'; } };
    g.querySelector('#egEnter').onclick = function () { location.hash = ''; location.reload(); };
  }

  function codeForm() {
    var g = openGate(tabs('code') + '<p><b>Cuentas antiguas:</b> escribe tu correo y el <b>código de 6 números</b> que recibiste al registrarte.</p>' +
      '<label for="egMail">Tu correo</label><input id="egMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Ej.: juan@gmail.com">' +
      '<label for="egCodeIn">Tu código (6 números)</label><input id="egCodeIn" class="code" type="text" inputmode="numeric" pattern="[0-9]*" data-n="6" autocomplete="one-time-code" placeholder="••••••">' +
      '<p class="egerr" id="egErr" aria-live="polite"></p>' +
      '<button class="pri" id="egGo" type="button">Entrar</button>' +
      '<p class="egmut" style="margin-top:10px">Después de entrar vas a crear tu contraseña, y ya no necesitarás el código.</p><div class="egfoot"><button class="lnk" id="egBackL" type="button">‹ Volver a entrar con contraseña</button></div>' +
      '<div class="egfoot"><button class="lnk" id="egInst" type="button">Soy el instructor</button></div>');
    wireTabs(g); g.querySelector('#egBackL').onclick = function () { loginForm(); };
    var errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    var go = async function () {
      var email = norm(g.querySelector('#egMail').value), code = g.querySelector('#egCodeIn').value.replace(/\D/g, '');
      errEl.textContent = '';
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) { errEl.textContent = 'Escribe tu correo completo.'; return; }
      if (!/^\d{6}$/.test(code)) { errEl.textContent = 'El código tiene 6 números.'; return; }
      btn.disabled = true; btn.textContent = 'Entrando…';
      var j;
      try { j = await api('/api/login', { method: 'POST', auth: false, body: { email: email, code: code } }); }
      catch (e) { btn.disabled = false; btn.textContent = 'Entrar'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = 'Entrar';
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo entrar.'; return; }
      if (j.needPassword && j.ticket) { passwordScreen(j.ticket, 'old', j.student.name); return; }
      saveSession({ role: 'student', eok: j.student && j.student.email_ok === 0 ? 0 : 1, token: j.token, uid: j.student.uid, email: j.student.email, name: j.student.name, phone: j.student.phone, referrer: j.student.referrer });
      primeProgress(j.student.name, j.student.email);
      location.hash = ''; location.reload();
    };
    btn.onclick = go;
    g.querySelectorAll('input').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }); });
    g.querySelector('#egInst').onclick = instructorForm;
  }

  // ===== Registro nuevo: código por correo + contraseña (20-12-2026) =====
  function welcomeScreen() {
    var g = openGate('<div class="egwel"><p class="egbig">Bienvenido a la academia</p><p>Aprende el oficio de electricista paso a paso, a tu ritmo, desde tu teléfono.</p>' +
      '<button class="pri" id="egNew" type="button">Soy nuevo · Registrarme</button><button class="sec" id="egHave" type="button">Ya tengo cuenta · Entrar</button></div>' +
      '<div class="egfoot"><button class="lnk" id="egInst" type="button">Soy el instructor</button></div>');
    g.querySelector('#egNew').onclick = newStudentForm; g.querySelector('#egHave').onclick = function () { loginForm(); }; g.querySelector('#egInst').onclick = instructorForm;
  }
  function wireEnter(g, go) { g.querySelectorAll('input').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }); }); }
  function emailCodeScreen(email, purpose, name, autoCode) {
    var reg = purpose === 'reg';
    lsSet('eaePend', { email: email, purpose: purpose, name: name || '', at: Date.now() });
    var g = openGate((reg ? '<div class="egstep"><i class="on"></i><i class="on"></i><i></i></div><p class="egpl">Paso 2 de 3 · Confirma tu correo</p>' : '<p class="egpl">Recuperar contraseña</p>') +
      '<p class="egbig">Revisa tu correo 📩</p><p>Te enviamos un código de 6 números a <b>' + esc(email) + '</b>. Escríbelo aquí:</p>' +
      '<input id="egCodeIn" class="code egcode6" type="text" inputmode="numeric" pattern="[0-9]*" data-n="6" autocomplete="one-time-code" placeholder="••••••">' +
      '<button class="sec egpaste" id="egPaste" type="button">📋 Pegar código</button>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p>' +
      '<button class="pri" id="egGo" type="button">Confirmar</button>' +
      '<div class="egnote">¿No te llegó? Mira en <b>Spam</b> o <b>Promociones</b>.<br><button class="lnk" id="egRes" type="button" disabled>Reenviar código</button></div>' +
      '<div class="egfoot"><button class="lnk" id="egBack" type="button">' + (reg ? '‹ Cambiar mi correo' : '‹ Volver a entrar') + '</button></div>');
    var errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo'), res = g.querySelector('#egRes'), inp = g.querySelector('#egCodeIn');
    var t = 45, tick = function () { if (!document.body.contains(res)) return; if (t > 0) { res.disabled = true; res.textContent = 'Reenviar código (en ' + t + ' s)'; t--; setTimeout(tick, 1000); } else { res.disabled = false; res.textContent = 'Reenviar código'; } }; tick();
    res.onclick = async function () { errEl.textContent = ''; res.disabled = true; var j; try { j = await api('/api/auth/resend', { method: 'POST', auth: false, body: { email: email, purpose: purpose } }); } catch (e) { errEl.textContent = netErr(e); res.disabled = false; return; }
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo reenviar.'; res.disabled = false; return; } errEl.textContent = '✅ Te enviamos un código nuevo.'; t = 45; tick(); };
    var go = async function () {
      var code = inp.value.replace(/\D/g, ''); errEl.textContent = '';
      if (!/^\d{6}$/.test(code)) { errEl.textContent = 'El código tiene 6 números.'; return; }
      btn.disabled = true; btn.textContent = 'Revisando…'; var j;
      try { j = await api('/api/auth/verify', { method: 'POST', auth: false, body: { email: email, code: code, purpose: purpose } }); } catch (e) { btn.disabled = false; btn.textContent = 'Confirmar'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = 'Confirmar';
      if (!j.ok) { errEl.textContent = j.error || 'Código incorrecto.'; return; }
      passwordScreen(j.ticket, purpose, name);
    };
    btn.onclick = go; wireEnter(g, go); inp.addEventListener('input', function () { if (inp.value.replace(/\D/g, '').length === 6) go(); });
    g.querySelector('#egPaste').onclick = async function () { try { var t = await navigator.clipboard.readText(); var c = digitsOf(t, 6); if (c.length === 6) { inp.value = c; go(); } else errEl.textContent = 'No encontré un código de 6 números. Cópialo del correo e intenta otra vez.'; } catch (e) { errEl.textContent = 'Mantén presionado el cuadro de arriba y toca «Pegar».'; inp.focus(); } };
    if (autoCode) { inp.value = autoCode; setTimeout(go, 300); }
    g.querySelector('#egBack').onclick = reg ? newStudentForm : function () { loginForm(email); };
    setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function passwordScreen(ticket, purpose, name) {
    var reg = purpose === 'reg';
    var head = reg ? '<div class="egstep"><i class="on"></i><i class="on"></i><i class="on"></i></div><p class="egpl">Paso 3 de 3 · Tu contraseña</p>' : '';
    var title = reg ? 'Crea tu contraseña' : purpose === 'reset' ? 'Crea tu contraseña nueva' : purpose === 'temp' ? 'Cambia tu contraseña temporal' : 'Crea tu contraseña';
    var g = openGate(head + '<p class="egbig">' + title + '</p><p>Desde ahora entras con <b>tu correo y esta contraseña</b>, desde cualquier teléfono.</p>' +
      '<label for="egPw">Contraseña</label><div class="egpw"><input id="egPw" type="password" autocomplete="new-password" maxlength="100" placeholder="Mínimo 8 caracteres"><button type="button" class="egeye" aria-label="Mostrar contraseña">👁</button></div>' +
      '<p class="egchk" id="egC1">○ Mínimo 8 caracteres</p><p class="egchk" id="egC2">○ Letras y al menos un número</p>' +
      '<label for="egPw2">Repite tu contraseña</label><input id="egPw2" type="password" autocomplete="new-password" maxlength="100">' +
      '<p class="egchk" id="egC3">○ Las dos son iguales</p>' +
      '<label class="egkeep"><input type="checkbox" id="egKeep" checked> Mantener la sesión abierta en este teléfono</label>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p><button class="pri" id="egGo" type="button">' + (reg ? 'Crear mi cuenta' : 'Guardar y entrar') + '</button>');
    var p1 = g.querySelector('#egPw'), p2 = g.querySelector('#egPw2'), errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    g.querySelector('.egeye').onclick = function () { var sh = p1.type === 'password'; p1.type = p2.type = sh ? 'text' : 'password'; };
    var ok = function () { var a = p1.value, c1 = a.length >= 8, c2 = /\d/.test(a) && /[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(a), c3 = a && a === p2.value;
      [['#egC1', c1, 'Mínimo 8 caracteres'], ['#egC2', c2, 'Letras y al menos un número'], ['#egC3', c3, 'Las dos son iguales']].forEach(function (x) { var el = g.querySelector(x[0]); el.textContent = (x[1] ? '✓ ' : '○ ') + x[2]; el.classList.toggle('ok', !!x[1]); });
      return c1 && c2 && c3; };
    p1.oninput = p2.oninput = ok;
    var go = async function () {
      errEl.textContent = ''; if (!ok()) { errEl.textContent = 'Revisa los puntos de arriba.'; return; }
      btn.disabled = true; btn.textContent = 'Guardando…'; var j;
      try { j = await api('/api/auth/password', { method: 'POST', auth: false, body: { ticket: ticket, password: p1.value } }); } catch (e) { btn.disabled = false; btn.textContent = 'Intentar otra vez'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = reg ? 'Crear mi cuenta' : 'Guardar y entrar';
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo guardar.'; return; }
      saveSession({ role: 'student', eok: j.student && j.student.email_ok === 0 ? 0 : 1, token: j.token, uid: j.student.uid, email: j.student.email, name: j.student.name, phone: j.student.phone, referrer: j.student.referrer, keep: g.querySelector('#egKeep').checked });
      try { sessionStorage.setItem('eaeAlive', '1'); localStorage.removeItem('eaePend'); } catch (e) {}
      primeProgress(j.student.name, j.student.email);
      location.hash = ''; location.reload();
    };
    btn.onclick = go; wireEnter(g, go);
    setTimeout(function () { try { p1.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function loginForm(pre) {
    var g = openGate(tabs('code') + '<p>Escribe tu correo y tu contraseña.</p>' +
      '<label for="egMail">Correo</label><input id="egMail" type="email" inputmode="email" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="Ej.: juan@gmail.com">' +
      '<label for="egPw">Contraseña</label><div class="egpw"><input id="egPw" type="password" autocomplete="current-password" maxlength="100"><button type="button" class="egeye" aria-label="Mostrar contraseña">👁</button></div>' +
      '<div style="text-align:right"><button class="lnk" id="egForgot" type="button">¿Olvidaste tu contraseña?</button></div>' +
      '<label class="egkeep"><input type="checkbox" id="egKeep" checked> Mantener la sesión abierta en este teléfono</label>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p><button class="pri" id="egGo" type="button">Entrar</button>' +
      '<div class="egfoot"><button class="lnk" id="egOld" type="button">¿Te registraste antes y tienes un código de 6 números? Entra aquí</button><button class="lnk" id="egInst" type="button">Soy el instructor</button></div>');
    wireTabs(g);
    var m = g.querySelector('#egMail'), pw = g.querySelector('#egPw'), errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    if (pre) m.value = pre;
    g.querySelector('.egeye').onclick = function () { pw.type = pw.type === 'password' ? 'text' : 'password'; };
    g.querySelector('#egForgot').onclick = function () { forgotForm(norm(m.value)); };
    g.querySelector('#egOld').onclick = codeForm; g.querySelector('#egInst').onclick = instructorForm;
    var go = async function () {
      var email = norm(m.value); errEl.textContent = '';
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) { errEl.textContent = 'Escribe tu correo completo.'; return; }
      if (!pw.value) { errEl.textContent = 'Escribe tu contraseña.'; return; }
      btn.disabled = true; btn.textContent = 'Entrando…'; var j;
      try { j = await api('/api/auth/login', { method: 'POST', auth: false, body: { email: email, password: pw.value } }); } catch (e) { btn.disabled = false; btn.textContent = 'Entrar'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = 'Entrar';
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo entrar.'; if (j.code === 'no_password') { var l = document.createElement('button'); l.type = 'button'; l.className = 'lnk'; l.textContent = 'Entrar con mi código'; l.onclick = codeForm; errEl.appendChild(document.createElement('br')); errEl.appendChild(l); } return; }
      if (j.mustChange) { passwordScreen(j.ticket, 'temp'); return; }
      saveSession({ role: 'student', eok: j.student && j.student.email_ok === 0 ? 0 : 1, token: j.token, uid: j.student.uid, email: j.student.email, name: j.student.name, phone: j.student.phone, referrer: j.student.referrer, keep: g.querySelector('#egKeep').checked });
      try { sessionStorage.setItem('eaeAlive', '1'); } catch (e) {}
      primeProgress(j.student.name, j.student.email);
      location.hash = ''; location.reload();
    };
    btn.onclick = go; wireEnter(g, go);
  }
  function forgotForm(pre) {
    var g = openGate('<p class="egbig">Recupera tu contraseña</p><p>Para confirmar que eres tú:</p>' +
      '<label for="egMail">Tu correo</label><input id="egMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Ej.: juan@gmail.com">' +
      '<label for="egP4">Últimos 4 números de tu teléfono</label><input id="egP4" class="code" type="text" inputmode="numeric" pattern="[0-9]*" data-n="4" placeholder="••••">' +
      '<div class="egnote">Si los datos coinciden, te enviamos un <b>código a tu correo</b>. Con él creas tu contraseña nueva.</div>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p><button class="pri" id="egGo" type="button">Enviar código</button>' +
      '<div class="egfoot"><button class="lnk" id="egBack" type="button">‹ Volver a entrar</button></div>');
    var m = g.querySelector('#egMail'), errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo'); if (pre) m.value = pre;
    g.querySelector('#egBack').onclick = function () { loginForm(norm(m.value)); };
    var go = async function () {
      var email = norm(m.value), p4 = g.querySelector('#egP4').value.replace(/\D/g, ''); errEl.textContent = '';
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) { errEl.textContent = 'Escribe tu correo completo.'; return; }
      if (p4.length !== 4) { errEl.textContent = 'Escribe los últimos 4 números de tu teléfono.'; return; }
      btn.disabled = true; btn.textContent = 'Enviando…'; var j;
      try { j = await api('/api/auth/forgot', { method: 'POST', auth: false, body: { email: email, phone4: p4 } }); } catch (e) { btn.disabled = false; btn.textContent = 'Enviar código'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = 'Enviar código';
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo enviar.'; return; }
      emailCodeScreen(email, 'reset');
    };
    btn.onclick = go; wireEnter(g, go);
  }

  async function instructorForm() {
    var g = openGate('<p><b>Acceso de instructor (Oficina)</b></p><p class="egmut" id="egLoad">Revisando…</p><div class="egfoot"><button class="lnk" id="egBack" type="button">‹ Volver</button></div>');
    g.querySelector('#egBack').onclick = welcomeScreen;
    var st = null;
    try { st = await api('/api/instructor/status', { auth: false }); } catch (e) { g.querySelector('#egLoad').textContent = netErr(e); return; }
    var first = !(st && st.configured);
    g = openGate('<p><b>Acceso de instructor (Oficina)</b></p>' +
      (first ? '<p>Primera vez: <b>crea tu PIN privado de instructor</b> (4 a 6 números). Queda guardado de forma segura en la nube, así puedes entrar desde tu iPhone o tu computadora.</p>' : '<p>Escribe tu PIN privado de instructor.</p>') +
      '<label for="egIPin">' + (first ? 'Nuevo PIN de instructor' : 'PIN de instructor') + '</label><input id="egIPin" class="code" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="' + (first ? 'new-password' : 'current-password') + '" placeholder="••••">' +
      (first ? '<label for="egIPin2">Repite el PIN</label><input id="egIPin2" class="code" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="new-password" placeholder="••••">' : '') +
      '<p class="egerr" id="egErr" aria-live="polite"></p>' +
      '<button class="pri" id="egGo" type="button">' + (first ? 'Crear PIN y entrar a la Oficina' : 'Entrar a la Oficina') + '</button>' +
      '<div class="egfoot"><button class="lnk" id="egBack" type="button">‹ Volver</button></div>');
    var errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    var go = async function () {
      var pin = String(g.querySelector('#egIPin').value || '').trim();
      errEl.textContent = '';
      if (!/^\d{4,6}$/.test(pin)) { errEl.textContent = 'El PIN debe tener de 4 a 6 números.'; return; }
      if (first) { var p2 = String(g.querySelector('#egIPin2').value || '').trim(); if (p2 !== pin) { errEl.textContent = 'Los dos PIN no son iguales.'; return; } }
      btn.disabled = true;
      var j;
      try { j = await api(first ? '/api/instructor/setup' : '/api/instructor/login', { method: 'POST', auth: false, body: { pin: pin } }); }
      catch (e) { btn.disabled = false; errEl.textContent = netErr(e); return; }
      btn.disabled = false;
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo entrar.'; if (j.code === 'not_configured') setTimeout(instructorForm, 1200); return; }
      saveSession({ role: 'instructor', token: j.token, uid: 'instructor', email: '' });
      location.hash = '#panel'; location.reload();
    };
    btn.onclick = go;
    g.querySelectorAll('input').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }); });
    g.querySelector('#egBack').onclick = welcomeScreen;
    setTimeout(function () { try { g.querySelector('#egIPin').focus({ preventScroll: true }); } catch (e) {} }, 50);
  }

  function vcodeFromLink() {
    var m = /^#vcode-(\d{6})(?:-([gr])([A-Za-z0-9_-]+))?$/.exec(location.hash || ''); if (!m) return false;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    var email = '', purpose = m[2] === 'r' ? 'reset' : 'reg';
    if (m[3]) { try { var b64 = m[3].replace(/-/g, '+').replace(/_/g, '/'); while (b64.length % 4) b64 += '='; email = norm(decodeURIComponent(escape(atob(b64)))); } catch (e) { email = ''; } }
    var p = lsGet('eaePend', null);
    if (!email && p && p.email && Date.now() - (p.at || 0) < 36e5) { email = p.email; purpose = p.purpose || purpose; }
    if (email) { emailCodeScreen(email, purpose, p && p.email === email ? p.name : '', m[1]); return true; }
    var g = openGate('<p class="egbig">Tu código: ' + m[1] + '</p><p>Abre la academia donde empezaste el registro y escribe este código.</p><button class="pri" id="egOkv" type="button">Entendido</button>');
    g.querySelector('#egOkv').onclick = welcomeScreen; return true;
  }

  /* ======================= Confirmar el correo después de entrar ======================= */
  var MLOCK = /^#(seguridad|cinta|herramientas|materiales|videos|doblado|examen|certificado)(\/|$)/;
  function mailCss() {
    if (document.getElementById('eaeMailCss')) return; var st = document.createElement('style'); st.id = 'eaeMailCss';
    st.textContent = '#eaeMail{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 84px);z-index:2147482000;background:#facc15;color:#0f172a;border:2px solid #0f172a;border-radius:999px;padding:10px 16px;font:800 15px/1.2 Montserrat,system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.35);display:flex;align-items:center;gap:8px;max-width:92vw;white-space:nowrap}' +
      '#eaeMailS{position:fixed;inset:0;z-index:2147483100;background:rgba(2,6,23,.7);display:flex;align-items:flex-end;justify-content:center;font:16px/1.45 Montserrat,system-ui,sans-serif}' +
      '#eaeMailS .ms{background:#0f172a;color:#eef2f7;width:100%;max-width:520px;border-radius:22px 22px 0 0;padding:22px 18px calc(env(safe-area-inset-bottom,0px) + 22px);border-top:3px solid #facc15}' +
      '#eaeMailS h3{margin:0 0 8px;font-size:21px;color:#facc15}#eaeMailS p{margin:6px 0}#eaeMailS b.em{color:#fff;word-break:break-all}' +
      '#eaeMailS button{width:100%;font:800 16px Montserrat,system-ui,sans-serif;padding:14px;border-radius:14px;margin-top:10px;border:2px solid #334155;background:#1e293b;color:#fff;cursor:pointer}#eaeMailS button.p{background:#facc15;color:#0f172a;border-color:#facc15}' +
      '#eaeMailS input{width:100%;box-sizing:border-box;font-size:17px;padding:12px;border-radius:10px;border:1px solid #334155;background:#0b1222;color:#fff;margin-top:8px}#eaeMailS .er{color:#fca5a5;min-height:1em}#eaeMailS .okm{color:#86efac}';
    document.head.appendChild(st);
  }
  function mailUi() {
    var pill = document.getElementById('eaeMail');
    if (!session || session.role !== 'student' || session.eok !== 0) { if (pill) pill.remove(); return; }
    mailCss();
    if (!pill) { pill = document.createElement('button'); pill.type = 'button'; pill.id = 'eaeMail'; pill.innerHTML = '📧 Confirma tu correo <span style="text-decoration:underline">Ver</span>'; pill.onclick = function () { mailSheet(''); }; document.body.appendChild(pill); }
    if (lsGet('eaeNewAcct', 0)) { try { localStorage.removeItem('eaeNewAcct'); } catch (e) {} setTimeout(function () { mailSheet('new'); }, 1200); }
  }
  function mailSheet(why) {
    mailCss(); var old = document.getElementById('eaeMailS'); if (old) old.remove();
    var d = document.createElement('div'); d.id = 'eaeMailS'; d.setAttribute('role', 'dialog');
    var head = why === 'new' ? '<h3>🎉 ¡Bienvenido, ' + esc(String(session.name || '').split(' ')[0]) + '!</h3><p>Ya puedes empezar el <b>Módulo 1</b>. Te mandamos un correo para confirmar tu cuenta:</p>'
      : why === 'lock' ? '<h3>📧 Confirma tu correo para seguir</h3><p>Para pasar al <b>Módulo 2</b> y recibir tu certificado, confirma tu correo. Te enviamos un botón a:</p>'
      : '<h3>📧 Confirma tu correo</h3><p>Así proteges tu cuenta y puedes recibir tu certificado. Te enviamos un botón a:</p>';
    d.innerHTML = '<div class="ms">' + head + '<p><b class="em">' + esc(session.email) + '</b></p><p class="egmut" style="color:#94a3b8;font-size:14px">Abre ese correo y toca <b>«Confirmar mi correo»</b>. Si no lo ves, revisa <b>Spam</b> o <b>Promociones</b>.</p>' +
      '<p class="er" id="msEr" aria-live="polite"></p>' +
      '<button type="button" class="p" id="msOk">' + (why === 'new' ? 'Empezar el Módulo 1' : 'Ya lo confirmé') + '</button>' +
      '<button type="button" id="msRe">🔁 Reenviar el correo</button>' +
      '<button type="button" id="msCh">✏️ Me equivoqué de correo</button>' +
      '<div id="msChBox" hidden><input id="msNew" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Tu correo correcto"><button type="button" class="p" id="msSave">Guardar y enviar</button></div>' +
      '<button type="button" id="msX" style="background:none;border:none;color:#94a3b8;font-weight:600">Cerrar</button></div>';
    document.body.appendChild(d);
    var q = function (x) { return d.querySelector(x); }, er = q('#msEr');
    var close = function () { d.remove(); };
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    q('#msX').onclick = close;
    q('#msOk').onclick = async function () {
      if (why === 'new') { close(); return; }
      er.className = 'er'; er.textContent = 'Revisando…';
      try { var j = await api('/api/me'); if (j.ok && j.email_ok !== 0) { session.eok = 1; saveSession(session); mailUi(); er.className = 'er okm'; er.textContent = '✅ ¡Correo confirmado! Ya puedes seguir.'; setTimeout(close, 1300); return; } } catch (e) {}
      er.textContent = 'Todavía no aparece confirmado. Toca el botón del correo que te enviamos.';
    };
    q('#msRe').onclick = async function () {
      var b = q('#msRe'); b.disabled = true; er.className = 'er'; er.textContent = 'Enviando…'; var j;
      try { j = await api('/api/auth/vresend', { method: 'POST', body: {} }); } catch (e) { b.disabled = false; er.textContent = netErr(e); return; }
      b.disabled = false;
      if (j.ok && j.already) { session.eok = 1; saveSession(session); mailUi(); er.className = 'er okm'; er.textContent = '✅ Tu correo ya está confirmado.'; return; }
      if (!j.ok) { er.textContent = j.error || 'No se pudo enviar.'; return; }
      er.className = 'er okm'; er.textContent = '✅ Listo, te lo enviamos otra vez. Revisa también Spam.';
    };
    q('#msCh').onclick = function () { q('#msChBox').hidden = false; q('#msCh').hidden = true; setTimeout(function () { try { q('#msNew').focus(); } catch (e) {} }, 50); };
    q('#msSave').onclick = async function () {
      var ne = norm(q('#msNew').value); er.className = 'er';
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(ne)) { er.textContent = 'Escribe tu correo completo (ej.: juan@gmail.com).'; return; }
      var b = q('#msSave'); b.disabled = true; er.textContent = 'Guardando…'; var j;
      try { j = await api('/api/auth/vchange', { method: 'POST', body: { email: ne } }); } catch (e) { b.disabled = false; er.textContent = netErr(e); return; }
      b.disabled = false;
      if (!j.ok) { er.textContent = j.error || 'No se pudo cambiar.'; return; }
      session.token = j.token; session.email = j.student.email; session.eok = 0; saveSession(session); primeProgress(session.name, session.email);
      q('.em').textContent = session.email; q('#msChBox').hidden = true; q('#msCh').hidden = false;
      er.className = j.sent ? 'er okm' : 'er'; er.textContent = j.sent ? '✅ Correo cambiado. Te enviamos el botón al correo nuevo.' : (j.error || 'Correo cambiado, pero no pudimos enviar el mensaje. Toca «Reenviar».');
    };
  }
  function mailGuard() {
    var chk = function () {
      if (!session || session.role !== 'student' || session.eok !== 0) return;
      if (MLOCK.test(location.hash || '')) { try { history.replaceState(null, '', location.pathname + location.search + '#inicio'); } catch (e) {} try { window.dispatchEvent(new HashChangeEvent('hashchange')); } catch (e) {} mailSheet('lock'); }
    };
    addEventListener('hashchange', chk, true); chk();
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && session && session.eok === 0) api('/api/me').then(function (j) { if (j.ok && j.email_ok !== 0) { session.eok = 1; saveSession(session); mailUi(); } }).catch(function () {}); });
  }
  function vmailFromLink() {
    var m = /^#vmail-([A-Za-z0-9_\-]+\.[A-Za-z0-9_\-]+)$/.exec(location.hash || ''); if (!m) return false;
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    var g = openGate('<p class="egbig">Confirmando tu correo…</p>');
    api('/api/auth/confirm', { method: 'POST', auth: false, body: { t: m[1] } }).then(function (j) {
      if (!j.ok) { g = openGate('<p class="egbig">😕 ' + esc(j.error || 'No se pudo confirmar.') + '</p><button class="pri" id="egVm" type="button">' + (session ? 'Ir a la academia' : 'Entrar') + '</button>'); g.querySelector('#egVm').onclick = function () { location.reload(); }; return; }
      var mine = session && session.role === 'student' && session.uid === j.uid;
      if (mine) { session.eok = 1; saveSession(session); }
      g = openGate('<div class="egok">✅ ¡Correo confirmado!</div><p style="text-align:center">Tu cuenta quedó protegida. Ya puedes seguir con todos los módulos y recibir tu certificado.</p>' +
        (session ? '<button class="pri" id="egVm" type="button">Seguir estudiando</button>' : '<p class="egmut" style="text-align:center">Si estudias en la app instalada, ciérrala y vuelve a abrirla.</p><button class="pri" id="egVm" type="button">Entrar con mi correo y contraseña</button>'));
      g.querySelector('#egVm').onclick = function () { if (session) location.reload(); else loginForm(j.email); };
    }).catch(function (e) { g = openGate('<p class="egbig">' + esc(netErr(e)) + '</p><button class="pri" id="egVm" type="button">Intentar otra vez</button>'); g.querySelector('#egVm').onclick = function () { location.hash = '#vmail-' + m[1]; location.reload(); }; });
    return true;
  }
  function boot() {
    if (session && session.keep === false) { var alive = false; try { alive = !!sessionStorage.getItem('eaeAlive'); } catch (e) {} if (!alive) { saveSession(null); } }
    if (vmailFromLink()) return;
    if (session) {
      // Comprueba que la sesión siga siendo válida (alumno desactivado = cerrar sesión).
      addSalir();
      api('/api/me').then(function (j) {
        if (j.__status === 401) { saveSession(null); try { localStorage.removeItem(K.prog); } catch (e) {} location.reload(); return; }
        if (j.ok && session && session.role === 'student') { var e0 = j.email_ok === 0 ? 0 : 1; if (session.eok !== e0) { session.eok = e0; saveSession(session); } mailUi(); }
      }).catch(function () {});
      if (session.role === 'student') { mailUi(); mailGuard(); }
      releaseSession();
      if (session.role === 'instructor') { refreshStudents(); startOfficeEnhancer(); }
      return;
    }
    releaseSession();
    if (location.hash === '#instructor') { instructorForm(); return; }
    if (!vcodeFromLink()) welcomeScreen();
  }
  if (document.body) boot(); else document.addEventListener('DOMContentLoaded', boot);

  /* ======================= Oficina: teléfono, recomendación y activar/desactivar ======================= */
  var STUDENTS = null;
  function refreshStudents() {
    if (!session || session.role !== 'instructor') return Promise.resolve();
    return api('/api/instructor/students').then(function (j) { if (j.ok) { STUDENTS = j.students || []; window.EAE_STUDENTS = STUDENTS; decorateOffice(); try { window.dispatchEvent(new Event('eae-students')); } catch (e) {} } }).catch(function () {});
  }
  function decorateOffice() {
    if (!STUDENTS) return;
    var cards = document.querySelectorAll('#team details.tm');
    cards.forEach(function (d) {
      var uid = d.getAttribute('data-uid');
      var st = STUDENTS.find(function (s) { return s.uid === uid; });
      var box = d.querySelector('.eaeStuBox');
      if (!st) { if (box) box.remove(); return; }
      if (!box) { box = document.createElement('div'); box.className = 'eaeStuBox'; var f = d.querySelector('.ficha'); if (f) f.parentNode.insertBefore(box, f); else d.appendChild(box); }
      var html = '<div>📞 Teléfono: <b>' + esc(st.phone || '—') + '</b> · 🤝 Recomendado por / cómo nos conoció: <b>' + esc(st.referrer || '—') + '</b></div>' +
        '<div class="row"><span>Acceso: ' + (st.active ? '<span class="on">Activo</span>' : '<span class="off">Desactivado</span>') + '</span>' +
        '<button type="button" data-eae-active="' + esc(st.email) + '" data-to="' + (st.active ? '0' : '1') + '">' + (st.active ? '🚫 Desactivar acceso' : '✅ Reactivar acceso') + '</button><span class="egmut" data-eae-st></span></div>' +
        '<div class="row"><span>Correo: <b>' + (st.email_ok === 0 ? 'sin confirmar ⏳' : 'confirmado ✅') + '</b></span></div><div class="row"><span>Contraseña: <b>' + (st.has_pw ? 'creada ✅' : 'todavía no') + '</b></span><button type="button" data-eae-tmp="' + esc(st.email) + '">🔑 Crear contraseña temporal</button></div><div data-eae-tmpout></div>';
      if (box.__h !== html && !box.contains(document.activeElement) && !box.querySelector('.eaeTmp')) { box.innerHTML = html; box.__h = html; }
    });
  }
  function startOfficeEnhancer() {
    injectCss();
    document.addEventListener('click', async function (e) {
      var b = e.target.closest && e.target.closest('[data-eae-tmp]'); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      var email = b.getAttribute('data-eae-tmp');
      if (!confirm('¿Crear una contraseña temporal para ' + email + '? Su contraseña actual deja de servir y, al entrar, tendrá que crear una nueva.')) return;
      b.disabled = true; var j;
      try { j = await api('/api/instructor/temp-password', { method: 'POST', body: { email: email } }); } catch (x) { b.disabled = false; alert(netErr(x)); return; }
      b.disabled = false;
      if (!j.ok) { alert(j.error || 'No se pudo crear.'); return; }
      var box = b.closest('.eaeStuBox'), out = box.querySelector('[data-eae-tmpout]'), pw = String(j.password || '');
      var msg = 'Hola, esta es tu contraseña temporal de la academia: ' + pw + ' . Entra en academia.elaprendizelectrico.com con tu correo (' + email + ') y esta contraseña; la app te pedirá crear una nueva.';
      out.innerHTML = '<div class="eaeTmp"><div>Contraseña temporal (solo se muestra ahora):</div><b>' + esc(pw) + '</b><div class="row"><button type="button" data-c>📋 Copiar</button><a target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(msg) + '">💬 Enviar por WhatsApp</a></div></div>';
      out.querySelector('[data-c]').onclick = async function () { try { await navigator.clipboard.writeText(pw); this.textContent = '✅ Copiada'; } catch (z) { this.textContent = 'Cópiala a mano'; } };
    }, true);
    document.addEventListener('click', async function (e) {
      var b = e.target.closest && e.target.closest('[data-eae-active]'); if (!b) return;
      e.preventDefault(); e.stopPropagation();
      var email = b.getAttribute('data-eae-active'), to = b.getAttribute('data-to') === '1';
      if (!to && !confirm('¿Desactivar el acceso de ' + email + '? No podrá entrar hasta que lo reactives.')) return;
      b.disabled = true;
      try { var j = await api('/api/instructor/student-active', { method: 'POST', body: { email: email, active: to ? 1 : 0 } }); if (!j.ok) alert(j.error || 'No se pudo cambiar el acceso.'); }
      catch (x) { alert(netErr(x)); }
      await refreshStudents(); await fetchDoc('acceso/lista');
    }, true);
    var team = document.getElementById('team');
    if (team && window.MutationObserver) new MutationObserver(function () { decorateOffice(); }).observe(team, { childList: true, subtree: false });
    document.addEventListener('toggle', function () { decorateOffice(); }, true);
    setTimeout(refreshStudents, 2500);
  }

  /* ======================= Usuario ======================= */
  function waitSession() { return session ? Promise.resolve(session) : new Promise(function (r) { sessionWaiters.push(r); }); }
  var USER = {
    id: async function () { var s = await waitSession(); return s.uid; },
    isOwner: async function () { var s = await waitSession(); return s.role === 'instructor'; },
    me: async function () { var s = await waitSession(); return { email: s.email || '', name: s.name || '' }; },
    profiles: async function (ids) {
      var out = {}, c = getCache(), prog = c.progress || {}, sol = c.solicitudes || {};
      (ids || []).forEach(function (id) { var p = prog[id] || {}, q = sol[id] || {}; out[id] = { name: p.alias || q.name || '', email: p.email || q.email || '' }; });
      return out;
    }
  };

  /* ======================= Descargas ======================= */
  var DOWNLOADS = {
    save: async function (o) {
      var data = o && o.data, blob = data instanceof Blob ? data : new Blob([data == null ? '' : data], { type: /\.csv$/i.test(o.filename || '') ? 'text/csv;charset=utf-8' : 'application/octet-stream' });
      var url = URL.createObjectURL(blob), a = document.createElement('a');
      a.href = url; a.download = (o && o.filename) || 'archivo'; a.rel = 'noopener'; a.style.display = 'none';
      document.body.appendChild(a); a.click();
      setTimeout(function () { a.remove(); URL.revokeObjectURL(url); }, 4000);
      return { ok: true };
    }
  };

  /* ======================= Correos (desactivados) ======================= */
  var MCP = {
    callTool: async function () { var e = new Error('En esta versión no se envían correos automáticos. Usa WhatsApp o la descarga directa.'); e.code = 'tool_error'; throw e; },
    listTools: async function () { return []; }
  };

  /* ======================= Lina ======================= */
  function textOf(c) { if (typeof c === 'string') return c; if (Array.isArray(c)) return c.map(function (p) { return typeof p === 'string' ? p : (p && p.text) || ''; }).join(''); return c == null ? '' : String(c); }
  function emit(opts, text) { try { if (opts && typeof opts.onText === 'function') opts.onText({ text: text }); } catch (e) {} }

  /* Lina primero en Workers AI (servidor lina-ia, gratis); si no está o falla, el /api/lina de siempre. */
  var LINA_IA = 'https://lina-ia.eae-aprendiz.workers.dev/';
  var linaIaOff = 0;
  async function linaCall(body) {
    if (Date.now() > linaIaOff) {
      try {
        var h = { 'Content-Type': 'application/json' };
        if (session && session.token) h.Authorization = 'Bearer ' + session.token;
        var r = await fetch(LINA_IA, { method: 'POST', headers: h, body: JSON.stringify(body) });
        var j = await r.json().catch(function () { return {}; }); j.__status = r.status;
        if (j.ok) return j;
        linaIaOff = Date.now() + (j.code === 'rate_limited' ? 10 * 60000 : 60000);
      } catch (e) { linaIaOff = Date.now() + 5 * 60000; }
    }
    return api('/api/lina', { method: 'POST', body: body });
  }

  async function remoteSample(msgs, opts) {
    var tools = (opts && opts.tools) || [];
    var history = msgs.map(function (m) {
      var o = { role: m.role === 'assistant' ? 'assistant' : m.role === 'tool' ? 'tool' : 'user', content: textOf(m.content) };
      if (m.tool_calls) o.tool_calls = m.tool_calls;
      if (m.tool_call_id) o.tool_call_id = m.tool_call_id;
      return o;
    });
    var defs = tools.map(function (t) { return { name: t.name, description: t.description, inputSchema: t.inputSchema }; });
    for (var step = 0; step < 4; step++) {
      var j = await linaCall({ messages: history, tools: defs });
      if (!j.ok) { var er = new Error(j.error || 'Lina no respondió'); er.code = j.code === 'rate_limited' || j.__status === 429 ? 'rate_limited' : 'server_error'; throw er; }
      if (Array.isArray(j.tool_calls) && j.tool_calls.length) {
        history.push({ role: 'assistant', content: j.text || '', tool_calls: j.tool_calls });
        for (var i = 0; i < j.tool_calls.length; i++) {
          var tc = j.tool_calls[i], t = tools.find(function (x) { return x.name === tc.name; }), args = tc.arguments;
          if (typeof args === 'string') { try { args = JSON.parse(args); } catch (x) { args = { consulta: args }; } }
          var out; try { out = t && t.execute ? await t.execute(args || {}) : { aviso: 'Herramienta no disponible' }; } catch (x) { out = { aviso: 'Error al buscar' }; }
          history.push({ role: 'tool', tool_call_id: tc.id, name: tc.name, content: JSON.stringify(out) });
        }
        continue;
      }
      var txt = String(j.text || '').trim(); emit(opts, txt); return { text: txt, model: j.model };
    }
    return { text: '' };
  }

  async function localSample(msgs, opts, busy) {
    var q = textOf(msgs[msgs.length - 1].content).replace(/^[\s\S]*Pregunta del alumno:\s*/, '').trim();
    var tool = ((opts && opts.tools) || []).find(function (t) { return t.name === 'buscar_en_curso'; });
    var r = []; try { r = tool ? await tool.execute({ consulta: q }) : []; } catch (e) { r = []; }
    r = (r || []).filter(function (x) { return x && x.texto; });
    var ans;
    if (r.length) {
      var top = r[0], body = String(top.texto).replace(/\s+/g, ' ').trim();
      if (body.length > 420) body = body.slice(0, 420).replace(/\s+\S*$/, '') + '…';
      ans = (top.titulo ? 'En el curso, «' + top.titulo + '»: ' : 'Esto encontré en el curso: ') + body + (busy ? '' : '\n\n(No pude conectarme con la inteligencia de Lina ahora; te muestro lo que dice el curso.)');
    } else {
      ans = busy ? 'Ahora mismo tengo muchas preguntas a la vez y no encontré eso en el curso. Pregúntamelo con otras palabras, por ejemplo: offset, stub, EPP o descuento del tubo.' : 'No pude conectarme con la inteligencia de Lina ahora, y no encontré eso en el curso. Revisa tu internet e intenta otra vez.';
    }
    emit(opts, ans); return { text: ans, local: true };
  }

  async function SAMPLE(msgs, opts) {
    for (var k = 0; k < 3; k++) {
      try { return await remoteSample(msgs, opts); }
      catch (e) {
        if (e && e.code === 'rate_limited' && !/diario/i.test(e.message || '') && k < 2) { await new Promise(function (r) { setTimeout(r, 2500 * (k + 1)); }); continue; }
        console.warn('Lina en la nube falló, uso el curso', e); return localSample(msgs, opts, e && e.code === 'rate_limited'); 
      }
    }
    return localSample(msgs, opts);
  }

  /* Voz de Lina: audio MP3 generado en lina-ia (/tts). Si falla, la app usa la voz del navegador. */
  var ttsEl = null, ttsStop = null;
  var TTS = {
    speak: function (text, o) {
      return new Promise(function (res, rej) {
        var h = { 'Content-Type': 'application/json' };
        if (session && session.token) h.Authorization = 'Bearer ' + session.token;
        var stopped = false; ttsStop = function () { stopped = true; try { if (ttsEl) ttsEl.pause(); } catch (e) {} var er = new Error('stop'); er.code = 'viewer_stopped'; rej(er); };
        fetch(LINA_IA + 'tts', { method: 'POST', headers: h, body: JSON.stringify({ text: String(text || '') }) })
          .then(function (r) { if (!r.ok) throw new Error('tts ' + r.status); return r.blob(); })
          .then(function (b) {
            if (stopped) return;
            if (!b || b.size < 500) throw new Error('tts vacío');
            var a = new Audio(URL.createObjectURL(b)); ttsEl = a;
            a.onended = function () { res(); }; a.onerror = function () { rej(new Error('audio')); };
            var p = a.play(); if (p && p.catch) p.catch(rej);
          }).catch(function (e) { if (!stopped) rej(e); });
      });
    },
    stop: function () { if (ttsStop) ttsStop(); }
  };

  /* ======================= window.claude ======================= */
  window.claude = {
    use: async function (name) {
      switch (name) {
        case 'user': return USER;
        case 'db': return DB;
        case 'downloads': return DOWNLOADS;
        case 'mcp': return MCP;
        case 'sample': return SAMPLE;
        case 'tts': return null; // la voz de Lina usa la del teléfono (Aura de Cloudflare gasta demasiado cupo)
        case 'dictation': return null;
        default: return null;
      }
    },
    __bridge: { version: 2, api: API, db: DB, session: function () { return session ? { role: session.role, uid: session.uid, email: session.email } : null; } }
  };
})();
