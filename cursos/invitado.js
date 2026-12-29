/* HERRAMIENTAS SIN CUENTA (29-12-2026). Regla 5.1.1(v) de Apple: lo que no necesita cuenta se usa sin cuenta.
   Calculadora básica de dobleces, el teléfono como nivel y frases de la obra. Las cuentas son las mismas del curso. Todo en el teléfono, sin internet. */
(function () {
  'use strict';
  var TU = { '1/2': 5, '3/4': 6, '1': 8 }, MT = { 10: [6, 1 / 16], 22.5: [2.6, 3 / 16], 30: [2, 1 / 4], 45: [1.4, 3 / 8], 60: [1.2, 1 / 2] };
  var FR = [
    ['Hand me the wire strippers.', 'Pásame el pelacables.'], ['Grab me a box of wire nuts.', 'Tráeme una caja de wire nuts.'], ['Pass me a stick of three-quarter EMT.', 'Pásame un tubo de EMT de 3/4.'], ['How many do you need?', '¿Cuántos necesitas?'], ['Bring the ladder over here.', 'Trae la escalera para acá.'],
    ['Measure twice, cut once.', 'Mide dos veces, corta una.'], ['Make it level.', 'Déjalo a nivel.'], ['Strap it every ten feet.', 'Ponle strap cada 10 pies.'], ['Give me a ninety with a twelve-inch stub.', 'Hazme un 90 que suba 12 pulgadas.'], ['Bend me a four-inch offset at thirty degrees.', 'Hazme un offset de 4 pulgadas a 30 grados.'],
    ['Ream it before you couple it.', 'Quítale la rebaba antes de unirlo.'], ['Is it dead?', '¿Está apagado (sin corriente)?'], ['Lock it out and tag it.', 'Ponle candado y etiqueta.'], ['Heads up!', '¡Cuidado arriba!'], ['Can you show me how?', '¿Me enseñas cómo?'], ['I’m done. What’s next?', 'Ya terminé. ¿Qué sigue?']];
  var A = null, S = { t: 'calc', tipo: '90', tubo: '3/4', h: 12, d: 30, a: 30 };
  function slug(t) { return t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function fr(x) { var n = Math.round(x * 16), e = Math.floor(n / 16), r = n % 16, q = 16; while (r && r % 2 === 0) { r /= 2; q /= 2; } return (e || !r ? e : '') + (r ? (e ? ' ' : '') + r + '/' + q : '') + '″'; }
  /* devuelve las marcas desde la punta del tubo */
  function cuenta(s) {
    if (s.tipo === '90') { var tu = TU[s.tubo]; if (s.h <= tu) return { e: 'La altura tiene que ser más de ' + tu + '″: eso es lo que se come la dobladora de ' + s.tubo + '″.' }; return { m: [['Marca', s.h - tu]], x: s.h + ' − ' + tu + ' (take-up) = ' + fr(s.h - tu) + '. Pon la flecha en la marca, con el gancho hacia la punta.' }; }
    if (s.tipo === 'offset') { var k = MT[s.a], L = s.h * k[0], z = s.h * k[1], a1 = s.d + z; if (a1 - L < 2) return { e: 'No alcanza el tubo antes del obstáculo. Usa más ángulo o empieza más lejos.' }; return { m: [['Marca A', a1], ['Marca B', a1 - L]], x: 'Entre marcas: ' + s.h + ' × ' + k[0] + ' = ' + fr(L) + '. Se suma el shrink: ' + s.h + ' × ' + fr(k[1]) + ' = ' + fr(z) + '.' }; }
    var c = s.d + s.h * 3 / 16, l = s.h * 2.5; if (c - l < 2) return { e: 'El obstáculo está muy cerca de la punta para este saddle.' }; return { m: [['Centro (45°)', c], ['Lado (22½°)', c - l], ['Lado (22½°)', c + l]], x: 'Centro: ' + s.d + ' + shrink ' + fr(s.h * 3 / 16) + '. A cada lado: ' + s.h + ' × 2.5 = ' + fr(l) + '.' };
  }
  function css() {
    if (document.getElementById('invcss')) return; var s = document.createElement('style'); s.id = 'invcss';
    s.textContent = '#eaeInv{border:0;padding:0;margin:0;width:100vw;max-width:none;height:100dvh;max-height:none;background:#f8fafc;color:#0f172a;font:16px/1.5 Montserrat,system-ui,sans-serif;overflow:auto}#eaeInv *{box-sizing:border-box}#eaeInv .iv{max-width:560px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 16px calc(28px + env(safe-area-inset-bottom))}#eaeInv .top{display:flex;align-items:center;gap:12px;margin-bottom:12px}#eaeInv h1{font:400 28px/1.1 Anton,Impact,sans-serif;margin:0;flex:1}' +
      '#eaeInv button{font:800 15px Montserrat,system-ui,sans-serif;min-height:46px;padding:8px 14px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;cursor:pointer}#eaeInv button[aria-pressed=true]{background:#0f172a;border-color:#0f172a;color:#facc15}#eaeInv button.si{background:#facc15;border-color:#facc15;width:100%;min-height:52px}#eaeInv button:focus-visible{outline:3px solid #3b82f6;outline-offset:2px}#eaeInv .f{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}#eaeInv .f button{flex:1 1 auto}' +
      '#eaeInv label{display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:700;margin:0 0 10px;padding:10px 14px;background:#fff;border:1px solid #e2e8f0;border-radius:12px}#eaeInv input{width:110px;min-height:46px;font:800 20px Montserrat,sans-serif;text-align:center;border:2px solid #cbd5e1;border-radius:10px;color:#0f172a;background:#fff}#eaeInv .r{background:#0f172a;color:#fff;border-radius:16px;padding:14px;margin:14px 0}#eaeInv .r div{display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:6px 0}#eaeInv .r b{font:400 34px/1.1 Anton,Impact,sans-serif;color:#facc15}#eaeInv .r p{margin:8px 0 0;color:#cbd5e1;font-size:15px}#eaeInv .mu{color:#475569;font-size:14px;margin:0 0 12px}' +
      '#eaeInv .fr{display:flex;gap:12px;align-items:center;width:100%;text-align:left;margin:0 0 8px;font-weight:600}#eaeInv .fr b{display:block;font-weight:800}#eaeInv .fr span span{display:block;color:#475569;font-weight:500;font-size:14px}#eaeInv .nv{text-align:center;background:#0f172a;color:#fff;border-radius:16px;padding:26px 14px}#eaeInv .nv b{display:block;font:400 80px/1 Anton,Impact,sans-serif;font-variant-numeric:tabular-nums}#eaeInv .nv b.ok{color:#4ade80}#eaeInv .cta{margin-top:22px;padding:14px;border:1px solid #e2e8f0;border-radius:16px;background:#fff}#eaeInv .cta p{margin:0 0 10px}';
    document.head.appendChild(s);
  }
  var mira = null;
  function calla() { if (A) A.pause(); if (mira) { removeEventListener('devicemotion', mira); mira = null; } }
  function calc(c) {
    var f = function (k, L, v) { return '<div class="f" role="group">' + L.map(function (x) { return '<button type="button" data-k="' + k + '" data-x="' + x[0] + '" aria-pressed="' + (String(v) === String(x[0])) + '">' + x[1] + '</button>'; }).join('') + '</div>'; };
    c.innerHTML = f('tipo', [['90', '90°'], ['offset', 'Offset'], ['saddle', 'Saddle de 3']], S.tipo) + (S.tipo === '90' ? f('tubo', [['1/2', '½″ EMT'], ['3/4', '¾″ EMT'], ['1', '1″ EMT']], S.tubo) : '') + (S.tipo === 'offset' ? f('a', [[10, '10°'], [22.5, '22½°'], [30, '30°'], [45, '45°'], [60, '60°']], S.a) : '') +
      '<label>' + (S.tipo === '90' ? 'Altura que quieres' : 'Altura del obstáculo') + '<input type="number" inputmode="decimal" min="0" max="120" step="0.25" data-i="h" value="' + S.h + '"></label>' + (S.tipo === '90' ? '' : '<label>De la punta al ' + (S.tipo === 'offset' ? 'obstáculo' : 'centro del obstáculo') + '<input type="number" inputmode="decimal" min="0" max="120" step="0.25" data-i="d" value="' + S.d + '"></label>') + '<div class="r" aria-live="polite"></div><p class="mu">Medidas en pulgadas, desde la punta del tubo. Usa valores comunes de dobladora: confirma el take-up grabado en la tuya.</p>';
    var r = function () { var x = cuenta(S); c.querySelector('.r').innerHTML = x.e ? '<p>' + x.e + '</p>' : x.m.map(function (m) { return '<div><span>' + m[0] + '</span><b>' + fr(m[1]) + '</b></div>'; }).join('') + '<p>' + x.x + '</p>'; }; r();
    c.oninput = function (e) { var i = e.target.dataset.i; if (!i) return; S[i] = Math.max(0, Math.min(120, parseFloat(e.target.value) || 0)); r(); };
    c.onclick = function (e) { var b = e.target.closest('[data-k]'); if (!b) return; S[b.dataset.k] = b.dataset.k === 'a' ? +b.dataset.x : b.dataset.x; if (S.tipo === 'saddle' && S.h > 6) S.h = 2; if (S.tipo === 'offset' && S.h > 11) S.h = 4; if (S.tipo === '90' && S.h < 9) S.h = 12; calc(c); };
  }
  function nivel(c) {
    c.oninput = null; c.innerHTML = '<p class="mu">Apoya el <b>lado largo</b> del teléfono sobre el tubo. 0° es a nivel y 90° es a plomo.</p><div class="nv"><b>—</b><span>Toca «Empezar»</span></div><p></p><button type="button" class="si">Empezar</button><p class="mu" style="margin-top:12px">Es una ayuda y puede fallar 1° o 2°. Confirma con tu nivel digital.</p>';
    var n = c.querySelector('.nv b'), t = c.querySelector('.nv span'), s = null, k = 0;
    c.onclick = async function (e) {
      if (!e.target.closest('.si')) return; var no = function (x) { t.textContent = x; };
      try { if (typeof DeviceMotionEvent === 'undefined') return no('Este aparato no tiene el sensor.'); if (DeviceMotionEvent.requestPermission && await DeviceMotionEvent.requestPermission() !== 'granted') return no('Falta tu permiso para usar el sensor de movimiento.'); } catch (z) { return no('No pude abrir el sensor.'); }
      calla(); mira = function (ev) { var g = ev.accelerationIncludingGravity; if (!g || g.x == null) return; var m = Math.hypot(g.x, g.y, g.z); if (m < 5 || m > 14) return; var a = Math.asin(Math.max(-1, Math.min(1, g.y / m))) * 180 / Math.PI; s = s === null ? a : s + (a - s) * .18; if (++k % 4) return; var v = Math.abs(s), q = [10, 22.5, 30, 45, 60, 90].filter(function (x) { return Math.abs(v - x) <= 1; })[0]; n.textContent = v.toFixed(1) + '°'; n.className = q || v <= .7 ? 'ok' : ''; t.textContent = v <= .7 ? 'A nivel' : q === 90 ? 'A plomo (90°)' : q ? 'Es un ' + String(q).replace('.5', '½') + '°' : ' '; };
      addEventListener('devicemotion', mira); no('Leyendo…'); setTimeout(function () { if (s === null) no('Este aparato no tiene el sensor.'); }, 1200);
    };
  }
  function ingles(c) {
    c.oninput = null; c.innerHTML = '<p class="mu">Toca una frase para oírla. Son las que más vas a escuchar en la obra.</p>' + FR.map(function (f, i) { return '<button type="button" class="fr" data-f="' + i + '"><span aria-hidden="true">🔊</span><span><b lang="en">' + f[0] + '</b><span>' + f[1] + '</span></span></button>'; }).join('');
    c.onclick = function (e) { var b = e.target.closest('[data-f]'); if (!b) return; A = A || new Audio(); A.src = 'audio/m4nom/' + slug(FR[+b.dataset.f][0]) + '.mp3'; A.play().catch(function () {}); };
  }
  function abre(t) {
    css(); if (t) S.t = t; var d = document.getElementById('eaeInv'); if (d) d.remove(); d = document.createElement('dialog'); d.id = 'eaeInv'; d.setAttribute('aria-label', 'Herramientas sin cuenta');
    d.innerHTML = '<div class="iv"><div class="top"><h1>Herramientas gratis</h1><button type="button" data-c="x">Cerrar</button></div><div class="f" role="tablist">' + [['calc', 'Calculadora'], ['nivel', 'Nivel'], ['ingles', 'Inglés de obra']].map(function (x) { return '<button type="button" role="tab" data-t="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div><div id="invc"></div><div class="cta"><p><b>¿Quieres aprender paso a paso?</b><br>Los cursos, el simulador y el certificado son gratis. La cuenta sirve para guardar tu avance.</p><button type="button" class="si" data-c="cuenta">Crear mi cuenta</button></div></div>';
    document.body.appendChild(d); var c = d.querySelector('#invc'), va = function () { calla(); d.querySelectorAll('[data-t]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.t === S.t); b.setAttribute('aria-selected', b.dataset.t === S.t); }); ({ calc: calc, nivel: nivel, ingles: ingles })[S.t](c); };
    d.addEventListener('click', function (e) { var b = e.target.closest('[data-t],[data-c]'); if (!b) return; if (b.dataset.t) { S.t = b.dataset.t; va(); return; } calla(); d.close(); d.remove(); if (b.dataset.c === 'cuenta' && window.EAE_HUB && EAE_HUB.entrar) EAE_HUB.entrar(); });
    d.addEventListener('close', function () { calla(); d.remove(); }); d.showModal(); va();
  }
  window.EAE_INV = { abre: abre, cuenta: cuenta, fr: fr, frases: FR.map(function (f) { return slug(f[0]); }) };
})();
