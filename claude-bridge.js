/* claude-bridge.js — Academia EAE, versión de prueba fuera de Claude.
   Reemplaza window.claude.use(...) con: acceso por correo + PIN, base de datos local,
   Lina (servidor propio si está configurado, si no modo local), descargas del navegador
   y correos desactivados (se usa WhatsApp). No contiene llaves ni contraseñas. */
(function () {
  'use strict';
  if (window.claude && typeof window.claude.use === 'function') return; // dentro de Claude no se toca nada

  var CFG = window.EAE_BRIDGE_CONFIG || {};
  var LINA_ENDPOINT = CFG.linaEndpoint || ''; // URL del servidor de Lina (vacío = modo local)
  var K = { db: 'eaeBridge_db_v1', sess: 'eaeBridge_session', pins: 'eaeBridge_pins', inst: 'eaeBridge_instPinHash', fails: 'eaeBridge_instFails' };

  function lsGet(k, def) { try { var v = localStorage.getItem(k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function norm(e) { return String(e || '').replace(/\s+/g, '').toLowerCase(); }
  function validEmail(e) { return /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(e); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  async function sha256(t) {
    var b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(t)));
    return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
  }
  async function uidFor(email) { return 'a' + (await sha256('eae-uid:' + email)).slice(0, 20); }

  /* ======================= Base de datos local ======================= */
  var listeners = []; // {kind:'doc'|'col', path, cb}
  function dbAll() { return lsGet(K.db, {}) || {}; }
  function dbWrite(all) { lsSet(K.db, all); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function splitPath(p) { var a = String(p).split('/').filter(Boolean); if (a.length !== 2) throw new Error('Ruta no válida: ' + p); return a; }
  function docSnap(path) {
    var a = splitPath(path), all = dbAll(), col = all[a[0]] || {}, has = Object.prototype.hasOwnProperty.call(col, a[1]);
    var data = has ? clone(col[a[1]]) : undefined;
    return { id: a[1], exists: has, data: function () { return clone(data); }, metadata: { fromCache: false } };
  }
  function colSnap(name) {
    var all = dbAll(), col = all[name] || {};
    var docs = Object.keys(col).map(function (id) { var d = clone(col[id]); return { id: id, exists: true, data: function () { return clone(d); }, metadata: { fromCache: false } }; });
    return { docs: docs, size: docs.length, empty: !docs.length, metadata: { fromCache: false }, forEach: function (f) { docs.forEach(f); } };
  }
  function notify(path) {
    var col = splitPath(path)[0];
    listeners.slice().forEach(function (l) {
      try {
        if (l.kind === 'doc' && l.path === path) l.cb(docSnap(path));
        else if (l.kind === 'col' && l.path === col) l.cb(colSnap(col));
      } catch (e) { console.warn('bridge listener', e); }
    });
  }
  function addListener(l) { listeners.push(l); return function () { listeners = listeners.filter(function (x) { return x !== l; }); }; }
  var DB = {
    doc: function (path) {
      splitPath(path);
      return {
        path: path,
        get: async function () { return docSnap(path); },
        set: async function (data, opts) {
          var a = splitPath(path), all = dbAll(); all[a[0]] = all[a[0]] || {};
          var prev = all[a[0]][a[1]];
          all[a[0]][a[1]] = (opts && opts.merge && prev && typeof prev === 'object') ? Object.assign({}, prev, clone(data)) : clone(data);
          dbWrite(all); setTimeout(function () { notify(path); }, 0);
        },
        delete: async function () { var a = splitPath(path), all = dbAll(); if (all[a[0]]) delete all[a[0]][a[1]]; dbWrite(all); setTimeout(function () { notify(path); }, 0); },
        onSnapshot: function (cb, err) {
          var l = { kind: 'doc', path: path, cb: cb }; var un = addListener(l);
          setTimeout(function () { try { cb(docSnap(path)); } catch (e) { err && err(e); } }, 0);
          return un;
        }
      };
    },
    collection: function (name) {
      return {
        onSnapshot: function (cb, err) {
          var l = { kind: 'col', path: name, cb: cb }; var un = addListener(l);
          setTimeout(function () { try { cb(colSnap(name)); } catch (e) { err && err(e); } }, 0);
          return un;
        }
      };
    }
  };
  // Cambios hechos en otra pestaña del mismo navegador
  window.addEventListener('storage', function (e) {
    if (e.key !== K.db) return;
    var before = {}, after = {};
    try { before = JSON.parse(e.oldValue || '{}') || {}; } catch (x) {}
    try { after = JSON.parse(e.newValue || '{}') || {}; } catch (x) {}
    var cols = {}; Object.keys(before).concat(Object.keys(after)).forEach(function (c) { cols[c] = 1; });
    Object.keys(cols).forEach(function (c) {
      var ids = {}; Object.keys(before[c] || {}).concat(Object.keys(after[c] || {})).forEach(function (i) { ids[i] = 1; });
      var changed = false;
      Object.keys(ids).forEach(function (i) { if (JSON.stringify((before[c] || {})[i]) !== JSON.stringify((after[c] || {})[i])) { changed = true; notify(c + '/' + i); } });
      if (changed) listeners.slice().forEach(function (l) { if (l.kind === 'col' && l.path === c) { try { l.cb(colSnap(c)); } catch (x) {} } });
    });
  });
  function allowList() {
    var all = dbAll(), d = (all.acceso || {}).lista;
    return d && Array.isArray(d.emails) ? d.emails.map(norm) : [];
  }

  /* ======================= Pantalla de acceso ======================= */
  var session = null, sessionWaiters = [];
  function setSession(s) { session = s; if (s) lsSet(K.sess, s); else { try { localStorage.removeItem(K.sess); } catch (e) {} } sessionWaiters.splice(0).forEach(function (f) { f(s); }); }
  function waitSession() { return session ? Promise.resolve(session) : new Promise(function (r) { sessionWaiters.push(r); }); }

  var CSS = '#eaeGate{position:fixed;inset:0;z-index:2147483000;background:#0f172a;color:#eef2f7;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:max(18px,env(safe-area-inset-top)) 16px 24px;font:16px/1.5 Montserrat,system-ui,sans-serif}' +
    '#eaeGate .eg{width:100%;max-width:420px;background:#131b2e;border:1px solid #24314d;border-radius:18px;padding:22px 18px;margin-top:4vh;box-shadow:0 10px 40px rgba(0,0,0,.35)}' +
    '#eaeGate .eglogo{display:flex;align-items:center;gap:10px;margin-bottom:10px}#eaeGate .eglogo img{width:46px;height:46px;border-radius:12px}' +
    '#eaeGate h2{font:400 30px/1.05 Anton,Impact,sans-serif;color:#facc15;margin:0}#eaeGate p{margin:.3em 0 .8em;color:#cbd5e1}' +
    '#eaeGate label{display:block;font-weight:700;margin:10px 0 4px;color:#eef2f7}' +
    '#eaeGate input{width:100%;box-sizing:border-box;font-size:18px;padding:12px;border-radius:10px;border:1px solid #334155;background:#0b1222;color:#fff}' +
    '#eaeGate input.pin{letter-spacing:.35em;text-align:center;font-weight:800}' +
    '#eaeGate button.pri{width:100%;margin-top:16px;min-height:52px;border:0;border-radius:12px;background:#facc15;color:#0f172a;font-weight:800;font-size:17px;cursor:pointer}' +
    '#eaeGate button.lnk{background:none;border:0;color:#93c5fd;text-decoration:underline;font-size:14px;cursor:pointer;padding:8px 0}' +
    '#eaeGate .egerr{color:#fca5a5;font-weight:700;min-height:1.2em;margin:8px 0 0}#eaeGate .egmut{font-size:13px;color:#94a3b8}' +
    '#eaeGate .egfoot{display:flex;justify-content:space-between;align-items:center;margin-top:14px;gap:8px;flex-wrap:wrap}' +
    '#eaeSalir{position:fixed;left:8px;bottom:calc(78px + env(safe-area-inset-bottom,0px));z-index:2147482000;background:rgba(15,23,42,.85);color:#fff;border:1px solid #334155;border-radius:99px;padding:6px 10px;font:700 12px Montserrat,system-ui,sans-serif;cursor:pointer;opacity:.8}';

  function injectCss() { if (document.getElementById('eaeBridgeCss')) return; var s = document.createElement('style'); s.id = 'eaeBridgeCss'; s.textContent = CSS; (document.head || document.documentElement).appendChild(s); }
  function gate() { return document.getElementById('eaeGate'); }
  function closeGate() { var g = gate(); if (g) g.remove(); document.documentElement.style.overflow = ''; addSalir(); }
  function openGate(html) {
    injectCss(); var g = gate(); if (!g) { g = document.createElement('div'); g.id = 'eaeGate'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-modal', 'true'); (document.body || document.documentElement).appendChild(g); }
    document.documentElement.style.overflow = 'hidden';
    g.innerHTML = '<div class="eg"><div class="eglogo"><img src="icono-192.png" alt=""><h2>Academia<br>El Aprendiz Eléctrico</h2></div>' + html + '</div>';
    return g;
  }
  function addSalir() {
    if (document.getElementById('eaeSalir')) return;
    var b = document.createElement('button'); b.id = 'eaeSalir'; b.type = 'button'; b.textContent = session && session.role === 'instructor' ? '⎋ Salir (instructor)' : '⎋ Salir';
    b.title = 'Cerrar sesión en este teléfono';
    b.onclick = function () { if (confirm('¿Cerrar sesión en este teléfono? Tu avance queda guardado.')) { try { localStorage.removeItem(K.sess); } catch (e) {} location.hash = ''; location.reload(); } };
    document.body.appendChild(b);
  }

  function studentForm() {
    var g = openGate('<p>Entra con <b>tu correo</b> y un <b>PIN</b> de 4 a 6 números.</p>' +
      '<label for="egMail">Tu correo</label><input id="egMail" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" placeholder="Ej.: juan@gmail.com">' +
      '<label for="egPin">Tu PIN (4 a 6 números)</label><input id="egPin" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="current-password" placeholder="••••">' +
      '<p class="egerr" id="egErr" aria-live="polite"></p>' +
      '<button class="pri" id="egGo" type="button">Entrar</button>' +
      '<p class="egmut" style="margin-top:10px">Si es tu primera vez, el PIN que escribas quedará como tu PIN. No lo olvides.</p>' +
      '<div class="egfoot"><span></span><button class="lnk" id="egInst" type="button">Soy el instructor</button></div>');
    var err = function (t) { g.querySelector('#egErr').textContent = t || ''; };
    var go = async function () {
      var email = norm(g.querySelector('#egMail').value), pin = String(g.querySelector('#egPin').value || '').trim();
      if (!validEmail(email)) return err('Escribe tu correo completo (ej.: juan@gmail.com).');
      if (!/^\d{4,6}$/.test(pin)) return err('El PIN debe tener de 4 a 6 números.');
      var list = allowList();
      if (list.length && list.indexOf(email) < 0) return err('Este correo todavía no está aprobado. Pídele acceso a tu instructor, Jesús Moreno, por WhatsApp.');
      var pins = lsGet(K.pins, {}) || {}, h = await sha256('eae-pin:' + email + ':' + pin);
      if (pins[email] && pins[email] !== h) return err('El PIN no coincide con el de este correo.');
      if (!pins[email]) { pins[email] = h; lsSet(K.pins, pins); }
      var s = { role: 'student', email: email, uid: await uidFor(email) };
      closeGate(); setSession(s);
    };
    g.querySelector('#egGo').onclick = go;
    g.querySelectorAll('input').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }); });
    g.querySelector('#egInst').onclick = instructorForm;
    setTimeout(function () { try { g.querySelector('#egMail').focus({ preventScroll: true }); } catch (e) {} }, 50);
  }

  function instructorForm() {
    var saved = null; try { saved = localStorage.getItem(K.inst); } catch (e) {}
    var first = !saved;
    var g = openGate('<p><b>Acceso de instructor (Oficina)</b></p>' +
      (first ? '<p>Primera vez: <b>crea tu PIN privado de instructor</b> (4 a 6 números). Solo se guarda en este navegador.</p>' : '<p>Escribe tu PIN privado de instructor.</p>') +
      '<label for="egIPin">' + (first ? 'Nuevo PIN de instructor' : 'PIN de instructor') + '</label><input id="egIPin" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="' + (first ? 'new-password' : 'current-password') + '" placeholder="••••">' +
      (first ? '<label for="egIPin2">Repite el PIN</label><input id="egIPin2" class="pin" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="6" autocomplete="new-password" placeholder="••••">' : '') +
      '<p class="egerr" id="egErr" aria-live="polite"></p>' +
      '<button class="pri" id="egGo" type="button">' + (first ? 'Crear PIN y entrar a la Oficina' : 'Entrar a la Oficina') + '</button>' +
      '<div class="egfoot"><button class="lnk" id="egBack" type="button">‹ Volver a alumno</button>' + (first ? '' : '<button class="lnk" id="egForgot" type="button">Olvidé mi PIN</button>') + '</div>');
    var err = function (t) { g.querySelector('#egErr').textContent = t || ''; };
    var go = async function () {
      var pin = String(g.querySelector('#egIPin').value || '').trim();
      if (!/^\d{4,6}$/.test(pin)) return err('El PIN debe tener de 4 a 6 números.');
      var h = await sha256('eae-instructor:' + pin);
      if (first) {
        var p2 = String(g.querySelector('#egIPin2').value || '').trim();
        if (p2 !== pin) return err('Los dos PIN no son iguales.');
        try { localStorage.setItem(K.inst, h); } catch (e) { return err('Este navegador no deja guardar el PIN.'); }
      } else {
        var fails = lsGet(K.fails, { n: 0, until: 0 }) || { n: 0, until: 0 };
        if (fails.until && Date.now() < fails.until) return err('Demasiados intentos. Espera un minuto.');
        if (h !== saved) { fails.n = (fails.n || 0) + 1; if (fails.n >= 5) { fails = { n: 0, until: Date.now() + 60000 }; } lsSet(K.fails, fails); return err('PIN incorrecto.'); }
        lsSet(K.fails, { n: 0, until: 0 });
      }
      closeGate(); setSession({ role: 'instructor', email: '', uid: 'instructor' });
      if (!location.hash || location.hash === '#inicio') location.hash = '#panel';
    };
    g.querySelector('#egGo').onclick = go;
    g.querySelectorAll('input').forEach(function (i) { i.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }); });
    g.querySelector('#egBack').onclick = studentForm;
    var f = g.querySelector('#egForgot'); if (f) f.onclick = function () {
      if (confirm('Para crear un PIN nuevo se borra el PIN de instructor guardado en este navegador. ¿Continuar?')) { try { localStorage.removeItem(K.inst); } catch (e) {} instructorForm(); }
    };
    setTimeout(function () { try { g.querySelector('#egIPin').focus({ preventScroll: true }); } catch (e) {} }, 50);
  }

  function startGate() {
    var s = lsGet(K.sess, null);
    if (s && (s.role === 'instructor' || (s.role === 'student' && s.email && s.uid))) {
      if (s.role === 'student') {
        var list = allowList();
        if (list.length && list.indexOf(norm(s.email)) < 0) { try { localStorage.removeItem(K.sess); } catch (e) {} studentForm(); return; }
      }
      session = s; addSalir(); return;
    }
    studentForm();
  }
  if (document.body) startGate(); else document.addEventListener('DOMContentLoaded', startGate);

  /* ======================= Usuario ======================= */
  var USER = {
    id: async function () { var s = await waitSession(); return s.uid; },
    isOwner: async function () { var s = await waitSession(); return s.role === 'instructor'; },
    me: async function () { var s = await waitSession(); return { email: s.email || '', name: '' }; },
    profiles: async function (ids) {
      var out = {}, all = dbAll(), prog = all.progress || {}, sol = all.solicitudes || {};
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
    callTool: async function () {
      var e = new Error('En esta versión de prueba no se envían correos automáticos. Usa WhatsApp o la descarga directa.');
      e.code = 'tool_error'; throw e;
    },
    listTools: async function () { return []; }
  };

  /* ======================= Lina ======================= */
  function textOf(c) { if (typeof c === 'string') return c; if (Array.isArray(c)) return c.map(function (p) { return typeof p === 'string' ? p : (p && p.text) || ''; }).join(''); return c == null ? '' : String(c); }
  function emit(opts, text) { try { if (opts && typeof opts.onText === 'function') opts.onText({ text: text }); } catch (e) {} }

  async function remoteSample(msgs, opts) {
    var tools = (opts && opts.tools) || [];
    var history = msgs.map(function (m) { return { role: m.role === 'assistant' ? 'assistant' : 'user', content: textOf(m.content) }; });
    var defs = tools.map(function (t) { return { name: t.name, description: t.description, inputSchema: t.inputSchema }; });
    for (var step = 0; step < 4; step++) {
      var res = await fetch(LINA_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history, tools: defs }) });
      if (!res.ok) { var er = new Error('Lina no respondió (' + res.status + ')'); er.code = res.status === 429 ? 'rate_limited' : 'server_error'; throw er; }
      var j = await res.json();
      if (j.error) { var e2 = new Error(String(j.error)); e2.code = j.code || 'server_error'; throw e2; }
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
      var txt = String(j.text || '').trim(); emit(opts, txt); return { text: txt };
    }
    return { text: '' };
  }

  async function localSample(msgs, opts) {
    var q = textOf(msgs[msgs.length - 1].content).replace(/^[\s\S]*Pregunta del alumno:\s*/, '').trim();
    var tool = ((opts && opts.tools) || []).find(function (t) { return t.name === 'buscar_en_curso'; });
    var r = []; try { r = tool ? await tool.execute({ consulta: q }) : []; } catch (e) { r = []; }
    r = (r || []).filter(function (x) { return x && x.texto; });
    var ans;
    if (r.length) {
      var top = r[0], body = String(top.texto).replace(/\s+/g, ' ').trim();
      if (body.length > 420) body = body.slice(0, 420).replace(/\s+\S*$/, '') + '…';
      ans = (top.titulo ? 'En el curso, «' + top.titulo + '»: ' : 'Esto encontré en el curso: ') + body + '\n\n(Modo de prueba: Lina todavía no está conectada a la inteligencia artificial; te muestro lo que dice el curso.)';
    } else {
      ans = 'En esta versión de prueba Lina todavía no está conectada a la inteligencia artificial, y no encontré eso en el curso. Prueba con otras palabras, o pregúntale a Jesús por WhatsApp.';
    }
    emit(opts, ans); return { text: ans };
  }

  async function SAMPLE(msgs, opts) {
    if (LINA_ENDPOINT) { try { return await remoteSample(msgs, opts); } catch (e) { if (e && e.code === 'rate_limited') throw e; console.warn('Lina remota falló, uso modo local', e); } }
    return localSample(msgs, opts);
  }

  /* ======================= window.claude ======================= */
  window.claude = {
    use: async function (name) {
      switch (name) {
        case 'user': return USER;
        case 'db': return DB;
        case 'downloads': return DOWNLOADS;
        case 'mcp': return MCP;
        case 'sample': return SAMPLE;
        case 'tts': return null;       // usa speechSynthesis del navegador
        case 'dictation': return null; // usa SpeechRecognition del navegador
        default: return null;
      }
    },
    __bridge: { version: 1, linaMode: LINA_ENDPOINT ? 'remoto' : 'local', db: DB }
  };
})();
