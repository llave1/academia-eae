/* El Aprendiz Eléctrico Academy — Hub de 4 Cursos + Motor de Progreso & Quiz */
(function () {
  'use strict';

  var API = 'https://academia-eae-api.eae-aprendiz.workers.dev';
  var SK = 'eaeBridge2_session';
  var CK = 'eae-curso';
  var CU = '/__curso__';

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

  function userKey() {
    var s = getSession();
    return (s && s.uid) ? String(s.uid) : 'guest';
  }

  function lsGet(k, def) {
    try {
      var v = localStorage.getItem(k);
      return v == null ? def : JSON.parse(v);
    } catch (e) { return def; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Progreso localStorage por curso y alumno (nunca toca D1) */
  function getCourseProgress(courseId) {
    var key = 'eae_prog_' + courseId + '_' + userKey();
    var def = { doneModules: [], quizScores: {}, examBest: null };
    var p = lsGet(key, def);
    if (!Array.isArray(p.doneModules)) p.doneModules = [];
    if (!p.quizScores || typeof p.quizScores !== 'object') p.quizScores = {};
    return p;
  }
  function saveCourseProgress(courseId, data) {
    var key = 'eae_prog_' + courseId + '_' + userKey();
    lsSet(key, data);
  }
  function getCourse1Summary() {
    var p = lsGet('eaeAcademy1', null);
    if (!p || typeof p !== 'object') return { pct: 0, label: '9 módulos · Simuladores + Lina IA' };
    var done = 0;
    if (Array.isArray(p.done)) done = p.done.length;
    else if (p.done && typeof p.done === 'object') done = Object.keys(p.done).length;
    var pct = Math.min(100, Math.round((done / 36) * 100));
    return { pct: pct, label: done > 0 ? (done + ' lecciones completadas') : '9 módulos · Simuladores + Lina IA' };
  }
  function calcCoursePct(courseId, totalMods) {
    var p = getCourseProgress(courseId);
    var modPart = (p.doneModules.length / totalMods) * 75;
    var examPart = (p.examBest != null && p.examBest >= 80) ? 25 : (p.examBest != null ? Math.round((p.examBest / 80) * 20) : 0);
    return Math.min(100, Math.round(modPart + examPart));
  }

  /* Lightbox para planos reales */
  function openLightbox(src, caption) {
    var old = document.getElementById('eaeLightbox');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'eaeLightbox';
    ov.className = 'eae-lightbox';
    ov.innerHTML =
      '<img src="' + esc(src) + '" alt="' + esc(caption || 'Plano eléctrico EE. UU.') + '">' +
      '<div class="eae-lightbox-bar"><span>' + esc(caption || '') + '</span>' +
      '<button type="button" class="eae-btn-top solid" id="eaeLbClose">✕ Cerrar</button></div>';
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.id === 'eaeLbClose') ov.remove();
    });
    document.body.appendChild(ov);
  }

  /* Motor compartido de Quizzes y Examen Final */
  function renderQuizBlock(container, opts) {
    var state = { answered: {}, correct: 0 };
    var prog = getCourseProgress(opts.courseId);
    var best = opts.isExam ? prog.examBest : prog.quizScores[opts.quizId];

    function draw() {
      var total = opts.questions.length;
      var ansCount = Object.keys(state.answered).length;
      var pct = total ? Math.round((state.correct / total) * 100) : 0;
      var passed = pct >= (opts.passPct || 80);

      var html = '<div class="eae-score-banner">' +
        '<div><div style="font-size:12px;font-weight:800;color:#fde047;text-transform:uppercase">' + esc(opts.title) + '</div>' +
        '<div style="font-size:13.5px;color:#cbd5e1;margin-top:4px">' +
        (ansCount === total
          ? (passed ? '✅ ¡Aprobado! Dominas esta sección.' : '⚠️ Necesitas ' + (opts.passPct || 80) + '% para aprobar. Revisa las explicaciones e intenta de nuevo.')
          : 'Respondidas: ' + ansCount + ' de ' + total + (best != null ? ' · Mejor puntaje guardado: ' + best + '%' : '')) +
        '</div></div>' +
        '<div style="text-align:right"><strong>' + pct + '%</strong>' +
        '<div style="font-size:12px;color:#cbd5e1">' + state.correct + '/' + total + ' correctas</div>' +
        (ansCount > 0 ? '<button type="button" class="eae-btn-top" data-reset-quiz style="margin-top:8px">🔁 Reiniciar</button>' : '') +
        '</div></div>';

      opts.questions.forEach(function (item, idx) {
        var chosen = state.answered[idx];
        var locked = chosen !== undefined;
        html += '<div class="eae-quiz-card" data-qidx="' + idx + '">' +
          '<div class="eae-quiz-q">' + (idx + 1) + '. ' + esc(item.q) + '</div>' +
          '<div class="eae-quiz-opts">';
        item.opts.forEach(function (optText, oi) {
          var cls = 'eae-quiz-opt';
          if (locked) {
            if (oi === item.a) cls += ' correct';
            else if (oi === chosen && oi !== item.a) cls += ' wrong';
          }
          html += '<button type="button" class="' + cls + '" data-q="' + idx + '" data-o="' + oi + '"' + (locked ? ' disabled' : '') + '>' +
            String.fromCharCode(65 + oi) + ') ' + esc(optText) + '</button>';
        });
        html += '</div>';
        if (locked && item.exp) {
          html += '<div class="eae-quiz-exp"><b>' + (chosen === item.a ? '✅ Correcto: ' : '❌ Explicación: ') + '</b>' + esc(item.exp) + '</div>';
        }
        html += '</div>';
      });

      container.innerHTML = html;

      container.querySelectorAll('[data-q]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var qi = Number(btn.getAttribute('data-q'));
          var oi = Number(btn.getAttribute('data-o'));
          if (state.answered[qi] !== undefined) return;
          state.answered[qi] = oi;
          if (oi === opts.questions[qi].a) state.correct++;
          var doneAll = Object.keys(state.answered).length === opts.questions.length;
          if (doneAll) {
            var finalPct = Math.round((state.correct / opts.questions.length) * 100);
            var pr = getCourseProgress(opts.courseId);
            if (opts.isExam) {
              if (pr.examBest == null || finalPct > pr.examBest) pr.examBest = finalPct;
            } else {
              var prev = pr.quizScores[opts.quizId];
              if (prev == null || finalPct > prev) pr.quizScores[opts.quizId] = finalPct;
            }
            saveCourseProgress(opts.courseId, pr);
            best = opts.isExam ? pr.examBest : pr.quizScores[opts.quizId];
            if (typeof opts.onUpdate === 'function') opts.onUpdate(finalPct);
          }
          draw();
        });
      });

      var rb = container.querySelector('[data-reset-quiz]');
      if (rb) {
        rb.addEventListener('click', function () {
          state = { answered: {}, correct: 0 };
          draw();
        });
      }
    }
    draw();
  }

  /* Inyección segura del botón "← Cursos" al abrir Curso 1 (/api/app) */
  function injectCourse1BackButton(html) {
    var snippet =
      '<style>#eaeHubBackC1{position:fixed;bottom:74px;right:12px;z-index:99999;background:#0f172a;color:#facc15;border:2px solid #facc15;border-radius:999px;padding:8px 14px;font:800 13px Montserrat,system-ui,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(15,23,42,.38);display:inline-flex;align-items:center;gap:6px}#eaeHubBackC1:hover{background:#1e293b}</style>' +
      '<button id="eaeHubBackC1" type="button" onclick="location.href=location.pathname+\'#hub\';location.reload();">← Cursos</button>';
    if (html.indexOf('</body>') !== -1) {
      return html.replace('</body>', snippet + '</body>');
    }
    return html + snippet;
  }

  function borrarCursoCache() {
    try { if (window.caches) caches.delete(CK); } catch (e) {}
  }

  /* Abrir login oficial de claude-bridge.js sin modificar claude-bridge.js */
  function launchBridgeLogin() {
    var root = document.getElementById('eaeHubRoot');
    if (root) root.style.display = 'none';
    var pub = document.getElementById('eaePub');
    if (pub) pub.style.display = '';
    if (!document.getElementById('eaeBridgeBackBar')) {
      var bar = document.createElement('div');
      bar.id = 'eaeBridgeBackBar';
      bar.innerHTML = '<button type="button" id="eaeBackFromLogin">← Volver a Cursos</button>';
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

  /* Abrir Curso 1 (original 100% intacto) */
  function openCourse1() {
    var s = getSession();
    if (!s || !s.token) {
      launchBridgeLogin();
      return;
    }
    var root = document.getElementById('eaeHubRoot');
    if (root) {
      root.innerHTML =
        '<div style="min-height:100vh;background:#0f172a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center">' +
        '<img src="icono-192.png" alt="" style="width:84px;height:84px;border-radius:20px">' +
        '<div style="width:38px;height:38px;border:4px solid #334155;border-top-color:#facc15;border-radius:50%;animation:g 1s linear infinite"></div>' +
        '<p id="eaeC1LoadT" style="margin:0;font-weight:700;color:#cbd5e1">Abriendo Curso de Electricidad…</p>' +
        '<button type="button" class="eae-btn-top" onclick="window.EAE_HUB.goHub()">← Volver al Hub</button></div>';
    }
    function mostrar(h) {
      document.open();
      document.write(injectCourse1BackButton(h));
      document.close();
    }
    function guardado() {
      return window.caches ? caches.open(CK).then(function (c) { return c.match(CU); }) : Promise.resolve(null);
    }
    function falla() {
      var t = document.getElementById('eaeC1LoadT');
      if (t) t.textContent = 'No hay conexión. Conéctate a internet para abrir el Curso de Electricidad.';
    }
    guardado().catch(function () { return null; }).then(function (m) {
      var tag = m && m.headers.get('X-Tag');
      var hd = { Authorization: 'Bearer ' + s.token };
      if (tag) hd['If-None-Match'] = tag;
      return fetch(API + '/api/app', { headers: hd, cache: 'no-store' }).then(function (r) {
        if (r.status === 401 || r.status === 403) {
          try { localStorage.removeItem(SK); } catch (e) {}
          borrarCursoCache();
          launchBridgeLogin();
          return;
        }
        if (r.status === 304 && m) return m.text().then(mostrar);
        if (!r.ok) throw new Error('http ' + r.status);
        var et = r.headers.get('ETag') || '';
        return r.text().then(function (h) {
          try {
            if (window.caches) {
              caches.open(CK).then(function (c) {
                return c.put(CU, new Response(h, { headers: { 'Content-Type': 'text/html', 'X-Tag': et } }));
              });
            }
          } catch (e) {}
          mostrar(h);
        });
      }).catch(function () {
        if (m) return m.text().then(mostrar);
        falla();
      });
    });
  }

  /* Render Top Bar compartido */
  function renderTopBar(opts) {
    var s = getSession();
    var rightHtml = '';
    if (opts && opts.inCourse) {
      rightHtml += '<button type="button" class="eae-btn-top solid" data-go-hub>← Cursos</button>';
    }
    if (s) {
      rightHtml += '<span class="eae-user-pill">👤 ' + esc(s.name || s.email || (s.role === 'instructor' ? 'Instructor' : 'Alumno')) + '</span>';
      if (s.role === 'instructor' && !(opts && opts.inCourse)) {
        rightHtml += '<button type="button" class="eae-btn-top" data-open-c1>Oficina</button>';
      }
      rightHtml += '<button type="button" class="eae-btn-top ghost" data-logout>Salir</button>';
    } else {
      rightHtml += '<button type="button" class="eae-btn-top" data-login>Iniciar sesión</button>';
    }
    return '<header class="eae-topbar"><div class="eae-topbar-in">' +
      '<button type="button" class="eae-brand" data-go-hub>' +
      '<img src="icono-192.png" alt="El Aprendiz Eléctrico">' +
      '<div class="eae-brand-txt"><strong>EL APRENDIZ ELÉCTRICO</strong><span>' + esc((opts && opts.courseLabel) || 'ACADEMY · 4 CURSOS EE. UU.') + '</span></div>' +
      '</button>' +
      '<div class="eae-top-actions">' + rightHtml + '</div>' +
      '</div></header>';
  }

  function wireTopBar(root) {
    root.querySelectorAll('[data-go-hub]').forEach(function (b) {
      b.addEventListener('click', function () { goHub(); });
    });
    root.querySelectorAll('[data-open-c1]').forEach(function (b) {
      b.addEventListener('click', function () { openCourse1(); });
    });
    root.querySelectorAll('[data-login]').forEach(function (b) {
      b.addEventListener('click', function () { launchBridgeLogin(); });
    });
    root.querySelectorAll('[data-logout]').forEach(function (b) {
      b.addEventListener('click', function () {
        try { localStorage.removeItem(SK); sessionStorage.removeItem('eaeAlive'); } catch (e) {}
        borrarCursoCache();
        goHub();
      });
    });
  }

  /* Render del Hub de 4 Cursos en orden 1 -> 2 -> 3 -> 4 */
  function renderHub() {
    var root = document.getElementById('eaeHubRoot');
    if (!root) return;
    root.style.display = '';
    var pub = document.getElementById('eaePub');
    if (pub) pub.style.display = 'none';

    var c1 = getCourse1Summary();
    var c2Pct = calcCoursePct('planos_res', 6);
    var c2Prog = getCourseProgress('planos_res');
    var c3Pct = calcCoursePct('planos', 8);
    var c3Prog = getCourseProgress('planos');
    var c4Pct = calcCoursePct('datacenters', 7);
    var c4Prog = getCourseProgress('datacenters');

    root.innerHTML =
      renderTopBar({ inCourse: false, courseLabel: 'ACADEMY · 4 CURSOS EE. UU.' }) +
      '<section class="eae-hub-hero"><div class="eae-hub-hero-in">' +
      '<div>' +
      '<div class="eae-kicker">⚡ El Aprendiz Eléctrico Academy · Edición Estados Unidos</div>' +
      '<h1>ELIGE TU <span>CURSO</span> Y SUBE DE NIVEL EN LA OBRA</h1>' +
      '<p>Formación práctica 100% en español para electricistas y ayudantes en Estados Unidos. Avanza desde electricidad básica hasta lectura de planos residenciales, planos industriales NEMA/VFD/PLC e infraestructura para Data Centers.</p>' +
      '<div class="eae-hero-stats">' +
      '<div class="eae-hero-stat"><strong>4</strong><span>Cursos Completos</span></div>' +
      '<div class="eae-hero-stat"><strong>30</strong><span>Módulos Técnicos</span></div>' +
      '<div class="eae-hero-stat"><strong>100%</strong><span>Estándar EE. UU.</span></div>' +
      '</div></div>' +
      '<div class="eae-hero-banner"><img src="fotos/portada-eae6.webp" alt="El Aprendiz Eléctrico Academy"></div>' +
      '</div></section>' +

      '<main class="eae-wrap">' +
      '<div class="eae-sec-head">' +
      '<div><h2>RUTA DE FORMACIÓN PROFESIONAL (4 CURSOS)</h2>' +
      '<p>Sigue la ruta completa paso a paso o entra directo al curso que necesitas hoy en obra.</p></div>' +
      '</div>' +

      '<div class="eae-courses-grid">' +

      /* 1. CURSO DE ELECTRICIDAD */
      '<article class="eae-course-card" data-card="curso1">' +
      '<div class="eae-course-top">' +
      '<span class="eae-course-num">⚡ CURSO 1 · BASE DEL OFICIO</span>' +
      '<h3>Curso de Electricidad</h3>' +
      '<p class="eae-course-sub">El curso original completo para ayudantes y aprendices en EE. UU.</p>' +
      '</div>' +
      '<div class="eae-course-body">' +
      '<div class="eae-badges">' +
      '<span class="eae-badge gold">9 Módulos</span>' +
      '<span class="eae-badge blue">Simulador EMT</span>' +
      '<span class="eae-badge green">Tutora Lina IA</span>' +
      '<span class="eae-badge">OSHA · Cinta · Materiales</span>' +
      '</div>' +
      '<p class="eae-course-desc">Voltajes, colores de cables, calibres AWG, seguridad OSHA, cinta métrica en pulgadas, herramientas, materiales en inglés, doblado de tubo EMT y certificado oficial.</p>' +
      '<div class="eae-prog-wrap">' +
      '<div class="eae-prog-row"><span>Tu avance</span><span>' + (c1.pct > 0 ? c1.pct + '%' : 'Listo') + '</span></div>' +
      '<div class="eae-prog-bar"><div class="eae-prog-fill" style="width:' + Math.max(c1.pct, 0) + '%"></div></div>' +
      '<div style="font-size:11.5px;color:#64748b;margin-top:5px">' + esc(c1.label) + '</div>' +
      '</div>' +
      '<button type="button" class="eae-cta-btn" id="btnOpenC1">Entrar al Curso de Electricidad →</button>' +
      '</div></article>' +

      /* 2. CURSO DE LECTURA DE PLANOS RESIDENCIALES (EE. UU.) */
      '<article class="eae-course-card" data-card="planos-residenciales">' +
      '<div class="eae-course-top c2">' +
      '<span class="eae-course-num">🏠 CURSO 2 · NEC 120/240V EE. UU.</span>' +
      '<h3>Curso de Lectura de Planos Residenciales (EE. UU.)</h3>' +
      '<p class="eae-course-sub">Viviendas Split-Phase 120/240V · NEC (NFPA 70) · 60 Hz · AWG</p>' +
      '</div>' +
      '<div class="eae-course-body">' +
      '<div class="eae-badges">' +
      '<span class="eae-badge gold">6 Módulos</span>' +
      '<span class="eae-badge blue">Plano Real + SVGs NEC</span>' +
      '<span class="eae-badge green">2 Simuladores</span>' +
      '<span class="eae-badge">GFCI/AFCI · Panel 200A</span>' +
      '</div>' +
      '<p class="eae-course-desc">Domina planos de viviendas en EE. UU.: simbología NEC residencial, iluminación 3-way/4-way, regla de 6 ft / 12 ft y protección GFCI/AFCI por habitación, equipos 240V, Panel 200A y cálculo Art. 220.</p>' +
      '<div class="eae-prog-wrap">' +
      '<div class="eae-prog-row"><span>Tu avance</span><span>' + c2Pct + '%</span></div>' +
      '<div class="eae-prog-bar"><div class="eae-prog-fill" style="width:' + c2Pct + '%"></div></div>' +
      '<div style="font-size:11.5px;color:#64748b;margin-top:5px">' + c2Prog.doneModules.length + '/6 módulos' + (c2Prog.examBest != null ? ' · Examen: ' + c2Prog.examBest + '%' : '') + '</div>' +
      '</div>' +
      '<button type="button" class="eae-cta-btn" id="btnOpenC2">Entrar a Planos Residenciales →</button>' +
      '</div></article>' +

      /* 3. CURSO DE LECTURA DE PLANOS INDUSTRIALES (EE. UU.) */
      '<article class="eae-course-card" data-card="planos-industriales">' +
      '<div class="eae-course-top c3">' +
      '<span class="eae-course-num">🏭 CURSO 3 · COMERCIAL & INDUSTRIAL EE. UU.</span>' +
      '<h3>Curso de Lectura de Planos Industriales (EE. UU.)</h3>' +
      '<p class="eae-course-sub">NEMA · ANSI · NFPA 79 · 120/208V & 277/480V · VFD · PLC</p>' +
      '</div>' +
      '<div class="eae-course-body">' +
      '<div class="eae-badges">' +
      '<span class="eae-badge gold">8 Módulos</span>' +
      '<span class="eae-badge blue">13 Planos Reales EE. UU.</span>' +
      '<span class="eae-badge green">3 Simuladores</span>' +
      '<span class="eae-badge">PowerFlex VFD · MicroLogix</span>' +
      '</div>' +
      '<p class="eae-course-desc">Title Block, escalas imperiales, Power Plans 120/208V y 277/480V, Panel Schedules, Lighting 277V, Fire Alarm, tableros industriales NEMA 480V con VFD/PLC y gestión en Procore/RFIs.</p>' +
      '<div class="eae-prog-wrap">' +
      '<div class="eae-prog-row"><span>Tu avance</span><span>' + c3Pct + '%</span></div>' +
      '<div class="eae-prog-bar"><div class="eae-prog-fill" style="width:' + c3Pct + '%"></div></div>' +
      '<div style="font-size:11.5px;color:#64748b;margin-top:5px">' + c3Prog.doneModules.length + '/8 módulos' + (c3Prog.examBest != null ? ' · Examen: ' + c3Prog.examBest + '%' : '') + '</div>' +
      '</div>' +
      '<button type="button" class="eae-cta-btn" id="btnOpenC3">Entrar a Planos Industriales →</button>' +
      '</div></article>' +

      /* 4. CURSO DE INFRAESTRUCTURA ELÉCTRICA PARA DATA CENTERS */
      '<article class="eae-course-card" data-card="datacenters">' +
      '<div class="eae-course-top c4">' +
      '<span class="eae-course-num">🏢 CURSO 4 · ALTA DEMANDA</span>' +
      '<h3>Curso de Infraestructura Eléctrica para Data Centers</h3>' +
      '<p class="eae-course-sub">Energía Crítica, Tiers I–IV, Cooling, TIA-942 y Operación</p>' +
      '</div>' +
      '<div class="eae-course-body">' +
      '<div class="eae-badges">' +
      '<span class="eae-badge gold">7 Módulos</span>' +
      '<span class="eae-badge blue">Diagramas SVG</span>' +
      '<span class="eae-badge green">2 Simuladores</span>' +
      '<span class="eae-badge">Banco Entrevista + Examen</span>' +
      '</div>' +
      '<p class="eae-course-desc">Domina la cadena crítica de energía (Switchgear, ATS/STS, UPS, PDU, RPP), redundancia N/N+1/2N, cálculo de PUE y enfriamiento ASHRAE, supresión NFPA 75/76 y protocolos MOP/EOP.</p>' +
      '<div class="eae-prog-wrap">' +
      '<div class="eae-prog-row"><span>Tu avance</span><span>' + c4Pct + '%</span></div>' +
      '<div class="eae-prog-bar"><div class="eae-prog-fill" style="width:' + c4Pct + '%"></div></div>' +
      '<div style="font-size:11.5px;color:#64748b;margin-top:5px">' + c4Prog.doneModules.length + '/7 módulos' + (c4Prog.examBest != null ? ' · Examen: ' + c4Prog.examBest + '%' : '') + '</div>' +
      '</div>' +
      '<button type="button" class="eae-cta-btn" id="btnOpenC4">Entrar a Data Centers →</button>' +
      '</div></article>' +

      '</div>' +

      '<footer style="margin-top:30px;padding-top:16px;border-top:1px solid #e2e8f0;color:#64748b;font-size:13px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px">' +
      '<span>© 2026 El Aprendiz Eléctrico Academy · Formación técnica en español para EE. UU.</span>' +
      '<span>Avance de cursos guardado automáticamente en este navegador.</span>' +
      '</footer>' +
      '</main>';

    wireTopBar(root);
    document.getElementById('btnOpenC1').addEventListener('click', openCourse1);
    document.getElementById('btnOpenC2').addEventListener('click', function () { goCourse('planos-residenciales'); });
    document.getElementById('btnOpenC3').addEventListener('click', function () { goCourse('planos-industriales'); });
    document.getElementById('btnOpenC4').addEventListener('click', function () { goCourse('datacenters'); });
    window.scrollTo(0, 0);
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
    root.style.display = '';
    var pub = document.getElementById('eaePub');
    if (pub) pub.style.display = 'none';
    if (location.hash !== '#' + id) {
      try { history.replaceState(null, '', '#' + id); } catch (e) { location.hash = '#' + id; }
    }
    if (id === 'planos-residenciales' && window.EAE_COURSE_PLANOS_RES) {
      window.EAE_COURSE_PLANOS_RES.mount(root);
    } else if ((id === 'planos-industriales' || id === 'planos') && window.EAE_COURSE_PLANOS) {
      window.EAE_COURSE_PLANOS.mount(root);
    } else if (id === 'datacenters' && window.EAE_COURSE_DC) {
      window.EAE_COURSE_DC.mount(root);
    } else {
      renderHub();
    }
    window.scrollTo(0, 0);
  }

  function bootHub() {
    var loader = document.getElementById('eaeLoad');
    if (loader) loader.remove();
    var h = (location.hash || '').toLowerCase();
    if (h === '#instructor') {
      launchBridgeLogin();
      return;
    }
    if (h === '#planos-residenciales') { goCourse('planos-residenciales'); return; }
    if (h === '#planos-industriales' || h === '#planos') { goCourse('planos-industriales'); return; }
    if (h === '#datacenters') { goCourse('datacenters'); return; }
    if (h === '#curso1') { openCourse1(); return; }
    renderHub();
  }

  window.EAE_HUB = {
    esc: esc,
    getSession: getSession,
    getCourseProgress: getCourseProgress,
    saveCourseProgress: saveCourseProgress,
    calcCoursePct: calcCoursePct,
    openLightbox: openLightbox,
    renderQuizBlock: renderQuizBlock,
    renderTopBar: renderTopBar,
    wireTopBar: wireTopBar,
    goHub: goHub,
    goCourse: goCourse,
    openCourse1: openCourse1,
    boot: bootHub
  };

  window.addEventListener('hashchange', function () {
    var h = (location.hash || '').toLowerCase();
    if (h === '#planos-residenciales') goCourse('planos-residenciales');
    else if (h === '#planos-industriales' || h === '#planos') goCourse('planos-industriales');
    else if (h === '#datacenters') goCourse('datacenters');
    else if (h === '#hub' || h === '') renderHub();
  });
})();
