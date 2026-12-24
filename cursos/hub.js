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
    return Math.min(100, Math.round((done / 36) * 100));
  }

  function openLightbox(src, caption) {
    var old = document.getElementById('eaeLightbox');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'eaeLightbox';
    ov.className = 'eae-lightbox';
    ov.innerHTML =
      '<img src="' + esc(src) + '" alt="' + esc(caption || 'Plano') + '">' +
      '<div class="eae-lightbox-bar"><span>' + esc(caption || '') + '</span>' +
      '<button type="button" class="btn-pri" id="eaeLbClose">✕ Cerrar</button></div>';
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.id === 'eaeLbClose') ov.remove();
    });
    document.body.appendChild(ov);
  }

  function openSvgLightbox(svgHtml, caption) {
    var old = document.getElementById('eaeLightbox');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'eaeLightbox';
    ov.className = 'eae-lightbox';
    ov.innerHTML =
      '<div class="eae-lb-svg">' + svgHtml + '</div>' +
      '<div class="eae-lightbox-bar"><span>' + esc(caption || '') + '</span>' +
      '<button type="button" class="btn-pri" id="eaeLbClose">✕ Cerrar</button></div>';
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.id === 'eaeLbClose') ov.remove();
    });
    document.body.appendChild(ov);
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
      '<p style="margin:0 0 14px;color:#334155"><b>Curso en versión BETA — disponible próximamente.</b><br>Mientras tanto, continúa avanzando en el Curso de Electricidad.</p>' +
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
    var snippet =
      '<style>#eaeHubBackC1{position:fixed;bottom:78px;right:12px;z-index:99999;background:#facc15;color:#0f172a;border:2px solid #0f172a;border-radius:999px;padding:8px 14px;font:800 13px Montserrat,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(15,23,42,.35)}</style>' +
      '<button id="eaeHubBackC1" type="button" onclick="location.href=location.pathname+\'#hub\';location.reload();">‹ Cursos</button>';
    return html.indexOf('</body>') !== -1 ? html.replace('</body>', snippet + '</body>') : (html + snippet);
  }

  function launchBridgeLogin() {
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
      b.src = 'claude-bridge.js';
      document.body.appendChild(b);
    }
  }

  function openCourse1() {
    var s = getSession();
    if (!s || !s.token) { launchBridgeLogin(); return; }
    var root = document.getElementById('eaeHubRoot');
    if (root) {
      root.innerHTML =
        '<div style="min-height:100vh;background:#0f172a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center">' +
        '<img src="icono-192.png" alt="" style="width:76px;height:76px;border-radius:18px">' +
        '<p id="eaeC1LoadT" style="margin:0;font-weight:700;color:#cbd5e1">Abriendo Curso de Electricidad…</p>' +
        '<button type="button" class="hback" onclick="window.EAE_HUB.goHub()">‹ Cursos</button></div>';
    }
    function mostrar(h) { document.open(); document.write(injectCourse1BackButton(h)); document.close(); }
    function guardado() { return window.caches ? caches.open(CK).then(function (c) { return c.match(CU); }) : Promise.resolve(null); }
    guardado().catch(function () { return null; }).then(function (m) {
      var tag = m && m.headers.get('X-Tag');
      var hd = { Authorization: 'Bearer ' + s.token };
      if (tag) hd['If-None-Match'] = tag;
      return fetch(API + '/api/app', { headers: hd, cache: 'no-store' }).then(function (r) {
        if (r.status === 401 || r.status === 403) { try { localStorage.removeItem(SK); } catch (e) {} borrarCursoCache(); launchBridgeLogin(); return; }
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

  /* === HUB ULTRA-LIMPIO DE 6 CURSOS === */
  function renderHub() {
    var root = document.getElementById('eaeHubRoot');
    if (!root) return;
    root.style.display = '';
    root.className = 'hub-mode';
    var pub = document.getElementById('eaePub');
    if (pub) pub.style.display = 'none';

    var s = getSession();
    var admin = isInstructor();
    var p1 = getCourse1Pct();
    var p2 = getCoursePct('planos_res', 6);
    var p3 = getCoursePct('planos', 8);
    var p4 = getCoursePct('datacenters', 7);
    var p5 = getCoursePct('foreman', 8);
    var p6 = getCoursePct('licencia_usa', 6);

    var courses = [
      { id: 'c1', num: '1', title: 'Curso de Electricidad', sub: '9 módulos · ' + p1 + '%', action: 'open1', beta: false },
      { id: 'c2', num: '2', title: 'Lectura de Planos Residenciales (EE. UU.)', sub: '6 módulos · ' + (admin ? p2 + '%' : 'Próximamente'), action: 'planos-residenciales', beta: true },
      { id: 'c3', num: '3', title: 'Lectura de Planos Industriales (EE. UU.)', sub: '8 módulos · ' + (admin ? p3 + '%' : 'Próximamente'), action: 'planos-industriales', beta: true },
      { id: 'c4', num: '4', title: 'Infraestructura Eléctrica para Data Centers', sub: '7 módulos · ' + (admin ? p4 + '%' : 'Próximamente'), action: 'datacenters', beta: true },
      { id: 'c5', num: '5', title: 'Electrical Foreman (Líder Eléctrico EE. UU.)', sub: '8 módulos · ' + (admin ? p5 + '%' : 'Próximamente'), action: 'foreman', beta: true },
      { id: 'c6', num: '6', title: 'Licencia de Electricista EE. UU. (NEC)', sub: '6 módulos · ' + (admin ? p6 + '%' : 'Próximamente'), action: 'licencia-usa', beta: true }
    ];

    root.innerHTML =
      '<header class="top"><div class="top-in">' +
      '<button type="button" class="brand-btn" data-go-hub>' + BOLT_SVG +
      '<span class="bt">El Aprendiz<span>Eléctrico</span></span></button>' +
      (s
        ? '<button type="button" class="hbtn" id="hubLogout">' + (admin ? 'Instructor · Salir' : 'Salir') + '</button>'
        : '<button type="button" class="hbtn" id="hubLogin">Entrar con cuenta</button>') +
      '</div></header>' +
      '<main class="cwrap">' +
      '<h1 class="hub-title">Elige tu curso</h1>' +
      '<p class="hub-sub">Academia El Aprendiz Eléctrico · EE. UU.' + (admin ? ' · Modo Instructor' : '') + '</p>' +
      '<div class="hub-list">' +
      courses.map(function (c) {
        var locked = c.beta && !admin;
        var badge = c.beta
          ? '<span class="beta-tag' + (admin ? ' inst' : '') + '">' + (admin ? 'BETA · Instructor' : 'BETA') + '</span>'
          : '';
        return '<article class="hub-card' + (locked ? ' locked' : '') + '" data-course="' + c.id + '">' +
          '<div class="hub-num">' + c.num + '</div>' +
          '<div class="hub-info"><h2>' + esc(c.title) + ' ' + badge + '</h2><p>' + esc(c.sub) + '</p></div>' +
          '<button type="button" class="hub-go' + (locked ? ' lock' : '') + '" data-act="' + c.action + '" data-title="' + esc(c.title) + '" data-beta="' + (c.beta ? '1' : '0') + '">' +
          (locked ? '🔒 BETA' : 'Entrar') + '</button>' +
          '</article>';
      }).join('') +
      '</div></main>';

    root.querySelectorAll('[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.getAttribute('data-act');
        var isBeta = btn.getAttribute('data-beta') === '1';
        if (act === 'open1') { openCourse1(); return; }
        if (isBeta && !isInstructor()) {
          showBetaNotice(btn.getAttribute('data-title'));
          return;
        }
        goCourse(act);
      });
    });
    var lg = document.getElementById('hubLogin');
    if (lg) lg.addEventListener('click', launchBridgeLogin);
    var lo = document.getElementById('hubLogout');
    if (lo) lo.addEventListener('click', function () {
      try { localStorage.removeItem(SK); sessionStorage.removeItem('eaeAlive'); } catch (e) {}
      borrarCursoCache();
      renderHub();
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
    });
    return pages;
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
        fetch('./cursos/data/' + cfg.dataFile + '?v=11')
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
        '</div></main>';
    }

    function renderModuleTimeline() {
      var m = cfg.modules[st.modIdx], pages = modPages[st.modIdx], p = getProg(cfg.id), mp = modPct(st.modIdx);
      var firstUnseen = 0;
      for (var i = 0; i < pages.length; i++) { if (!p.doneSteps['m' + m.num + '_' + i]) { firstUnseen = i; break; } }
      var qScore = p.quizScores['m' + m.num];

      return '<main class="cwrap">' +
        '<button type="button" class="back-pill" id="mBackHome">‹ Inicio</button>' +
        '<h1 style="font-size:30px;margin:4px 0 8px">' + esc(m.title) + '</h1>' +
        '<div class="mod-banner"><div><small>MÓDULO ' + m.num + '</small><h2>' + esc(m.title) + '</h2></div><span style="font-size:36px">' + (m.icon || '⚡') + '</span></div>' +
        '<button type="button" class="mod-start" id="mStartFirst">' +
        '<div class="ring-dark">' + mp + '%</div>' +
        '<div><b style="display:block;font-size:15px">' + (mp > 0 ? 'Continuar' : 'Empezar') + ' · Paso ' + (firstUnseen + 1) + '</b><span style="font-size:12.5px;color:#94a3b8">' + esc(pages[firstUnseen].title) + '</span></div>' +
        '<div class="play-dot">▶</div>' +
        '</button>' +
        '<div class="timeline">' +
        pages.map(function (pg, idx) {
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
        }).join('') +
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

  function goCourse(id) {
    var root = document.getElementById('eaeHubRoot');
    if (!root) return;
    if (!isInstructor()) {
      renderHub();
      showBetaNotice('Curso en BETA');
      return;
    }
    if (location.hash !== '#' + id) {
      try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = '#' + id; }
    }
    if (id === 'planos-residenciales' && window.EAE_COURSE_PLANOS_RES) window.EAE_COURSE_PLANOS_RES.mount(root);
    else if ((id === 'planos-industriales' || id === 'planos') && window.EAE_COURSE_PLANOS) window.EAE_COURSE_PLANOS.mount(root);
    else if (id === 'datacenters' && window.EAE_COURSE_DC) window.EAE_COURSE_DC.mount(root);
    else if (id === 'foreman' && window.EAE_COURSE_FOREMAN) window.EAE_COURSE_FOREMAN.mount(root);
    else if (id === 'licencia-usa' && window.EAE_COURSE_LICENCIA) window.EAE_COURSE_LICENCIA.mount(root);
    else renderHub();
    window.scrollTo(0, 0);
  }

  function bootHub() {
    var loader = document.getElementById('eaeLoad');
    if (loader) loader.remove();
    var h = (location.hash || '').toLowerCase();
    if (h === '#instructor') { launchBridgeLogin(); return; }
    if (h === '#curso1') { openCourse1(); return; }
    if (['#planos-residenciales', '#planos-industriales', '#planos', '#datacenters', '#foreman', '#licencia-usa'].indexOf(h) !== -1) {
      goCourse(h.slice(1));
      return;
    }
    renderHub();
  }

  window.EAE_HUB = {
    esc: esc,
    fmtBold: fmtBold,
    isInstructor: isInstructor,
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
