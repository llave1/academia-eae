/* =====================================================================
   v12-sims — DIBUJOS MEJORADOS, VISOR 3D DE PLANOS Y TOOLKIT FOREMAN
   Complementa EAE_SIMS v11 (no borra contenido). 100% estándar EE. UU.
   ===================================================================== */
(function () {
  'use strict';
  var S = window.EAE_SIMS;
  if (!S) return;
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  var F = 'font-family="system-ui,sans-serif"';

  /* ---------------------------------------------------------------
     COURSE 2 · Plano arquitectónico eléctrico EE. UU. (blueprint)
     --------------------------------------------------------------- */
  if (S.res && S.res.floor) {
    S.res.floor.label = '🏠 Plano Clicable EE. UU.';
    S.res.floor.mount = function (box) {
      var SPOTS = {
        kitchen: { name: 'Cocina — Encimera (SABC)', nec: 'NEC 210.52(B)/(C) · 210.8(A)(6)', wire: '#12 AWG CU (12/2 NM-B)', brk: '2× 20A GFCI + AFCI', aff: '42"–44" AFF', note: 'Mínimo 2 circuitos dedicados 20A para encimera. Ningún punto del mesón puede quedar a más de 24" de una toma.' },
        island: { name: 'Isla de Cocina', nec: 'NEC 210.52(C)(2) (2023)', wire: '#12 AWG CU', brk: '20A GFCI/AFCI', aff: 'Sobre superficie (Pop-up listado)', note: 'NEC 2023 prohíbe tomas bajo el borde lateral donde niños puedan jalar cables; usar caja pop-up listada o provisión cableada.' },
        bath: { name: 'Baño — Lavabo', nec: 'NEC 210.11(C)(3) · 210.52(D)', wire: '#12 AWG CU (12/2 NM-B)', brk: '20A GFCI dedicado', aff: '42"–44" AFF (≤ 36" del lavabo)', note: 'Al menos 1 receptáculo 20A GFCI dentro de 36" del borde exterior de cada lavabo.' },
        bed: { name: 'Dormitorio (Master Bedroom)', nec: 'NEC 210.52(A) · 210.12', wire: '#14 AWG CU (14/2 NM-B) o #12', brk: '15A o 20A AFCI', aff: '16"–18" AFF', note: 'Regla 6 ft / 12 ft: ninguna pared ≥2 ft sin toma; máx. 6 ft desde puerta y máx. 12 ft entre tomas. Dispositivos TR obligatorios.' },
        hall: { name: 'Pasillo ≥10 ft + 3-Way (S3)', nec: 'NEC 210.52(H) · 210.70(A)(2)', wire: '14/3 NM-B (Travelers Rojo/Negro)', brk: '15A AFCI', aff: 'Switches 48" AFF · Toma 16" AFF', note: 'Todo pasillo ≥10 pies requiere al menos 1 toma. Escaleras con ≥6 peldaños exigen switches 3-Way arriba y abajo.' },
        range: { name: 'Estufa / Secadora 240V', nec: 'NEC 210.19 · 250.140', wire: 'Estufa: 6/3 NM-B · Secadora: 10/3 NM-B', brk: 'Estufa 50A 2P · Secadora 30A 2P', aff: '16"–24" AFF (NEMA 14-50 / 14-30)', note: 'En obra nueva EE. UU. siempre 4 hilos (L1, L2, Neutro, Tierra) — nunca 3 hilos sin tierra.' },
        garage: { name: 'Garaje + Cargador EV', nec: 'NEC 210.11(C)(4) · 210.8(A)(2) · Art. 625', wire: 'Tomas: #12 CU · EV 48A: #6 THHN', brk: '20A GFCI · EV 60A 2P (125%)', aff: '48" AFF recomendado', note: 'Mínimo 1 circuito 20A GFCI exclusivo para garaje. Cargador EV siempre es carga continua (125%).' },
        panel: { name: 'Panel Principal 200A + Tierra', nec: 'NEC 230.67 (SPD) · 250.50 · 404.8', wire: '4/0 AL o 2/0 CU · GEC #4 CU', brk: 'Main 200A + SPD Tipo 1/2', aff: 'Breaker máx. 6′-7" (79") AFF', note: 'Working Space 110.26: 30" ancho × 36" profundidad × 6.5 ft alto despejados. MBJ SOLO en este primer Main.' }
      };
      var sel = 'kitchen';
      // duplex receptacle symbol (circle with two lines)
      function rec(x, y, r) { r = r || '0'; return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><circle r="5" fill="#0b162c" stroke="#f8fafc" stroke-width="1.4"/><line x1="0" y1="-5" x2="0" y2="-11" stroke="#f8fafc" stroke-width="1.4"/><line x1="-3" y1="-11" x2="3" y2="-11" stroke="#f8fafc" stroke-width="1.4"/><line x1="-2" y1="-8.5" x2="2" y2="-8.5" stroke="#f8fafc" stroke-width="1.2"/></g>'; }
      function g3(x, y, r) { return rec(x, y, r) + '<text x="' + (x + 9) + '" y="' + (y - 7) + '" fill="#fde047" font-size="6.5" font-weight="800" ' + F + '>GFCI</text>'; }
      function sw(x, y, sub) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="#fde047" font-size="9" font-weight="800" ' + F + '>S' + (sub ? '<tspan font-size="6" dy="3">' + sub + '</tspan>' : '') + '</text>'; }
      function light(x, y) { return '<g><circle cx="' + x + '" cy="' + y + '" r="5.5" fill="none" stroke="#fef08a" stroke-width="1.4"/><line x1="' + (x - 3.9) + '" y1="' + (y - 3.9) + '" x2="' + (x + 3.9) + '" y2="' + (y + 3.9) + '" stroke="#fef08a" stroke-width="1.2"/><line x1="' + (x - 3.9) + '" y1="' + (y + 3.9) + '" x2="' + (x + 3.9) + '" y2="' + (y - 3.9) + '" stroke="#fef08a" stroke-width="1.2"/></g>'; }
      function hit(id, x, y, w, h) { return '<rect class="hs-node" data-sp="' + id + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (sel === id ? 'rgba(250,204,21,.22)' : 'rgba(255,255,255,0.001)') + '" stroke="' + (sel === id ? '#facc15' : 'none') + '" stroke-width="2" stroke-dasharray="5 3"/>'; }
      function lbl(x, y, t, c) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" fill="' + (c || '#bae6fd') + '" font-size="8.5" font-weight="800" ' + F + '>' + t + '</text>'; }
      function draw() {
        var s = SPOTS[sel];
        var W = '#e2e8f0';
        var svg = '<svg class="hs-svg" viewBox="0 0 600 470" xmlns="http://www.w3.org/2000/svg">'
          + '<defs><pattern id="v12bg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(125,211,252,.10)" stroke-width="1"/></pattern>'
          + '<pattern id="v12bg2" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="rgba(125,211,252,.22)" stroke-width="1"/></pattern></defs>'
          + '<rect width="600" height="470" fill="#0b162c"/><rect width="600" height="470" fill="url(#v12bg)"/><rect width="600" height="470" fill="url(#v12bg2)"/>'
          // exterior double wall
          + '<rect x="20" y="26" width="560" height="400" fill="none" stroke="' + W + '" stroke-width="5"/>'
          + '<rect x="27" y="33" width="546" height="386" fill="none" stroke="' + W + '" stroke-width="1.6"/>'
          // interior double walls
          + '<g fill="' + W + '">'
          + '<rect x="212" y="33" width="7" height="210"/>'           // kitchen/living divider
          + '<rect x="219" y="236" width="122" height="7"/>'            // kitchen bottom to bath
          + '<rect x="334" y="130" width="7" height="290"/>'            // main vertical divider
          + '<rect x="341" y="160" width="232" height="7"/>'            // bedroom bottom
          + '<rect x="444" y="167" width="7" height="252"/>'            // garage divider
          + '<rect x="219" y="300" width="122" height="7"/>'            // bath bottom
          + '</g>'
          // door openings (cut walls) with swings
          + '<g stroke="#0b162c" stroke-width="9">'
          + '<line x1="170" y1="419" x2="206" y2="419"/>'  // front door
          + '<line x1="215" y1="272" x2="215" y2="296"/>'  // bath door
          + '<line x1="337" y1="92" x2="337" y2="122"/>'   // bedroom door
          + '<line x1="404" y1="419" x2="438" y2="419"/>'  // garage door (vehicle)
          + '</g>'
          + '<g fill="none" stroke="#7dd3fc" stroke-width="1.1">'
          + '<path d="M170 419 L170 383 A36 36 0 0 1 206 419"/><line x1="170" y1="419" x2="170" y2="383"/>'
          + '<path d="M215 296 L241 296 A26 26 0 0 0 215 270"/><line x1="215" y1="296" x2="241" y2="296"/>'
          + '<path d="M337 122 L367 122 A30 30 0 0 0 337 92"/><line x1="337" y1="122" x2="367" y2="122"/>'
          + '</g>'
          + '<line x1="404" y1="420" x2="438" y2="420" stroke="#7dd3fc" stroke-width="2" stroke-dasharray="4 3"/>'
          // windows
          + '<g stroke="#38bdf8" stroke-width="3"><line x1="50" y1="26" x2="100" y2="26"/><line x1="400" y1="26" x2="470" y2="26"/><line x1="20" y1="120" x2="20" y2="170"/></g>'
          // KITCHEN: counter along top + left, island
          + '<rect x="27" y="33" width="185" height="22" fill="none" stroke="#94a3b8" stroke-width="1.4"/>'
          + '<rect x="27" y="33" width="22" height="120" fill="none" stroke="#94a3b8" stroke-width="1.4"/>'
          + '<rect x="86" y="36" width="34" height="16" rx="2" fill="none" stroke="#bae6fd" stroke-width="1.2"/><line x1="103" y1="36" x2="103" y2="52" stroke="#bae6fd" stroke-width="1"/>'
          + '<rect x="78" y="112" width="86" height="42" rx="3" fill="rgba(148,163,184,.12)" stroke="#94a3b8" stroke-width="1.4"/>'
          + g3(62, 44) + g3(150, 44) + g3(38, 112)
          + '<circle cx="88" cy="133" r="3.2" fill="none" stroke="#fde047" stroke-width="1.2"/><circle cx="88" cy="133" r="6" fill="none" stroke="#fde047" stroke-width="1"/>'
          + sw(190, 222, '3') + light(70, 190) + light(140, 190)
          + lbl(120, 84, 'KITCHEN') + lbl(121, 139, 'ISLAND', '#e2e8f0')
          // RANGE / DINING area (between kitchen divider and bath)
          + '<rect x="244" y="33" width="66" height="40" rx="2" fill="none" stroke="#fca5a5" stroke-width="1.6"/>'
          + '<circle cx="262" cy="45" r="6" fill="none" stroke="#fca5a5" stroke-width="1.2"/><circle cx="292" cy="45" r="6" fill="none" stroke="#fca5a5" stroke-width="1.2"/><circle cx="262" cy="62" r="5" fill="none" stroke="#fca5a5" stroke-width="1.2"/><circle cx="292" cy="62" r="5" fill="none" stroke="#fca5a5" stroke-width="1.2"/>'
          + '<text x="277" y="86" text-anchor="middle" fill="#fca5a5" font-size="7" font-weight="800" ' + F + '>RANGE 240V · 50A</text>'
          + '<text x="277" y="96" text-anchor="middle" fill="#cbd5e1" font-size="6.5" ' + F + '>NEMA 14-50 · 6/3 NM-B</text>'
          + light(277, 180)
          // BATH
          + '<rect x="226" y="252" width="22" height="40" rx="3" fill="none" stroke="#6ee7b7" stroke-width="1.3"/><ellipse cx="288" cy="272" rx="16" ry="10" fill="none" stroke="#6ee7b7" stroke-width="1.3"/>'
          + '<rect x="300" y="312" width="26" height="30" rx="3" fill="none" stroke="#6ee7b7" stroke-width="1.3"/>'
          + g3(232, 252 - 0) .replace('GFCI','GFCI') + light(278, 330)
          + lbl(278, 300, 'BATH', '#a7f3d0')
          // BEDROOM
          + '<rect x="470" y="33" width="96" height="70" rx="3" fill="none" stroke="#94a3b8" stroke-width="1.4"/><rect x="478" y="37" width="34" height="18" rx="2" fill="none" stroke="#94a3b8"/><rect x="524" y="37" width="34" height="18" rx="2" fill="none" stroke="#94a3b8"/>'
          + rec(350, 60, 180) + rec(440, 40) + rec(560, 60, 0) + rec(400, 150, 180) + rec(350, 130, 180)
          + light(455, 130) + sw(352, 88) + sw(352, 146, '3')
          + lbl(455, 120, 'MASTER BEDROOM', '#ddd6fe')
          + '<text x="455" y="150" text-anchor="middle" fill="#fde047" font-size="7" font-weight="700" ' + F + '>6′ / 12′ spacing · AFCI · TR</text>'
          // HALL / LIVING
          + '<g stroke="#fde68a" stroke-width="1.2" stroke-dasharray="3 3" fill="none"><path d="M250 400 Q280 350 300 300"/><path d="M250 400 Q180 420 120 400"/><path d="M120 226 Q110 210 70 196"/></g>'
          + light(300, 300) + light(120, 400) + light(60, 330)
          + sw(240, 408, '3') + sw(224, 196, '3')
          + rec(30, 380, 90) + rec(110, 412) + rec(310, 412)
          + lbl(150, 300, 'HALL / LIVING', '#fde047')
          // GARAGE
          + '<rect x="470" y="250" width="86" height="140" rx="6" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="6 3"/>'
          + '<rect x="556" y="340" width="14" height="30" rx="2" fill="#0f172a" stroke="#38bdf8" stroke-width="1.4"/><text x="540" y="360" text-anchor="end" fill="#7dd3fc" font-size="6.5" font-weight="800" ' + F + '>EVSE 48A</text>'
          + '<path d="M556 346 C520 346 520 300 470 300" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>'
          + g3(456, 220) + light(505, 215)
          + lbl(512, 205, 'GARAGE', '#7dd3fc')
          // PANEL on garage wall + ground rod outside
          + '<rect x="446" y="182" width="10" height="34" fill="#7f1d1d" stroke="#facc15" stroke-width="1.4"/>'
          + '<text x="440" y="204" text-anchor="end" fill="#fde047" font-size="7" font-weight="800" ' + F + '>PANEL 200A</text>'
          + '<line x1="451" y1="182" x2="451" y2="14" stroke="#4ade80" stroke-width="1.4" stroke-dasharray="3 2"/>'
          + '<circle cx="451" cy="12" r="4" fill="#0b162c" stroke="#4ade80" stroke-width="1.6"/><text x="460" y="15" fill="#4ade80" font-size="6.5" font-weight="800" ' + F + '>GROUND ROD 8 ft</text>'
          // title block
          + '<rect x="440" y="432" width="156" height="34" fill="rgba(15,23,42,.85)" stroke="#facc15" stroke-width="1.2"/>'
          + '<text x="518" y="446" text-anchor="middle" fill="#facc15" font-size="8" font-weight="800" ' + F + '>E-101 POWER &amp; LIGHTING PLAN</text>'
          + '<text x="518" y="459" text-anchor="middle" fill="#cbd5e1" font-size="7" ' + F + '>US RESIDENTIAL · SCALE 1/4" = 1′-0"</text>'
          // hit zones (transparent, on top)
          + hit('kitchen', 27, 33, 185, 90)
          + hit('island', 78, 108, 90, 50)
          + hit('range', 222, 33, 112, 70)
          + hit('bath', 222, 246, 112, 105)
          + hit('bed', 341, 33, 232, 127)
          + hit('hall', 27, 200, 185, 219)
          + hit('garage', 451, 215, 122, 204)
          + hit('panel', 420, 168, 31, 50)
          + '</svg>';
        var legend = '<div class="sim-pills" style="margin-top:8px">' + Object.keys(SPOTS).map(function (k) {
          return '<button type="button" class="sim-pill ' + (sel === k ? 'on' : '') + '" data-sp2="' + k + '">' + esc(SPOTS[k].name.split(' — ')[0].split(' + ')[0]) + '</button>';
        }).join('') + '</div>';
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px"><b>Toca cualquier zona del plano arquitectónico</b> (o usa los botones) para inspeccionar su norma NEC, calibre AWG, breaker y altura AFF:</p>'
          + svg + legend
          + '<div class="sim-out">'
          + '<div style="font-size:15px;font-weight:900;color:#0f172a;margin-bottom:6px">' + esc(s.name) + '</div>'
          + '<div class="sim-kpis">'
          + '<div class="sim-kpi"><span>Artículo NEC</span><strong>' + esc(s.nec) + '</strong></div>'
          + '<div class="sim-kpi"><span>Cable AWG</span><strong>' + esc(s.wire) + '</strong></div>'
          + '<div class="sim-kpi"><span>Breaker</span><strong>' + esc(s.brk) + '</strong></div>'
          + '<div class="sim-kpi"><span>Altura AFF</span><strong>' + esc(s.aff) + '</strong></div>'
          + '</div><div style="font-size:13px;color:#334155">' + esc(s.note) + '</div></div>';
        box.querySelectorAll('[data-sp]').forEach(function (el) { el.addEventListener('click', function () { sel = el.getAttribute('data-sp'); draw(); }); });
        box.querySelectorAll('[data-sp2]').forEach(function (el) { el.addEventListener('click', function () { sel = el.getAttribute('data-sp2'); draw(); }); });
      }
      draw();
    };
  }

  /* ---------------------------------------------------------------
     COURSE 2 · 3-Way / 4-Way con housings realistas y tornillos
     --------------------------------------------------------------- */
  if (S.res && S.res.threeWay) {
    S.res.threeWay.mount = function (box) {
      var swA = 0, swM = 0, swB = 0;
      function screw(x, y, c, t) { return '<circle cx="' + x + '" cy="' + y + '" r="4.2" fill="' + c + '" stroke="#0f172a" stroke-width="1"/><line x1="' + (x - 2.6) + '" y1="' + y + '" x2="' + (x + 2.6) + '" y2="' + y + '" stroke="#0f172a" stroke-width="1"/>' + (t ? '<text x="' + x + '" y="' + (y + 12) + '" text-anchor="middle" fill="#cbd5e1" font-size="6" ' + F + '>' + t + '</text>' : ''); }
      function wire(d, on, color) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="3.4" stroke-linecap="round"/>' + (on ? '<path class="v12-flow" d="' + d + '" fill="none" stroke="#fff7ae" stroke-width="1.6" stroke-linecap="round"/>' : ''); }
      function housing(x, y, w, h, stroke) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/><rect x="' + (x + 8) + '" y="' + (y + 8) + '" width="' + (w - 16) + '" height="' + (h - 16) + '" rx="4" fill="#1e293b" stroke="' + stroke + '" stroke-width="1.5"/><circle cx="' + (x + w / 2) + '" cy="' + (y + 4) + '" r="1.6" fill="#64748b"/><circle cx="' + (x + w / 2) + '" cy="' + (y + h - 4) + '" r="1.6" fill="#64748b"/>'; }
      function draw() {
        var t1Hot = swA === 0;
        var out1Hot = swM === 0 ? t1Hot : !t1Hot;
        var lampOn = (swB === 0 && out1Hot) || (swB === 1 && !out1Hot);
        var BLK = '#e5e7eb', RED = '#f87171', OFF = '#64748b';
        // traveler colors: wires themselves colored; energized overlay light
        var trA = [t1Hot, !t1Hot], trB = [out1Hot, !out1Hot];
        var svg = '<svg class="hs-svg" viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="600" height="300" fill="#0b162c"/>'
          // source
          + '<rect x="8" y="136" width="62" height="30" rx="5" fill="#7f1d1d" stroke="#fca5a5" stroke-width="1.2"/>'
          + '<text x="39" y="149" text-anchor="middle" fill="#fecaca" font-size="8" font-weight="800" ' + F + '>PANEL</text>'
          + '<text x="39" y="160" text-anchor="middle" fill="#fecaca" font-size="7.5" ' + F + '>120V · 15A</text>'
          // S3-A
          + housing(100, 70, 86, 150, '#facc15')
          + '<text x="143" y="60" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>S3-A (3-Way)</text>'
          + screw(110, 150, '#111827') + '<text x="110" y="166" text-anchor="middle" fill="#e5e7eb" font-size="6.5" font-weight="800" ' + F + '>COM</text>'
          + screw(176, 100, '#d4a017') + screw(176, 200, '#d4a017')
          + '<text x="166" y="92" text-anchor="end" fill="#fde047" font-size="6" ' + F + '>T1</text><text x="166" y="212" text-anchor="end" fill="#fde047" font-size="6" ' + F + '>T2</text>'
          + screw(143, 210, '#16a34a')
          + '<rect x="' + (swA ? 132 : 132) + '" y="' + (swA ? 142 : 118) + '" width="22" height="26" rx="3" fill="#e2e8f0" stroke="#64748b"/>'
          + '<line x1="110" y1="150" x2="143" y2="' + (swA ? 200 : 100) + '" stroke="#fde047" stroke-width="2.2"/>'
          // S4
          + housing(250, 70, 100, 150, '#38bdf8')
          + '<text x="300" y="60" text-anchor="middle" fill="#7dd3fc" font-size="10" font-weight="800" ' + F + '>S4 (4-Way)</text>'
          + screw(260, 100, '#d4a017') + screw(260, 200, '#d4a017') + screw(340, 100, '#b45309') + screw(340, 200, '#b45309')
          + '<text x="270" y="92" fill="#fde047" font-size="6" ' + F + '>IN</text><text x="330" y="92" text-anchor="end" fill="#fdba74" font-size="6" ' + F + '>OUT</text>'
          + screw(300, 210, '#16a34a')
          + (swM === 0 ? '<line x1="260" y1="100" x2="340" y2="100" stroke="#7dd3fc" stroke-width="2"/><line x1="260" y1="200" x2="340" y2="200" stroke="#7dd3fc" stroke-width="2"/>'
            : '<line x1="260" y1="100" x2="340" y2="200" stroke="#7dd3fc" stroke-width="2"/><line x1="260" y1="200" x2="340" y2="100" stroke="#7dd3fc" stroke-width="2"/>')
          + '<rect x="289" y="132" width="22" height="26" rx="3" fill="#e2e8f0" stroke="#64748b"/>'
          // S3-B
          + housing(414, 70, 86, 150, '#facc15')
          + '<text x="457" y="60" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>S3-B (3-Way)</text>'
          + screw(424, 100, '#d4a017') + screw(424, 200, '#d4a017')
          + screw(490, 150, '#111827') + '<text x="490" y="166" text-anchor="middle" fill="#e5e7eb" font-size="6.5" font-weight="800" ' + F + '>COM</text>'
          + screw(457, 210, '#16a34a')
          + '<rect x="446" y="' + (swB ? 142 : 118) + '" width="22" height="26" rx="3" fill="#e2e8f0" stroke="#64748b"/>'
          + '<line x1="' + 424 + '" y1="' + (swB ? 200 : 100) + '" x2="490" y2="150" stroke="#fde047" stroke-width="2.2"/>'
          // bulb
          + (lampOn ? '<circle cx="556" cy="150" r="40" fill="rgba(250,204,21,.16)"/><circle cx="556" cy="150" r="32" fill="rgba(250,204,21,.22)"/>' : '')
          + '<circle cx="556" cy="150" r="24" fill="' + (lampOn ? '#fde047' : '#1e293b') + '" stroke="' + (lampOn ? '#fef9c3' : '#64748b') + '" stroke-width="3"/>'
          + '<path d="M548 156 q4 -10 8 0 q4 -10 8 0" fill="none" stroke="' + (lampOn ? '#b45309' : '#64748b') + '" stroke-width="1.6"/>'
          + '<text x="556" y="130" text-anchor="middle" fill="' + (lampOn ? '#fef08a' : '#94a3b8') + '" font-size="9" font-weight="900" ' + F + '>' + (lampOn ? 'ON' : 'OFF') + '</text>'
          + '<rect x="548" y="174" width="16" height="8" fill="#64748b"/>'
          // conductors
          + wire('M70 151 H106', true, BLK)
          + wire('M180 100 H256', trA[0], BLK) + wire('M180 200 H256', trA[1], RED)
          + (swM === 0
            ? wire('M264 100 H336', trA[0], BLK) + wire('M264 200 H336', trA[1], RED)
            : wire('M264 100 L336 200', trA[0], BLK) + wire('M264 200 L336 100', trA[1], RED))
          + wire('M344 100 H420', trB[0], BLK) + wire('M344 200 H420', trB[1], RED)
          + wire('M494 150 H532', lampOn, BLK)
          // neutral from panel to bulb
          + wire('M39 166 V262 H556 V182', false, '#f8fafc')
          + '<text x="300" y="256" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-weight="700" ' + F + '>NEUTRAL (blanco) directo a la luminaria</text>'
          // ground
          + '<path d="M143 214 V240 H457 V214 M300 240 V272" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="5 3"/>'
          + '<text x="312" y="272" fill="#4ade80" font-size="7.5" font-weight="700" ' + F + '>EGC verde</text>'
          + '<text x="218" y="94" text-anchor="middle" fill="#e5e7eb" font-size="6.5" ' + F + '>TRAVELER</text>'
          + '<text x="218" y="196" text-anchor="middle" fill="#fca5a5" font-size="6.5" ' + F + '>TRAVELER</text>'
          + '</svg>';
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Toca cualquiera de los 3 interruptores (<b>S3-A</b>, <b>S4 Medio</b> o <b>S3-B</b>) y observa cómo cambia la ruta energizada por los <b>Travelers</b>:</p>'
          + '<div class="sim-pills">'
          + '<button type="button" class="sim-pill on" id="t-swa">S3-A: ' + (swA ? 'Abajo' : 'Arriba') + '</button>'
          + '<button type="button" class="sim-pill on" id="t-swm">S4 Medio: ' + (swM ? 'Cruzado ✕' : 'Recto =') + '</button>'
          + '<button type="button" class="sim-pill on" id="t-swb">S3-B: ' + (swB ? 'Abajo' : 'Arriba') + '</button>'
          + '</div>' + svg
          + '<div class="sim-note">🔌 <b>Cableado:</b> 14/3 NM-B entre switches · Común negro (tornillo negro) en S3-A recibe el Hot y en S3-B alimenta el switch leg · Travelers en tornillos de latón (T1/T2) · Neutro blanco directo a luminaria (NEC 404.2(C)) · Tierra verde en cada caja.</div>'
          + '<div class="sim-out"><b>Estado actual:</b> Luminaria <b style="color:' + (lampOn ? '#15803d' : '#64748b') + '">' + (lampOn ? '💡 ENCENDIDA (120V cerrados)' : '⚫ APAGADA (circuito abierto)') + '</b>. Cambiar CUALQUIERA de los 3 switches invierte el estado al instante.</div>';
        box.querySelector('#t-swa').addEventListener('click', function () { swA = swA ? 0 : 1; draw(); });
        box.querySelector('#t-swm').addEventListener('click', function () { swM = swM ? 0 : 1; draw(); });
        box.querySelector('#t-swb').addEventListener('click', function () { swB = swB ? 0 : 1; draw(); });
      }
      draw();
    };
  }
  /* ---------------------------------------------------------------
     COURSE 3 · One-Line 480V con símbolos ANSI/NEMA reales
     --------------------------------------------------------------- */
  if (S.ind && S.ind.explorer) {
    var oldIndNodes = null;
    S.ind.explorer.mount = function (box) {
      var NODES = {
        util: { t: 'Utility Transformer (13.8kV → 480Y/277V)', v: '480Y/277V 3Ø 60Hz', prot: 'Main Switchboard 800A–2000A · 65 kAIC', note: 'Colores estándar 480V EE. UU.: L1 Brown, L2 Orange, L3 Yellow, Neutro Gray, Tierra Green.' },
        disc: { t: 'Main 480V Disconnect / MCCB', v: '480V 3Ø', prot: '200A MCCB · Lockable Handle (LOTO)', note: 'Primer punto de aislamiento seguro del tablero industrial bajo NFPA 79 y UL 508A.' },
        xfmr: { t: 'Dry-Type Transformer (480V Δ → 208Y/120V)', v: '480V Pri / 208Y/120V Sec', prot: 'NEC Table 450.3(B): Pri ≤125% · Sec ≤125%', note: 'Sistema derivado separadamente (Art. 250.30): requiere su propio System Bonding Jumper y GEC al acero estructural.' },
        vfd: { t: 'Allen-Bradley PowerFlex VFD', v: '480V IN (R/S/T) → 0–480V OUT (U/V/W)', prot: 'Motor Circuit Protector + Cable blindado VFD', note: 'NUNCA inviertas R/S/T con U/V/W. Regleta control: 01 Stop NC, 02 Start, 04 Común, 13–14 0–10V.' },
        psu: { t: 'Control Power Transformer + Fuente 24V DC', v: '480V→120V AC · 24V DC', prot: 'Fusibles Clase CC en primario y secundario', note: 'Alimenta la lógica de control Ladder 120V AC (cables rojos) y el PLC/sensores 24V DC (cables azules NFPA 79).' },
        plc: { t: 'PLC MicroLogix 1100 (I:0/x · O:0/x)', v: '24V DC Sinking/Sourcing', prot: 'Fusible 2A en alimentación PLC', note: 'Entradas I:0/0..9 leen botones y sensores; salidas O:0/0..5 envían orden RUN al VFD y luces piloto.' },
        m1: { t: 'Motor 3Ø 480V + Starter (OL1 / M1)', v: '480V 3Ø', prot: 'NEC Art. 430: Cable 125% FLC · Breaker ≤250% FLC', note: 'Contacto auxiliar M1 NO en paralelo con START crea el sello eléctrico (3-Wire Seal-In).' }
      };
      var sel = 'vfd';
      function hi(id) { return sel === id ? '#facc15' : 'transparent'; }
      function coils(cx, y, n, dir) {
        var s = '';
        for (var i = 0; i < n; i++) { var yy = y + i * 6; s += '<path d="M' + (cx - 9) + ' ' + yy + ' a9 4 0 0 ' + (dir ? 1 : 0) + ' 18 0" fill="none" stroke="#e2e8f0" stroke-width="1.6"/>'; }
        return s;
      }
      function draw() {
        var n = NODES[sel];
        var bus = '<path class="v12-flow" d="M78 70 H520" fill="none" stroke="#fef08a" stroke-width="1.6"/>';
        var svg = '<svg class="hs-svg" viewBox="0 0 600 330" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="600" height="330" fill="#0b162c"/>'
          + '<text x="300" y="18" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>ONE-LINE DIAGRAM · 480Y/277V 3Ø 4W · ANSI/NEMA SYMBOLS</text>'
          // service bus
          + '<line x1="60" y1="70" x2="540" y2="70" stroke="#facc15" stroke-width="4"/>' + bus
          + '<text x="540" y="62" text-anchor="end" fill="#fde68a" font-size="7.5" font-weight="700" ' + F + '>480V BUS · L1 BRN · L2 ORG · L3 YEL</text>'
          // UTILITY transformer (two windings)
          + '<g class="hs-node" data-nd="util"><rect x="14" y="26" width="70" height="80" rx="8" fill="' + hi('util') + '" fill-opacity=".25" stroke="' + (sel === 'util' ? '#facc15' : 'none') + '"/>'
          + '<line x1="48" y1="8" x2="48" y2="30" stroke="#e2e8f0" stroke-width="1.6"/><text x="54" y="16" fill="#cbd5e1" font-size="7" ' + F + '>13.8 kV</text>'
          + '<circle cx="48" cy="44" r="14" fill="none" stroke="#e2e8f0" stroke-width="1.8"/><circle cx="48" cy="62" r="14" fill="none" stroke="#e2e8f0" stroke-width="1.8"/>'
          + '<line x1="48" y1="76" x2="48" y2="70" stroke="#facc15" stroke-width="2"/>'
          + '<text x="48" y="98" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-weight="800" ' + F + '>UTILITY XFMR</text></g>'
          // MAIN MCCB with LOTO padlock
          + '<g class="hs-node" data-nd="disc"><rect x="104" y="40" width="76" height="86" rx="8" fill="' + hi('disc') + '" fill-opacity=".25" stroke="' + (sel === 'disc' ? '#facc15' : 'none') + '"/>'
          + '<line x1="142" y1="70" x2="142" y2="78" stroke="#f8fafc" stroke-width="2"/>'
          + '<rect x="126" y="78" width="32" height="30" rx="3" fill="#1e293b" stroke="#f8fafc" stroke-width="1.6"/>'
          + '<path d="M134 102 L150 84" stroke="#f87171" stroke-width="2.4"/>'
          + '<rect x="150" y="92" width="12" height="10" rx="2" fill="#dc2626"/><path d="M152 92 v-4 a4 4 0 0 1 8 0 v4" fill="none" stroke="#fca5a5" stroke-width="1.6"/>'
          + '<line x1="142" y1="108" x2="142" y2="70" stroke="none"/>'
          + '<text x="142" y="120" text-anchor="middle" fill="#fca5a5" font-size="7.5" font-weight="800" ' + F + '>MAIN MCCB 🔒</text></g>'
          // feeder drops
          + '<line x1="215" y1="70" x2="215" y2="140" stroke="#facc15" stroke-width="2.4"/><path class="v12-flow" d="M215 70 V140" fill="none" stroke="#fef08a" stroke-width="1.2"/>'
          + '<line x1="360" y1="70" x2="360" y2="128" stroke="#facc15" stroke-width="2.4"/><path class="v12-flow" d="M360 70 V128" fill="none" stroke="#fef08a" stroke-width="1.2"/>'
          + '<line x1="495" y1="70" x2="495" y2="140" stroke="#facc15" stroke-width="2.4"/><path class="v12-flow" d="M495 70 V140" fill="none" stroke="#fef08a" stroke-width="1.2"/>'
          // VFD: rectifier / DC bus / inverter
          + '<g class="hs-node" data-nd="vfd"><rect x="166" y="128" width="98" height="92" rx="6" fill="#0f2744" stroke="' + (sel === 'vfd' ? '#facc15' : '#38bdf8') + '" stroke-width="2"/>'
          + '<text x="215" y="142" text-anchor="middle" fill="#7dd3fc" font-size="8" font-weight="800" ' + F + '>VFD</text>'
          + '<rect x="172" y="150" width="26" height="40" fill="#1e293b" stroke="#7dd3fc"/><text x="185" y="168" text-anchor="middle" fill="#e2e8f0" font-size="7" ' + F + '>AC</text><text x="185" y="180" text-anchor="middle" fill="#e2e8f0" font-size="7" ' + F + '>→DC</text>'
          + '<line x1="198" y1="156" x2="214" y2="156" stroke="#f87171" stroke-width="2"/><line x1="198" y1="184" x2="214" y2="184" stroke="#60a5fa" stroke-width="2"/>'
          + '<line x1="206" y1="160" x2="206" y2="180" stroke="#e2e8f0" stroke-width="1.2"/><path d="M202 164 h8 v12 h-8" fill="none" stroke="#e2e8f0" stroke-width="1.2"/>'
          + '<rect x="216" y="150" width="42" height="40" fill="#1e293b" stroke="#7dd3fc"/>'
          + '<path d="M220 176 h6 v-12 h8 v12 h8 v-12 h8 v12 h6" fill="none" stroke="#fde047" stroke-width="1.6"/>'
          + '<text x="237" y="186" text-anchor="middle" fill="#cbd5e1" font-size="6" ' + F + '>PWM</text>'
          + '<text x="215" y="204" text-anchor="middle" fill="#cbd5e1" font-size="7" ' + F + '>R/S/T → U/V/W</text>'
          + '<text x="215" y="234" text-anchor="middle" fill="#7dd3fc" font-size="7.5" font-weight="800" ' + F + '>PowerFlex VFD</text></g>'
          + '<line x1="215" y1="220" x2="215" y2="262" stroke="#38bdf8" stroke-width="2.4"/><path class="v12-flow" d="M215 220 V262" fill="none" stroke="#bae6fd" stroke-width="1.2"/>'
          // motor circle
          + '<g class="hs-node" data-nd="m1"><circle cx="215" cy="284" r="22" fill="#0f2744" stroke="' + (sel === 'm1' ? '#facc15' : '#e2e8f0') + '" stroke-width="2"/>'
          + '<text x="215" y="289" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="900" ' + F + '>M</text>'
          + '<text x="215" y="322" text-anchor="middle" fill="#e2e8f0" font-size="7.5" font-weight="800" ' + F + '>MOTOR 3Ø 480V</text>'
          + '<rect x="244" y="270" width="22" height="14" rx="2" fill="#1e293b" stroke="#fca5a5"/><text x="255" y="280" text-anchor="middle" fill="#fca5a5" font-size="6.5" ' + F + '>OL</text></g>'
          // dry-type transformer
          + '<g class="hs-node" data-nd="xfmr"><rect x="312" y="112" width="96" height="96" rx="6" fill="' + hi('xfmr') + '" fill-opacity=".25" stroke="' + (sel === 'xfmr' ? '#facc15' : 'none') + '"/>'
          + '<circle cx="360" cy="142" r="14" fill="none" stroke="#e2e8f0" stroke-width="1.8"/><circle cx="360" cy="166" r="14" fill="none" stroke="#e2e8f0" stroke-width="1.8"/>'
          + '<text x="386" y="146" fill="#cbd5e1" font-size="7" font-weight="800" ' + F + '>Δ</text><text x="386" y="170" fill="#cbd5e1" font-size="7" font-weight="800" ' + F + '>Y</text>'
          + '<line x1="360" y1="180" x2="360" y2="200" stroke="#a78bfa" stroke-width="2.2"/>'
          + '<line x1="320" y1="200" x2="400" y2="200" stroke="#a78bfa" stroke-width="3.4"/>'
          + '<text x="360" y="222" text-anchor="middle" fill="#c4b5fd" font-size="7.5" font-weight="800" ' + F + '>DRY-TYPE XFMR</text>'
          + '<text x="360" y="232" text-anchor="middle" fill="#cbd5e1" font-size="7" ' + F + '>480Δ → 208Y/120V</text></g>'
          // CPT + 24VDC
          + '<g class="hs-node" data-nd="psu"><rect x="452" y="128" width="92" height="70" rx="6" fill="#0f2744" stroke="' + (sel === 'psu' ? '#facc15' : '#fbbf24') + '" stroke-width="1.8"/>'
          + '<circle cx="482" cy="156" r="10" fill="none" stroke="#e2e8f0" stroke-width="1.5"/><circle cx="482" cy="172" r="10" fill="none" stroke="#e2e8f0" stroke-width="1.5"/>'
          + '<rect x="506" y="150" width="30" height="28" rx="3" fill="#1e293b" stroke="#60a5fa"/><text x="521" y="168" text-anchor="middle" fill="#93c5fd" font-size="7" font-weight="800" ' + F + '>24VDC</text>'
          + '<text x="498" y="212" text-anchor="middle" fill="#fde68a" font-size="7.5" font-weight="800" ' + F + '>CPT + FUENTE 24V</text></g>'
          + '<line x1="495" y1="198" x2="495" y2="236" stroke="#60a5fa" stroke-width="2"/><path class="v12-flow" d="M495 198 V236" fill="none" stroke="#bfdbfe" stroke-width="1.1"/>'
          + '<line x1="430" y1="260" x2="495" y2="260" stroke="#60a5fa" stroke-width="2" stroke-dasharray="5 3"/>'
          // PLC with I/O LEDs
          + '<g class="hs-node" data-nd="plc"><rect x="326" y="240" width="104" height="70" rx="5" fill="#0f2744" stroke="' + (sel === 'plc' ? '#facc15' : '#a78bfa') + '" stroke-width="1.8"/>'
          + '<rect x="334" y="248" width="40" height="16" rx="2" fill="#052e16" stroke="#22c55e"/><text x="354" y="259" text-anchor="middle" fill="#86efac" font-size="7" ' + F + '>RUN</text>'
          + '<g>' + [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (338 + i * 9) + '" cy="276" r="3" fill="' + (i % 2 ? '#22c55e' : '#14532d') + '"/>'; }).join('') + '</g>'
          + '<g>' + [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (338 + i * 9) + '" cy="292" r="3" fill="' + (i === 0 ? '#facc15' : '#713f12') + '"/>'; }).join('') + '</g>'
          + '<text x="394" y="279" fill="#86efac" font-size="6" ' + F + '>I:0</text><text x="394" y="295" fill="#fde047" font-size="6" ' + F + '>O:0</text>'
          + '<text x="378" y="322" text-anchor="middle" fill="#c4b5fd" font-size="7.5" font-weight="800" ' + F + '>PLC</text></g>'
          + '<path d="M326 284 H280 V250 H264" fill="none" stroke="#a78bfa" stroke-width="1.8" stroke-dasharray="4 3"/>'
          + '<text x="290" y="278" text-anchor="middle" fill="#c4b5fd" font-size="6" ' + F + '>RUN cmd</text>'
          + '</svg>';
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px"><b>Toca cualquier símbolo del diagrama One-Line / 480V NEMA</b> para ver voltaje, protección NEC/NFPA 79 y código de cables:</p>'
          + svg
          + '<div class="sim-pills" style="margin-top:8px">' + Object.keys(NODES).map(function (k) {
            return '<button type="button" class="sim-pill ' + (sel === k ? 'on' : '') + '" data-nd2="' + k + '">' + esc(NODES[k].t.split(' (')[0]) + '</button>';
          }).join('') + '</div>'
          + '<div class="sim-spec"><h3>' + esc(n.t) + '</h3>'
          + '<div class="row"><span>Voltaje</span><b>' + esc(n.v) + '</b></div>'
          + '<div class="row"><span>Protección</span><b>' + esc(n.prot) + '</b></div>'
          + '<div class="note">' + esc(n.note) + '</div></div>';
        box.querySelectorAll('[data-nd]').forEach(function (el) { el.addEventListener('click', function () { sel = el.getAttribute('data-nd'); draw(); }); });
        box.querySelectorAll('[data-nd2]').forEach(function (el) { el.addEventListener('click', function () { sel = el.getAttribute('data-nd2'); draw(); }); });
      }
      draw();
    };
  }

  /* ---------------------------------------------------------------
     COURSE 4 · Hot/Cold Aisle cross-section
     --------------------------------------------------------------- */
  if (S.dc && S.dc.aisle) {
    S.dc.aisle.mount = function (box) {
      var cont = true, blank = true, sup = 68;
      function rack(x, face) {
        var s = '<rect x="' + x + '" y="70" width="56" height="150" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>';
        for (var i = 0; i < 9; i++) s += '<rect x="' + (x + 5) + '" y="' + (78 + i * 15) + '" width="46" height="11" rx="1.5" fill="' + (blank ? '#334155' : (i % 3 === 0 ? '#0b162c' : '#334155')) + '" stroke="#475569"/>' + (i % 3 !== 1 ? '<circle cx="' + (x + 46) + '" cy="' + (83.5 + i * 15) + '" r="1.6" fill="#22c55e"/>' : '');
        return s;
      }
      function draw() {
        var deltaT = (cont ? 22 : 13) + (blank ? 4 : -4);
        var pue = 1.68 - (cont ? 0.22 : 0) - (blank ? 0.08 : 0) - ((sup - 64) * 0.015);
        var risk = (!cont && !blank) || sup > 80 ? 'ALTO (Recirculación de aire caliente)' : (sup >= 64.4 && sup <= 80.6 && cont) ? 'ÓPTIMO (ASHRAE TC 9.9 Recomendado)' : 'MODERADO (Ajustar paneles ciegos / contención)';
        var cold = '#38bdf8', hot = '#f87171';
        var leak = !cont ? '<path d="M262 62 C300 30 330 30 338 62" fill="none" stroke="' + hot + '" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#ah)"/>' : '';
        var svg = '<svg class="hs-svg" viewBox="0 0 600 330" xmlns="http://www.w3.org/2000/svg">'
          + '<defs><marker id="ac" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7z" fill="' + cold + '"/></marker>'
          + '<marker id="ah" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M0 0 L7 3.5 L0 7z" fill="' + hot + '"/></marker></defs>'
          + '<rect width="600" height="330" fill="#0b162c"/>'
          // ceiling & return plenum
          + '<rect x="10" y="10" width="580" height="22" fill="#1e293b" stroke="#475569"/>'
          + '<text x="300" y="25" text-anchor="middle" fill="#fca5a5" font-size="8" font-weight="800" ' + F + '>PLENUM DE RETORNO (aire caliente → CRAC)</text>'
          // CRAC unit left
          + '<rect x="16" y="40" width="78" height="190" fill="#1e3a5f" stroke="#7dd3fc" stroke-width="1.6"/>'
          + '<path d="M30 70 h50 M30 80 h50 M30 90 h50 M30 100 h50" stroke="#7dd3fc" stroke-width="1.4"/>'
          + '<text x="55" y="118" text-anchor="middle" fill="#bae6fd" font-size="7.5" font-weight="800" ' + F + '>COOLING</text><text x="55" y="128" text-anchor="middle" fill="#bae6fd" font-size="7.5" font-weight="800" ' + F + '>COIL</text>'
          + '<circle cx="55" cy="170" r="18" fill="#0b162c" stroke="#7dd3fc" stroke-width="1.5"/>'
          + '<path d="M55 170 l0 -13 M55 170 l12 7 M55 170 l-12 7" stroke="#7dd3fc" stroke-width="2.4"/>'
          + '<text x="55" y="206" text-anchor="middle" fill="#bae6fd" font-size="8" font-weight="800" ' + F + '>CRAC</text>'
          + '<text x="55" y="218" text-anchor="middle" fill="#e2e8f0" font-size="7" ' + F + '>' + sup + ' °F supply</text>'
          // raised floor
          + '<rect x="10" y="232" width="580" height="12" fill="#334155" stroke="#94a3b8"/>'
          + '<rect x="10" y="244" width="580" height="60" fill="#0f2238"/>'
          + '<text x="300" y="298" text-anchor="middle" fill="#7dd3fc" font-size="8" font-weight="800" ' + F + '>PLENUM BAJO PISO ELEVADO (suministro aire frío)</text>'
          + [150, 300, 440].map(function (x) { return '<line x1="' + x + '" y1="244" x2="' + x + '" y2="304" stroke="#475569" stroke-width="2"/>'; }).join('')
          // racks
          + rack(206) + rack(338)
          // hot aisle between racks
          + '<rect x="262" y="70" width="76" height="162" fill="rgba(248,113,113,.10)"/>'
          + '<text x="300" y="150" text-anchor="middle" fill="' + hot + '" font-size="8" font-weight="800" ' + F + '>HOT</text><text x="300" y="160" text-anchor="middle" fill="' + hot + '" font-size="8" font-weight="800" ' + F + '>AISLE</text>'
          // containment roof over hot aisle
          + (cont ? '<rect x="200" y="56" width="200" height="8" fill="rgba(250,204,21,.55)" stroke="#facc15"/><text x="300" y="52" text-anchor="middle" fill="#fde047" font-size="7" font-weight="800" ' + F + '>HOT AISLE CONTAINMENT</text>' : '')
          + leak
          // cold aisles labels
          + '<text x="150" y="150" text-anchor="middle" fill="' + cold + '" font-size="8" font-weight="800" ' + F + '>COLD AISLE</text>'
          + '<text x="452" y="150" text-anchor="middle" fill="' + cold + '" font-size="8" font-weight="800" ' + F + '>COLD AISLE</text>'
          // perforated tiles
          + '<g fill="#38bdf8">' + [140, 150, 160, 440, 450, 460].map(function (x) { return '<rect x="' + x + '" y="235" width="4" height="6"/>'; }).join('') + '</g>'
          // cold flow
          + '<path class="v12-flow" d="M55 230 V270 H150 V200 H204" fill="none" stroke="' + cold + '" stroke-width="3" marker-end="url(#ac)"/>'
          + '<path class="v12-flow" d="M150 270 H450 V200 H396" fill="none" stroke="' + cold + '" stroke-width="3" marker-end="url(#ac)"/>'
          + '<path class="v12-flow" d="M150 236 V120 H204" fill="none" stroke="' + cold + '" stroke-width="2.2" marker-end="url(#ac)"/>'
          // hot exhaust from racks to return
          + '<path class="v12-flow" d="M262 120 H272 M328 120 H338" fill="none" stroke="' + hot + '" stroke-width="2.4"/>'
          + '<path class="v12-flow" d="M300 120 V36 H60 V38" fill="none" stroke="' + hot + '" stroke-width="3" marker-end="url(#ah)"/>'
          + '<text x="300" y="322" text-anchor="middle" fill="#cbd5e1" font-size="7.5" ' + F + '>Sección transversal · ASHRAE TC 9.9 · Retorno +' + deltaT + ' °F</text>'
          + '</svg>';
        box.innerHTML = '<div class="sim-pills">'
          + '<button type="button" class="sim-pill ' + (cont ? 'on' : '') + '" id="dc-cont">Contención Pasillo: ' + (cont ? 'ACTIVA ✅' : 'ABIERTA ❌') + '</button>'
          + '<button type="button" class="sim-pill ' + (blank ? 'on' : '') + '" id="dc-blk">Blanking Panels: ' + (blank ? 'INSTALADOS ✅' : 'FALTAN ❌') + '</button>'
          + '</div>' + svg
          + '<label class="sim-lbl">Temperatura suministro aire frío (°F — ASHRAE 64.4°F–80.6°F): <b id="dc-sv">' + sup + ' °F</b><input id="dc-sup" type="range" min="60" max="85" value="' + sup + '" style="width:100%"></label>'
          + '<div class="sim-kpis">'
          + '<div class="sim-kpi"><span>ΔT Retorno</span><strong>+' + deltaT + ' °F</strong></div>'
          + '<div class="sim-kpi ' + (pue <= 1.38 ? 'ok' : 'bad') + '"><span>PUE Estimado</span><strong>' + pue.toFixed(2) + '</strong></div>'
          + '</div><div class="sim-out"><b>Diagnóstico ASHRAE TC 9.9:</b> ' + risk + '</div>';
        box.querySelector('#dc-cont').addEventListener('click', function () { cont = !cont; draw(); });
        box.querySelector('#dc-blk').addEventListener('click', function () { blank = !blank; draw(); });
        box.querySelector('#dc-sup').addEventListener('input', function (e) { sup = Number(e.target.value); draw(); });
      }
      draw();
    };
  }

  /* ---------------------------------------------------------------
     COURSE 4 · Secuencia de emergencia animada
     --------------------------------------------------------------- */
  if (S.dc && S.dc.seq) {
    S.dc.seq.mount = function (box) {
      var STEPS = [
        { k: '1. Operación Normal', u: 'ON', ups: 'Double Conversion (Rect+Inv)', gen: 'Standby', ats: 'Utility', it: '100% OK', desc: 'La red eléctrica (Utility) alimenta el Switchgear, el UPS Doble Conversión limpia la energía y mantiene las baterías cargadas al 100%.' },
        { k: '2. Falla de Utility (t = 0 ms)', u: 'FAIL', ups: 'BATERÍAS ACTIVAS (0 ms)', gen: 'Arranque automático', ats: 'Detectando falla', it: '100% OK (Sin corte)', desc: 'El UPS asume la carga en 0 milisegundos con sus baterías (autonomía típica 10–15 min). El controlador envía señal de arranque al Generador Diésel.' },
        { k: '3. Generador en Velocidad (t = 10–15 s)', u: 'FAIL', ups: 'Baterías descargando', gen: '480V 60Hz ESTABLE', ats: 'Listo para transferir', it: '100% OK', desc: 'El generador alcanza voltaje (480V) y frecuencia (60 Hz) nominales. El ATS verifica sincronismo y voltaje antes de transferir.' },
        { k: '4. Transferencia ATS a Generador', u: 'FAIL', ups: 'Alimentado por Generador', gen: 'CARGADO (ON-LOAD)', ats: 'GENERATOR', it: '100% OK', desc: 'El ATS conmuta al Generador. El UPS deja de descargar baterías y comienza a recargarlas mientras los chillers/CRAC recuperan enfriamiento.' },
        { k: '5. Retorno de Utility y Retransferencia', u: 'RESTORED', ups: 'Normal (Utility)', gen: 'Cooldown 5–10 min', ats: 'UTILITY (Closed Trans.)', it: '100% OK', desc: 'Tras estabilizarse la red (timer 15–30 min), el ATS retransfiere en transición cerrada sin corte y el generador corre en enfriamiento antes de apagarse.' }
      ];
      var si = 0, timer = null;
      var G = '#22c55e', R = '#ef4444', Y = '#facc15', C = '#22d3ee', OFFC = '#475569';
      function path(d, col, flow) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="3.4" stroke-linecap="round"/>' + (flow ? '<path class="v12-flow" d="' + d + '" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.5"/>' : ''); }
      function blk(x, y, w, h, title, sub, col) {
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="7" fill="#0f2744" stroke="' + col + '" stroke-width="2"/>'
          + '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 - 2) + '" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="800" ' + F + '>' + title + '</text>'
          + '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 11) + '" text-anchor="middle" fill="' + col + '" font-size="7.5" font-weight="700" ' + F + '>' + sub + '</text>';
      }
      function topo(i) {
        var utilOn = i === 0 || i === 4;
        var utilCol = i === 1 || i === 2 || i === 3 ? R : G;
        var genOn = i === 3;            // carrying load
        var genRun = i === 2 || i === 3 || i === 4;
        var batt = i === 1 || i === 2;  // batteries discharging
        var upsIn = genOn ? C : (utilOn ? G : OFFC);
        var svg = '<svg class="hs-svg" viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="600" height="250" fill="#0b162c"/>'
          // utility
          + blk(10, 20, 96, 46, 'UTILITY', '13.8 kV', utilCol)
          + (utilCol === R ? '<g stroke="' + R + '" stroke-width="3"><line x1="80" y1="26" x2="98" y2="44"/><line x1="98" y1="26" x2="80" y2="44"/></g>' : '')
          + path('M106 43 H150', utilCol, utilOn)
          + blk(150, 20, 100, 46, 'SWITCHGEAR', utilOn ? 'Energizado' : 'Sin Utility', utilOn ? G : OFFC)
          + path('M250 43 H300', utilOn ? G : OFFC, utilOn)
          // ATS
          + '<rect x="300" y="20" width="80" height="120" rx="7" fill="#0f2744" stroke="#e2e8f0" stroke-width="1.6"/>'
          + '<text x="340" y="36" text-anchor="middle" fill="#f8fafc" font-size="9" font-weight="800" ' + F + '>ATS</text>'
          + '<circle cx="318" cy="50" r="3.5" fill="' + (utilOn ? G : OFFC) + '"/><circle cx="318" cy="112" r="3.5" fill="' + (genOn ? C : OFFC) + '"/>'
          + '<line x1="318" y1="' + (genOn ? 112 : 50) + '" x2="362" y2="80" stroke="' + (genOn ? C : (utilOn ? G : Y)) + '" stroke-width="3"/>'
          + '<circle cx="362" cy="80" r="3.5" fill="#f8fafc"/>'
          + '<text x="340" y="132" text-anchor="middle" fill="#cbd5e1" font-size="7" font-weight="700" ' + F + '>' + esc(STEPS[i].ats) + '</text>'
          // generator
          + blk(150, 170, 110, 56, 'GENERADOR', genRun ? (i === 4 ? 'Cooldown' : 'Diésel ON') : 'Standby', genRun ? C : OFFC)
          + '<circle cx="172" cy="212" r="8" fill="none" stroke="' + (genRun ? C : OFFC) + '" stroke-width="1.6"/>'
          + path('M260 198 H340 V140', genOn ? C : (genRun ? C : OFFC), genOn)
          // UPS + batteries
          + path('M380 80 H420', genOn ? C : G, true)
          + blk(420, 50, 80, 60, 'UPS', batt ? 'Baterías' : 'Doble Conv.', batt ? Y : G)
          + '<rect x="432" y="140" width="56" height="34" rx="5" fill="#0f2744" stroke="' + (batt ? Y : G) + '" stroke-width="2"/>'
          + '<text x="460" y="161" text-anchor="middle" fill="' + (batt ? Y : G) + '" font-size="8" font-weight="800" ' + F + '>' + (batt ? '🔋 DESC.' : '🔋 100%') + '</text>'
          + (batt ? '<path class="v12-flow" d="M460 140 V110" fill="none" stroke="' + Y + '" stroke-width="3"/>' : '<line x1="460" y1="140" x2="460" y2="110" stroke="' + G + '" stroke-width="2" stroke-dasharray="3 3"/>')
          // PDU + racks
          + path('M500 80 H520', G, true)
          + blk(520, 50, 70, 60, 'PDU', '208/120V', G)
          + path('M555 110 V140', G, true)
          + '<g>' + [0, 1, 2].map(function (k) { var x = 470 + k * 40; return '<rect x="' + x + '" y="142" width="30" height="80" rx="3" fill="#0f2744" stroke="' + G + '" stroke-width="1.6"/>' + [0, 1, 2, 3, 4].map(function (r) { return '<rect x="' + (x + 4) + '" y="' + (148 + r * 14) + '" width="22" height="9" fill="#1e293b"/><circle cx="' + (x + 22) + '" cy="' + (152.5 + r * 14) + '" r="1.5" fill="' + G + '"/>'; }).join(''); }).join('') + '</g>'
          + '<path d="M555 140 H485 M555 140 H565" stroke="' + G + '" stroke-width="2.4"/>'
          + '<text x="525" y="238" text-anchor="middle" fill="' + G + '" font-size="8" font-weight="800" ' + F + '>IT RACKS · 100% OK</text>'
          + '</svg>';
        return svg;
      }
      function draw() {
        var s = STEPS[si];
        box.innerHTML = '<div class="sim-pills">' + STEPS.map(function (st, i) {
          return '<button type="button" class="sim-pill ' + (i === si ? 'on' : '') + '" data-ds="' + i + '">Paso ' + (i + 1) + '</button>';
        }).join('') + '</div>'
          + topo(si)
          + '<div class="sim-pills" style="margin-top:8px"><button type="button" class="sim-btn" id="dc-play">' + (timer ? '⏸ Pausar Secuencia' : '▶ Auto-Reproducir Secuencia') + '</button></div>'
          + '<div class="sim-kpis">'
          + '<div class="sim-kpi ' + (s.u === 'FAIL' ? 'bad' : 'ok') + '"><span>Utility</span><strong>' + s.u + '</strong></div>'
          + '<div class="sim-kpi"><span>UPS</span><strong>' + s.ups + '</strong></div>'
          + '<div class="sim-kpi"><span>Generador</span><strong>' + s.gen + '</strong></div>'
          + '<div class="sim-kpi"><span>ATS</span><strong>' + s.ats + '</strong></div>'
          + '<div class="sim-kpi ok"><span>Carga IT</span><strong>' + s.it + '</strong></div>'
          + '</div><div class="sim-out"><b>' + esc(s.k) + '</b><br>' + esc(s.desc) + '</div>';
        box.querySelectorAll('[data-ds]').forEach(function (b) {
          b.addEventListener('click', function () { si = Number(b.getAttribute('data-ds')); stop(); draw(); });
        });
        box.querySelector('#dc-play').addEventListener('click', function () {
          if (timer) { stop(); draw(); return; }
          timer = setInterval(function () {
            if (!document.body.contains(box)) { stop(); return; }
            si = (si + 1) % STEPS.length; draw();
          }, 2600);
          draw();
        });
      }
      function stop() { if (timer) { clearInterval(timer); timer = null; } }
      draw();
    };
  }

  /* ---------------------------------------------------------------
     COURSE 5 · LOTO 480V visual + Live-Dead-Live (conserva checklist)
     --------------------------------------------------------------- */
  if (S.foreman && S.foreman.loto) {
    var origLoto = S.foreman.loto.mount;
    S.foreman.loto.label = '🔒 LOTO 480V + Live-Dead-Live';
    S.foreman.loto.mount = function (box) {
      var st = { off: false, locked: false, ldl: 0 };
      var wrap = document.createElement('div');
      var vis = document.createElement('div');
      var list = document.createElement('div');
      wrap.appendChild(vis); wrap.appendChild(list);
      box.innerHTML = ''; box.appendChild(wrap);
      origLoto(list);
      function drawVis() {
        var handleY = st.off ? 150 : 70;
        var ldlLabels = ['1 · LIVE: prueba en fuente viva conocida', '2 · DEAD: prueba el circuito aislado (debe leer 0 V)', '3 · LIVE: re-verifica el medidor en la fuente viva'];
        var svg = '<svg class="hs-svg" viewBox="0 0 600 300" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="600" height="300" fill="#0b162c"/>'
          + '<text x="150" y="24" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>480V SAFETY DISCONNECT · NEMA 12</text>'
          // enclosure
          + '<rect x="40" y="36" width="220" height="240" rx="6" fill="#334155" stroke="#94a3b8" stroke-width="2"/>'
          + '<rect x="52" y="48" width="196" height="216" rx="4" fill="#475569" stroke="#64748b"/>'
          + '<rect x="66" y="60" width="90" height="44" rx="3" fill="#fef3c7" stroke="#b45309"/>'
          + '<text x="111" y="78" text-anchor="middle" fill="#111827" font-size="9" font-weight="900" ' + F + '>⚠ DANGER</text>'
          + '<text x="111" y="92" text-anchor="middle" fill="#111827" font-size="7" font-weight="800" ' + F + '>480 VOLTS</text>'
          // handle slot
          + '<rect x="196" y="62" width="30" height="150" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>'
          + '<text x="236" y="76" fill="#4ade80" font-size="8" font-weight="800" ' + F + '>ON</text>'
          + '<text x="236" y="206" fill="#f87171" font-size="8" font-weight="800" ' + F + '>OFF</text>'
          + '<rect x="186" y="' + handleY + '" width="50" height="26" rx="5" fill="' + (st.off ? '#dc2626' : '#16a34a') + '" stroke="#f8fafc" stroke-width="1.5"/>'
          + '<circle cx="172" cy="' + (handleY + 13) + '" r="5" fill="#0f172a" stroke="#cbd5e1"/>'
          // hasp + padlock
          + '<rect x="192" y="216" width="38" height="12" rx="3" fill="#94a3b8" stroke="#e2e8f0"/>'
          + (st.locked
            ? '<g><path d="M205 236 v-8 a6 6 0 0 1 12 0 v8" fill="none" stroke="#fca5a5" stroke-width="3"/><rect x="198" y="236" width="26" height="22" rx="4" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.5"/><circle cx="211" cy="246" r="3" fill="#450a0a"/></g>'
              + '<g transform="rotate(-8 170 250)"><rect x="140" y="240" width="54" height="34" rx="3" fill="#fff" stroke="#dc2626" stroke-width="2"/><rect x="140" y="240" width="54" height="10" fill="#dc2626"/><text x="167" y="248" text-anchor="middle" fill="#fff" font-size="6.5" font-weight="900" ' + F + '>DANGER</text><text x="167" y="259" text-anchor="middle" fill="#111827" font-size="5.5" font-weight="800" ' + F + '>DO NOT OPERATE</text><text x="167" y="268" text-anchor="middle" fill="#111827" font-size="5" ' + F + '>LOCKED OUT</text></g>'
            : '')
          // status lights
          + '<circle cx="80" cy="130" r="8" fill="' + (st.off ? '#14532d' : '#22c55e') + '" stroke="#052e16"/><text x="94" y="134" fill="#e2e8f0" font-size="7.5" ' + F + '>ENERGIZADO</text>'
          + '<circle cx="80" cy="154" r="8" fill="' + (st.off ? '#ef4444' : '#450a0a') + '" stroke="#450a0a"/><text x="94" y="158" fill="#e2e8f0" font-size="7.5" ' + F + '>AISLADO (OFF)</text>'
          + '<text x="150" y="262" text-anchor="middle" fill="#cbd5e1" font-size="7.5" ' + F + '>' + (st.locked ? 'Bloqueado y etiquetado · 1 persona = 1 candado' : (st.off ? 'Manija en OFF · falta candado' : 'Manija en ON')) + '</text>'
          // Live-Dead-Live meter
          + '<text x="440" y="24" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>AUDITORÍA LIVE-DEAD-LIVE</text>'
          + '<rect x="380" y="40" width="120" height="110" rx="10" fill="#facc15" stroke="#a16207" stroke-width="2"/>'
          + '<rect x="392" y="52" width="96" height="40" rx="4" fill="#0f172a"/>'
          + '<text x="440" y="80" text-anchor="middle" fill="#4ade80" font-size="20" font-weight="900" font-family="monospace">' + (st.ldl === 0 ? '--- V' : (st.ldl === 2 ? '0.0 V' : '481 V')) + '</text>'
          + '<text x="440" y="110" text-anchor="middle" fill="#111827" font-size="8" font-weight="800" ' + F + '>CAT III/IV</text>'
          + '<circle cx="418" cy="132" r="6" fill="#111827"/><circle cx="462" cy="132" r="6" fill="#dc2626"/>'
          + '<path d="M418 138 V170 H340" fill="none" stroke="#111827" stroke-width="2.4"/><path d="M462 138 V176 H340" fill="none" stroke="#dc2626" stroke-width="2.4"/>'
          + [0, 1, 2].map(function (i) {
            var done = st.ldl > i;
            return '<rect x="300" y="' + (196 + i * 30) + '" width="280" height="24" rx="6" fill="' + (done ? '#14532d' : '#1e293b') + '" stroke="' + (done ? '#22c55e' : '#475569') + '"/>'
              + '<text x="312" y="' + (212 + i * 30) + '" fill="' + (done ? '#bbf7d0' : '#cbd5e1') + '" font-size="8.5" font-weight="700" ' + F + '>' + (done ? '✓ ' : '') + ldlLabels[i] + '</text>';
          }).join('')
          + '</svg>';
        vis.innerHTML = svg
          + '<div class="sim-pills" style="margin-top:8px">'
          + '<button type="button" class="sim-pill ' + (st.off ? 'on' : '') + '" id="lt-off">' + (st.off ? 'Manija: OFF ✅' : 'Abrir disconnect (OFF)') + '</button>'
          + '<button type="button" class="sim-pill ' + (st.locked ? 'on' : '') + '" id="lt-lock">' + (st.locked ? 'Candado + etiqueta ✅' : '🔒 Colocar candado y etiqueta') + '</button>'
          + '<button type="button" class="sim-pill ' + (st.ldl >= 3 ? 'on' : '') + '" id="lt-ldl">' + (st.ldl >= 3 ? 'Live-Dead-Live ✅' : 'Probar paso ' + (st.ldl + 1) + ' Live-Dead-Live') + '</button>'
          + '<button type="button" class="sim-pill" id="lt-reset">↺ Reiniciar</button>'
          + '</div>'
          + '<div class="sim-out" id="lt-msg"></div>'
          + '<h3 style="margin:14px 0 6px;font-size:14px;color:#0f172a">Checklist LOTO &amp; Toolbox Talk</h3>';
        var msg = vis.querySelector('#lt-msg');
        if (st.ldl >= 3 && st.locked) msg.innerHTML = '<b style="color:#15803d">✅ Estado eléctricamente seguro verificado</b> (OSHA 1910.147 / NFPA 70E): aislado, bloqueado, etiquetado y 0 V confirmado.';
        else if (!st.off) msg.innerHTML = 'Empieza abriendo el disconnect: la manija debe quedar en <b>OFF</b>.';
        else if (!st.locked) msg.innerHTML = 'Disconnect abierto. Ahora cada trabajador coloca <b>su propio candado</b> y etiqueta.';
        else msg.innerHTML = 'Bloqueado. Completa la prueba <b>Live-Dead-Live</b> con medidor CAT III/IV antes de tocar conductores.';
        vis.querySelector('#lt-off').addEventListener('click', function () { st.off = !st.off; if (!st.off) { st.locked = false; st.ldl = 0; } drawVis(); });
        vis.querySelector('#lt-lock').addEventListener('click', function () { if (!st.off) { msg.innerHTML = '⚠️ Primero abre el disconnect (OFF) antes de bloquear.'; return; } st.locked = !st.locked; drawVis(); });
        vis.querySelector('#lt-ldl').addEventListener('click', function () {
          if (!st.locked) { msg.innerHTML = '⚠️ Bloquea y etiqueta antes de verificar ausencia de voltaje.'; return; }
          st.ldl = st.ldl >= 3 ? 3 : st.ldl + 1; drawVis();
        });
        vis.querySelector('#lt-reset').addEventListener('click', function () { st = { off: false, locked: false, ldl: 0 }; drawVis(); });
      }
      drawVis();
    };
  }

  /* ---------------------------------------------------------------
     COURSE 5 · Parte Diario de Obra (Daily Field Log)
     --------------------------------------------------------------- */
  S.foreman = S.foreman || {};
  S.foreman.dailyLog = {
    label: '📋 Parte Diario de Obra',
    mount: function (box) {
      var today = new Date().toISOString().slice(0, 10);
      box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Llena el parte diario y genera un resumen limpio para enviar por WhatsApp o Email al PM / GC.</p>'
        + '<div class="sim-grid">'
        + '<label class="sim-lbl">Proyecto<input id="dl-proj" class="sim-inp" value="Tenant Improvement — Suite 210"></label>'
        + '<label class="sim-lbl">Fecha<input id="dl-date" class="sim-inp" type="date" value="' + today + '"></label>'
        + '<label class="sim-lbl">Foreman<input id="dl-fore" class="sim-inp" value="Jesús Moreno"></label>'
        + '<label class="sim-lbl">Tamaño de cuadrilla<input id="dl-crew" class="sim-inp" type="number" min="1" value="4"></label>'
        + '<label class="sim-lbl">Horas por persona<input id="dl-hrs" class="sim-inp" type="number" min="0" step="0.5" value="8"></label>'
        + '<label class="sim-lbl">Clima / condiciones<select id="dl-wx" class="sim-inp"><option>Normal</option><option>Lluvia / sitio húmedo</option><option>Calor extremo</option><option>Trabajo en altura / lift</option></select></label>'
        + '</div>'
        + '<label class="sim-lbl">Tareas completadas (una por línea)<textarea id="dl-tasks" class="sim-inp" rows="4" style="min-height:92px">Instalé 320 ft de EMT 3/4" en nivel 2\nTerminé 18 cajas 4" Sq con mud ring\nJalado de alimentador #6 THHN a panel LP-2</textarea></label>'
        + '<label class="sim-lbl" style="margin-top:8px">Bloqueos / RFIs / conflictos<textarea id="dl-block" class="sim-inp" rows="3" style="min-height:70px">RFI #14: conflicto de bandeja con ducto HVAC en eje C-4\nEsperando entrega de luminarias tipo B</textarea></label>'
        + '<div class="sim-h" style="margin:12px 0 6px;font-weight:800;font-size:13px;color:#0f172a">Chequeo de seguridad del día</div>'
        + '<div style="display:flex;flex-direction:column;gap:6px">'
        + ['Toolbox Talk / JHA firmado', 'PPE completo y verificado', 'GFCI en energía temporal probado', 'Sin incidentes ni near-miss'].map(function (t, i) {
          return '<label style="display:flex;gap:9px;align-items:center;padding:9px 11px;border-radius:10px;border:1.5px solid #e2e8f0;background:#fff;font-size:13px;min-height:40px"><input type="checkbox" data-dl-s="' + i + '" checked style="transform:scale(1.2)"><span>' + t + '</span></label>';
        }).join('') + '</div>'
        + '<div class="sim-pills" style="margin-top:10px"><button type="button" class="sim-btn" id="dl-go">📝 Generar Parte Diario</button><button type="button" class="sim-btn-y" id="dl-copy">📋 Copiar resumen</button></div>'
        + '<pre id="dl-out" class="sim-out" style="white-space:pre-wrap;font-family:ui-monospace,Menlo,monospace;font-size:12.6px"></pre>';
      function val(id) { return (box.querySelector(id).value || '').trim(); }
      function lines(s) { return s.split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
      function build() {
        var crew = parseInt(val('#dl-crew'), 10) || 0, hrs = parseFloat(val('#dl-hrs')) || 0;
        var safe = [];
        box.querySelectorAll('[data-dl-s]').forEach(function (c) { safe.push((c.checked ? '✅ ' : '⚠️ ') + c.parentNode.querySelector('span').textContent); });
        var t = lines(val('#dl-tasks')), b = lines(val('#dl-block'));
        var txt = '📋 *PARTE DIARIO DE OBRA — DAILY FIELD LOG*\n'
          + 'Proyecto: ' + val('#dl-proj') + '\nFecha: ' + val('#dl-date') + '\nForeman: ' + val('#dl-fore') + '\n'
          + 'Cuadrilla: ' + crew + ' personas × ' + hrs + ' h = *' + (crew * hrs).toFixed(1) + ' man-hours*\n'
          + 'Condiciones: ' + val('#dl-wx') + '\n\n'
          + '✅ *Tareas completadas:*\n' + (t.length ? t.map(function (x) { return '• ' + x; }).join('\n') : '• (sin registro)') + '\n\n'
          + '🚧 *Bloqueos / RFIs:*\n' + (b.length ? b.map(function (x) { return '• ' + x; }).join('\n') : '• Ninguno') + '\n\n'
          + '🦺 *Seguridad:*\n' + safe.map(function (x) { return '• ' + x; }).join('\n') + '\n\n'
          + 'Para: PM / GC — El Aprendiz Eléctrico';
        box.querySelector('#dl-out').textContent = txt;
      }
      box.querySelector('#dl-go').addEventListener('click', build);
      box.querySelectorAll('input,textarea,select').forEach(function (el) { el.addEventListener('input', build); el.addEventListener('change', build); });
      box.querySelector('#dl-copy').addEventListener('click', function () {
        var txt = box.querySelector('#dl-out').textContent;
        var btn = box.querySelector('#dl-copy');
        function ok() { btn.textContent = '✅ Copiado'; setTimeout(function () { btn.textContent = '📋 Copiar resumen'; }, 1600); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, function () { fallback(); });
        else fallback();
        function fallback() { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} document.body.removeChild(ta); }
      });
      build();
    }
  };

  /* ---------------------------------------------------------------
     COURSE 6 · Diagramas vivos en Conduit Fill y Motor Art. 430
     --------------------------------------------------------------- */
  if (S.lic && S.lic.calcSuite6) {
    var origCalc = S.lic.calcSuite6.mount;
    S.lic.calcSuite6.mount = function (box) {
      origCalc(box);
      function decorate() {
        var bd = box.querySelector('#lc-body');
        if (!bd) return;
        var cf = bd.querySelector('#cf-out');
        if (cf && !bd.querySelector('#v12-cf-viz')) {
          var d = document.createElement('div'); d.id = 'v12-cf-viz'; bd.appendChild(d);
        }
        if (cf) drawCF(bd);
        var mt = bd.querySelector('#mt-o');
        if (mt && !bd.querySelector('#v12-mt-viz')) { var m = document.createElement('div'); m.id = 'v12-mt-viz'; bd.appendChild(m); }
        if (mt) drawMT(bd);
      }
      function drawCF(bd) {
        var n = parseInt((bd.querySelector('#cf-n') || {}).value, 10) || 1;
        var len = parseInt((bd.querySelector('#cf-l') || {}).value, 10) || 1;
        var isNip = len <= 24;
        var maxPct = isNip ? 60 : (n === 1 ? 53 : n === 2 ? 31 : 40);
        // illustrative fill: assume #12 THHN (area .0133 in²) in 3/4" EMT (0.533 in²)
        var area = n * 0.0133, tot = 0.533, pct = Math.min(100, area / tot * 100);
        var ok = pct <= maxPct;
        var cx = 110, cy = 110, R = 78;
        var dots = '', shown = Math.min(n, 60);
        for (var i = 0; i < shown; i++) {
          var ring = i === 0 && shown === 1 ? 0 : null;
          var ang = i * 2.39996, rr = Math.sqrt(i / Math.max(shown, 1)) * (R - 14);
          var x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr;
          dots += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (shown > 30 ? 6 : 9) + '" fill="' + ['#111827', '#f8fafc', '#dc2626', '#16a34a', '#2563eb'][i % 5] + '" stroke="#94a3b8" stroke-width="1"/>';
        }
        var svg = '<svg class="hs-svg" viewBox="0 0 600 230" xmlns="http://www.w3.org/2000/svg" style="margin-top:10px">'
          + '<rect width="600" height="230" fill="#0b162c"/>'
          + '<circle cx="' + cx + '" cy="' + cy + '" r="' + (R + 9) + '" fill="#64748b"/><circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#0f2238" stroke="#cbd5e1" stroke-width="1.5"/>'
          + dots
          + '<text x="' + cx + '" y="216" text-anchor="middle" fill="#cbd5e1" font-size="9" font-weight="800" ' + F + '>EMT 3/4" · sección</text>'
          + '<text x="230" y="50" fill="#facc15" font-size="11" font-weight="800" ' + F + '>LLENADO ESTIMADO (THHN #12)</text>'
          + '<rect x="230" y="66" width="340" height="26" rx="6" fill="#1e293b" stroke="#475569"/>'
          + '<rect x="230" y="66" width="' + (340 * pct / 100).toFixed(1) + '" height="26" rx="6" fill="' + (ok ? '#22c55e' : '#ef4444') + '"/>'
          + '<line x1="' + (230 + 340 * maxPct / 100).toFixed(1) + '" y1="58" x2="' + (230 + 340 * maxPct / 100).toFixed(1) + '" y2="100" stroke="#facc15" stroke-width="2.5"/>'
          + '<text x="' + (230 + 340 * maxPct / 100).toFixed(1) + '" y="114" text-anchor="middle" fill="#fde047" font-size="9" font-weight="800" ' + F + '>Límite ' + maxPct + '%</text>'
          + '<text x="230" y="146" fill="#e2e8f0" font-size="10" ' + F + '>' + n + ' conductores · ' + pct.toFixed(1) + '% de 0.533 in²</text>'
          + '<text x="230" y="168" fill="' + (ok ? '#4ade80' : '#f87171') + '" font-size="10" font-weight="800" ' + F + '>' + (ok ? '✅ Dentro del límite NEC Ch. 9 Table 1' : '❌ Excede el límite: sube el tamaño del conduit') + '</text>'
          + '<text x="230" y="196" fill="#94a3b8" font-size="8.5" ' + F + '>Ejemplo didáctico con THHN #12 en EMT 3/4" (Ch. 9 Tables 4 y 5).</text>'
          + '</svg>';
        var v = bd.querySelector('#v12-cf-viz'); if (v) v.innerHTML = svg;
      }
      function drawMT(bd) {
        var flc = parseFloat((bd.querySelector('#mt-flc') || {}).value) || 0, fla = parseFloat((bd.querySelector('#mt-fla') || {}).value) || 0, sf = parseFloat((bd.querySelector('#mt-sf') || {}).value) || 1.25;
        var blocks = [
          ['1 · Branch-Circuit', 'OCPD', '≤ ' + (flc * 2.5).toFixed(0) + ' A (250%)', '#f87171'],
          ['2 · Conductores', 'Branch', '≥ ' + (flc * 1.25).toFixed(1) + ' A (125%)', '#38bdf8'],
          ['3 · Controller', 'Starter / VFD', 'HP rating ≥ motor', '#a78bfa'],
          ['4 · Overload', 'OL relay', '≤ ' + (fla * sf).toFixed(1) + ' A', '#facc15']
        ];
        var svg = '<svg class="hs-svg" viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg" style="margin-top:10px">'
          + '<rect width="600" height="250" fill="#0b162c"/>'
          + '<text x="300" y="22" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>NEC FIG. 430.1 · CIRCUITO DE MOTOR EN 4 BLOQUES</text>'
          + '<line x1="300" y1="30" x2="300" y2="222" stroke="#facc15" stroke-width="3"/>'
          + '<path class="v12-flow" d="M300 30 V222" fill="none" stroke="#fff7ae" stroke-width="1.4"/>'
          + blocks.map(function (b, i) {
            var y = 36 + i * 46, left = i % 2 === 0;
            var x = left ? 40 : 360;
            return '<rect x="' + x + '" y="' + y + '" width="200" height="38" rx="7" fill="#0f2744" stroke="' + b[3] + '" stroke-width="1.8"/>'
              + '<text x="' + (x + 100) + '" y="' + (y + 16) + '" text-anchor="middle" fill="#f8fafc" font-size="9.5" font-weight="800" ' + F + '>' + b[0] + ' · ' + b[1] + '</text>'
              + '<text x="' + (x + 100) + '" y="' + (y + 30) + '" text-anchor="middle" fill="' + b[3] + '" font-size="9" font-weight="700" ' + F + '>' + b[2] + '</text>'
              + '<line x1="' + (left ? 240 : 300) + '" y1="' + (y + 19) + '" x2="' + (left ? 300 : 360) + '" y2="' + (y + 19) + '" stroke="' + b[3] + '" stroke-width="2"/>';
          }).join('')
          + '<circle cx="300" cy="228" r="16" fill="#0f2744" stroke="#e2e8f0" stroke-width="2"/><text x="300" y="233" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="900" ' + F + '>M</text>'
          + '<text x="324" y="232" fill="#cbd5e1" font-size="8.5" ' + F + '>FLC ' + flc + ' A · FLA placa ' + fla + ' A</text>'
          + '</svg>';
        var v = bd.querySelector('#v12-mt-viz'); if (v) v.innerHTML = svg;
      }
      box.querySelectorAll('[data-lt]').forEach(function (b) { b.addEventListener('click', function () { setTimeout(decorate, 0); }); });
      box.addEventListener('input', function () { setTimeout(decorate, 0); });
      box.addEventListener('change', function () { setTimeout(decorate, 0); });
      decorate();
    };
  }

  /* ---------------------------------------------------------------
     VISOR 3D DE PLANOS ELÉCTRICOS (Canvas 2D, proyección perspectiva)
     --------------------------------------------------------------- */
  function make3D(label, scene) {
    return {
      label: label,
      mount: function (box) {
        var LAYERS = [
          ['struct', '🧱 Estructura/Paredes'],
          ['conduit', '⚡ Conduit y Circuitos'],
          ['equip', '📦 Paneles / Equipos'],
          ['lights', scene.lightLabel || '💡 Iluminación / Racks']
        ];
        var on = { struct: true, conduit: true, equip: true, lights: true };
        var yaw = -35, pitch = 32, sel = null, beaconTag = null, beaconOn = false, beaconTimer = null, beaconT0 = 0;
        var chips = scene.chips || [];
        box.innerHTML = (chips.length ? '<div class="v13-strip"><div class="v13-strip-h"><b>Plano 2D ↔ Realidad 3D</b><span>Toca un símbolo para ubicarlo en el modelo 3D</span></div><div class="v13-chips">' + chips.map(function (c, i) { return '<button type="button" class="v13-chip" data-chip="' + i + '"><span class="v13-sym">' + c.sym + '</span><span>' + esc(c.label) + '</span></button>'; }).join('') + '</div></div>' : '')
          + '<div class="v3d-wrap"><canvas id="v3d-c" width="720" height="520" aria-label="Visor 3D"></canvas></div>'
          + '<div class="sim-pills" style="margin-top:8px">'
          + '<button type="button" class="sim-pill on" data-v3="iso">Vista Isométrica</button>'
          + '<button type="button" class="sim-pill" data-v3="top">Planta (Top)</button>'
          + '<button type="button" class="sim-pill" data-v3="front">Frente</button>'
          + '</div>'
          + '<div class="v3d-ctl"><label>Rotación 360°: <span id="v3d-yv"></span><input type="range" id="v3d-y" min="-180" max="180" step="1"></label>'
          + '<label>Inclinación: <span id="v3d-pv"></span><input type="range" id="v3d-p" min="5" max="89" step="1"></label></div>'
          + '<div class="sim-pills" style="margin-top:8px">' + LAYERS.map(function (l) { return '<button type="button" class="sim-pill on" data-layer="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div>'
          + '<div class="v3d-legend">' + scene.legend.map(function (g, i) { return '<button type="button" data-leg="' + i + '"><span class="v3d-dot" style="background:' + g.color + '"></span><span>' + esc(g.name) + '</span></button>'; }).join('') + '</div>'
          + '<div class="sim-spec" id="v3d-info"></div>'
          + '<p class="sim-note">👆 Arrastra con el dedo para girar el modelo, o usa los deslizadores. Toca un elemento de la leyenda para ver su especificación NEC / NEMA / ASHRAE.</p>';
        var cv = box.querySelector('#v3d-c'), ctx = cv.getContext('2d');
        var W = cv.width, H = cv.height;
        var cx0 = scene.size[0] / 2, cz0 = scene.size[1] / 2, fitK = 1;
        function proj(p) {
          var x = p[0] - cx0, z = p[1] - cz0, y = p[2] || 0;
          var a = yaw * Math.PI / 180, b = pitch * Math.PI / 180;
          var x1 = x * Math.cos(a) - z * Math.sin(a);
          var z1 = x * Math.sin(a) + z * Math.cos(a);
          var y2 = y * Math.cos(b) - z1 * Math.sin(b);
          var depth = y * Math.sin(b) + z1 * Math.cos(b);
          var D = 34, f = 30;
          var s = D / (D + depth) * f * fitK;
          return { x: W / 2 + x1 * s, y: H * 0.56 - y2 * s, d: depth };
        }
        function poly(pts, fill, stroke, lw) {
          ctx.beginPath();
          pts.forEach(function (p, i) { var q = proj(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); });
          ctx.closePath();
          if (fill) { ctx.fillStyle = fill; ctx.fill(); }
          if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
        }
        function line3(pts, col, lw, dash) {
          ctx.beginPath(); ctx.setLineDash(dash || []);
          pts.forEach(function (p, i) { var q = proj(p); if (i) ctx.lineTo(q.x, q.y); else ctx.moveTo(q.x, q.y); });
          ctx.strokeStyle = col; ctx.lineWidth = lw || 2; ctx.lineCap = 'round'; ctx.stroke(); ctx.setLineDash([]);
        }
        function boxFaces(b) {
          var x = b.x, z = b.z, w = b.w, d = b.d, y0 = b.y0 || 0, h = b.h;
          var P = [[x, z, y0], [x + w, z, y0], [x + w, z + d, y0], [x, z + d, y0], [x, z, y0 + h], [x + w, z, y0 + h], [x + w, z + d, y0 + h], [x, z + d, y0 + h]];
          var faces = [[4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
          var thin = Math.min(w, d) <= 0.6, lng = Math.max(w, d);
          if (b.layer === 'struct' && thin && lng > 3) {
            var nSeg = Math.ceil(lng / 2.5), out = [];
            for (var si = 0; si < nSeg; si++) {
              var sub = w >= d ? { layer: b.layer, tag: b.tag, color: b.color, x: x + w * si / nSeg, z: z, w: w / nSeg, d: d, h: h, y0: y0 }
                               : { layer: b.layer, tag: b.tag, color: b.color, x: x, z: z + d * si / nSeg, w: w, d: d / nSeg, h: h, y0: y0 };
              out = out.concat(boxFaces(sub));
            }
            return out;
          }
          return faces.map(function (f) {
            var pts = f.map(function (i) { return P[i]; });
            var dep = pts.reduce(function (s, p) { return s + proj(p).d; }, 0) / 4;
            return { pts: pts, d: dep, b: b };
          });
        }
        function shade(hex, k) {
          var n = parseInt(hex.slice(1), 16), r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
          r = Math.round(r * k); g = Math.round(g * k); b = Math.round(b * k);
          return 'rgb(' + r + ',' + g + ',' + b + ')';
        }
        function render() {
          beaconOn = false;
          ctx.clearRect(0, 0, W, H);
          var grd = ctx.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#0b162c'); grd.addColorStop(1, '#0f2240');
          ctx.fillStyle = grd; ctx.fillRect(0, 0, W, H);
          fitK = 1;
          var ptsF = [];
          var sxF = scene.size[0], szF = scene.size[1];
          [[0,0,0],[sxF,0,0],[sxF,szF,0],[0,szF,0],[0,0,7],[sxF,0,7],[sxF,szF,7],[0,szF,7]].forEach(function (p) { ptsF.push(proj(p)); });
          var minX = Math.min.apply(null, ptsF.map(function (q) { return q.x; })), maxX = Math.max.apply(null, ptsF.map(function (q) { return q.x; }));
          var minY = Math.min.apply(null, ptsF.map(function (q) { return q.y; })), maxY = Math.max.apply(null, ptsF.map(function (q) { return q.y; }));
          fitK = Math.min((W - 50) / (maxX - minX), (H - 90) / (maxY - minY));
          fitK = Math.max(0.3, Math.min(fitK, 2.2));
          // floor slab + grid
          var sx = scene.size[0], sz = scene.size[1];
          poly([[0, 0, 0], [sx, 0, 0], [sx, sz, 0], [0, sz, 0]], '#0e2242', '#1e3a5f', 2);
          ctx.strokeStyle = 'rgba(125,211,252,.13)'; ctx.lineWidth = 1;
          for (var gx = 0; gx <= sx; gx += 2) line3([[gx, 0, 0.01], [gx, sz, 0.01]], 'rgba(125,211,252,.13)', 1);
          for (var gz = 0; gz <= sz; gz += 2) line3([[0, gz, 0.01], [sx, gz, 0.01]], 'rgba(125,211,252,.13)', 1);
          var faces = [];
          scene.boxes.forEach(function (b) {
            if (!on[b.layer]) return;
            if (b.layer === 'struct' && pitch > 70) { /* keep */ }
            boxFaces(b).forEach(function (f) { faces.push(f); });
          });
          faces.sort(function (a, b) { return b.d - a.d; });
          // draw walls first if top-down? painter handles it.
          // Lines behind solids: draw conduit after solids? Conduits run along walls/ceiling; draw after faces.
          var camD = -Math.sin(pitch * Math.PI / 180);
          faces.forEach(function (f, i) {
            var k = f.pts[0][2] === f.pts[1][2] && f.pts[1][2] === f.pts[2][2] ? 1.15 : (i % 2 ? 0.85 : 0.95);
            var hl = sel && f.b.tag === sel;
            var fill = shade(f.b.color, Math.min(k, 1.2));
            if (f.b.layer === 'struct' && f.d < camD - 0.5 && pitch < 75) fill = fill.replace('rgb(', 'rgba(').replace(')', ',0.28)');
            poly(f.pts, fill, hl ? '#facc15' : 'rgba(226,232,240,.55)', hl ? 3 : 1.2);
          });
          (scene.lines || []).forEach(function (l) {
            if (!on[l.layer]) return;
            line3(l.pts, sel && l.tag === sel ? '#facc15' : l.color, sel && l.tag === sel ? 4.5 : (l.lw || 2.4), l.dash);
          });
          (scene.marks || []).forEach(function (m) {
            if (!on[m.layer]) return;
            var q = proj([m.x, m.z, m.y]);
            ctx.beginPath(); ctx.arc(q.x, q.y, m.r || 5, 0, Math.PI * 2);
            ctx.fillStyle = sel && m.tag === sel ? '#facc15' : (m.color || '#fde047'); ctx.fill();
            ctx.strokeStyle = '#0b162c'; ctx.lineWidth = 1.2; ctx.stroke();
          });
          (scene.labels || []).forEach(function (m) {
            if (!on[m.layer]) return;
            var q = proj([m.x, m.z, m.y]);
            ctx.font = '700 17px system-ui, sans-serif'; ctx.textAlign = 'center';
            ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(11,22,44,.85)'; ctx.strokeText(m.t, q.x, q.y);
            ctx.fillStyle = m.color || '#e2e8f0'; ctx.fillText(m.t, q.x, q.y);
          });
          if (beacon && beaconTag) {
            var bq = null, bestD = Infinity;
            scene.boxes.forEach(function (b) {
              if (b.tag !== beaconTag) return;
              var q = proj([b.x + b.w / 2, b.z + b.d / 2, (b.y0 || 0) + b.h]);
              bq = bq || q;
            });
            if (!bq) (scene.lines || []).concat([]).forEach(function (l) { if (l.tag === beaconTag && !bq) { var mp = l.pts[Math.floor(l.pts.length / 2)]; bq = proj(mp); } });
            if (!bq) (scene.marks || []).forEach(function (m) { if (m.tag === beaconTag && !bq) bq = proj([m.x, m.z, m.y]); });
            if (bq) {
              var ph = (Date.now() % 1400) / 1400;
              ctx.save();
              ctx.beginPath(); ctx.arc(bq.x, bq.y, 16 + ph * 26, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(250,204,21,' + (1 - ph).toFixed(2) + ')'; ctx.lineWidth = 4; ctx.stroke();
              ctx.beginPath(); ctx.arc(bq.x, bq.y, 15, 0, Math.PI * 2); ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3.5; ctx.shadowColor = '#facc15'; ctx.shadowBlur = 18; ctx.stroke();
              ctx.restore();
              beaconOn = true;
            }
          }
          ctx.font = '800 18px system-ui, sans-serif'; ctx.textAlign = 'left'; ctx.fillStyle = '#facc15';
          ctx.fillText(scene.title, 16, 28);
          box.querySelector('#v3d-yv').textContent = Math.round(yaw) + '°';
          box.querySelector('#v3d-pv').textContent = Math.round(pitch) + '°';
          box.querySelector('#v3d-y').value = Math.round(((yaw + 180) % 360 + 360) % 360 - 180);
          box.querySelector('#v3d-p').value = Math.round(pitch);
        }
        function info(i) {
          var g = scene.legend[i];
          sel = g.tag;
          box.querySelector('#v3d-info').innerHTML = '<h3>' + esc(g.name) + '</h3>' + g.specs.map(function (r) { return '<div class="row"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('') + '<div class="note">' + esc(g.note) + '</div>';
          render();
        }
        var raf = null;
        function schedule() { if (raf) return; raf = requestAnimationFrame(function () { raf = null; render(); }); }
        function beaconLoop() {
          if (!beacon || !document.body.contains(cv) || Date.now() - beaconT0 > 4000) { beacon = false; render(); return; }
          render();
          beaconTimer = requestAnimationFrame(beaconLoop);
        }
        var beacon = false;
        function startBeacon(tag) {
          beaconTag = tag; beacon = true; beaconT0 = Date.now();
          if (beaconTimer) cancelAnimationFrame(beaconTimer);
          beaconLoop();
        }
        box.querySelector('#v3d-y').addEventListener('input', function (e) { yaw = Number(e.target.value); schedule(); });
        box.querySelector('#v3d-p').addEventListener('input', function (e) { pitch = Number(e.target.value); schedule(); });
        box.querySelectorAll('[data-v3]').forEach(function (b) {
          b.addEventListener('click', function () {
            var v = b.getAttribute('data-v3');
            if (v === 'iso') { yaw = -35; pitch = 32; } else if (v === 'top') { yaw = 0; pitch = 89; } else { yaw = 0; pitch = 8; }
            box.querySelectorAll('[data-v3]').forEach(function (x) { x.classList.toggle('on', x === b); });
            schedule();
          });
        });
        box.querySelectorAll('[data-layer]').forEach(function (b) {
          b.addEventListener('click', function () { var k = b.getAttribute('data-layer'); on[k] = !on[k]; b.classList.toggle('on', on[k]); schedule(); });
        });
        box.querySelectorAll('[data-leg]').forEach(function (b) { b.addEventListener('click', function () { info(Number(b.getAttribute('data-leg'))); }); });
        box.querySelectorAll('[data-chip]').forEach(function (b) {
          b.addEventListener('click', function () {
            var c = chips[Number(b.getAttribute('data-chip'))];
            box.querySelectorAll('[data-chip]').forEach(function (x) { x.classList.toggle('on', x === b); });
            var li = -1;
            scene.legend.forEach(function (g, gi) { if (g.tag === c.tag && li < 0) li = gi; });
            sel = c.tag;
            if (c.layer && !on[c.layer]) { on[c.layer] = true; var lb = box.querySelector('[data-layer="' + c.layer + '"]'); if (lb) lb.classList.add('on'); }
            var g = li >= 0 ? scene.legend[li] : null;
            box.querySelector('#v3d-info').innerHTML = '<h3>' + esc(c.label) + (g && g.name !== c.label ? ' · ' + esc(g.name) : '') + '</h3>'
              + '<div class="row"><span>Altura de montaje (AFF)</span><b>' + esc(c.aff) + '</b></div>'
              + (g ? g.specs.map(function (r) { return '<div class="row"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('') + '<div class="note">' + esc(g.note) + '</div>' : '');
            startBeacon(c.tag);
            var infoEl = box.querySelector('#v3d-info');
            try { box.querySelector('.v3d-wrap').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
          });
        });
        var drag = null;
        cv.style.touchAction = 'none';
        cv.addEventListener('pointerdown', function (e) { drag = { x: e.clientX, y: e.clientY, yaw: yaw, pitch: pitch }; try { cv.setPointerCapture(e.pointerId); } catch (err) {} });
        cv.addEventListener('pointermove', function (e) {
          if (!drag) return;
          yaw = drag.yaw + (e.clientX - drag.x) * 0.5;
          pitch = Math.max(5, Math.min(89, drag.pitch + (e.clientY - drag.y) * 0.35));
          schedule();
        });
        function end() { drag = null; }
        cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
        info(0);
      }
    };
  }

  function wall(x, z, w, d, h, color) { return { layer: 'struct', x: x, z: z, w: w, d: d, h: h || 3, y0: 0, color: color || '#94a3b8', tag: 'struct' }; }

  var houseScene = {
    title: 'CASA EE. UU. · 3D', size: [30, 22], lightLabel: '💡 Iluminación / Receptáculos',
    boxes: [
      wall(0, 0, 30, 0.4), wall(0, 21.6, 30, 0.4), wall(0, 0, 0.4, 22), wall(29.6, 0, 0.4, 22),
      wall(12, 0.4, 0.3, 11), wall(12, 11.4, 8, 0.3), wall(20, 9, 0.3, 12.6), wall(20.3, 9, 9.3, 0.3),
      // kitchen island, range, bed, panel, EV
      { layer: 'equip', x: 4, z: 6, w: 4, d: 2.2, h: 1.1, color: '#cbd5e1', tag: 'island' },
      { layer: 'equip', x: 13.2, z: 0.6, w: 2.4, d: 2, h: 1.1, color: '#f87171', tag: 'range' },
      { layer: 'equip', x: 23, z: 0.6, w: 5, d: 4.5, h: 0.8, color: '#a78bfa', tag: 'bed' },
      { layer: 'equip', x: 19.6, z: 10, w: 0.5, d: 2.2, h: 2.2, y0: 1.2, color: '#facc15', tag: 'panel' },
      { layer: 'equip', x: 29, z: 15, w: 0.5, d: 1.2, h: 1.4, y0: 1.2, color: '#38bdf8', tag: 'ev' },
      { layer: 'equip', x: 19.6, z: 22.1, w: 0.4, d: 0.4, h: 0.3, color: '#4ade80', tag: 'rod' }
    ],
    lines: [
      { layer: 'conduit', tag: 'sabc', color: '#fde047', pts: [[12, 1, 3.4], [1, 1, 3.4], [1, 10, 3.4]] },
      { layer: 'conduit', tag: 'sabc', color: '#fde047', pts: [[1, 5, 3.4], [6, 7, 3.4]] },
      { layer: 'conduit', tag: 'bedc', color: '#fb923c', pts: [[20, 11, 3.4], [26, 11, 3.4], [26, 8, 3.4], [29.4, 8, 3.4], [29.4, 1, 3.4]] },
      { layer: 'conduit', tag: 's3', color: '#f472b6', dash: [8, 5], pts: [[20, 12, 3.4], [14, 16, 3.4], [6, 16, 3.4]] },
      { layer: 'conduit', tag: 'evc', color: '#38bdf8', pts: [[20, 11, 3.2], [24, 16, 3.2], [29.2, 15.5, 3.2]] },
      { layer: 'conduit', tag: 'rod', color: '#4ade80', dash: [5, 4], pts: [[19.8, 11, 1.2], [19.8, 22.3, 0.2]] }
    ],
    marks: [
      { layer: 'lights', tag: 'sabc', x: 3, y: 1.4, z: 0.5 }, { layer: 'lights', tag: 'sabc', x: 8, y: 1.4, z: 0.5 }, { layer: 'lights', tag: 'sabc', x: 11, y: 1.4, z: 5 },
      { layer: 'lights', tag: 'sabc', x: 5, y: 1.15, z: 7, color: '#fdba74' },
      { layer: 'lights', tag: 'bedc', x: 21, y: 0.6, z: 4 }, { layer: 'lights', tag: 'bedc', x: 29, y: 0.6, z: 4 }, { layer: 'lights', tag: 'bedc', x: 25, y: 0.6, z: 8.8 },
      { layer: 'lights', tag: 's3', x: 14, y: 3.3, z: 16, r: 7, color: '#fef08a' }, { layer: 'lights', tag: 's3', x: 6, y: 3.3, z: 16, r: 7, color: '#fef08a' }
    ],
    labels: [
      { layer: 'struct', x: 6, z: 4, y: 3.3, t: 'KITCHEN' }, { layer: 'struct', x: 16, z: 5, y: 3.3, t: 'RANGE' },
      { layer: 'struct', x: 25, z: 6, y: 3.3, t: 'BEDROOM' }, { layer: 'struct', x: 10, z: 17, y: 3.3, t: 'HALL / LIVING' },
      { layer: 'struct', x: 25, z: 16, y: 3.3, t: 'GARAGE' }, { layer: 'struct', x: 16, z: 13, y: 3.3, t: 'BATH' }
    ],
    legend: [
      { tag: 'panel', name: 'Panel principal 200A', color: '#facc15', specs: [['Norma', 'NEC 230.70 · 230.67'], ['SPD', 'Tipo 1 o 2 obligatorio'], ['Working space', '30" × 36" × 6.5 ft']], note: 'El breaker más alto no puede quedar a más de 6 ft 7 in AFF (NEC 404.8(A)).' },
      { tag: 'sabc', name: 'Circuitos de cocina SABC', color: '#fde047', specs: [['Norma', 'NEC 210.11(C)(1) · 210.52(B)'], ['Protección', '20A GFCI + AFCI'], ['Cable', '12/2 NM-B']], note: 'Mínimo dos circuitos de 20A para la encimera; tomas GFCI.' },
      { tag: 'island', name: 'Isla de cocina', color: '#cbd5e1', specs: [['Norma', 'NEC 210.52(C)(2)'], ['Solución', 'Pop-up listado']], note: 'No se permiten tomas bajo el borde de la isla donde un cable pueda ser jalado.' },
      { tag: 'range', name: 'Estufa 240V', color: '#f87171', specs: [['Breaker', '50A 2 polos'], ['Cable', '6/3 NM-B'], ['Receptáculo', 'NEMA 14-50R']], note: 'Cuatro hilos: L1, L2, neutro y tierra (NEC 250.140 para instalaciones nuevas).' },
      { tag: 'bedc', name: 'Dormitorio AFCI', color: '#fb923c', specs: [['Norma', 'NEC 210.12 · 210.52(A)'], ['Espaciado', '6 ft / 12 ft'], ['Dispositivos', 'TR (tamper-resistant)']], note: 'Protección AFCI en todos los circuitos de 120V de dormitorios.' },
      { tag: 's3', name: 'Iluminación 3-Way S3', color: '#f472b6', specs: [['Norma', 'NEC 210.70(A)'], ['Cable', '14/3 NM-B travelers']], note: 'Switches en ambos extremos del pasillo controlan las luminarias.' },
      { tag: 'ev', name: 'Cargador EV (EVSE)', color: '#38bdf8', specs: [['Norma', 'NEC Art. 625'], ['Carga', 'Continua × 125%'], ['Circuito', '60A 2P para EVSE 48A']], note: 'Circuito dedicado; toma del garaje con GFCI (210.8(A)(2)).' },
      { tag: 'rod', name: 'Electrodo de tierra', color: '#4ade80', specs: [['Norma', 'NEC 250.52(A)(5) · 250.53'], ['Varilla', '8 ft mínimo']], note: 'GEC desde el panel hasta la varilla; resistencia ≤ 25 Ω o segunda varilla.' },
      { tag: 'struct', name: 'Estructura / paredes', color: '#94a3b8', specs: [['Escala', 'Pies'], ['Código', 'IRC + NEC']], note: 'Paredes exteriores e interiores de la vivienda unifamiliar.' }
    ]
  };

  var indScene = {
    title: 'NAVE INDUSTRIAL 480V · 3D', size: [40, 26], lightLabel: '💡 Iluminación High-Bay',
    boxes: [
      wall(0, 0, 40, 0.5, 7), wall(0, 25.5, 40, 0.5, 7), wall(0, 0, 0.5, 26, 7), wall(39.5, 0, 0.5, 26, 7),
      { layer: 'equip', x: 2, z: 2, w: 4, d: 3, h: 5, color: '#64748b', tag: 'util' },
      { layer: 'equip', x: 2, z: 8, w: 2, d: 6, h: 6, color: '#facc15', tag: 'swbd' },
      { layer: 'equip', x: 10, z: 2, w: 14, d: 2.5, h: 6.2, color: '#475569', tag: 'mcc' },
      { layer: 'equip', x: 10, z: 9, w: 3, d: 2.2, h: 3.6, color: '#38bdf8', tag: 'vfd' },
      { layer: 'equip', x: 15, z: 9, w: 3, d: 2.2, h: 3.6, color: '#38bdf8', tag: 'vfd' },
      { layer: 'equip', x: 20, z: 9, w: 3.2, d: 3, h: 3.2, color: '#a78bfa', tag: 'xfmr' },
      { layer: 'equip', x: 10, z: 17, w: 5, d: 3, h: 2.4, color: '#22c55e', tag: 'motor' },
      { layer: 'equip', x: 18, z: 17, w: 5, d: 3, h: 2.4, color: '#22c55e', tag: 'motor' },
      { layer: 'equip', x: 28, z: 17, w: 8, d: 5, h: 2, color: '#94a3b8', tag: 'motor' },
      { layer: 'equip', x: 30, z: 3, w: 7, d: 6, h: 3, color: '#cbd5e1', tag: 'plc' }
    ],
    lines: [
      { layer: 'conduit', tag: 'tray', color: '#f97316', lw: 4, pts: [[3, 5, 6.4], [3, 22, 6.4], [36, 22, 6.4]] },
      { layer: 'conduit', tag: 'tray', color: '#f97316', lw: 4, pts: [[3, 6, 6.4], [22, 6, 6.4]] },
      { layer: 'conduit', tag: 'f480', color: '#fde047', pts: [[11.5, 10, 6.4], [11.5, 10, 3.6]] },
      { layer: 'conduit', tag: 'f480', color: '#fde047', pts: [[16.5, 10, 6.4], [16.5, 10, 3.6]] },
      { layer: 'conduit', tag: 'mtr', color: '#4ade80', pts: [[11.5, 11, 1], [12.5, 17, 1]] },
      { layer: 'conduit', tag: 'mtr', color: '#4ade80', pts: [[16.5, 11, 1], [20, 17, 1]] },
      { layer: 'conduit', tag: 'ctl', color: '#60a5fa', dash: [6, 4], pts: [[30, 6, 3], [24, 6, 6], [12, 9.5, 3.6]] }
    ],
    marks: [6, 14, 22, 30, 36].reduce(function (a, x) { return a.concat([{ layer: 'lights', tag: 'hb', x: x, z: 12, y: 6.6, r: 7, color: '#fef08a' }, { layer: 'lights', tag: 'hb', x: x, z: 20, y: 6.6, r: 7, color: '#fef08a' }]); }, []),
    labels: [
      { layer: 'equip', x: 4, z: 3.5, y: 5.6, t: 'UTILITY' }, { layer: 'equip', x: 3, z: 11, y: 6.6, t: 'SWBD' },
      { layer: 'equip', x: 17, z: 3.2, y: 6.8, t: 'MCC' }, { layer: 'equip', x: 13, z: 10, y: 4.2, t: 'VFD' },
      { layer: 'equip', x: 21.5, z: 10.5, y: 3.8, t: 'XFMR' }, { layer: 'equip', x: 33.5, z: 6, y: 3.6, t: 'PLC' }
    ],
    legend: [
      { tag: 'util', name: 'Transformador de la Utility', color: '#64748b', specs: [['Entrada', '13.8 kV'], ['Salida', '480Y/277V 3Ø 60Hz']], note: 'Colores 480V: L1 marrón, L2 naranja, L3 amarillo, neutro gris, tierra verde.' },
      { tag: 'swbd', name: 'Switchboard principal', color: '#facc15', specs: [['Norma', 'NEC 408 · UL 891'], ['Capacidad', '800A–2000A'], ['SCCR', '65 kAIC típico']], note: 'Incluye el medio de desconexión del servicio y protección contra falla a tierra si aplica (230.95).' },
      { tag: 'mcc', name: 'MCC — Motor Control Center', color: '#475569', specs: [['Norma', 'NEMA ICS 18 · UL 845'], ['Bus', '600A–1200A']], note: 'Agrupa arrancadores, breakers y VFDs de los motores de la nave.' },
      { tag: 'vfd', name: 'VFD 480V', color: '#38bdf8', specs: [['Norma', 'NEC 430 Part X'], ['Cable', 'Blindado VFD'], ['Entrada/Salida', 'R/S/T → U/V/W']], note: 'Nunca inviertas línea y carga del VFD.' },
      { tag: 'xfmr', name: 'Transformador dry-type', color: '#a78bfa', specs: [['Norma', 'NEC 450.3(B) · 250.30'], ['Relación', '480Δ → 208Y/120V']], note: 'Sistema derivado separadamente con su propio SBJ y GEC.' },
      { tag: 'motor', name: 'Motores 3Ø', color: '#22c55e', specs: [['Norma', 'NEC Art. 430'], ['Conductor', '125% FLC'], ['OCPD', '≤ 250% FLC']], note: 'Protección de sobrecarga según 430.32.' },
      { tag: 'plc', name: 'Cuarto de control / PLC', color: '#cbd5e1', specs: [['Norma', 'NFPA 79'], ['Control', '120V AC · 24V DC']], note: 'Cables de control rojos (120V AC) y azules (24V DC) según NFPA 79.' },
      { tag: 'tray', name: 'Cable tray', color: '#f97316', specs: [['Norma', 'NEC Art. 392'], ['Llenado', '392.22']], note: 'Bandeja portacables para alimentadores de potencia y control.' },
      { tag: 'f480', name: 'Alimentadores 480V', color: '#fde047', specs: [['Norma', 'NEC 310.16'], ['Canalización', 'EMT / RMC']], note: 'Bajadas desde la bandeja a VFDs y MCC.' },
      { tag: 'mtr', name: 'Circuitos de motor', color: '#4ade80', specs: [['Norma', 'NEC 430.22']], note: 'Del VFD al motor con cable blindado.' },
      { tag: 'ctl', name: 'Control PLC → VFD', color: '#60a5fa', specs: [['Señal', 'RUN / 0–10V']], note: 'Cableado de control separado de potencia.' },
      { tag: 'hb', name: 'Iluminación High-Bay', color: '#fef08a', specs: [['Voltaje', '277V'], ['Norma', 'NEC 210.6']], note: 'Luminarias LED high-bay alimentadas a 277V desde el sistema 480Y/277V.' },
      { tag: 'struct', name: 'Estructura / paredes', color: '#94a3b8', specs: [['Altura', 'Muros altos de nave']], note: 'Envolvente de la nave industrial.' }
    ]
  };

  function dcRows() {
    var b = [], m = [];
    [10, 14, 22, 26].forEach(function (x, ri) {
      for (var i = 0; i < 6; i++) b.push({ layer: 'lights', x: x, z: 4 + i * 3, w: 2, d: 2.6, h: 3.2, color: ri % 2 ? '#1d4ed8' : '#2563eb', tag: 'rack' });
    });
    return b;
  }
  var dcScene = {
    title: 'SALA DATA CENTER · 3D', size: [40, 26], lightLabel: '🗄️ Racks IT',
    boxes: [
      wall(0, 0, 40, 0.5, 4.5), wall(0, 25.5, 40, 0.5, 4.5), wall(0, 0, 0.5, 26, 4.5), wall(39.5, 0, 0.5, 26, 4.5),
      { layer: 'struct', x: 0.5, z: 0.5, w: 39, d: 25, h: 0.05, y0: 0, color: '#1e3a5f', tag: 'floor' }
    ].concat(dcRows()).concat([
      { layer: 'equip', x: 2, z: 2, w: 3, d: 4, h: 3.4, color: '#0ea5e9', tag: 'crac' },
      { layer: 'equip', x: 2, z: 10, w: 3, d: 4, h: 3.4, color: '#0ea5e9', tag: 'crac' },
      { layer: 'equip', x: 2, z: 18, w: 3, d: 4, h: 3.4, color: '#0ea5e9', tag: 'crac' },
      { layer: 'equip', x: 33, z: 2, w: 5, d: 3, h: 3.2, color: '#facc15', tag: 'ups' },
      { layer: 'equip', x: 33, z: 6, w: 5, d: 2.4, h: 2.8, color: '#f59e0b', tag: 'batt' },
      { layer: 'equip', x: 33, z: 11, w: 3, d: 3, h: 3.2, color: '#a78bfa', tag: 'pdu' },
      { layer: 'equip', x: 33, z: 17, w: 5, d: 3, h: 3.4, color: '#64748b', tag: 'swgr' },
      { layer: 'equip', x: 33, z: 21.5, w: 4, d: 3, h: 2.6, color: '#22d3ee', tag: 'ats' }
    ]),
    lines: [
      { layer: 'conduit', tag: 'busway', color: '#f97316', lw: 5, pts: [[11, 3, 4.1], [11, 23, 4.1]] },
      { layer: 'conduit', tag: 'busway', color: '#f97316', lw: 5, pts: [[23, 3, 4.1], [23, 23, 4.1]] },
      { layer: 'conduit', tag: 'busway', color: '#f97316', lw: 5, pts: [[11, 3, 4.1], [34.5, 12.5, 4.1]] },
      { layer: 'conduit', tag: 'pwr', color: '#4ade80', pts: [[35.5, 17, 3.4], [35.5, 14, 3.4]] },
      { layer: 'conduit', tag: 'pwr', color: '#4ade80', pts: [[35.5, 5, 3.2], [35.5, 6, 3.2]] },
      { layer: 'conduit', tag: 'pwr', color: '#4ade80', pts: [[35.5, 8.4, 2.8], [35.5, 11, 3.2]] }
    ],
    marks: [],
    labels: [
      { layer: 'struct', x: 12, z: 14, y: 0.3, t: 'COLD AISLE', color: '#7dd3fc' }, { layer: 'struct', x: 18, z: 14, y: 0.3, t: 'HOT AISLE', color: '#fca5a5' }, { layer: 'struct', x: 24, z: 14, y: 0.3, t: 'COLD AISLE', color: '#7dd3fc' },
      { layer: 'equip', x: 3.5, z: 4, y: 3.9, t: 'CRAC' }, { layer: 'equip', x: 35.5, z: 3.5, y: 3.7, t: 'UPS' },
      { layer: 'equip', x: 35.5, z: 7.2, y: 3.3, t: 'BATT' }, { layer: 'equip', x: 34.5, z: 12.5, y: 3.7, t: 'PDU' },
      { layer: 'equip', x: 35.5, z: 18.5, y: 3.9, t: 'SWGR' }, { layer: 'equip', x: 35, z: 23, y: 3.1, t: 'ATS' }
    ],
    legend: [
      { tag: 'rack', name: 'Racks IT', color: '#2563eb', specs: [['Arreglo', 'Hot / Cold Aisle'], ['Alimentación', 'A/B redundante']], note: 'Los frentes de los racks miran al pasillo frío; el escape caliente sale por atrás.' },
      { tag: 'crac', name: 'Unidades CRAC / CRAH', color: '#0ea5e9', specs: [['Norma', 'ASHRAE TC 9.9'], ['Suministro', '64.4°F–80.6°F recomendado']], note: 'Impulsan aire frío bajo el piso elevado hacia los pasillos fríos.' },
      { tag: 'ups', name: 'UPS doble conversión', color: '#facc15', specs: [['Norma', 'NEC Art. 645 · UL 1778'], ['Transferencia', '0 ms']], note: 'Mantiene la carga IT sin corte mientras arranca el generador.' },
      { tag: 'batt', name: 'Banco de baterías', color: '#f59e0b', specs: [['Autonomía', '10–15 min típico'], ['Norma', 'NEC Art. 480']], note: 'Ventilación y detección de hidrógeno según el tipo de batería.' },
      { tag: 'pdu', name: 'PDU', color: '#a78bfa', specs: [['Salida', '208Y/120V o 415/240V'], ['Norma', 'NEC 645.5']], note: 'Distribuye a los busways y racks con transformador de aislamiento.' },
      { tag: 'busway', name: 'Busway sobre racks', color: '#f97316', specs: [['Norma', 'NEC Art. 368'], ['Ventaja', 'Tap-off boxes flexibles']], note: 'Permite reconfigurar la alimentación de racks sin recablear.' },
      { tag: 'swgr', name: 'Switchgear', color: '#64748b', specs: [['Voltaje', '480V'], ['Norma', 'UL 1558 / UL 891']], note: 'Recibe la acometida de la utility y del generador.' },
      { tag: 'ats', name: 'ATS', color: '#22d3ee', specs: [['Norma', 'NEC Art. 700/701/702 · UL 1008']], note: 'Transfiere entre utility y generador.' },
      { tag: 'pwr', name: 'Alimentación UPS → PDU', color: '#4ade80', specs: [['Norma', 'NEC 310.16']], note: 'Ruta de potencia hacia la distribución IT.' },
      { tag: 'floor', name: 'Piso elevado', color: '#1e3a5f', specs: [['Función', 'Plenum de aire frío']], note: 'Plenum bajo piso para distribución de aire.' },
      { tag: 'struct', name: 'Estructura / paredes', color: '#94a3b8', specs: [['Sala', 'White space']], note: 'Envolvente de la sala de datos.' }
    ]
  };

  houseScene.chips = [
    { label: 'GFCI Cocina', sym: 'GFCI', tag: 'sabc', layer: 'lights', aff: '42"–44" sobre el piso (encimera)' },
    { label: 'S3 (3-Way)', sym: 'S₃', tag: 's3', layer: 'lights', aff: '48" al centro de la palanca' },
    { label: 'Panel 200A', sym: '▣', tag: 'panel', layer: 'equip', aff: 'Breaker más alto ≤ 6 ft 7 in (79")' },
    { label: 'Range 240V', sym: 'R', tag: 'range', layer: 'equip', aff: '16"–24" (receptáculo NEMA 14-50R)' },
    { label: 'EVSE', sym: 'EV', tag: 'ev', layer: 'equip', aff: '≈ 48" (conector 18"–48")' },
    { label: 'Ground Rod', sym: '⏚', tag: 'rod', layer: 'equip', aff: 'Varilla de 8 ft enterrada (bajo nivel)' }
  ];
  indScene.chips = [
    { label: 'MCCB 480V', sym: 'MCCB', tag: 'swbd', layer: 'equip', aff: 'Manija ≤ 6 ft 7 in (79")' },
    { label: 'VFD', sym: 'VFD', tag: 'vfd', layer: 'equip', aff: 'Montaje en pared/rack ≈ 48"–60"' },
    { label: 'Motor M1', sym: 'M', tag: 'motor', layer: 'equip', aff: 'A nivel de piso sobre base' },
    { label: 'XFMR Dry-Type', sym: 'XF', tag: 'xfmr', layer: 'equip', aff: 'Piso o plataforma' },
    { label: 'PLC', sym: 'PLC', tag: 'plc', layer: 'equip', aff: '≈ 48"–60" en gabinete' },
    { label: 'Cable Tray', sym: '▭', tag: 'tray', layer: 'conduit', aff: 'Elevado cerca del techo' },
    { label: 'High-Bay', sym: '⊗', tag: 'hb', layer: 'lights', aff: 'Suspendida a gran altura' }
  ];
  dcScene.chips = [
    { label: 'UPS', sym: 'UPS', tag: 'ups', layer: 'equip', aff: 'Piso, sala eléctrica' },
    { label: 'PDU', sym: 'PDU', tag: 'pdu', layer: 'equip', aff: 'Piso, junto a racks' },
    { label: 'CRAC', sym: 'CRAC', tag: 'crac', layer: 'equip', aff: 'Piso, perímetro de la sala' },
    { label: 'Busway', sym: 'BUS', tag: 'busway', layer: 'conduit', aff: 'Sobre los racks (overhead)' },
    { label: 'Racks IT', sym: '▤', tag: 'rack', layer: 'lights', aff: 'Sobre piso elevado' },
    { label: 'ATS', sym: 'ATS', tag: 'ats', layer: 'equip', aff: 'Pared/piso sala eléctrica' }
  ];
  S.res.view3d = make3D('🏗️ Visor 3D · Casa EE. UU.', houseScene);
  S.ind.view3d = make3D('🏗️ Visor 3D · Nave Industrial 480V', indScene);
  S.dc.view3d = make3D('🏗️ Visor 3D · Sala Data Center', dcScene);
})();
