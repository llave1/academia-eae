/* =====================================================================
   EAE_SIMS v11 — SIMULADORES INTERACTIVOS, BUSCADORES Y FLASHCARDS
   100% Estándar EE. UU. (NEC / NEMA / ANSI / OSHA / ASHRAE / NFPA)
   ===================================================================== */
(function () {
  'use strict';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Reusable Instant Search + Tap-to-Flip Flashcards Widget */
  function makeSearchFlash(label, items, placeholder) {
    return {
      label: label,
      mount: function (box) {
        var mode = 'search';
        var fi = 0, flipped = false;
        function draw() {
          var h = '<div class="sim-pills">'
            + '<button type="button" class="sim-pill ' + (mode === 'search' ? 'on' : '') + '" data-m="search">🔍 Buscador Instantáneo (' + items.length + ')</button>'
            + '<button type="button" class="sim-pill ' + (mode === 'fc' ? 'on' : '') + '" data-m="fc">🃏 Flashcards (' + items.length + ')</button>'
            + '</div>';
          if (mode === 'search') {
            h += '<input type="search" id="sf-q" class="sim-inp" placeholder="' + esc(placeholder || 'Buscar término, artículo NEC o símbolo...') + '">'
              + '<div id="sf-list" style="margin-top:10px;display:flex;flex-direction:column;gap:7px"></div>';
          } else {
            var cur = items[fi];
            h += '<div class="fc-card ' + (flipped ? 'flipped' : '') + '" id="fc-box">'
              + '<div class="fc-tag">' + (flipped ? 'RESPUESTA / REGLA · ' : 'CONCEPTO · ') + (fi + 1) + ' / ' + items.length + '</div>'
              + '<div class="fc-main">' + esc(flipped ? cur[1] : cur[0]) + '</div>'
              + '<div class="fc-hint">' + (flipped ? 'Toca para volver al frente' : 'Toca la tarjeta para ver la respuesta') + '</div>'
              + '</div>'
              + '<div style="display:flex;justify-content:space-between;gap:8px;margin-top:10px">'
              + '<button type="button" class="sim-btn" id="fc-prev">‹ Anterior</button>'
              + '<button type="button" class="sim-btn-y" id="fc-flip">Voltear ↻</button>'
              + '<button type="button" class="sim-btn" id="fc-next">Siguiente ›</button>'
              + '</div>';
          }
          box.innerHTML = h;
          box.querySelectorAll('[data-m]').forEach(function (b) {
            b.addEventListener('click', function () { mode = b.getAttribute('data-m'); draw(); });
          });
          if (mode === 'search') {
            var inp = box.querySelector('#sf-q');
            var lst = box.querySelector('#sf-list');
            var filter = function () {
              var q = (inp.value || '').trim().toLowerCase();
              var res = items.filter(function (it) {
                return !q || (it[0] + ' ' + it[1] + ' ' + (it[2] || '')).toLowerCase().indexOf(q) !== -1;
              });
              lst.innerHTML = res.slice(0, 25).map(function (it) {
                return '<div class="sim-out" style="margin-top:0;padding:10px 12px">'
                  + '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>' + esc(it[0]) + '</b>'
                  + (it[2] ? '<span style="background:#0f172a;color:#facc15;font-size:11px;font-weight:800;padding:2px 7px;border-radius:99px">' + esc(it[2]) + '</span>' : '')
                  + '</div><div style="font-size:13px;color:#334155;margin-top:3px">' + esc(it[1]) + '</div></div>';
              }).join('') || '<div class="sim-out">Sin resultados para "' + esc(q) + '".</div>';
            };
            inp.addEventListener('input', filter);
            filter();
          } else {
            box.querySelector('#fc-box').addEventListener('click', function () { flipped = !flipped; draw(); });
            box.querySelector('#fc-flip').addEventListener('click', function () { flipped = !flipped; draw(); });
            box.querySelector('#fc-prev').addEventListener('click', function () { fi = (fi - 1 + items.length) % items.length; flipped = false; draw(); });
            box.querySelector('#fc-next').addEventListener('click', function () { fi = (fi + 1) % items.length; flipped = false; draw(); });
          }
        }
        draw();
      }
    };
  }

  /* ================= COURSE 2: RESIDENCIAL EE. UU. ================= */
  var resFloorHotspots = {
    label: '🏠 Plano Clicable EE. UU.',
    mount: function (box) {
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
      function draw() {
        var s = SPOTS[sel];
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px"><b>Toca cualquier zona del plano</b> para inspeccionar su norma NEC, calibre AWG, breaker y altura AFF:</p>'
          + '<svg class="hs-svg" viewBox="0 0 560 300" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="560" height="300" fill="#0f172a"/>'
          + '<g font-family="system-ui,sans-serif" font-weight="800" font-size="11" text-anchor="middle">'
          + '<g class="hs-node" data-sp="kitchen"><rect x="16" y="16" width="170" height="125" rx="8" fill="' + (sel==='kitchen'?'#facc15':'#1e293b') + '" stroke="#38bdf8" stroke-width="2"/><text x="101" y="58" fill="' + (sel==='kitchen'?'#0f172a':'#f8fafc') + '">KITCHEN (2×20A)</text><text x="101" y="76" fill="' + (sel==='kitchen'?'#1e293b':'#7dd3fc') + '" font-size="9.5">GFCI + AFCI</text></g>'
          + '<g class="hs-node" data-sp="island"><rect x="52" y="92" width="98" height="36" rx="6" fill="' + (sel==='island'?'#f97316':'#334155') + '" stroke="#fbbf24" stroke-width="1.8"/><text x="101" y="114" fill="#fff" font-size="10">ISLA 210.52</text></g>'
          + '<g class="hs-node" data-sp="range"><rect x="196" y="16" width="110" height="60" rx="8" fill="' + (sel==='range'?'#facc15':'#1e293b') + '" stroke="#f87171" stroke-width="2"/><text x="251" y="44" fill="' + (sel==='range'?'#0f172a':'#fca5a5') + '" font-size="10">ESTUFA 240V</text><text x="251" y="60" fill="' + (sel==='range'?'#0f172a':'#cbd5e1') + '" font-size="9">50A · 6/3</text></g>'
          + '<g class="hs-node" data-sp="bath"><rect x="196" y="84" width="110" height="57" rx="8" fill="' + (sel==='bath'?'#facc15':'#1e293b') + '" stroke="#34d399" stroke-width="2"/><text x="251" y="112" fill="' + (sel==='bath'?'#0f172a':'#6ee7b7') + '" font-size="10">BAÑO 20A</text><text x="251" y="128" fill="' + (sel==='bath'?'#0f172a':'#cbd5e1') + '" font-size="9">GFCI ≤36"</text></g>'
          + '<g class="hs-node" data-sp="bed"><rect x="316" y="16" width="228" height="125" rx="8" fill="' + (sel==='bed'?'#facc15':'#1e293b') + '" stroke="#a78bfa" stroke-width="2"/><text x="430" y="72" fill="' + (sel==='bed'?'#0f172a':'#ddd6fe') + '">MASTER BEDROOM</text><text x="430" y="90" fill="' + (sel==='bed'?'#1e293b':'#cbd5e1') + '" font-size="9.5">AFCI · Regla 6′/12′ · TR</text></g>'
          + '<g class="hs-node" data-sp="hall"><rect x="16" y="152" width="220" height="132" rx="8" fill="' + (sel==='hall'?'#facc15':'#1e293b') + '" stroke="#fbbf24" stroke-width="2"/><text x="126" y="212" fill="' + (sel==='hall'?'#0f172a':'#fde047') + '">PASILLO + 3-WAY (S3)</text><text x="126" y="230" fill="' + (sel==='hall'?'#1e293b':'#cbd5e1') + '" font-size="9.5">≥10 ft · 14/3 Travelers</text></g>'
          + '<g class="hs-node" data-sp="garage"><rect x="246" y="152" width="176" height="132" rx="8" fill="' + (sel==='garage'?'#facc15':'#1e293b') + '" stroke="#38bdf8" stroke-width="2"/><text x="334" y="212" fill="' + (sel==='garage'?'#0f172a':'#7dd3fc') + '">GARAJE + EV 625</text><text x="334" y="230" fill="' + (sel==='garage'?'#1e293b':'#cbd5e1') + '" font-size="9.5">20A GFCI + EV 60A</text></g>'
          + '<g class="hs-node" data-sp="panel"><rect x="432" y="152" width="112" height="132" rx="8" fill="' + (sel==='panel'?'#facc15':'#7f1d1d') + '" stroke="#facc15" stroke-width="2.2"/><text x="488" y="210" fill="' + (sel==='panel'?'#0f172a':'#fde047') + '" font-size="11">PANEL 200A</text><text x="488" y="228" fill="' + (sel==='panel'?'#1e293b':'#fecaca') + '" font-size="9">SPD + Art.250</text></g>'
          + '</g></svg>'
          + '<div class="sim-out">'
          + '<div style="font-size:15px;font-weight:900;color:#0f172a;margin-bottom:6px">' + esc(s.name) + '</div>'
          + '<div class="sim-kpis">'
          + '<div class="sim-kpi"><span>Artículo NEC</span><strong>' + esc(s.nec) + '</strong></div>'
          + '<div class="sim-kpi"><span>Cable AWG</span><strong>' + esc(s.wire) + '</strong></div>'
          + '<div class="sim-kpi"><span>Breaker</span><strong>' + esc(s.brk) + '</strong></div>'
          + '<div class="sim-kpi"><span>Altura AFF</span><strong>' + esc(s.aff) + '</strong></div>'
          + '</div><div style="font-size:13px;color:#334155">' + esc(s.note) + '</div></div>';
        box.querySelectorAll('[data-sp]').forEach(function (el) {
          el.addEventListener('click', function () { sel = el.getAttribute('data-sp'); draw(); });
        });
      }
      draw();
    }
  };

  var res3Way4Way = {
    label: '💡 Simulador 3-Way / 4-Way',
    mount: function (box) {
      var swA = 0, swM = 0, swB = 0; // swM: 0=straight, 1=crossed
      function draw() {
        var t1Hot = swA === 0;
        var out1Hot = swM === 0 ? t1Hot : !t1Hot;
        var lampOn = (swB === 0 && out1Hot) || (swB === 1 && !out1Hot);
        var cHot = '#ef4444', cOff = '#475569';
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Toca cualquiera de los 3 interruptores (<b>S3-A</b>, <b>S4 Medio</b> o <b>S3-B</b>) y observa cómo cambia la ruta energizada por los <b>Travelers</b>:</p>'
          + '<div class="sim-pills">'
          + '<button type="button" class="sim-pill on" id="t-swa">S3-A: ' + (swA ? 'Abajo' : 'Arriba') + '</button>'
          + '<button type="button" class="sim-pill on" id="t-swm">S4 Medio: ' + (swM ? 'Cruzado ✕' : 'Recto =') + '</button>'
          + '<button type="button" class="sim-pill on" id="t-swb">S3-B: ' + (swB ? 'Abajo' : 'Arriba') + '</button>'
          + '</div>'
          + '<svg class="hs-svg" viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="560" height="175" fill="#0f172a"/>'
          + '<text x="38" y="92" fill="#f87171" font-size="11" font-weight="800" font-family="system-ui">HOT 120V</text>'
          + '<line x1="92" y1="88" x2="132" y2="88" stroke="' + cHot + '" stroke-width="4"/>'
          + '<rect x="128" y="42" width="66" height="92" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="1.8"/>'
          + '<text x="161" y="34" text-anchor="middle" fill="#facc15" font-size="10.5" font-weight="800">S3-A (3-Way)</text>'
          + '<line x1="138" y1="88" x2="186" y2="' + (swA ? '114' : '62') + '" stroke="' + cHot + '" stroke-width="4"/>'
          + '<line x1="186" y1="62" x2="250" y2="62" stroke="' + (t1Hot ? cHot : cOff) + '" stroke-width="3.5"/>'
          + '<line x1="186" y1="114" x2="250" y2="114" stroke="' + (!t1Hot ? cHot : cOff) + '" stroke-width="3.5"/>'
          + '<rect x="246" y="42" width="76" height="92" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>'
          + '<text x="284" y="34" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="800">S4 (4-Way)</text>'
          + (swM === 0
            ? '<line x1="254" y1="62" x2="314" y2="62" stroke="' + (t1Hot ? cHot : cOff) + '" stroke-width="3.5"/><line x1="254" y1="114" x2="314" y2="114" stroke="' + (!t1Hot ? cHot : cOff) + '" stroke-width="3.5"/>'
            : '<line x1="254" y1="62" x2="314" y2="114" stroke="' + (t1Hot ? cHot : cOff) + '" stroke-width="3.5"/><line x1="254" y1="114" x2="314" y2="62" stroke="' + (!t1Hot ? cHot : cOff) + '" stroke-width="3.5"/>')
          + '<line x1="314" y1="62" x2="378" y2="62" stroke="' + (out1Hot ? cHot : cOff) + '" stroke-width="3.5"/>'
          + '<line x1="314" y1="114" x2="378" y2="114" stroke="' + (!out1Hot ? cHot : cOff) + '" stroke-width="3.5"/>'
          + '<rect x="374" y="42" width="66" height="92" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="1.8"/>'
          + '<text x="407" y="34" text-anchor="middle" fill="#facc15" font-size="10.5" font-weight="800">S3-B (3-Way)</text>'
          + '<line x1="382" y1="' + (swB ? '114' : '62') + '" x2="432" y2="88" stroke="' + (lampOn ? cHot : cOff) + '" stroke-width="4"/>'
          + '<line x1="432" y1="88" x2="478" y2="88" stroke="' + (lampOn ? cHot : cOff) + '" stroke-width="4"/>'
          + '<circle cx="504" cy="88" r="24" fill="' + (lampOn ? '#facc15' : '#334155') + '" stroke="' + (lampOn ? '#fef08a' : '#64748b') + '" stroke-width="3"/>'
          + '<text x="504" y="92" text-anchor="middle" fill="' + (lampOn ? '#0f172a' : '#94a3b8') + '" font-size="11" font-weight="900">' + (lampOn ? 'ON' : 'OFF') + '</text>'
          + '<text x="284" y="160" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui">Cable 14/3 NM-B entre switches · Común negro en S3-A (Hot) y S3-B (Switch Leg) · Neutro blanco directo a luminaria (NEC 404.2(C)).</text>'
          + '</svg>'
          + '<div class="sim-out"><b>Estado actual:</b> Luminaria <b style="color:' + (lampOn ? '#15803d' : '#64748b') + '">' + (lampOn ? '💡 ENCENDIDA (120V cerrados)' : '⚫ APAGADA (circuito abierto)') + '</b>. Cambiar CUALQUIERA de los 3 switches invierte el estado al instante.</div>';
        box.querySelector('#t-swa').addEventListener('click', function () { swA = swA ? 0 : 1; draw(); });
        box.querySelector('#t-swm').addEventListener('click', function () { swM = swM ? 0 : 1; draw(); });
        box.querySelector('#t-swb').addEventListener('click', function () { swB = swB ? 0 : 1; draw(); });
      }
      draw();
    }
  };

  var resBoxFill = {
    label: '📦 Calculadora Box Fill 314.16',
    mount: function (box) {
      box.innerHTML = '<div class="sim-grid">'
        + '<label class="sim-lbl">Calibre mayor AWG<select id="rbf-awg" class="sim-inp"><option value="2.00">#14 AWG (2.00 in³)</option><option value="2.25" selected>#12 AWG (2.25 in³)</option><option value="2.50">#10 AWG (2.50 in³)</option><option value="3.00">#8 AWG (3.00 in³)</option></select></label>'
        + '<label class="sim-lbl">Conductores que terminan<input id="rbf-c" class="sim-inp" type="number" value="4" min="1"></label>'
        + '<label class="sim-lbl">Dispositivos (Yokes = 2× c/u)<input id="rbf-y" class="sim-inp" type="number" value="1" min="0"></label>'
        + '<label class="sim-lbl">Abrazaderas internas (Clamps)<select id="rbf-cl" class="sim-inp"><option value="1" selected>Sí (+1)</option><option value="0">No (0)</option></select></label>'
        + '</div><button type="button" class="sim-btn" id="rbf-go">Calcular Volumen y Caja EE. UU. ▸</button>'
        + '<div class="sim-out" id="rbf-out"></div>';
      function calc() {
        var v = parseFloat(box.querySelector('#rbf-awg').value);
        var c = parseInt(box.querySelector('#rbf-c').value, 10) || 0;
        var y = parseInt(box.querySelector('#rbf-y').value, 10) || 0;
        var cl = parseInt(box.querySelector('#rbf-cl').value, 10) || 0;
        var units = c + y * 2 + cl + 1;
        var tot = units * v;
        var rec = tot <= 18 ? 'Caja 1-Gang estándar 18.0 in³ (o 4" Sq × 1-1/2" = 21.0 in³)'
          : tot <= 22.5 ? 'Caja 1-Gang profunda 22.5 in³ (o 4" Sq × 1-1/2" + Mud Ring)'
          : tot <= 30.3 ? 'Caja 4" Square profunda 2-1/8" (30.3 in³) o 2-Gang 32 in³'
          : 'Caja 4-11/16" Square × 2-1/8" (42.0 in³) o caja 2-Gang profunda';
        box.querySelector('#rbf-out').innerHTML = '<div class="sim-kpis">'
          + '<div class="sim-kpi"><span>Unidades NEC</span><strong>' + units + '</strong></div>'
          + '<div class="sim-kpi"><span>Volumen Mínimo</span><strong>' + tot.toFixed(2) + ' in³</strong></div>'
          + '</div><b>Caja estándar EE. UU. recomendada:</b> ' + rec;
      }
      box.querySelector('#rbf-go').addEventListener('click', calc);
      calc();
    }
  };

  /* ================= COURSE 3: INDUSTRIAL EE. UU. ================= */
  var indClickableExplorer = {
    label: '⚡ Explorador One-Line / 480V',
    mount: function (box) {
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
      function draw() {
        var n = NODES[sel];
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px"><b>Toca cualquier bloque del diagrama One-Line / 480V NEMA</b> para ver voltaje, protección NEC/NFPA 79 y código de cables:</p>'
          + '<svg class="hs-svg" viewBox="0 0 560 235" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="560" height="235" fill="#0f172a"/>'
          + '<line x1="86" y1="65" x2="474" y2="65" stroke="#facc15" stroke-width="3"/>'
          + '<line x1="215" y1="65" x2="215" y2="165" stroke="#38bdf8" stroke-width="2.5"/>'
          + '<line x1="350" y1="65" x2="350" y2="165" stroke="#a78bfa" stroke-width="2.5"/>'
          + '<g font-family="system-ui,sans-serif" font-weight="800" font-size="10" text-anchor="middle">'
          + '<g class="hs-node" data-nd="util"><rect x="16" y="34" width="110" height="62" rx="8" fill="' + (sel==='util'?'#facc15':'#1e293b') + '" stroke="#facc15" stroke-width="1.8"/><text x="71" y="61" fill="' + (sel==='util'?'#0f172a':'#fde047') + '">UTILITY</text><text x="71" y="77" fill="' + (sel==='util'?'#1e293b':'#cbd5e1') + '" font-size="9">480Y/277V</text></g>'
          + '<g class="hs-node" data-nd="disc"><rect x="155" y="34" width="120" height="62" rx="8" fill="' + (sel==='disc'?'#facc15':'#1e293b') + '" stroke="#f87171" stroke-width="1.8"/><text x="215" y="61" fill="' + (sel==='disc'?'#0f172a':'#fca5a5') + '">MAIN 480V</text><text x="215" y="77" fill="' + (sel==='disc'?'#1e293b':'#cbd5e1') + '" font-size="9">MCCB / LOTO</text></g>'
          + '<g class="hs-node" data-nd="vfd"><rect x="295" y="34" width="120" height="62" rx="8" fill="' + (sel==='vfd'?'#facc15':'#1e3a5f') + '" stroke="#38bdf8" stroke-width="2"/><text x="355" y="61" fill="' + (sel==='vfd'?'#0f172a':'#7dd3fc') + '">PowerFlex VFD</text><text x="355" y="77" fill="' + (sel==='vfd'?'#1e293b':'#e0f2fe') + '" font-size="9">R/S/T → U/V/W</text></g>'
          + '<g class="hs-node" data-nd="m1"><rect x="435" y="34" width="110" height="62" rx="8" fill="' + (sel==='m1'?'#facc15':'#064e3b') + '" stroke="#34d399" stroke-width="1.8"/><text x="490" y="61" fill="' + (sel==='m1'?'#0f172a':'#6ee7b7') + '">MOTOR M1</text><text x="490" y="77" fill="' + (sel==='m1'?'#1e293b':'#d1fae5') + '" font-size="9">480V 3Ø</text></g>'
          + '<g class="hs-node" data-nd="xfmr"><rect x="135" y="142" width="145" height="68" rx="8" fill="' + (sel==='xfmr'?'#facc15':'#1e293b') + '" stroke="#38bdf8" stroke-width="1.8"/><text x="207" y="170" fill="' + (sel==='xfmr'?'#0f172a':'#7dd3fc') + '">XFMR 480→208V</text><text x="207" y="187" fill="' + (sel==='xfmr'?'#1e293b':'#cbd5e1') + '" font-size="9">Art. 450 &amp; 250.30</text></g>'
          + '<g class="hs-node" data-nd="psu"><rect x="295" y="142" width="115" height="68" rx="8" fill="' + (sel==='psu'?'#facc15':'#1e293b') + '" stroke="#a78bfa" stroke-width="1.8"/><text x="352" y="170" fill="' + (sel==='psu'?'#0f172a':'#ddd6fe') + '">CPT + 24VDC</text><text x="352" y="187" fill="' + (sel==='psu'?'#1e293b':'#cbd5e1') + '" font-size="9">120V AC / 24V DC</text></g>'
          + '<g class="hs-node" data-nd="plc"><rect x="425" y="142" width="120" height="68" rx="8" fill="' + (sel==='plc'?'#facc15':'#1e293b') + '" stroke="#fbbf24" stroke-width="1.8"/><text x="485" y="170" fill="' + (sel==='plc'?'#0f172a':'#fde047') + '">PLC MicroLogix</text><text x="485" y="187" fill="' + (sel==='plc'?'#1e293b':'#cbd5e1') + '" font-size="9">I:0/x · O:0/x</text></g>'
          + '</g></svg>'
          + '<div class="sim-out"><div style="font-size:15px;font-weight:900">' + esc(n.t) + '</div>'
          + '<div class="sim-kpis"><div class="sim-kpi"><span>Voltaje</span><strong>' + esc(n.v) + '</strong></div><div class="sim-kpi"><span>Protección</span><strong>' + esc(n.prot) + '</strong></div></div>'
          + '<div style="font-size:13px;color:#334155">' + esc(n.note) + '</div></div>';
        box.querySelectorAll('[data-nd]').forEach(function (el) {
          el.addEventListener('click', function () { sel = el.getAttribute('data-nd'); draw(); });
        });
      }
      draw();
    }
  };

  var indCalloutDecoder = {
    label: '🔌 Decodificador Callouts EMT',
    mount: function (box) {
      var PRESETS = [
        { code: '3#12, 1#12N, 1#12G, 3/4" EMT', sys: '208Y/120V', amp: '20A (MWBC)', colors: 'Black · Red · Blue · White · Green', fill: 'OK (<22% en 3/4" EMT)', note: 'Multiwire Branch Circuit (NEC 210.4): exige Handle-Tie o breaker 3P.' },
        { code: '3#10, 1#10G, 3/4" EMT', sys: '480Y/277V', amp: '30A', colors: 'Brown · Orange · Yellow · Green', fill: 'OK (<18% en 3/4" EMT)', note: 'Alimentación trifásica típica de motor pequeño o RTU 480V sin neutro.' },
        { code: '3#6, 1#10G, 1" EMT', sys: '480Y/277V', amp: '60A (75°C = 65A)', colors: 'Brown · Orange · Yellow · Green', fill: 'OK (~24% en 1" EMT)', note: 'Feeder para equipo HVAC o subpanel 60A.' },
        { code: '4#3/0, 1#6G, 2" EMT', sys: '208Y/120V', amp: '200A (75°C = 200A)', colors: 'Black · Red · Blue · White · Green', fill: 'OK (~34% en 2" EMT)', note: 'Feeder estándar de 200A cobre para Panelboard comercial.' },
        { code: '(2) SETS 4#500 kcmil, 1#2/0G, 3-1/2" EMT', sys: '480Y/277V', amp: '760A → 800A (240.4(B))', colors: 'Brown · Orange · Yellow · Gray · Green', fill: 'OK (~35% por conduit)', note: 'Conductores paralelos (NEC 310.10(G)): misma longitud, calibre y conduit exacto.' }
      ];
      var idx = 0;
      function draw() {
        var p = PRESETS[idx];
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Selecciona un <b>Callout real de planos comerciales EE. UU.</b> para decodificar calibre, colores de fase y llenado EMT:</p>'
          + '<div class="sim-pills">' + PRESETS.map(function (it, i) {
            return '<button type="button" class="sim-pill ' + (i === idx ? 'on' : '') + '" data-cp="' + i + '">' + esc(it.code) + '</button>';
          }).join('') + '</div>'
          + '<div class="sim-out">'
          + '<div style="font-size:15px;font-weight:900;color:#0f172a;margin-bottom:6px">' + esc(p.code) + '</div>'
          + '<div class="sim-kpis">'
          + '<div class="sim-kpi"><span>Sistema</span><strong>' + esc(p.sys) + '</strong></div>'
          + '<div class="sim-kpi"><span>Capacidad</span><strong>' + esc(p.amp) + '</strong></div>'
          + '<div class="sim-kpi ok"><span>Conduit Fill</span><strong>' + esc(p.fill) + '</strong></div>'
          + '</div>'
          + '<div><b>Código de colores EE. UU.:</b> ' + esc(p.colors) + '</div>'
          + '<div style="margin-top:4px;color:#334155"><b>Nota NEC:</b> ' + esc(p.note) + '</div></div>';
        box.querySelectorAll('[data-cp]').forEach(function (b) {
          b.addEventListener('click', function () { idx = Number(b.getAttribute('data-cp')); draw(); });
        });
      }
      draw();
    }
  };

  /* ================= COURSE 4: DATA CENTERS ================= */
  var dcHotColdAisle = {
    label: '❄️ Contención Hot/Cold Aisle',
    mount: function (box) {
      var cont = true, blank = true, sup = 68;
      function draw() {
        var deltaT = (cont ? 22 : 13) + (blank ? 4 : -4);
        var pue = 1.68 - (cont ? 0.22 : 0) - (blank ? 0.08 : 0) - ((sup - 64) * 0.015);
        var risk = (!cont && !blank) || sup > 80 ? 'ALTO (Recirculación de aire caliente)' : (sup >= 64.4 && sup <= 80.6 && cont) ? 'ÓPTIMO (ASHRAE TC 9.9 Recomendado)' : 'MODERADO (Ajustar paneles ciegos / contención)';
        box.innerHTML = '<div class="sim-pills">'
          + '<button type="button" class="sim-pill ' + (cont ? 'on' : '') + '" id="dc-cont">Contención Pasillo: ' + (cont ? 'ACTIVA ✅' : 'ABIERTA ❌') + '</button>'
          + '<button type="button" class="sim-pill ' + (blank ? 'on' : '') + '" id="dc-blk">Blanking Panels: ' + (blank ? 'INSTALADOS ✅' : 'FALTAN ❌') + '</button>'
          + '</div>'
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
    }
  };

  var dcEmergencySeq = {
    label: '🔋 Secuencia Utility→UPS→Gen',
    mount: function (box) {
      var STEPS = [
        { k: '1. Operación Normal', u: 'ON', ups: 'Double Conversion (Rect+Inv)', gen: 'Standby', ats: 'Utility', it: '100% OK', desc: 'La red eléctrica (Utility) alimenta el Switchgear, el UPS Doble Conversión limpia la energía y mantiene las baterías cargadas al 100%.' },
        { k: '2. Falla de Utility (t = 0 ms)', u: 'FAIL', ups: 'BATERÍAS ACTIVAS (0 ms)', gen: 'Arranque automático', ats: 'Detectando falla', it: '100% OK (Sin corte)', desc: 'El UPS asume la carga en 0 milisegundos con sus baterías (autonomía típica 10–15 min). El controlador envía señal de arranque al Generador Diésel.' },
        { k: '3. Generador en Velocidad (t = 10–15 s)', u: 'FAIL', ups: 'Baterías descargando', gen: '480V 60Hz ESTABLE', ats: 'Listo para transferir', it: '100% OK', desc: 'El generador alcanza voltaje (480V) y frecuencia (60 Hz) nominales. El ATS verifica sincronismo y voltaje antes de transferir.' },
        { k: '4. Transferencia ATS a Generador', u: 'FAIL', ups: 'Alimentado por Generador', gen: 'CARGADO (ON-LOAD)', ats: 'GENERATOR', it: '100% OK', desc: 'El ATS conmuta al Generador. El UPS deja de descargar baterías y comienza a recargarlas mientras los chillers/CRAC recuperan enfriamiento.' },
        { k: '5. Retorno de Utility y Retransferencia', u: 'RESTORED', ups: 'Normal (Utility)', gen: 'Cooldown 5–10 min', ats: 'UTILITY (Closed Trans.)', it: '100% OK', desc: 'Tras estabilizarse la red (timer 15–30 min), el ATS retransfiere en transición cerrada sin corte y el generador corre en enfriamiento antes de apagarse.' }
      ];
      var si = 0;
      function draw() {
        var s = STEPS[si];
        box.innerHTML = '<div class="sim-pills">' + STEPS.map(function (st, i) {
          return '<button type="button" class="sim-pill ' + (i === si ? 'on' : '') + '" data-ds="' + i + '">Paso ' + (i + 1) + '</button>';
        }).join('') + '</div>'
          + '<div class="sim-kpis">'
          + '<div class="sim-kpi ' + (s.u === 'FAIL' ? 'bad' : 'ok') + '"><span>Utility</span><strong>' + s.u + '</strong></div>'
          + '<div class="sim-kpi"><span>UPS</span><strong>' + s.ups + '</strong></div>'
          + '<div class="sim-kpi"><span>Generador</span><strong>' + s.gen + '</strong></div>'
          + '<div class="sim-kpi ok"><span>Carga IT</span><strong>' + s.it + '</strong></div>'
          + '</div><div class="sim-out"><b>' + esc(s.k) + '</b><br>' + esc(s.desc) + '</div>';
        box.querySelectorAll('[data-ds]').forEach(function (b) {
          b.addEventListener('click', function () { si = Number(b.getAttribute('data-ds')); draw(); });
        });
      }
      draw();
    }
  };

  /* ================= COURSE 5: FOREMAN EE. UU. ================= */
  var fmJobsiteScenarios = {
    label: '👷 6 Casos Reales de Obra',
    mount: function (box) {
      var CASES = [
        { q: '1. El GC Supt presiona para conectar un breaker 277V en vivo porque "no podemos apagar las luces del piso".', opts: ['Aceptas con guantes de cuero.', 'Detienes el trabajo: exiges LOTO programado o EEWP formal bajo NFPA 70E con PPE Arc Flash.', 'Envías a un aprendiz rápido.'], ok: 1, exp: 'Seguridad primero (OSHA / NFPA 70E). Un Arc Flash en 277/480V puede ser fatal.' },
        { q: '2. Mañana a las 6 AM vacían concreto de la losa, y faltan 40 codos rígidos de 2" que no llegaron al sitio.', opts: ['Esperas a mañana a ver si llegan.', 'Activas plan de contingencia HOY: confirmas en supply house local, recoges el material y terminas antes del vaciado + fotos con cinta métrica.', 'Dejas los conduits sin codos.'], ok: 1, exp: 'El Foreman protege la Ruta Crítica (CPM) y nunca retrasa un vaciado de concreto.' },
        { q: '3. El inspector (AHJ) deja un Red-Tag por 3 cajas metálicas sobrellenadas (Box Fill 314.16) en el ala norte.', opts: ['Discutes con el inspector frente al GC.', 'Agradeces la observación, instalas extension rings/cajas profundas el mismo día y auditas el resto del piso antes de pedir reinspección.', 'Cierras el drywall rápido.'], ok: 1, exp: 'Corrección inmediata + auditoría preventiva construye credibilidad con el AHJ.' },
        { q: '4. El GC pide verbalmente 8 circuitos dedicados extra para cámaras de seguridad no mostrados en planos.', opts: ['Los instalas sin documentar.', 'Informas al Electrical PM, abres T&M Ticket diario con firma del GC Supt antes de ejecutar.', 'Ignoras al GC.'], ok: 1, exp: 'Sin T&M Ticket firmado o PCO aprobado, tu empresa regala miles de dólares en horas y material.' },
        { q: '5. Dos Journeymen discuten fuerte frente a aprendices por cómo doblar un rack de EMT.', opts: ['Los regañas a gritos frente a todos.', 'Los llamas en privado, defines el estándar técnico según el plano/mockup y reconoces el aporte de ambos.', 'Los mandas a casa sin hablar.'], ok: 1, exp: 'Corrige en privado, enfócate en el estándar técnico y mantén liderazgo respetuoso.' },
        { q: '6. Tu Performance Factor (PF) cayó a 0.79 esta semana en instalación de luminarias.', opts: ['Gritas a la cuadrilla que trabaje más rápido.', 'Auditas la causa raíz: descubres que pierden 2 horas diarias buscando carros/lámparas; implementas Kitting y Staging por zona.', 'Maquillas el porcentaje de avance.'], ok: 1, exp: 'El 30% de pérdida de horas viene de logística deficiente; Kitting & Staging recupera el PF > 1.00.' }
      ];
      var i = 0, pts = 0;
      function draw() {
        var c = CASES[i];
        box.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:#64748b;margin-bottom:6px"><span>CASO ' + (i + 1) + ' / ' + CASES.length + '</span><span>Decisiones Pro: ' + pts + '</span></div>'
          + '<div style="font-size:14.5px;font-weight:800;color:#0f172a;margin-bottom:10px">' + esc(c.q) + '</div>'
          + '<div style="display:flex;flex-direction:column;gap:7px">' + c.opts.map(function (o, oi) {
            return '<button type="button" class="sim-pill" style="border-radius:12px;text-align:left;padding:10px 12px" data-fo="' + oi + '">' + esc(o) + '</button>';
          }).join('') + '</div><div id="fm-fb"></div>';
        box.querySelectorAll('[data-fo]').forEach(function (b) {
          b.addEventListener('click', function () {
            var oi = Number(b.getAttribute('data-fo')), good = oi === c.ok;
            if (good) pts++;
            box.querySelectorAll('[data-fo]').forEach(function (x) { x.disabled = true; });
            b.style.background = good ? '#dcfce7' : '#fee2e2';
            b.style.borderColor = good ? '#16a34a' : '#dc2626';
            box.querySelector('#fm-fb').innerHTML = '<div class="sim-out" style="background:' + (good ? '#dcfce7' : '#fee2e2') + '"><b>' + (good ? '✅ Decisión de Foreman Pro: ' : '❌ Riesgo de Obra: ') + '</b>' + esc(c.exp) + '</div>'
              + '<button type="button" class="sim-btn" id="fm-nx" style="margin-top:8px">' + (i < CASES.length - 1 ? 'Siguiente caso ›' : 'Reiniciar 6 casos ↺') + '</button>';
            box.querySelector('#fm-nx').addEventListener('click', function () { if (i < CASES.length - 1) i++; else { i = 0; pts = 0; } draw(); });
          });
        });
      }
      draw();
    }
  };

  var fmLotoAudit = {
    label: '🔒 Checklist LOTO & Toolbox',
    mount: function (box) {
      var ITEMS = [
        '1. Preparación: identifiqué TODAS las fuentes de energía (Utility, UPS, Generador, Backfeed) y notifiqué al personal.',
        '2. Shutdown: apagué la carga normalmente desde su control local antes de abrir el breaker.',
        '3. Aislamiento: abrí el Main Disconnect / Breaker principal correspondiente.',
        '4. Bloqueo personal: cada trabajador colocó SU PROPIO candado y etiqueta (1 persona = 1 candado).',
        '5. Energía almacenada: esperé descarga de capacitores / VFD (5–10 min) y verifiqué fuentes mecánicas.',
        '6. Verificación Live-Dead-Live: probé multímetro CAT III/IV en fuente viva → 0V en circuito → re-verifiqué en fuente viva.',
        '7. Toolbox Talk (5–10 min) realizado hoy con JHA/PTP firmado, PPE completo y GFCI verificado en energía temporal.'
      ];
      var chk = ITEMS.map(function () { return false; });
      function draw() {
        var done = chk.filter(Boolean).length;
        var pct = Math.round((done / ITEMS.length) * 100);
        box.innerHTML = '<div class="sim-kpis"><div class="sim-kpi ' + (pct === 100 ? 'ok' : '') + '"><span>Cumplimiento OSHA / 70E</span><strong>' + pct + '% (' + done + '/' + ITEMS.length + ')</strong></div></div>'
          + '<div style="display:flex;flex-direction:column;gap:7px">' + ITEMS.map(function (txt, idx) {
            return '<label style="display:flex;gap:9px;align-items:flex-start;padding:9px 11px;border-radius:10px;border:1.5px solid ' + (chk[idx] ? '#16a34a;background:#f0fdf4' : '#e2e8f0;background:#fff') + ';cursor:pointer;font-size:13px">'
              + '<input type="checkbox" data-lc="' + idx + '" ' + (chk[idx] ? 'checked' : '') + ' style="margin-top:2px;transform:scale(1.2)"><span>' + esc(txt) + '</span></label>';
          }).join('') + '</div>'
          + (pct === 100 ? '<div class="sim-out" style="background:#dcfce7;font-weight:800;color:#14532d">✅ LISTO PARA TRABAJAR EN ESTADO ELÉCTRICAMENTE SEGURO (OSHA 1910.147 / NFPA 70E).</div>' : '');
        box.querySelectorAll('[data-lc]').forEach(function (el) {
          el.addEventListener('change', function () { chk[Number(el.getAttribute('data-lc'))] = el.checked; draw(); });
        });
      }
      draw();
    }
  };

  /* ================= COURSE 6: LICENCIA EE. UU. (NEC) ================= */
  var NEC_INDEX = [
    ['Regla de Oro 90.3 (Capítulos NEC)', 'Cap 1–4 aplican general; Cap 5–7 modifican 1–4; Cap 8 (Comunicaciones) es independiente; Cap 9 son Tablas.', 'Art. 90.3'],
    ['Within Sight From (A la vista)', 'Visible y a no más de 50 pies (15 m) de distancia desde el equipo.', 'Art. 100'],
    ['Working Space (Espacio de trabajo)', 'Ancho mín. 30" (o ancho del equipo), altura 6.5 ft, profundidad 3 ft / 3.5 ft (277V Cond. 2) / 4 ft.', 'Table 110.26(A)(1)'],
    ['Temperatura de Terminales', '≤100A o #14–#1 usar columna 60°C salvo marcado 75°C; >100A usar 75°C. Derating inicia en 90°C (THHN).', '110.14(C)'],
    ['GFCI Residencial (125V–250V)', 'Obligatorio en baños, garajes, exteriores, cocinas, lavanderías, sótanos y a ≤6 ft de cualquier lavabo.', '210.8(A)'],
    ['AFCI Residencial', 'Obligatorio en dormitorios, salas, comedores, cocinas, pasillos, closets y áreas habitables 120V 15A/20A.', '210.12'],
    ['Carga Continua (≥ 3 horas)', 'Dimensionar conductor y OCPD (Breaker) al 125% de carga continua + 100% de carga no continua.', '210.20(A)'],
    ['Receptáculos en Paredes y Cocinas', 'Paredes: regla 6 ft / 12 ft. Encimera cocina: máx. 24" horizontal (48" entre tomas). Pasillo ≥10 ft: mín. 1 toma.', '210.52'],
    ['Small-Appliance y Laundry (Art. 220)', 'Mínimo 2 circuitos Small-Appliance (1,500 VA c/u) + 1 Laundry (1,500 VA) + 3 VA/ft² iluminación general.', '220.52'],
    ['Método Opcional Vivienda (Art. 220)', '100% primeros 10 kVA de carga general + 40% del excedente + 100% del A/C (o 65% calefacción mayor).', '220.82'],
    ['SPD Obligatorio en Viviendas', 'Surge Protective Device Tipo 1 o Tipo 2 obligatorio en el panel principal de toda vivienda nueva.', '230.67'],
    ['Regla Next Size Up (≤ 800 A)', 'Si ampacidad del cable no coincide con breaker estándar (240.6(A)), se permite subir al siguiente tamaño estándar.', '240.4(B)'],
    ['Pequeños Conductores (240.4(D))', 'Límite de breaker en cobre: #14 = 15A, #12 = 20A, #10 = 30A (salvo excepciones de motores/HVAC).', '240.4(D)'],
    ['Tamaños Estándar de Breakers', '15, 20, 25, 30, 35, 40, 45, 50, 60, 70, 80, 90, 100, 110, 125, 150, 175, 200, 225, 250, 300, 350, 400 A.', '240.6(A)'],
    ['Main Bonding Jumper (MBJ)', 'Une Neutro con tierra y carcasa ÚNICAMENTE en el primer medio de desconexión de servicio (nunca en subpaneles).', '250.28'],
    ['GEC — Grounding Electrode Conductor', 'Dimensionado por calibre de acometida (2/0 Cu → #4 Cu). Tope Ground Rod: #6 Cu (250.66(A)). Tope Ufer: #4 Cu.', 'Table 250.66'],
    ['EGC — Equipment Grounding Conductor', 'Dimensionado por el OCPD/Breaker: 15A=#14, 20A=#12, 60A=#10, 100A=#8, 200A=#6 Cu.', 'Table 250.122'],
    ['Profundidad Subterránea (Underground)', 'PVC bajo tierra residencial: 18"; bajo entrada vehicular: 24"; RMC/IMC: 6"; circuito 120V GFCI ≤20A: 12".', 'Table 300.5'],
    ['Ampacidad de Conductores (Cobre)', '75°C: #14=20A, #12=25A, #10=35A, #8=50A, #6=65A, #4=85A, #2=115A, 1/0=150A, 2/0=175A, 3/0=200A.', 'Table 310.16'],
    ['Derating por Agrupamiento', '4–6 conductores portadores = 80%; 7–9 = 70%; 10–20 = 50%. Iniciar desde columna 90°C para THHN.', '310.15(C)(1)'],
    ['Box Fill (Llenado de Cajas)', '#14=2.00, #12=2.25, #10=2.50, #8=3.00, #6=5.00 in³. Yoke=2×, Clamps=1×, EGCs (hasta 4)=1×.', 'Table 314.16(B)'],
    ['Soporte de Cable NM-B (Romex)', 'Grapar dentro de 12" de cajas (8" plástica sin clamp) y cada 4.5 pies máximo.', '334.30'],
    ['Soporte de Tubería EMT', 'Soportar dentro de 3 pies de cada caja/gabinete y cada 10 pies máximo a lo largo del tramo.', '358.30(A)'],
    ['Altura Máxima de Breaker / Switch', 'El centro de la palanca en posición más alta no puede superar 6 ft 7 in (2.0 m) sobre el piso.', '404.8(A)'],
    ['Motores — Conductores y Breaker', 'SIEMPRE usar FLC de Table 430.250: Cable ≥125% FLC; Breaker Inverse Time ≤250% FLC (next size up).', 'Art. 430'],
    ['Motores — Sobrecarga (Overloads)', 'Usar FLA DE PLACA del motor: 125% FLA si Service Factor ≥1.15 (o 115% si SF < 1.15).', '430.32'],
    ['Transformadores Secos (≤1000V)', 'Protección solo en primario (≥9A): hasta 125% corriente primaria (next size up permitido en 240.6(A)).', 'Table 450.3(B)'],
    ['Cargadores EV (EVSE)', 'Siempre carga continua 125%: cargador 40A → breaker 50A; cargador 48A hardwired → breaker 60A (#6 THHN).', 'Art. 625'],
    ['Piscinas — Equipotential Bonding', 'Conductor sólido de cobre mínimo #8 AWG uniendo estructura, escaleras, bombas y malla equipotencial.', '680.26'],
    ['Conduit Fill y Excepción Nipple', '1 cable=53%, 2=31%, 3+=40%. Nipple ≤24 pulgadas: hasta 60% y sin derating por agrupamiento.', 'Ch. 9 Table 1'],
    ['Voltage Drop (Caída de Voltaje)', '1Ø: (2×K×I×D)/CM · 3Ø: (1.732×K×I×D)/CM (K Cu=12.9, Al=21.2). Máx. 3% Branch / 5% total.', '210.19 / 215.2'],
    ['North Carolina NCBEEC Clases', 'Limited (L): hasta $60k (3,000h) · Intermediate (I): hasta $150k (6,000h) · Unlimited (U): sin límite (9,000h).', 'NCBEEC']
  ];

  var licNecSearch = makeSearchFlash('🔍 Buscador Libro NEC', NEC_INDEX, 'Ej: GFCI, 310.16, box fill, motor, ground rod, 250.122, NCBEEC...');

  var licCalcSuite6 = {
    label: '🧮 Suite 6 Calculadoras NEC',
    mount: function (box) {
      var tab = 'amp';
      function draw() {
        var TABS = [
          ['amp', '310.16 Ampacidad'],
          ['bf', '314.16 Box Fill'],
          ['cf', 'Ch.9 Conduit'],
          ['vd', 'Voltage Drop'],
          ['gnd', '250 Tierra'],
          ['mot', 'Art.430 Motor']
        ];
        box.innerHTML = '<div class="sim-pills">' + TABS.map(function (t) {
          return '<button type="button" class="sim-pill ' + (tab === t[0] ? 'on' : '') + '" data-lt="' + t[0] + '">' + t[1] + '</button>';
        }).join('') + '</div><div id="lc-body"></div>';
        box.querySelectorAll('[data-lt]').forEach(function (b) {
          b.addEventListener('click', function () { tab = b.getAttribute('data-lt'); draw(); });
        });
        var bd = box.querySelector('#lc-body');
        if (tab === 'amp') {
          bd.innerHTML = '<div class="sim-grid">'
            + '<label class="sim-lbl">Calibre THHN Cobre<select id="la-w" class="sim-inp"><option value="25,20">#14 Cu (90°C:25A / 75°C:20A)</option><option value="30,25">#12 Cu (90°C:30A / 75°C:25A)</option><option value="40,35" selected>#10 Cu (90°C:40A / 75°C:35A)</option><option value="55,50">#8 Cu (90°C:55A / 75°C:50A)</option><option value="75,65">#6 Cu (90°C:75A / 75°C:65A)</option><option value="95,85">#4 Cu (90°C:95A / 75°C:85A)</option></select></label>'
            + '<label class="sim-lbl">Conductores en conduit<select id="la-n" class="sim-inp"><option value="1">1–3 (100%)</option><option value="0.8" selected>4–6 (80%)</option><option value="0.7">7–9 (70%)</option><option value="0.5">10–20 (50%)</option></select></label>'
            + '</div><div class="sim-out" id="la-out"></div>';
          var go = function () {
            var p = bd.querySelector('#la-w').value.split(',').map(Number), f = parseFloat(bd.querySelector('#la-n').value);
            var adj = p[0] * f, fin = Math.min(adj, p[1]);
            bd.querySelector('#la-out').innerHTML = '<b>Derating desde 90°C:</b> ' + p[0] + 'A × ' + Math.round(f*100) + '% = <b>' + adj.toFixed(1) + ' A</b><br><b>Ampacidad final usable (límite 75°C):</b> <b style="color:#15803d">' + fin.toFixed(1) + ' A</b>';
          };
          bd.querySelectorAll('select').forEach(function (s) { s.addEventListener('change', go); });
          go();
        } else if (tab === 'bf') {
          resBoxFill.mount(bd);
        } else if (tab === 'cf') {
          bd.innerHTML = '<div class="sim-grid">'
            + '<label class="sim-lbl">Cantidad de cables<input id="cf-n" class="sim-inp" type="number" value="6" min="1"></label>'
            + '<label class="sim-lbl">Longitud del tramo (pulgadas)<input id="cf-l" class="sim-inp" type="number" value="18" min="1"></label>'
            + '</div><div class="sim-out" id="cf-out"></div>';
          var goC = function () {
            var n = parseInt(bd.querySelector('#cf-n').value, 10) || 1;
            var len = parseInt(bd.querySelector('#cf-l').value, 10) || 1;
            var isNip = len <= 24;
            var maxPct = isNip ? 60 : (n === 1 ? 53 : n === 2 ? 31 : 40);
            bd.querySelector('#cf-out').innerHTML = '<b>Llenado máximo NEC Ch. 9 Table 1:</b> <b style="font-size:16px;color:#0f172a">' + maxPct + '%</b><br>'
              + (isNip ? '✅ <b>Excepción Nipple (≤24"):</b> permite 60% y NO aplica derating por agrupamiento (Note 4).' : '📏 Tramo > 24": aplica llenado estándar y derating 310.15(C)(1) si hay más de 3 portadores.');
          };
          bd.querySelectorAll('input').forEach(function (s) { s.addEventListener('input', goC); });
          goC();
        } else if (tab === 'vd') {
          bd.innerHTML = '<div class="sim-grid">'
            + '<label class="sim-lbl">Sistema<select id="vd-p" class="sim-inp"><option value="120,2">120V 1Ø</option><option value="240,2">240V 1Ø</option><option value="208,1.732">208V 3Ø</option><option value="480,1.732">480V 3Ø</option></select></label>'
            + '<label class="sim-lbl">Corriente (A)<input id="vd-i" class="sim-inp" type="number" value="16"></label>'
            + '<label class="sim-lbl">Distancia 1 sentido (ft)<input id="vd-d" class="sim-inp" type="number" value="100"></label>'
            + '<label class="sim-lbl">Cobre CM<select id="vd-c" class="sim-inp"><option value="4110">#14 (4,110)</option><option value="6530" selected>#12 (6,530)</option><option value="10380">#10 (10,380)</option><option value="16510">#8 (16,510)</option><option value="26240">#6 (26,240)</option></select></label>'
            + '</div><div class="sim-out" id="vd-o"></div>';
          var goV = function () {
            var sp = bd.querySelector('#vd-p').value.split(',').map(Number);
            var I = parseFloat(bd.querySelector('#vd-i').value) || 0, D = parseFloat(bd.querySelector('#vd-d').value) || 0, CM = parseFloat(bd.querySelector('#vd-c').value) || 6530;
            var vd = (sp[1] * 12.9 * I * D) / CM, pct = (vd / sp[0]) * 100;
            bd.querySelector('#vd-o').innerHTML = '<b>Caída:</b> ' + vd.toFixed(2) + ' V (<b>' + pct.toFixed(2) + '%</b>) — ' + (pct <= 3 ? '✅ Cumple ≤3% Branch' : pct <= 5 ? '🟡 Supera 3%, sube calibre' : '🔴 Supera 5% máximo');
          };
          bd.querySelectorAll('input,select').forEach(function (s) { s.addEventListener('input', goV); s.addEventListener('change', goV); });
          goV();
        } else if (tab === 'gnd') {
          bd.innerHTML = '<div class="sim-grid">'
            + '<label class="sim-lbl">Breaker OCPD para EGC (Table 250.122)<select id="gn-b" class="sim-inp"><option value="#14 Cu">15A</option><option value="#12 Cu">20A</option><option value="#10 Cu">60A</option><option value="#8 Cu" selected>100A</option><option value="#6 Cu">200A</option><option value="#3 Cu">400A</option></select></label>'
            + '<label class="sim-lbl">Acometida Cu para GEC (Table 250.66)<select id="gn-s" class="sim-inp"><option value="#8 Cu">#2 AWG Cu (100A)</option><option value="#4 Cu" selected>2/0 o 3/0 Cu (200A)</option><option value="#2 Cu">4/0–350 kcmil Cu</option><option value="#1/0 Cu">400–600 kcmil Cu</option></select></label>'
            + '</div><div class="sim-out" id="gn-o"></div>';
          var goG = function () {
            bd.querySelector('#gn-o').innerHTML = '<b>EGC mínimo (Table 250.122):</b> ' + bd.querySelector('#gn-b').value + '<br>'
              + '<b>GEC hacia agua/acero (Table 250.66):</b> ' + bd.querySelector('#gn-s').value + '<br>'
              + '<b>Recuerda topes:</b> Solo a Ground Rod = máx. <b>#6 Cu</b> (250.66(A)); Ufer concreto = máx. <b>#4 Cu</b> (250.66(B)).';
          };
          bd.querySelectorAll('select').forEach(function (s) { s.addEventListener('change', goG); });
          goG();
        } else {
          bd.innerHTML = '<div class="sim-grid">'
            + '<label class="sim-lbl">FLC Table 430.250 (A)<input id="mt-flc" class="sim-inp" type="number" value="28"></label>'
            + '<label class="sim-lbl">FLA Placa Motor (A)<input id="mt-fla" class="sim-inp" type="number" value="26"></label>'
            + '<label class="sim-lbl">Service Factor<select id="mt-sf" class="sim-inp"><option value="1.25" selected>SF ≥ 1.15 (125%)</option><option value="1.15">SF < 1.15 (115%)</option></select></label>'
            + '</div><div class="sim-out" id="mt-o"></div>';
          var goM = function () {
            var flc = parseFloat(bd.querySelector('#mt-flc').value) || 0, fla = parseFloat(bd.querySelector('#mt-fla').value) || 0, sf = parseFloat(bd.querySelector('#mt-sf').value);
            var std = [15,20,25,30,35,40,45,50,60,70,80,90,100,110,125,150,175,200,225,250,300,350,400];
            var rawBrk = flc * 2.5;
            var brk = std.find(function (x) { return x >= rawBrk; }) || Math.ceil(rawBrk);
            bd.querySelector('#mt-o').innerHTML = '<b>Conductor mínimo (125% FLC):</b> ' + (flc * 1.25).toFixed(1) + ' A<br>'
              + '<b>Breaker Inverse Time máx. (250% FLC → 240.6(A)):</b> ' + brk + ' A<br>'
              + '<b>Overload máximo (' + Math.round(sf*100) + '% FLA placa):</b> ' + (fla * sf).toFixed(1) + ' A';
          };
          bd.querySelectorAll('input,select').forEach(function (s) { s.addEventListener('input', goM); s.addEventListener('change', goM); });
          goM();
        }
      }
      draw();
    }
  };

  window.EAE_SIMS = {
    makeSearchFlash: makeSearchFlash,
    res: { floor: resFloorHotspots, threeWay: res3Way4Way, boxFill: resBoxFill },
    ind: { explorer: indClickableExplorer, callout: indCalloutDecoder },
    dc: { aisle: dcHotColdAisle, seq: dcEmergencySeq },
    foreman: { scenarios: fmJobsiteScenarios, loto: fmLotoAudit },
    lic: { necSearch: licNecSearch, calcSuite6: licCalcSuite6, NEC_INDEX: NEC_INDEX }
  };
})();
