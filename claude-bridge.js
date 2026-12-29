/* claude-bridge.js — Academia EAE, versión de prueba fuera de Claude (Fase 2).
   Reemplaza window.claude.use(...) con:
   - acceso: alumno nuevo (registro con código de 6 dígitos), alumno con código, instructor con PIN (guardado en la nube)
   - base de datos en la nube (Cloudflare D1) a través del Worker academia-eae-api, con copia local para carga instantánea
   - Lina con IA a través del servidor lina-ia (Workers AI, plan gratis; si no hay conexión, busca en el curso)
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
  var MAILD = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'icloud.com', 'live.com', 'aol.com', 'msn.com', 'me.com', 'yahoo.com.mx', 'hotmail.es', 'outlook.es'];
  function lev(a, b) { var m = a.length, n = b.length, d = [], i, j; for (i = 0; i <= m; i++) d[i] = [i]; for (j = 0; j <= n; j++) d[0][j] = j;
    for (i = 1; i <= m; i++) for (j = 1; j <= n; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); }
    return d[m][n]; }
  function mailFix(e, escribe) { e = norm(e); var at = e.lastIndexOf('@'); if (at < 1) return ''; var u = e.slice(0, at), dm = e.slice(at + 1); if (!dm || MAILD.indexOf(dm) >= 0) return ''; var pre = MAILD.filter(function (k) { return k.indexOf(dm) === 0; }); if (escribe && (pre.length || !/\.[a-z]{2,}$/.test(dm))) return ''; if (pre.length) return u + '@' + pre[0]; if (dm.length > 4) { var fin = MAILD.filter(function (k) { return k.length - dm.length <= 3 && k.slice(-dm.length) === dm; }); if (fin.length) return u + '@' + fin[0]; }
    var best = '', bd = 9; MAILD.forEach(function (k) { var x = lev(dm, k) + (/^(gmail|hotmail|outlook|yahoo|icloud)\.com$/.test(k) ? 0 : 1); if (x < bd) { bd = x; best = k; } });
    var base = dm.replace(/\.(con|cmo|ocm|vom|xom|om|co|cm|comm|coom)$/, '.com'); if (base !== dm && MAILD.indexOf(base) >= 0) return u + '@' + base;
    if (bd <= 2 && best) return u + '@' + best; if (!/\./.test(dm)) { MAILD.forEach(function (k) { if (!best || k.split('.')[0] === dm) best = k; }); if (lev(dm, best.split('.')[0]) <= 2) return u + '@' + best; }
    return ''; }
  function wireMailFix(g) { var m = g.querySelector('#egMail'); if (!m) return; var s = document.createElement('div'); s.className = 'egfix'; s.hidden = true; m.insertAdjacentElement('afterend', s);
    /* el error de escritura se corrige solo al salir del campo; si no era eso, se deshace con un toque */
    var arregla = function () { var v = norm(m.value), f = mailFix(v); if (!f || s.dataset.no === v) { if (norm(m.value) !== s.dataset.f) s.hidden = true; return; } m.value = f; s.dataset.f = f; s.hidden = false; s.innerHTML = '✓ Corregimos tu correo: <b>' + esc(f) + '</b> <button type="button" class="egfixb">No, dejar como estaba</button>'; s.querySelector('button').onclick = function () { s.dataset.no = v; m.value = v; s.hidden = true; }; var e = g.querySelector('#egErr'); if (e) e.textContent = ''; };
    m._arregla = arregla; m.addEventListener('blur', arregla); m.addEventListener('change', arregla); m.addEventListener('input', function () { if (norm(m.value) !== s.dataset.f) s.hidden = true; sugiere(); });
    /* reconoce el correo mientras se escribe: primero los que ya entraron en este telefono, completos; si es nuevo, ofrece la terminacion */
    var o = document.createElement('div'); o.className = 'egsug'; o.hidden = true; s.insertAdjacentElement('beforebegin', o);
    var usa = function (e) { m.value = e; o.hidden = true; s.hidden = true; var p = g.querySelector('#egPw'); if (p) p.focus(); };
    var parecido = function (v) { var u = v.split('@')[0]; return misCorreos().filter(function (e) { if (e === v || u.length < 3) return false; var l = e.split('@')[0], n = u.length > 7 ? 2 : u.length > 4 ? 1 : 0; return e.indexOf(v) === 0 || l.indexOf(u) === 0 || lev(u, l) <= n || lev(u, l.slice(0, u.length)) <= n; }); };
    var sugiere = function () { var v = norm(m.value), L = parecido(v), h = ''; if (L.length) h = '<span>Tu correo es:</span>' + L.slice(0, 3).map(function (e) { return '<button type="button" class="yo" data-e="' + esc(e) + '">' + esc(e) + '</button>'; }).join(''); else { var at = v.indexOf('@'), u = at < 0 ? v : v.slice(0, at), d = at < 0 ? '' : v.slice(at + 1); if (u.length > 2 && MAILD.indexOf(d) < 0) { var D = MAILD.slice(0, 5).filter(function (k) { return k.indexOf(d) === 0; }); if (D.length) h = D.map(function (k) { return '<button type="button" data-e="' + esc(u + '@' + k) + '">@' + k + '</button>'; }).join(''); } } o.innerHTML = h; o.hidden = !h; };
    o.onpointerdown = function (e) { e.preventDefault(); }; o.onclick = function (e) { var b = e.target.closest('button'); if (b) usa(b.dataset.e); };
    m.addEventListener('blur', function () { var v = norm(m.value), L = parecido(v); if (!/@[^@]+\.[a-z]{2,}$/.test(v) && L.length === 1) { m.value = L[0]; s.dataset.f = L[0]; s.hidden = false; s.innerHTML = '✓ Tu correo es <b>' + esc(L[0]) + '</b>'; o.hidden = true; } }); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }

  /* ======================= Sesión ======================= */
  var session = lsGet(K.sess, null); // {role, token, uid, email, name, phone, referrer}
  if (session && !session.token) session = null;
  var sessionWaiters = [];
  function eaeCambiaCuenta(uid,email){/* cada alumno con lo suyo: si en este telefono entra otra cuenta, el avance y las marcas de la anterior se guardan aparte y no pasan a la nueva */try{if(!uid)return;var D='eaeDuenoDatos',G='eaeGuard:',prev=localStorage.getItem(D),p=null;if(prev===uid)return;try{p=JSON.parse(localStorage.getItem('eaeAcademy1')||'null')}catch(e){}var n=function(x){return String(x||'').trim().toLowerCase()};if(!prev&&(uid==='instructor'||(p&&p.email&&email&&n(p.email)===n(email)))){localStorage.setItem(D,uid);return}var de=prev||n(p&&p.email)||'antes',R=/^(eaeAcademy1|eaeElecPct|eaeEmtPct|eaeSig_|eaeFinV|eaeCurso1|eaeC1Pct|eaePrac|eaeDiaObra|eaeFalla|eaePlano|eaeStf|eaeAsStu|eae_lncongr|eae_lnlast|eae_iv_|eae_nec_lib|eae_avisos_visto|eae_kitlista|eae_ppecl|eaeIA$)/,K=Object.keys(localStorage),i,k;for(i=0;i<K.length;i++){k=K[i];if(R.test(k)){try{localStorage.setItem(G+de+':'+k,localStorage.getItem(k))}catch(e){}localStorage.removeItem(k)}}for(i=0;i<K.length;i++){k=K[i];if(k.indexOf(G+uid+':')===0||(email&&k.indexOf(G+n(email)+':')===0)){localStorage.setItem(k.slice(k.indexOf(':',G.length)+1),localStorage.getItem(k));localStorage.removeItem(k)}}localStorage.setItem(D,uid)}catch(e){}}
  function saveSession(s) { session = s; if (s && s.uid) eaeCambiaCuenta(s.uid, s.email); if (s) { lsSet(K.sess, s); if (s.email && s.keep !== false) { lsSet('eaeUltCorreo', s.email); lsSet('eaeCorreos', [s.email].concat(misCorreos().filter(function (e) { return e !== s.email; })).slice(0, 5)); } try { localStorage.removeItem('eaeSalio'); } catch (e) {} respalda('guarda'); } else { try { localStorage.removeItem(K.sess); } catch (e) {} lsSet('eaeSalio', 1); respalda('sale'); } }
  /* la sesion y los correos usados en este telefono tienen copia en una galleta del sitio: el iPhone no la borra a los 7 dias */
  window.EAE_SALE = function () { lsSet('eaeSalio', 1); respalda('sale'); };
  function misCorreos() { var L = lsGet('eaeCorreos', []), u = lsGet('eaeUltCorreo', ''); L = Array.isArray(L) ? L.slice() : []; if (u && L.indexOf(u) < 0) L.unshift(u); return L; }
  function respalda(a) { if (!/elaprendizelectrico\.com$/.test(location.hostname) && !window.__pruebaSesion) return Promise.resolve({}); if (a === 'guarda' && (!session || session.role !== 'student' || session.keep === false)) return Promise.resolve({});
    return fetch('/sesion', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ a: a, s: a === 'guarda' ? session : undefined, c: misCorreos() }) }).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; }); }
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
    '#eaeGate .eglogo{display:flex;align-items:center;gap:10px;margin-bottom:12px}#eaeGate .eglogo img{width:56px;height:56px;border-radius:50%}#eaeGate button,#eaeGate input,#eaeGate select{font-family:Montserrat,system-ui,sans-serif}#eaeGate .egh{font:400 27px/1.12 Anton,sans-serif;color:#fff;margin:4px 0 4px}#eaeGate .egh+p{margin:0 0 6px;color:#cbd5e1}#eaeGate .egeye svg{width:24px;height:24px;display:block;margin:auto;fill:none;stroke:#cbd5e1;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#eaeGate .egeye[aria-pressed="true"] .no{display:none}#eaeGate .egmas{margin:14px 0 0;border:1px solid #334155;border-radius:14px}#eaeGate .egmas summary{list-style:none;cursor:pointer;padding:13px 14px;font-weight:700;color:#e2e8f0;display:flex;justify-content:space-between;align-items:center;gap:10px}#eaeGate .egmas summary::-webkit-details-marker{display:none}#eaeGate .egmas summary:after{content:"+";color:#facc15;font-size:22px;line-height:1}#eaeGate .egmas[open] summary:after{content:"–"}#eaeGate .egmas>div{padding:0 14px 14px}#eaeGate .egseg{display:flex;gap:10px;align-items:flex-start;margin:14px 0 0;color:#cbd5e1;font-size:14.5px;line-height:1.45}#eaeGate .egseg svg{flex:none;width:20px;height:20px;margin-top:1px;fill:none;stroke:#4ade80;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#eaeGate .egseg a{color:#93c5fd}' +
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
    '#eaeGate .egwa{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;margin:14px 0 0;color:#cbd5e1;font-size:15px;font-weight:600;text-decoration:none}#eaeGate .egwa svg{color:#4ade80;flex:none}#eaeGate .egwa b{color:#4ade80;text-decoration:underline}#eaeGate .egsug{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 0;font-size:15px;font-weight:700;color:#cbd5e1}#eaeGate .egsug[hidden]{display:none}#eaeGate .egsug span{width:100%}#eaeGate .egsug button{width:auto;min-height:44px;margin:0;padding:8px 14px;border-radius:12px;border:1px solid #475569;background:#1e293b;color:#f8fafc;font:700 15px Montserrat,system-ui,sans-serif}#eaeGate .egsug .yo{width:100%;text-align:left;overflow-wrap:anywhere;background:#14532d;border-color:#22c55e;font-size:16px}#eaeGate .egfix{margin:6px 0 0;padding:10px 12px;border-radius:10px;background:#14532d;color:#dcfce7;font-size:15px;line-height:1.4;overflow-wrap:anywhere}#eaeGate .egfix b{color:#fff;word-break:break-all}#eaeGate .egfixb{display:block;margin-top:8px;width:100%;padding:10px;border:0;border-radius:8px;background:#facc15;color:#0f172a;font:inherit;font-weight:800}#eaeGate .egchg{display:inline-block;margin-top:6px;padding:0;border:0;background:none;color:#facc15;font:inherit;font-weight:700;text-decoration:underline}' +
    '#eaeGate .eg:has(.egwel){overflow:hidden}#eaeGate .eg:has(.egwel) .eglogo{display:none}#eaeGate .egwel .egban{display:block;width:calc(100% + 32px);max-width:none;margin:-18px -16px 14px;height:auto;aspect-ratio:1200/534;object-fit:cover}#eaeGate .egwel .egbig{margin-bottom:4px}#eaeGate .egsub{color:#cbd5e1;margin:0 0 12px}#eaeGate .egpts{list-style:none;padding:0;margin:0 0 14px;display:grid;grid-template-columns:1fr 1fr;gap:8px}#eaeGate .egpts li{display:flex;flex-direction:column;align-items:center;gap:4px;background:#0f172a;border:1px solid #24314d;border-radius:12px;padding:10px 8px;text-align:center}#eaeGate .egpts span{font-size:22px;line-height:1}#eaeGate .egpts b{font-size:13px;font-weight:700;line-height:1.3}#eaeGate .eglina{display:flex;align-items:center;gap:10px;margin:0 0 14px}#eaeGate .eglina img{width:44px;height:44px;border-radius:50%;object-fit:cover;background:#fde68a;flex:none}#eaeGate .eglina p{margin:0;font-size:14px;color:#cbd5e1;text-align:left}' +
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
'#eaeGate .eg:has(.egwel){background:linear-gradient(180deg,#0d2150,#0a1838);border:1px solid #1e3a6b;border-radius:24px;box-shadow:0 10px 40px rgba(0,0,0,.45)}#eaeGate .egbanw{margin:-4px -4px 14px;border-radius:18px;overflow:hidden;border:1px solid #2a4a85;box-shadow:0 0 20px rgba(56,189,248,.12)}#eaeGate .egwel .egban{width:100%;margin:0;border-radius:0}#eaeGate .egwel .egbig{font:400 32px/1.1 Anton,Impact,sans-serif;color:#facc15;letter-spacing:.3px;margin:0 0 8px;text-shadow:0 0 14px rgba(250,204,21,.25)}#eaeGate .egwel .egsub{color:#cbd5e1;font-size:14px;font-weight:500;line-height:1.5;margin:0 0 14px}#eaeGate .egpts li{background:linear-gradient(180deg,#14306a,#0d2150);border:1px solid #2a4a85;border-radius:14px;padding:14px 8px;box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 0 12px rgba(56,189,248,.08)}#eaeGate .egpts span{font-size:32px;filter:drop-shadow(0 3px 4px rgba(0,0,0,.5))}#eaeGate .egpts b{font-size:14px;color:#fff}#eaeGate .eglina{gap:14px;margin:4px 0 6px}#eaeGate .eglf{position:relative;flex:none;width:92px;height:92px;border-radius:50%;border:4px solid #facc15;background:#fde68a;box-shadow:0 0 18px rgba(250,204,21,.35)}#eaeGate .eglf img{width:100%;height:100%;border-radius:50%;object-fit:cover}#eaeGate .eglf i{position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);background:#facc15;color:#0f172a;font:900 14px Montserrat,sans-serif;font-style:normal;padding:1px 12px;border-radius:8px}#eaeGate .eglina p{font-size:16px;font-weight:500;color:#e2e8f0}#eaeGate .eglina p b{color:#fff}#eaeGate .egwel .pri{border-radius:14px;background:linear-gradient(180deg,#fde047,#facc15);color:#0f172a;font-weight:900;box-shadow:0 0 18px rgba(250,204,21,.3)}#eaeGate .egwel .sec{border-radius:14px;background:#0f234f;border:1px solid #2a4a85;color:#fff;font-weight:800}#eaeGate .egmin{margin:12px 0 0;font-size:14px;color:#cbd5e1}' +
    '#eaeGate .eg:has(.egwel){padding:12px 14px 12px}#eaeGate:has(.egwel){padding-top:max(8px,env(safe-area-inset-top));padding-bottom:8px}#eaeGate .egbanw{margin:0 0 8px}#eaeGate .egwel .egban{max-height:22vh;object-fit:cover}#eaeGate .egwel .egbig{font-size:clamp(22px,6.4vw,28px);margin:0 0 4px}#eaeGate .egwel .egsub{font-size:13px;line-height:1.35;margin:0 0 8px}#eaeGate .egpts{gap:6px;margin:0 0 8px}#eaeGate .egpts li{flex-direction:row;justify-content:flex-start;text-align:left;gap:8px;padding:8px 8px}#eaeGate .egpts span{font-size:22px}#eaeGate .egpts b{font-size:12.5px;line-height:1.25}#eaeGate .eglina{margin:0 0 4px;gap:10px}#eaeGate .eglf{width:56px;height:56px;border-width:3px}#eaeGate .eglf i{font-size:11px;padding:0 8px;bottom:-6px}#eaeGate .eglina p{font-size:14px}#eaeGate .egwel .pri,#eaeGate .egwel .sec{min-height:48px;font-size:16px;margin-top:8px}#eaeGate .egmin{margin:8px 0 0;font-size:12.5px}#eaeGate .eg:has(.egwel) .egfoot{margin-top:4px}' +
    '#eaeGate .egcode6{font-size:34px!important;letter-spacing:12px;text-align:center;font-weight:900}' +
    '#eaeGate .egnote{background:#1e293b;border:1px solid #334155;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.45;margin:12px 0 4px;color:#cbd5e1}#eaeGate .egnote .lnk:disabled{opacity:.55}' +
    '#eaeGate .egpw{position:relative}#eaeGate .egpw input{padding-right:48px}#eaeGate .egeye{position:absolute;right:6px;top:50%;transform:translateY(-50%);background:none;border:0;font-size:20px;min-height:40px;min-width:40px;cursor:pointer;padding:0}#eaeGate .egfoot .lnk{display:block;margin:8px auto}' +
    '#eaeGate .egchk{margin:4px 0;font-size:14px;color:#94a3b8}#eaeGate .egpl{color:#94a3b8!important}#eaeGate .egchk.ok{color:#16a34a;font-weight:700}' +
    '#eaeGate .egpaste{width:100%;margin-top:8px}#eaeGate #egInst{display:none!important}.eaeTmp{margin-top:8px;padding:10px;border-radius:10px;background:#fef9c3;color:#0f172a}.eaeTmp b{display:block;font-size:24px;letter-spacing:2px;margin:4px 0}.eaeTmp .row{display:flex;gap:8px;flex-wrap:wrap}.eaeTmp a,.eaeTmp button{padding:8px 12px;border-radius:9px;border:0;background:#16a34a;color:#fff;font-weight:700;text-decoration:none}';
  /* Computadora: la entrada ocupa toda la pantalla, con la academia a la izquierda y el registro a la derecha. En el teléfono no cambia nada */
  var CSS3 = '#eaeGate .egpc{display:none}@media (min-width:900px){' +
    '#eaeGate,#eaeGate:has(.egwel){padding:0;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(440px,.8fr);align-items:stretch;background:#081226}' +
    '#eaeGate .egpc{position:sticky;top:0;display:flex;flex-direction:column;justify-content:flex-end;gap:clamp(10px,1.9vh,20px);height:100vh;overflow:hidden;box-sizing:border-box;padding:clamp(18px,4.5vh,64px) clamp(32px,4.5vw,88px);background:linear-gradient(180deg,rgba(8,18,38,.12) 0,rgba(8,18,38,.55) 38%,rgba(8,18,38,.94) 72%,#081226),url(fotos/pc-entrada.webp) 50% 22%/cover no-repeat #081226}' +
    '#eaeGate .egpc:before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;background:#facc15}' +
    '#eaeGate .egpc .egpill{align-self:flex-start;background:#facc15;color:#0f172a;font:900 14px/1 Montserrat,system-ui,sans-serif;letter-spacing:.06em;padding:10px 18px;border-radius:99px;margin:0}' +
    '#eaeGate .egpc h1{font:400 clamp(40px,4.7vw,78px)/1.03 Anton,Impact,sans-serif;color:#fff;margin:0;text-shadow:0 3px 18px rgba(0,0,0,.6)}#eaeGate .egpc h1 em{font-style:normal;color:#facc15}' +
    '#eaeGate .egpc p.egl{font-size:clamp(16px,1.25vw,21px);line-height:1.5;color:#e6edf8;margin:0;max-width:640px}' +
    '#eaeGate .egpc ul{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;max-width:860px}#eaeGate .egpc li{display:flex;align-items:center;gap:12px;padding:clamp(9px,1.5vh,15px) 14px;border:1px solid #3a5a94;border-radius:14px;background:rgba(10,26,60,.78);font:700 clamp(13px,1vw,15.5px)/1.3 Montserrat,system-ui,sans-serif;color:#fff}#eaeGate .egpc li svg{flex:none;width:30px;height:30px;fill:none;stroke:#facc15;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    '#eaeGate .eg,#eaeGate .eg:has(.egwel){align-self:center;justify-self:center;margin:16px;width:calc(100% - 48px);max-width:460px;padding:24px 30px;border-radius:26px;background:linear-gradient(180deg,#0d2047,#0a1730);border:1.5px solid #3b82f6;box-shadow:0 0 34px rgba(59,130,246,.28);box-sizing:border-box}' +
    '#eaeGate .eglogo,#eaeGate .eg:has(.egwel) .eglogo{display:block;text-align:center;margin:0 0 10px}#eaeGate .eglogo h2,#eaeGate .eglogo img:first-child{display:none}#eaeGate .eglogo:before{content:"";display:block;height:clamp(74px,14vh,130px);background:url(fotos/logo-eae.webp) center/contain no-repeat}#eaeGate .eg:has(.egwel) .eglogo:before{height:clamp(120px,25vh,200px)}' +
    '#eaeGate .egwel .egbanw,#eaeGate .egwel .egpts,#eaeGate .egwel .eglina,#eaeGate .egwel .egsub{display:none}' +
    '#eaeGate .egwel .egbig{font-size:0;text-align:center;margin:8px 0 4px;color:#fff;text-shadow:none}#eaeGate .egwel .egbig:before{content:"Bienvenido a la academia";display:block;font:800 26px/1.2 Montserrat,system-ui,sans-serif;letter-spacing:0}#eaeGate .egwel .egbig:after{content:"Entra a tu cuenta o crea una nueva.";display:block;font:500 16px/1.5 Montserrat,system-ui,sans-serif;color:#cbd5e1;letter-spacing:0;margin-top:4px}' +
    '#eaeGate label{margin-top:8px}#eaeGate input,#eaeGate select{padding:10px 12px}#eaeGate .egerr{margin:4px 0 0}#eaeGate .egerr:empty{min-height:0}#eaeGate button.pri{margin-top:12px;min-height:50px}#eaeGate .egwel .pri,#eaeGate .egwel .sec{min-height:60px;font-size:18px;margin-top:14px}#eaeGate .egwel .egmin{font-size:15px;margin-top:16px}#eaeGate button.pri:hover,#eaeGate button.sec:hover{filter:brightness(1.08)}#eaeGate button:focus-visible,#eaeGate input:focus-visible{outline:3px solid #38bdf8;outline-offset:2px}}' +
    '@media (min-width:900px) and (max-height:620px){#eaeGate .egpc li:nth-child(n+4){display:none}}';
  /* Página larga para quien entra desde una computadora sin cuenta: todo lo que hay adentro, sin registrarse */
  var CSS4 = '#eaeGate .pln,#eaeGate .plb{display:none}@media (min-width:900px){' +
    '#eaeGate:has(.egwel){grid-template-rows:auto auto auto}#eaeGate:has(.egwel) .pln{display:flex;grid-column:1/-1;position:sticky;top:0;z-index:5;align-items:center;gap:clamp(14px,2vw,34px);padding:0 clamp(24px,4.5vw,88px);height:62px;background:rgba(8,18,38,.96);border-bottom:1px solid #1e3a6b}#eaeGate .pllg{width:104px;height:54px;background:url(fotos/logo-eae.webp) left center/contain no-repeat;margin-right:auto}#eaeGate .pln a{color:#e6edf8;text-decoration:none;font:700 15px Montserrat,system-ui,sans-serif}#eaeGate .pln a:hover{color:#facc15}#eaeGate .plen{border:0;border-radius:10px;background:#facc15;color:#0f172a;font:800 15px Montserrat,system-ui,sans-serif;padding:10px 20px;cursor:pointer}' +
    '#eaeGate:has(.egwel) .egpc{position:relative;top:auto;height:auto;min-height:calc(100vh - 62px)}#eaeGate:has(.egwel) .plb{display:block;grid-column:1/-1;border-top:1px solid #1e3a6b}' +
    '#eaeGate .plb section{padding:clamp(36px,6vh,72px) clamp(24px,4.5vw,88px)}#eaeGate .plal{background:#0c1a38}#eaeGate .plb h2{font:400 clamp(30px,3vw,46px)/1.1 Anton,Impact,sans-serif;color:#fff;margin:0 0 8px}#eaeGate .plx{font-size:17px;line-height:1.55;color:#cbd5e1;margin:0 0 20px;max-width:760px}' +
    '#eaeGate .plm{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}#eaeGate .plm div{position:relative;padding:18px 18px 16px 70px;border-radius:16px;background:linear-gradient(180deg,#0f2450,#0b1a3b);border:1px solid #2a4a85}#eaeGate .plm i{position:absolute;left:16px;top:18px;width:38px;height:38px;border-radius:11px;background:#facc15;color:#0f172a;display:grid;place-items:center;font:400 20px Anton,Impact,sans-serif}#eaeGate .plm b{font-size:18px;color:#fff}#eaeGate .plm p{margin:4px 0 8px;font-size:15px;line-height:1.45;color:#cbd5e1}#eaeGate .plm small{color:#facc15;font-weight:700;font-size:14px}' +
    '#eaeGate .pls{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}#eaeGate .pls figure{margin:0;border-radius:18px;overflow:hidden;background:#0b1a3b;border:1px solid #2a4a85}#eaeGate .pls img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}#eaeGate .pls figcaption{padding:14px 16px 16px}#eaeGate .pls b{display:block;font-size:18px;color:#fff}#eaeGate .pls span{font-size:15px;line-height:1.45;color:#cbd5e1}' +
    '#eaeGate .pl2{display:grid;grid-template-columns:1fr 1fr;gap:18px}#eaeGate .plcx{display:flex;gap:20px;align-items:center;padding:20px;border-radius:18px;background:linear-gradient(180deg,#0f2450,#0b1a3b);border:1px solid #2a4a85}#eaeGate .plcx img{width:118px;height:118px;border-radius:50%;object-fit:cover;border:4px solid #facc15;flex:none}#eaeGate .plcx h3{margin:0 0 6px;font-size:20px;color:#fff}#eaeGate .plcx p{margin:0;font-size:16px;line-height:1.5}' +
    '#eaeGate .plce{display:grid;grid-template-columns:260px 1fr;gap:36px;align-items:center}#eaeGate .plse{height:200px;border-radius:14px;border:3px solid #c9a24a;background:url(fotos/logo-eae.webp) center/62% no-repeat #fbf7ec;box-shadow:inset 0 0 0 6px #fbf7ec,inset 0 0 0 7px #c9a24a}' +
    '#eaeGate .plp{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:14px}#eaeGate .plp div{padding:18px;border-radius:14px;border:1px solid #24427a;background:#0b1a3b;opacity:.8}#eaeGate .plp .si{opacity:1;border-color:#facc15}#eaeGate .plp b{display:block;color:#fff;font-size:17px;margin-bottom:4px}#eaeGate .plp span{color:#94a3b8;font-size:14px;font-weight:700}#eaeGate .plp .si span{color:#4ade80}' +
    '#eaeGate .plf{max-width:900px;margin-top:14px}#eaeGate .plf details{background:#0f2450;border:1px solid #2a4a85;border-radius:14px;padding:14px 18px;margin:0 0 10px}#eaeGate .plf summary{font-weight:800;font-size:17px;color:#fff;cursor:pointer}#eaeGate .plf p{margin:10px 0 0;font-size:16px;line-height:1.55}' +
    '#eaeGate .plfin{text-align:center}#eaeGate .plfin .plx{margin:0 auto 18px}#eaeGate .plcta{border:0;border-radius:14px;background:#facc15;color:#0f172a;font:900 19px Montserrat,system-ui,sans-serif;padding:18px 44px;cursor:pointer}#eaeGate .plav{text-align:center;font-size:13px;color:#94a3b8;margin:0;padding:18px}}';
  var PLN = '<nav class="pln"><span class="pllg"></span><a href="#" data-ir="aprende">Qué aprendes</a><a href="#" data-ir="simula">Simuladores</a><a href="#" data-ir="cert">Certificado</a><a href="#" data-ir="prox">Cursos</a><a href="#" data-ir="faq">Preguntas</a><button type="button" class="plen" data-pl="entrar">Entrar</button></nav>', PLB = '<div class="plb"><section id="pl-aprende"><h2>Qué vas a aprender</h2><p class="plx">Tres cursos, cada uno con su examen y su certificado. Cada lección tiene explicación y práctica.</p><h2>Electricidad Básica</h2><div class="plm"><div><i>1</i><b>Electricidad y circuitos</b><p>Voltage, ley de Ohm, serie, paralelo y motores.</p></div><div><i>2</i><b>Seguridad en la obra</b><p>OSHA, PPE, lockout, arc flash y emergencias.</p></div><div><i>3</i><b>Herramientas y multímetro</b><p>Tu bolsa, sus nombres en inglés y cómo medir.</p></div><div><i>4</i><b>Medidas y matemáticas</b><p>La cinta, fracciones, porcentajes y repartos.</p></div><div><i>5</i><b>Cables, panel y ground</b><p>Wires, boxes, breakers, GFCI, AFCI y bonding.</p></div><div><i>6</i><b>Switches, receptacles y luces</b><p>Conectar, probar y mejorar una casa.</p></div><div><i>7</i><b>Motores, solar, EV y bajo voltaje</b><p>Control, cargadores, energía solar, alarmas y datos.</p></div><div><i>8</i><b>Fallas, código y tu trabajo</b><p>Diagnóstico, NEC, cotizar, inspección y entrevista.</p></div></div><h2 style="margin-top:28px">Doblado de Tubo EMT</h2><div class="plm"><div><i>1</i><b>Conceptos</b><p>Qué es el EMT, los dobleces, la geometría y las reglas.</p></div><div><i>2</i><b>Materiales</b><p>Connectors, couplings, boxes y soportes por su nombre.</p></div><div><i>3</i><b>Taller de dobleces</b><p>Del 90° al saddle, con ejercicios.</p></div><div><i>4</i><b>Simulador de doblado</b><p>90°, offsets, saddles, kick, box y rolling offset.</p></div><div><i>5</i><b>Corrige e instala</b><p>Errores, cuentas, tablas y prueba.</p></div></div><h2 style="margin-top:28px">Lectura de Planos Residenciales</h2><div class="plm"><div><i>1</i><b>Planos y símbolos</b><p>Escalas, símbolos y las hojas del plano.</p></div><div><i>2</i><b>Electricidad y seguridad</b><p>Lo que debes saber antes de tocar un cable.</p></div><div><i>3</i><b>Switches y lights</b><p>Qué controla cada switch en el plano.</p></div><div><i>4</i><b>Receptacles y protección</b><p>Dónde van, GFCI y AFCI.</p></div><div><i>5</i><b>Panel, service y conduit</b><p>Circuits, breakers y tubería.</p></div><div><i>6</i><b>Low voltage</b><p>Data, cámaras y timbre.</p></div><div><i>7</i><b>Del plano a la inspección</b><p>El trabajo completo en una casa.</p></div></div></section><section id="pl-simula" class="plal"><h2>Practica en simuladores</h2><p class="plx">Te equivocas aquí, no en la obra.</p><div class="pls"><figure><img src="fotos/pc-doblez.webp" alt="Doblado de Tubo EMT" loading="lazy"><figcaption><b>Doblado de Tubo EMT</b><span>Mide, marca, dobla y conecta el tubo a su caja.</span></figcaption></figure><figure><img src="fotos/pc-sim-circuito.webp" alt="Circuitos" loading="lazy"><figcaption><b>Circuitos</b><span>Sigue la corriente del panel a la luz y encuentra la falla.</span></figcaption></figure><figure><img src="fotos/pc-sim-seguridad.webp" alt="Seguridad" loading="lazy"><figcaption><b>Seguridad</b><span>Mira qué pasa cuando algo está mal, sin lastimarte.</span></figcaption></figure><figure><img src="fotos/pc-sim-plano.webp" alt="Plano eléctrico" loading="lazy"><figcaption><b>Plano eléctrico</b><span>Enciende capas y sigue cada circuito hasta el panel.</span></figcaption></figure><figure><img src="fotos/pc-sim-cinta.webp" alt="Cinta métrica" loading="lazy"><figcaption><b>Cinta métrica</b><span>Los trucos para medir bien y no desperdiciar tubo.</span></figcaption></figure><figure><img src="fotos/pc-sim-ac.webp" alt="Corriente AC y DC" loading="lazy"><figcaption><b>Corriente AC y DC</b><span>Ve la corriente en un osciloscopio.</span></figcaption></figure></div></section><section class="pl2"><div class="plcx"><img src="fotos/instructor-eae.webp" alt="Jesús Moreno, instructor" loading="lazy"><div><h3>Tu instructor: Jesús Moreno</h3><p>El Aprendiz Eléctrico. Te enseña el oficio como se hace en la obra, con palabras sencillas y en español.</p></div></div><div class="plcx"><img src="fotos/lina2_cara.webp" alt="Lina, la tutora" loading="lazy"><div><h3>Lina, tu tutora</h3><p>Te explica cada parte con su voz y responde tus dudas mientras estudias.</p></div></div></section><section id="pl-cert" class="plal"><div class="plce"><div class="plse" aria-hidden="true"></div><div><h2>Certificado de la academia</h2><p class="plx">Cada curso tiene el suyo. <b>Electricidad Básica:</b> al terminar los módulos y aprobar el examen final. <b>Doblado de Tubo EMT:</b> además haces tu práctica supervisada con el instructor, por video en vivo desde cualquier lugar, o en persona solamente en Charlotte, Carolina del Norte.</p><p class="plx">Trae un código QR para que cualquiera pueda comprobar que es verdadero.</p></div></div></section><section id="pl-prox"><h2>Cursos</h2><div class="plp"><div class="si"><b>Electricidad Básica</b><span>Disponible ahora</span></div><div class="si"><b>Doblado de Tubo EMT</b><span>Disponible ahora</span></div><div><b>Lectura de Planos Residenciales</b><span>Disponible ahora</span></div><div><b>Lectura de Planos Industriales</b><span>Próximamente</span></div><div><b>Data Centers</b><span>Próximamente</span></div><div><b>Electrical Foreman</b><span>Próximamente</span></div><div><b>Preparación para la Licencia</b><span>Próximamente</span></div></div></section><section id="pl-faq" class="plal"><h2>Preguntas frecuentes</h2><div class="plf"><details><summary>¿El curso es gratis?</summary><p>Sí, empiezas gratis: creas tu cuenta con tu correo y entras.</p></details><details><summary>¿Necesito saber inglés?</summary><p>No. El curso está en español. Los materiales, herramientas y equipos se enseñan con su nombre en inglés, porque así los llaman en la obra.</p></details><details><summary>¿Para quién es?</summary><p>Para ayudantes que quieren crecer y para quien quiere empezar desde cero en el oficio, sobre todo en obra comercial en Estados Unidos.</p></details><details><summary>¿Me da la licencia de electricista?</summary><p>No. Recibes un certificado de la academia. La licencia la da cada estado, con sus propios requisitos de horas y examen.</p></details><details><summary>¿Cuánto tiempo toma?</summary><p>Depende de ti. Haces tu plan con los días y minutos que tengas y la academia te dice la fecha en que terminas.</p></details></div></section><section class="plfin"><h2>Empieza hoy</h2><p class="plx">Crea tu cuenta gratis en menos de un minuto.</p><button type="button" class="plcta" data-pl="nuevo">Crear mi cuenta</button></section><p class="plav">La academia da un certificado propio al terminar. No prometemos licencia ni empleo. © El Aprendiz Eléctrico</p></div>';
  var esPC = function () { try { return matchMedia('(min-width:900px)').matches && !/iPhone|iPad|Android/i.test(navigator.userAgent); } catch (e) { return false; } };
  var PCPANEL = '<aside class="egpc"><p class="egpill">ACADEMIA EN ESPAÑOL</p><h1>Aprende el oficio<br>de <em>electricista</em></h1><p class="egl">Clases cortas, simuladores, examen y certificado. Con las palabras en inglés que se usan en la obra.</p><ul>' +
    '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg><span>Electricidad Básica</span></li>' +
    '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3v9a8 8 0 0 0 8 8h9"/><path d="M8 3v9a4 4 0 0 0 4 4h9"/></svg><span>Doblado de Tubo EMT</span></li>' +
    '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="M4 10h7M11 4v9M15 20v-6h5"/></svg><span>Lectura de Planos Residenciales</span></li>' +
    '<li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V10l6 4v-4l6 4V4h6v17z"/><path d="M7 18h2M12 18h2M17 18h1"/></svg><span>Lectura de Planos Industriales <small>Próximamente</small></span></li>' +
    '<li><img src="fotos/lina2_cara.webp" alt="" style="width:38px;height:38px;border-radius:50%;border:2px solid #facc15;object-fit:cover;flex:none">Lina, tu tutora, en cada lección</li>' +
    '</ul></aside>';
  function injectCss() { if (document.getElementById('eaeBridgeCss')) return; var s = document.createElement('style'); s.id = 'eaeBridgeCss'; s.textContent = CSS + CSS2 + '#eaeGate .egpts.egcur{grid-template-columns:1fr;gap:0;background:#0b1b42;border:1px solid #2a4a85;border-radius:16px;overflow:hidden;margin:2px 0 10px}#eaeGate .egpts.egcur li{display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:12px;text-align:left;padding:12px 14px;border:0;border-radius:0;background:none;box-shadow:none}#eaeGate .egpts.egcur li+li{border-top:1px solid #1e3a6b}#eaeGate .egcur svg{width:24px;height:24px;flex:none;fill:none;stroke:#facc15;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}#eaeGate .egpts.egcur b{flex:1;font-size:15.5px;line-height:1.25;font-weight:700;color:#fff}#eaeGate .egcur em{flex:none;font-style:normal;font-size:12.5px;font-weight:700;color:#4ade80}#eaeGate .egcur .pr svg{stroke:#93a9d1}#eaeGate .egcur .pr em{color:#93a9d1}#eaeGate .egpc small{font-size:.72em;font-weight:700;color:#93a9d1;margin-left:6px}@media(max-width:899px){#eaeGate .egpts.egcur li{padding:10px 14px}#eaeGate .egpts.egcur b{font-size:15px}#eaeGate .egcur em{font-size:12px}}@media(max-width:374px){#eaeGate .egpts.egcur li{flex-wrap:wrap;column-gap:10px;row-gap:0;padding:8px 12px}#eaeGate .egpts.egcur b{font-size:14.5px}#eaeGate .egcur em{flex:0 0 100%;padding-left:34px}}' + CSS3 + CSS4; (document.head || document.documentElement).appendChild(s); }
  function gate() { return document.getElementById('eaeGate'); }
  function closeGate() { if (window.EAE_SHELL && session) { location.reload(); return; } var g = gate(); if (g) g.remove(); document.documentElement.style.overflow = ''; addSalir(); }
  /* Cuadros de código: al pegar, busca los números dentro de todo lo que se copió del correo */
  function digitsOf(t, n) { t = String(t || ''); if (n === 6) { var m = t.match(/(?:^|\D)(\d{6})(?!\d)/) || t.replace(/\s+/g, '').match(/(\d{6})/); if (m) return m[1]; } var d = t.replace(/\D/g, ''); return n === 4 ? d.slice(-4) : d.slice(0, n); }
  document.addEventListener('paste', function (e) { var i = e.target; if (!i || !i.matches || !i.matches('#eaeGate input[data-n]')) return; var t = ''; try { t = (e.clipboardData || window.clipboardData).getData('text'); } catch (x) {} if (!t) return; e.preventDefault(); i.value = digitsOf(t, +i.dataset.n); i.dispatchEvent(new Event('input', { bubbles: true })); }, true);
  document.addEventListener('input', function (e) { var i = e.target; if (!i || !i.matches || !i.matches('#eaeGate input[data-n]')) return; var n = +i.dataset.n, v = i.value; if (/\D/.test(v) || v.length > n) { var c = digitsOf(v, n); if (c !== v) i.value = c; } }, true);
  function openGate(inner) {
    injectCss(); var g = gate(); if (!g) { g = document.createElement('div'); g.id = 'eaeGate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-label', 'Entrar a la academia'); g.setAttribute('aria-modal', 'true'); (document.body || document.documentElement).appendChild(g); }
    document.documentElement.style.overflow = 'hidden';
    if (esPC()) inner = inner.replace(/abierta en este teléfono/g, 'abierta en esta computadora').replace(/desde cualquier teléfono/g, 'desde cualquier teléfono o computadora');
    g.innerHTML = (/class="egwel"/.test(inner) ? PLN : '') + PCPANEL + '<div class="eg">' + (session || !window.EAE_SHELL || /egcode6|new-password/.test(inner) ? '' : '<button type="button" id="egCierra" aria-label="Cerrar y ver los cursos" style="position:absolute;top:max(10px,env(safe-area-inset-top));right:10px;z-index:6;width:48px;height:48px;border:0;border-radius:50%;background:rgba(15,23,42,.72);color:#fff;font:700 26px/1 system-ui;cursor:pointer">×</button>') + '<div class="eglogo"><img src="fotos/logo-redondo3.webp" width="56" height="56" alt=""><h2>Academia<br>El Aprendiz Eléctrico</h2></div>' + inner + '<a class="egwa" target="_blank" rel="noopener" href="https://wa.me/17047055449?text=' + encodeURIComponent('Hola, necesito ayuda para entrar a la academia.') + '"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.700 13.600L3 21l4.500-1.200A9 9 0 1 0 12 3zM9 8.500c0 4 2.500 6.500 6.500 6.500"/></svg><span>¿Necesitas ayuda? <b>Habla con un asesor</b></span></a></div>' + (/class="egwel"/.test(inner) ? PLB : '');
    g.scrollTop = 0; { var xc = g.querySelector('#egCierra'); if (xc) xc.onclick = saleGate; }
    g.onclick = function (e) { var a = e.target.closest && e.target.closest('[data-ir],[data-pl]'); if (!a) return; e.preventDefault(); if (a.dataset.pl) { g.scrollTop = 0; if (a.dataset.pl === 'nuevo') newStudentForm(); else loginForm(); return; } var t = document.getElementById('pl-' + a.dataset.ir); if (t) g.scrollTo({ top: t.offsetTop - 62, behavior: 'smooth' }); };
    try { wireMailFix(g); } catch (e) {}
    return g;
  }
  function addSalir() {
    if (document.getElementById('eaeSalir') || !session) return;
    var b = document.createElement('button'); b.id = 'eaeSalir'; b.type = 'button'; b.textContent = session.role === 'instructor' ? '⎋ Salir (instructor)' : '⎋ Salir';
    b.title = 'Cerrar sesión';
    b.onclick = function () { if (confirm('¿Cerrar sesión aquí? Tu avance queda guardado en la nube.')) { saveSession(null); try { localStorage.removeItem(K.prog); } catch (e) {} location.hash = ''; location.reload(); } };
    document.body.appendChild(b);
  }
  function tabs(active) {
    return '<div class="egtabs" role="tablist"><button type="button" role="tab" id="egTabNew" class="' + (active === 'new' ? 'on' : '') + '">Soy nuevo</button><button type="button" role="tab" id="egTabCode" class="' + (active === 'code' ? 'on' : '') + '">Ya tengo cuenta</button></div>';
  }
  function wireTabs(g) { g.querySelector('#egTabNew').onclick = newStudentForm; g.querySelector('#egTabCode').onclick = function () { loginForm(); }; }
  function netErr(e) { return 'No pudimos conectar. Revisa tu internet e intenta otra vez.'; }

  // Guarda nombre y correo en el avance local para que la app no vuelva a pedirlos.
  function primeProgress(name, email) {
    try { var p = JSON.parse(localStorage.getItem(K.prog) || 'null'); if (!p || typeof p.xp !== 'number') p = { xp: 0, done: {} }; if (name) p.alias = String(name).slice(0, 60); if (email) p.email = norm(email); localStorage.setItem(K.prog, JSON.stringify(p)); } catch (e) {}
  }

  var OJO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path class="no" d="M4 4l16 16"/></svg>';
  function marcaOjo(g, ve) { var b = g.querySelector('.egeye'); b.setAttribute('aria-pressed', ve ? 'true' : 'false'); b.setAttribute('aria-label', ve ? 'Ocultar contraseña' : 'Mostrar contraseña'); }
  var SEGURO = '<p class="egseg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8.500-7 10-4-1.500-7-5-7-10V6z"/><path d="M9 12l2.200 2.200L15 10.300"/></svg><span>Es gratis y no pedimos tarjeta. Tus datos solo los ve tu instructor. <a href="https://elaprendizelectrico.com/privacy.html?lang=es" target="_blank" rel="noopener">Privacidad</a> y <a href="https://elaprendizelectrico.com/terms.html?lang=es" target="_blank" rel="noopener">términos</a></span></p>';
  var LASTREG = null;
  function newStudentForm() {
    var g = openGate(tabs('new') + '<div class="egstep"><i class="on"></i><i></i><i></i></div><p class="egpl">Paso 1 de 3 · Tus datos</p><h3 class="egh">Crea tu cuenta gratis</h3><p>Con tu nombre y tu correo es suficiente.</p>' +
      '<label for="egName">Tu nombre y apellido</label><input id="egName" autocomplete="name" maxlength="60" placeholder="Ej.: Juan Pérez"><p class="egmut" style="margin:4px 0 0">Así va a salir en tu certificado.</p>' +
      '<label for="egMail">Correo electrónico</label><input id="egMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Ej.: juan@gmail.com">' +
      '<details class="egmas"' + (LASTREG && (LASTREG.phone || LASTREG.ref) ? ' open' : '') + '><summary>Más datos, si quieres</summary><div><label for="egTel">Número de teléfono <small class="egmut">(opcional: sirve para recuperar tu contraseña)</small></label><input id="egTel" type="tel" inputmode="tel" autocomplete="tel" maxlength="25" placeholder="Ej.: 704 555 1234">' +
      '<label for="egRef">¿Cómo nos conociste? <small class="egmut">(opcional)</small></label><select id="egRef"><option value="" disabled selected>Toca para escoger…</option><option>YouTube</option><option>TikTok</option><option>Facebook</option><option>Instagram</option><option>WhatsApp</option><option>Un amigo o familiar</option><option>Un compañero de trabajo</option><option>Google</option><option>Otro</option></select>' +
      '<div id="egRefMore" hidden><label for="egRefName" id="egRefLbl">¿Cómo se llama?</label><input id="egRefName" maxlength="50" placeholder="Ej.: Carlos Gómez"></div></div></details>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p>' +
      '<button class="pri" id="egGo" type="button">Continuar</button>' +
      '<p class="egmut" style="margin:10px 0 0;text-align:center">Te enviamos un código a tu correo para confirmarlo.</p>' + SEGURO +
      '<div class="egfoot"><button class="lnk" id="egInst" type="button">Soy el instructor</button></div>');
    wireTabs(g);
    var errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    var rs = g.querySelector('#egRef'), rm = g.querySelector('#egRefMore'), rl = g.querySelector('#egRefLbl'), ri = g.querySelector('#egRefName');
    var LR = LASTREG;
    rs.onchange = function () { var v = rs.value, need = /amigo|compañero|Otro/.test(v); rm.hidden = !need; ri.value = ''; g.querySelector('#egErr').textContent = '';
      rl.textContent = v === 'Otro' ? '¿Cómo nos conociste?' : '¿Cómo se llama? (si quieres)'; ri.placeholder = v === 'Otro' ? 'Cuéntanos en pocas palabras' : 'Ej.: Carlos Gómez'; if (!need) ri.value = ''; else setTimeout(function () { ri.focus(); }, 50); };
    if (LR) { g.querySelector('#egName').value = LR.name || ''; g.querySelector('#egMail').value = LR.email || ''; g.querySelector('#egTel').value = LR.phone || ''; if (LR.ref) { rs.value = LR.ref; rs.onchange(); ri.value = LR.more || ''; } setTimeout(function () { var m = g.querySelector('#egMail'); m.focus(); try { m.setSelectionRange(m.value.length, m.value.length); } catch (e) {} m.dispatchEvent(new Event('input')); }, 80); }
    var go = async function () {
      var refSel, refMore; var name = g.querySelector('#egName').value.replace(/\s+/g, ' ').trim(), email = norm(g.querySelector('#egMail').value), phone = g.querySelector('#egTel').value.trim(), refSel = g.querySelector('#egRef').value, refMore = g.querySelector('#egRefName').value.replace(/\s+/g, ' ').trim(), referrer = (refSel && refMore ? refSel + ': ' + refMore : refSel).slice(0, 80);
      errEl.textContent = '';
      if (name.length < 2) { errEl.textContent = 'Escribe tu nombre.'; return; }
      if (g.querySelector('#egMail')._arregla) { g.querySelector('#egMail')._arregla(); email = norm(g.querySelector('#egMail').value); }
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) { errEl.textContent = 'Escribe tu correo completo (ej.: juan@gmail.com).'; return; }
      if (phone && phone.replace(/\D/g, '').length < 7) { errEl.textContent = 'Revisa tu teléfono (ej.: 704 555 1234) o déjalo vacío.'; return; }
      LASTREG = { name: name, email: email, phone: phone, ref: refSel, more: refMore };
      btn.disabled = true; btn.textContent = 'Enviando el código a tu correo…';
      var j;
      try { j = await api('/api/auth/start', { method: 'POST', auth: false, body: { name: name, email: email, phone: phone, referrer: referrer } }); }
      catch (e) { btn.disabled = false; btn.textContent = 'Continuar'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = 'Continuar';
      if (!j.ok) {
        errEl.textContent = j.error || 'No se pudo registrar. Intenta otra vez.';
        if (j.code === 'exists') { var l = document.createElement('button'); l.type = 'button'; l.className = 'lnk'; l.textContent = 'Ir a «Ya tengo cuenta»'; l.onclick = function () { loginForm(email); }; errEl.appendChild(document.createElement('br')); errEl.appendChild(l); }
        return;
      }
      emailCodeScreen(email, 'reg', name);
    };
    btn.onclick = go;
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
      saveSession({ role: 'student', token: j.token, uid: j.student.uid, email: j.student.email, name: j.student.name, phone: j.student.phone, referrer: j.student.referrer });
      primeProgress(j.student.name, j.student.email);
      location.hash = ''; location.reload();
    };
    btn.onclick = go;
    g.querySelectorAll('input').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }); });
    g.querySelector('#egInst').onclick = instructorForm;
  }

  // ===== Registro nuevo: código por correo + contraseña (20-12-2026) =====
  function welcomeScreen() {
    var g = openGate('<div class="egwel"><div class="egbanw"><img class="egban" src="fotos/portada-eae6.webp" srcset="fotos/portada-eae6-720.webp 720w, fotos/portada-eae6.webp 1200w" sizes="94vw" alt="El Aprendiz Eléctrico" width="1200" height="534"></div>' +
      '<p class="egbig">Aprende el oficio de electricista</p><p class="egsub">Cursos en español para la obra en EE.\u00a0UU.<br>Con simuladores, examen y certificado.</p>' +
      '<ul class="egpts egcur" aria-label="Cursos"><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg><b>Electricidad Básica</b><em>Disponible</em></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3v9a8 8 0 0 0 8 8h9"/><path d="M8 3v9a4 4 0 0 0 4 4h9"/></svg><b>Doblado de Tubo EMT</b><em>Disponible</em></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4z"/><path d="M4 10h7M11 4v9M15 20v-6h5"/></svg><b>Lectura de Planos Residenciales</b><em>Disponible</em></li><li class="pr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V10l6 4v-4l6 4V4h6v17z"/><path d="M7 18h2M12 18h2M17 18h1"/></svg><b>Lectura de Planos Industriales</b><em>Próximamente</em></li></ul>' +
      '<div class="eglina"><span class="eglf"><img src="fotos/lina2_cara_192.webp" width="64" height="64" alt=""><i>Lina</i></span><p><b>Lina</b>, tu tutora, te acompaña en cada lección.</p></div>' +
      '<button class="pri" id="egNew" type="button">Soy nuevo · Crear mi cuenta</button><button class="sec" id="egHave" type="button">Ya tengo cuenta · Entrar</button><p class="egmin">Gratis para empezar, sin tarjeta</p><button class="lnk egsolo" id="egSolo" type="button">Solo quiero ver los cursos ›</button></div>' +
      '<div class="egfoot"><button class="lnk" id="egInst" type="button">Soy el instructor</button></div>');
    g.querySelector('#egNew').onclick = newStudentForm; g.querySelector('#egHave').onclick = function () { loginForm(); }; g.querySelector('#egInst').onclick = instructorForm; g.querySelector('#egSolo').onclick = saleGate;
  }
  /* salir de la entrada sin cuenta: deja ver el catalogo. No se ofrece si ya hay un codigo o una contraseña a medias */
  function saleGate() { if (session || !gate()) return; try { history.replaceState(null, '', '#hub'); } catch (e) { location.hash = '#hub'; } location.reload(); }
  document.addEventListener('keydown', function (e) { var g = gate(); if (e.key === 'Escape' && g && g.querySelector('#egCierra')) saleGate(); });
  function wireEnter(g, go) { g.querySelectorAll('input').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }); }); }
  /* abierta desde el icono de la pantalla de inicio: en iPhone el boton del correo abre Safari, que es otra memoria */
  function enIcono() { try { return navigator.standalone === true || matchMedia('(display-mode: standalone)').matches; } catch (e) { return false; } }
  function emailCodeScreen(email, purpose, name, autoCode) {
    var reg = purpose === 'reg';
    var pv = lsGet('eaePend', null); lsSet('eaePend', { email: email, purpose: purpose, name: name || '', at: pv && pv.email === email && pv.purpose === purpose && Date.now() - pv.at < 9e5 ? pv.at : Date.now() });
    var g = openGate((reg ? '<div class="egstep"><i class="on"></i><i class="on"></i><i></i></div><p class="egpl">Paso 2 de 3 · Confirma tu correo</p>' : '<p class="egpl">Recuperar contraseña</p>') + (reg ? '' : '<p class="egbig">Revisa tu correo</p><p>Te enviamos una <b>contraseña temporal</b> de 6 números a <b>' + esc(email) + '</b>. Escríbela aquí y crea tu contraseña nueva.</p>') + (!reg ? '' :
      '<p class="egbig">Revisa tu correo 📩</p><p>Te enviamos un mensaje a <b>' + esc(email) + '</b>. ' + (enIcono() ? 'Ábrelo, copia el <b>código de 6 números</b> y escríbelo aquí:' : 'Ábrelo y toca <b>«Confirmar mi correo»</b>, o escribe aquí el código de 6 números:') + '' + (reg ? '<br><button class="egchg" id="egChg" type="button">¿Está mal tu correo? Cámbialo</button>' : '') + '</p>') +
      '<input id="egCodeIn" class="code egcode6" type="text" inputmode="numeric" pattern="[0-9]*" data-n="6" autocomplete="one-time-code" placeholder="••••••">' +
      '<button class="sec egpaste" id="egPaste" type="button">📧 Abrir mi correo</button>' + (enIcono() ? '<p class="egmut" style="margin:6px 0 0;text-align:center">Después vuelve a esta pantalla con el código.</p>' : '<p class="egmut" style="margin:6px 0 0;text-align:center">En el mensaje toca <b>«Confirmar mi correo»</b>.</p>') +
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
    g.querySelector('#egPaste').onclick = function () {
      var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), dm = (email.split('@')[1] || '');
      var web = /gmail\.com$/.test(dm) ? 'https://mail.google.com/mail/u/0/#inbox' : /(hotmail|outlook|live|msn)\./.test(dm) ? 'https://outlook.live.com/mail/0/inbox' : /yahoo\./.test(dm) ? 'https://mail.yahoo.com/' : /(icloud|me|mac)\.com$/.test(dm) ? 'https://www.icloud.com/mail' : '';
      var app = /gmail\.com$/.test(dm) ? 'googlegmail://' : /(hotmail|outlook|live|msn)\./.test(dm) ? 'ms-outlook://' : /yahoo\./.test(dm) ? 'ymail://' : (ios ? 'message://' : '');
      var left = false, onh = function () { if (document.hidden) left = true; }; document.addEventListener('visibilitychange', onh);
      if (app) { try { location.href = app; } catch (e) {} }
      setTimeout(function () { document.removeEventListener('visibilitychange', onh); if (!left && !document.hidden) { if (web) window.open(web, '_blank'); else if (ios) location.href = 'message://'; else errEl.textContent = 'Abre tu correo y busca el mensaje de la Academia (mira también en Spam).'; } }, app ? 1400 : 0);
    };
    if (autoCode) { inp.value = autoCode; setTimeout(go, 300); }
    var deja = function (f) { return function () { olvidaPaso(); f(); }; }; g.querySelector('#egBack').onclick = deja(reg ? newStudentForm : function () { loginForm(email); });
    if (reg) { if (!LASTREG) LASTREG = { name: name || '', email: email }; g.querySelector('#egChg').onclick = deja(newStudentForm); }
    setTimeout(function () { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function olvidaPaso() { try { localStorage.removeItem('eaePend'); } catch (e) {} }
  function sigueDondeIba() {
    var p = lsGet('eaePend', null); if (!p) return false; var ed = Date.now() - (p.at || 0);
    if (p.ticket && ed < 16e5) { passwordScreen(p.ticket, p.purpose, p.name, p.at); return true; }
    if (!p.ticket && p.email && ed < 9e5) { emailCodeScreen(p.email, p.purpose || 'reg', p.name); return true; }
    olvidaPaso(); return false;
  }
  function passwordScreen(ticket, purpose, name, desde) {
    lsSet('eaePend', { ticket: ticket, purpose: purpose, name: name || '', at: desde || Date.now() });
    var reg = purpose === 'reg';
    var head = reg ? '<div class="egstep"><i class="on"></i><i class="on"></i><i class="on"></i></div><p class="egpl">Paso 3 de 3 · Tu contraseña</p>' : '';
    var title = reg ? 'Crea tu contraseña' : purpose === 'reset' ? 'Crea tu contraseña nueva' : purpose === 'temp' ? 'Cambia tu contraseña temporal' : 'Crea tu contraseña';
    var g = openGate(head + '<p class="egbig">' + title + '</p><p>Desde ahora entras con <b>tu correo y esta contraseña</b>, desde cualquier teléfono.</p>' +
      '<label for="egPw">Contraseña</label><div class="egpw"><input id="egPw" type="password" autocomplete="new-password" maxlength="100" placeholder="Mínimo 8 caracteres"><button type="button" class="egeye" aria-label="Mostrar contraseña" aria-pressed="false">' + OJO + '</button></div>' +
      '<p class="egchk" id="egC1">○ Mínimo 8 caracteres</p><p class="egchk" id="egC2">○ Letras y al menos un número</p>' +
      '<label for="egPw2">Repite tu contraseña</label><input id="egPw2" type="password" autocomplete="new-password" maxlength="100">' +
      '<p class="egchk" id="egC3">○ Las dos son iguales</p>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p><button class="pri" id="egGo" type="button">' + (reg ? 'Crear mi cuenta' : 'Guardar y entrar') + '</button>');
    var p1 = g.querySelector('#egPw'), p2 = g.querySelector('#egPw2'), errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    g.querySelector('.egeye').onclick = function () { var sh = p1.type === 'password'; p1.type = p2.type = sh ? 'text' : 'password'; marcaOjo(g, sh); };
    var ok = function () { var a = p1.value, c1 = a.length >= 8, c2 = /\d/.test(a) && /[A-Za-zÁÉÍÓÚáéíóúÑñ]/.test(a), c3 = a && a === p2.value;
      [['#egC1', c1, 'Mínimo 8 caracteres'], ['#egC2', c2, 'Letras y al menos un número'], ['#egC3', c3, 'Las dos son iguales']].forEach(function (x) { var el = g.querySelector(x[0]); el.textContent = (x[1] ? '✓ ' : '○ ') + x[2]; el.classList.toggle('ok', !!x[1]); });
      return c1 && c2 && c3; };
    p1.oninput = p2.oninput = ok;
    var go = async function () {
      errEl.textContent = ''; if (!ok()) { errEl.textContent = 'Revisa los puntos de arriba.'; return; }
      btn.disabled = true; btn.textContent = 'Guardando…'; var j;
      try { j = await api('/api/auth/password', { method: 'POST', auth: false, body: { ticket: ticket, password: p1.value } }); } catch (e) { btn.disabled = false; btn.textContent = 'Intentar otra vez'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = reg ? 'Crear mi cuenta' : 'Guardar y entrar';
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo guardar.'; if (j.__status === 401) { olvidaPaso(); var v = document.createElement('button'); v.type = 'button'; v.className = 'sec'; v.textContent = 'Pedir otro código'; v.onclick = function () { forgotForm(''); }; errEl.after(v); } return; }
      saveSession({ role: 'student', token: j.token, uid: j.student.uid, email: j.student.email, name: j.student.name, phone: j.student.phone, referrer: j.student.referrer, keep: true });
      try { sessionStorage.setItem('eaeAlive', '1'); localStorage.removeItem('eaePend'); } catch (e) {}
      primeProgress(j.student.name, j.student.email);
      location.hash = ''; location.reload();
    };
    btn.onclick = go; wireEnter(g, go);
    setTimeout(function () { try { p1.focus({ preventScroll: true }); } catch (e) {} }, 80);
  }
  function loginForm(pre) {
    if (typeof pre !== 'string') pre = ''; if (!pre) pre = lsGet('eaeUltCorreo', '') || '';
    var g = openGate(tabs('code') + '<h3 class="egh">Qué bueno verte</h3>' + (/iPhone|iPad/.test(navigator.userAgent) && !enIcono() ? '<p class="egmut">¿Ya habías entrado? Abre la academia desde su <b>ícono</b> en tu pantalla: ahí tu sesión sigue abierta.</p>' : '') + '<p>Entra con tu correo y tu contraseña, y sigue donde ibas.</p>' +
      '<label for="egMail">Correo</label><input id="egMail" type="email" inputmode="email" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="Ej.: juan@gmail.com">' +
      '<label for="egPw">Contraseña</label><div class="egpw"><input id="egPw" type="password" autocomplete="current-password" maxlength="100"><button type="button" class="egeye" aria-label="Mostrar contraseña" aria-pressed="false">' + OJO + '</button></div>' +
      '<div style="text-align:right"><button class="lnk" id="egForgot" type="button">¿Olvidaste tu contraseña?</button></div>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p><button class="pri" id="egGo" type="button">Entrar</button>' +
      '<div class="egfoot"><button class="lnk" id="egInst" type="button">Soy el instructor</button></div>');
    wireTabs(g);
    var m = g.querySelector('#egMail'), pw = g.querySelector('#egPw'), errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    if (pre) m.value = pre;
    g.querySelector('.egeye').onclick = function () { pw.type = pw.type === 'password' ? 'text' : 'password'; marcaOjo(g, pw.type === 'text'); };
    g.querySelector('#egForgot').onclick = function () { forgotForm(norm(m.value)); };
    g.querySelector('#egInst').onclick = instructorForm;
    var go = async function () {
      if (m._arregla) m._arregla(); var email = norm(m.value); errEl.textContent = '';
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) { errEl.textContent = 'Escribe tu correo completo.'; return; }
      if (!pw.value) { errEl.textContent = 'Escribe tu contraseña.'; return; }
      btn.disabled = true; btn.textContent = 'Entrando…'; var j;
      try { j = await api('/api/auth/login', { method: 'POST', auth: false, body: { email: email, password: (/^\s*eae[a-z]{2}-\d{4}[\s.]*$/i.test(pw.value) ? 'Eae' + pw.value.trim().replace(/[\s.]+$/, '').slice(3).toUpperCase() : pw.value) } }); } catch (e) { btn.disabled = false; btn.textContent = 'Entrar'; errEl.textContent = netErr(e); return; }
      btn.disabled = false; btn.textContent = 'Entrar';
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo entrar.'; faltaCuenta(j, email, errEl); if (j.code === 'no_password') { errEl.textContent = 'Te falta crear tu contraseña.'; var l = document.createElement('button'); l.type = 'button'; l.className = 'pri'; l.setAttribute('data-crea', '1'); l.textContent = 'Crear mi contraseña'; l.onclick = function () { enviaClave(email, l, errEl, 'Crear mi contraseña'); }; errEl.after(l); } return; }
      if (j.corregido) { m.value = j.corregido; errEl.style.color = '#4ade80'; errEl.textContent = 'Tu correo es ' + j.corregido + '. Ya lo guardamos.'; await new Promise(function (r) { setTimeout(r, 2600); }); }
      if (j.mustChange) { passwordScreen(j.ticket, 'temp'); return; }
      saveSession({ role: 'student', token: j.token, uid: j.student.uid, email: j.student.email, name: j.student.name, phone: j.student.phone, referrer: j.student.referrer, keep: true });
      try { sessionStorage.setItem('eaeAlive', '1'); } catch (e) {}
      primeProgress(j.student.name, j.student.email);
      location.hash = ''; location.reload();
    };
    btn.onclick = go; wireEnter(g, go);
  }
  function forgotForm(pre) {
    if (typeof pre !== 'string') pre = '';
    var g = openGate('<p class="egbig">Recupera tu contraseña</p><p>Escribe tu correo. Te enviamos una <b>contraseña temporal</b>. La pones aquí y creas la nueva.</p>' +
      '<label for="egMail">Tu correo</label><input id="egMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Ej.: juan@gmail.com">' +
      '<div id="egP4b" hidden><label for="egP4">Últimos 4 números de tu teléfono</label><input id="egP4" class="code" type="text" inputmode="numeric" pattern="[0-9]*" data-n="4" placeholder="••••"></div>' +
      '<p class="egerr" id="egErr" aria-live="polite"></p><button class="pri" id="egGo" type="button">Enviar contraseña temporal</button>' +
      '<div class="egfoot"><button class="lnk" id="egBack" type="button">‹ Volver a entrar</button></div>');
    var m = g.querySelector('#egMail'), errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo'); if (pre) m.value = pre;
    g.querySelector('#egBack').onclick = function () { loginForm(norm(m.value)); };
    var go = function () {
      var email = norm(m.value); errEl.textContent = '';
      if (!/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(email)) { errEl.textContent = 'Escribe tu correo completo.'; return; }
      enviaClave(email, btn, errEl, 'Enviar contraseña temporal');
    };
    btn.onclick = go; wireEnter(g, go);
  }
  /* correo sin cuenta: casi siempre es un registro que quedó a medias; se termina de una vez */
  function faltaCuenta(j, email, errEl) {
    document.querySelectorAll('[data-falta]').forEach(function (e) { e.remove(); });
    if (!/No encontramos ese correo/.test(j.error || '')) return;
    errEl.textContent = 'Ese correo todavía no tiene cuenta. Si empezaste el registro y no creaste tu contraseña, termínalo aquí.';
    var l = document.createElement('button'); l.type = 'button'; l.className = 'pri'; l.setAttribute('data-falta', '1'); l.textContent = 'Terminar mi registro'; l.onclick = function () { LASTREG = Object.assign({}, LASTREG || {}, { email: email }); newStudentForm(); }; errEl.after(l);
  }
  /* manda el código para crear la contraseña: la olvidó o nunca la terminó de crear */
  async function enviaClave(email, btn, errEl, txt) {
    btn.disabled = true; btn.textContent = 'Enviando…'; var j;
    try { j = await api('/api/auth/forgot', { method: 'POST', auth: false, body: { email: email, phone4: (document.getElementById('egP4') || {}).value || '' } }); } catch (e) { btn.disabled = false; btn.textContent = txt; errEl.textContent = netErr(e); return; }
    btn.disabled = false; btn.textContent = txt;
    if (!j.ok) { /* servidor anterior: todavia pide los 4 numeros del telefono */ if (/ltimos 4/.test(j.error || '')) { var c = document.getElementById('egP4b'); if (c) c.hidden = false; else { forgotForm(email); document.getElementById('egP4b').hidden = false; return; } } errEl.textContent = j.error || 'No se pudo enviar.'; faltaCuenta(j, email, errEl); return; }
    emailCodeScreen(email, 'reset');
  }

  async function instructorForm() {
    var g = openGate('<p><b>Acceso de instructor (Oficina)</b></p><p class="egmut" id="egLoad">Revisando…</p><div class="egfoot"><button class="lnk" id="egBack" type="button">‹ Volver</button></div>');
    g.querySelector('#egBack').onclick = welcomeScreen;
    var st = null;
    try { st = await api('/api/instructor/status', { auth: false }); } catch (e) { g.querySelector('#egLoad').textContent = netErr(e); return; }
    var first = !(st && st.configured);
    g = openGate('<p><b>Acceso de instructor (Oficina)</b></p>' +
      (first ? '<p>Primera vez: <b>crea tu PIN privado de instructor</b> (4 a 6 números). Queda guardado de forma segura en la nube, así puedes entrar desde tu iPhone o tu computadora.</p>' : '<p>Escribe tu PIN o tu contraseña de instructor.</p>') +
      '<label for="egIPin">' + (first ? 'Nuevo PIN de instructor' : 'PIN o contraseña de instructor') + '</label><input id="egIPin" ' + (first ? 'class="code" inputmode="numeric" pattern="[0-9]*" maxlength="6" ' : 'maxlength="100" ') + 'type="password" autocomplete="' + (first ? 'new-password' : 'current-password') + '" placeholder="••••">' +
      (first ? '' : '<div id="egCodB" hidden><label for="egCod">Código que te llegó a Telegram</label><input id="egCod" class="code" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="one-time-code" placeholder="••••••"></div>') +
      (first ? '<label for="egIPin2">Repite el PIN</label><input id="egIPin2" class="code" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="new-password" placeholder="••••">' : '') +
      '<p class="egerr" id="egErr" aria-live="polite"></p>' +
      '<button class="pri" id="egGo" type="button">' + (first ? 'Crear PIN y entrar a la Oficina' : 'Entrar a la Oficina') + '</button>' +
      '<div class="egfoot"><button class="lnk" id="egBack" type="button">‹ Volver</button></div>');
    var errEl = g.querySelector('#egErr'), btn = g.querySelector('#egGo');
    var go = async function () {
      var pin = String(g.querySelector('#egIPin').value || '').trim();
      errEl.textContent = '';
      if (first ? !/^\d{4,6}$/.test(pin) : pin.length < 4) { errEl.textContent = first ? 'El PIN debe tener de 4 a 6 números.' : 'Escribe tu PIN o tu contraseña.'; return; }
      if (first) { var p2 = String(g.querySelector('#egIPin2').value || '').trim(); if (p2 !== pin) { errEl.textContent = 'Los dos PIN no son iguales.'; return; } }
      btn.disabled = true;
      var j;
      try { j = await api(first ? '/api/instructor/setup' : '/api/instructor/login', { method: 'POST', auth: false, body: { pin: pin, equipo: lsGet('eaeInstEquipo', ''), codigo: String((g.querySelector('#egCod') || {}).value || '') } }); }
      catch (e) { btn.disabled = false; errEl.textContent = netErr(e); return; }
      btn.disabled = false;
      if (!j.ok) { errEl.textContent = j.error || 'No se pudo entrar.'; if (j.code === 'need_code') { var cb = g.querySelector('#egCodB'), ci = g.querySelector('#egCod'); if (cb) { cb.hidden = false; ci.value = ''; setTimeout(function () { ci.focus(); }, 60); } } if (j.code === 'not_configured') setTimeout(instructorForm, 1200); return; }
      if (j.equipo) lsSet('eaeInstEquipo', j.equipo);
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
  function boot() {
    if (/^#vcode-\d{6}/.test(location.hash || '')) { releaseSession(); if (vcodeFromLink()) return; }
    if (session && session.keep === false) { var alive = false; try { alive = !!sessionStorage.getItem('eaeAlive'); } catch (e) {} if (!alive) { saveSession(null); } }
    if (session) {
      // Comprueba que la sesión siga siendo válida (alumno desactivado = cerrar sesión).
      addSalir();
      api('/api/me').then(function (j) {
        if (j.__status === 401) { saveSession(null); try { localStorage.removeItem(K.prog); } catch (e) {} location.reload(); return; }
        if (j.ok && j.token && session) { session.token = j.token; lsSet(K.sess, session); } respalda('guarda');
      }).catch(function () {});
      try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
      releaseSession();
      if (session.role === 'instructor') { refreshStudents(); startOfficeEnhancer(); }
      return;
    }
    releaseSession();
    if (location.hash === '#instructor') { instructorForm(); return; }
    var ven = null; try { ven = sessionStorage.getItem('eaeVencio'); sessionStorage.removeItem('eaeVencio'); } catch (e) {}
    if (ven !== null) { loginForm(ven); var ev = document.getElementById('egErr'); if (ev) ev.textContent = 'Tu sesión venció. Escribe tu contraseña para seguir donde ibas.'; return; }
    if (!vcodeFromLink() && !sigueDondeIba()) { if (lsGet('eaeUltCorreo', '')) loginForm(); else welcomeScreen(); }
  }
  /* sin sesion en el navegador: antes de pedir la contraseña se busca la copia */
  function arranca() { try { if (sessionStorage.getItem('eaeVencio') !== null) { lsSet('eaeSalio', 1); respalda('sale'); } } catch (e) {} if (session || /^#vcode-/.test(location.hash || '')) return boot(); var ya = 0, sigue = function () { if (!ya) { ya = 1; boot(); } }; setTimeout(sigue, 2500);
    respalda('lee').then(function (d) { if (ya) return; if (d && Array.isArray(d.c)) { var L = misCorreos(); lsSet('eaeCorreos', L.concat(d.c.filter(function (e) { return typeof e === 'string' && L.indexOf(e) < 0; })).slice(0, 5)); if (!lsGet('eaeUltCorreo', '') && d.c[0]) lsSet('eaeUltCorreo', d.c[0]); } if (!lsGet('eaeSalio', 0) && d && d.s && d.s.token && d.s.uid) { ya = 1; saveSession(d.s); location.reload(); return; } sigue(); }); }
  if (document.body) arranca(); else document.addEventListener('DOMContentLoaded', arranca);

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
        '<div class="row"><span>Contraseña: <b>' + (st.has_pw ? 'creada ✅' : 'todavía no') + '</b></span><button type="button" data-eae-tmp="' + esc(st.email) + '">🔑 Crear contraseña temporal</button></div><div data-eae-tmpout></div>';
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

  /* Lina: solo Workers AI (servidor lina-ia, plan gratis). OpenRouter se retiró el 22-12-2026. */
  var LINA_IA = 'https://lina-ia.eae-aprendiz.workers.dev/';
  async function linaCall(body) {
    var h = { 'Content-Type': 'application/json' };
    if (session && session.token) h.Authorization = 'Bearer ' + session.token;
    var r = await fetch(LINA_IA, { method: 'POST', headers: h, body: JSON.stringify(body) });
    var j = await r.json().catch(function () { return {}; }); j.__status = r.status;
    return j;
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
