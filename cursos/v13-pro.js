/* =====================================================================
   v13-pro — Inspector NEC, Escalera NEMA, Reto Diario NEC, Horas de Aprendiz,
   Glosario Bilingüe. Complementa v12 (no borra contenido). 100% EE. UU.
   ===================================================================== */
(function () {
  'use strict';
  var S = window.EAE_SIMS;
  if (!S) return;
  var F = 'font-family="system-ui,sans-serif"';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function lsGet(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function copyText(txt, btn, label) {
    function ok() { btn.textContent = '✅ Copiado'; setTimeout(function () { btn.textContent = label; }, 1600); }
    function fb() { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) {} document.body.removeChild(ta); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fb); else fb();
  }

  /* ---------------------------------------------------------------
     INSPECTOR DE VIOLACIONES NEC (5 fallas)
     --------------------------------------------------------------- */
  function badge(x, y, n, found) {
    return '<g class="v13-badge-g"><circle cx="' + x + '" cy="' + y + '" r="11" fill="' + (found ? '#16a34a' : '#dc2626') + '" stroke="#facc15" stroke-width="2.5"/>'
      + '<text x="' + x + '" y="' + (y + 4) + '" text-anchor="middle" fill="#fff" font-size="11" font-weight="900" ' + F + '>' + (found ? '✓' : n) + '</text></g>';
  }
  function makeInspector(label, cfg) {
    return {
      label: label,
      mount: function (box) {
        var found = {};
        var wrong = null;
        var zoom = false;
        function count() { return Object.keys(found).length; }
        function draw() {
          var n = count();
          var svg = cfg.svg(found, badge);
          box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">' + cfg.intro + '</p>'
            + '<div class="sim-kpis"><div class="sim-kpi ' + (n === 5 ? 'ok' : '') + '"><span>Violaciones NEC</span><strong>' + n + '/5 encontradas</strong></div>'
            + '<div class="sim-kpi"><span>Estado de inspección</span><strong>' + (n === 5 ? '✅ Inspección aprobada por ti' : '🔴 RED TAG pendiente') + '</strong></div></div>'
            + '<div class="v13-zoom"><button type="button" class="sim-pill v13-zoombtn" id="v13inspZoom">' + (zoom ? '🔍 Ver plano completo' : '🔎 Ampliar detalles') + '</button></div><div class="v13-insp-scroll' + (zoom ? ' zoom' : '') + '"><div class="v13-insp-tip">↔ Desliza el plano para ver los detalles</div>' + svg + '</div>'
            + '<div class="sim-pills" style="margin-top:8px">' + cfg.items.map(function (it, i) {
              return '<button type="button" class="sim-pill ' + (found[i] ? 'on' : '') + '" data-v13h="' + i + '">' + (found[i] ? '✓ ' : '🔎 ') + 'Pista ' + (i + 1) + ': ' + esc(it.hint) + '</button>';
            }).join('') + '<button type="button" class="sim-pill" id="v13inspReset">↺ Reiniciar Inspección</button></div>'
            + '<div id="v13inspOut">' + (wrong != null ? '<div class="sim-out" style="background:#fee2e2"><b>❌ Todavía no.</b> ' + esc(wrong) + '</div>' : '')
            + cfg.items.map(function (it, i) {
              if (!found[i]) return '';
              return '<div class="sim-spec" style="margin-top:8px"><h3>✅ Falla ' + (i + 1) + ' · ' + esc(it.title) + '</h3>'
                + '<div class="row"><span>Artículo NEC</span><b>' + esc(it.nec) + '</b></div>'
                + '<div class="note"><b>Por qué el inspector lo marca en rojo:</b> ' + esc(it.why) + '</div>'
                + '<div class="note"><b>Corrección:</b> ' + esc(it.fix) + '</div></div>';
            }).join('')
            + (n === 5 ? '<div class="sim-out" style="background:#dcfce7;color:#14532d;font-weight:800">🏆 ¡Encontraste las 5 violaciones! Así trabaja un inspector (AHJ) en EE. UU.: revisa bonding, GFCI, working space, llenado y desconexión.</div>' : '')
            + '</div>';
          function hit(i) { if (i == null || isNaN(i)) return; found[i] = true; wrong = null; draw(); }
          box.querySelectorAll('[data-viol]').forEach(function (el) { el.addEventListener('click', function (e) { e.stopPropagation(); hit(Number(el.getAttribute('data-viol'))); }); });
          box.querySelectorAll('[data-v13h]').forEach(function (el) { el.addEventListener('click', function () { hit(Number(el.getAttribute('data-v13h'))); }); });
          var bg = box.querySelector('[data-insp-bg]');
          if (bg) bg.addEventListener('click', function () { if (count() < 5) { wrong = 'Ese punto está correcto o no es una de las 5 fallas. Busca marcas rojas sutiles o usa las pistas.'; draw(); } });
          box.querySelector('#v13inspReset').addEventListener('click', function () { found = {}; wrong = null; draw(); });
          var zb = box.querySelector('#v13inspZoom'); if (zb) zb.addEventListener('click', function () { zoom = !zoom; draw(); });
        }
        draw();
      }
    };
  }

  function resSvg(found, badge) {
    var g = function (i, x, y) { return found[i] ? badge(x, y, i + 1, true) : ''; };
    return '<svg class="hs-svg" viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg">'
      + '<defs><pattern id="v13g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(125,211,252,.12)"/></pattern></defs>'
      + '<rect data-insp-bg="1" width="600" height="420" fill="#0b162c"/><rect data-insp-bg="1" width="600" height="420" fill="url(#v13g)"/>'
      + '<text x="300" y="20" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>ROUGH-IN · SUBPANEL + COCINA / BAÑO · VIVIENDA EE. UU.</text>'
      // SUBPANEL
      + '<rect x="20" y="34" width="180" height="230" rx="4" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>'
      + '<text x="110" y="50" text-anchor="middle" fill="#e2e8f0" font-size="9" font-weight="800" ' + F + '>SUBPANEL 100A (FEEDER 4 HILOS)</text>'
      + '<rect x="36" y="60" width="14" height="170" rx="2" fill="#64748b"/><rect x="170" y="60" width="14" height="170" rx="2" fill="#64748b"/>'
      + [0, 1, 2, 3, 4, 5].map(function (i) { return '<rect x="76" y="' + (64 + i * 26) + '" width="30" height="18" rx="2" fill="#0f172a" stroke="#475569"/><rect x="114" y="' + (64 + i * 26) + '" width="30" height="18" rx="2" fill="#0f172a" stroke="#475569"/>'; }).join('')
      // neutral bar left with white wires, ground bar right with green; bonding screw/jumper present (violation)
      + '<text x="43" y="244" text-anchor="middle" fill="#f8fafc" font-size="7" font-weight="800" ' + F + '>N</text>'
      + '<text x="177" y="244" text-anchor="middle" fill="#4ade80" font-size="7" font-weight="800" ' + F + '>G</text>'
      + '<path d="M50 236 H170" stroke="#f8fafc" stroke-width="3"/>'
      + '<circle cx="110" cy="236" r="5" fill="#facc15" stroke="#a16207"/>'
      + '<text x="110" y="258" text-anchor="middle" fill="#fde047" font-size="6.5" font-weight="800" ' + F + '>TORNILLO / PUENTE DE UNIÓN N-G</text>'
      + '<g class="hs-node" data-viol="0"><rect x="30" y="222" width="160" height="40" fill="rgba(255,255,255,0.001)" stroke="' + (found[0] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(0, 184, 226)
      // feeder label
      + '<text x="110" y="280" text-anchor="middle" fill="#cbd5e1" font-size="7" ' + F + '>Alimentador: L1, L2, N aislado, EGC</text>'
      // working space in front: boxes stored
      + '<rect x="24" y="296" width="172" height="70" rx="3" fill="none" stroke="#7dd3fc" stroke-width="1.2" stroke-dasharray="5 3"/>'
      + '<text x="110" y="308" text-anchor="middle" fill="#7dd3fc" font-size="6.5" ' + F + '>WORKING SPACE 110.26 (36" profundidad)</text>'
      + '<rect x="40" y="318" width="40" height="40" fill="#a16207" stroke="#fcd34d"/><text x="60" y="342" text-anchor="middle" fill="#fef3c7" font-size="6.5" ' + F + '>CAJAS</text>'
      + '<rect x="86" y="326" width="48" height="32" fill="#92400e" stroke="#fcd34d"/><text x="110" y="345" text-anchor="middle" fill="#fef3c7" font-size="6.5" ' + F + '>MATERIAL</text>'
      + '<rect x="140" y="314" width="44" height="44" fill="#a16207" stroke="#fcd34d"/><text x="162" y="340" text-anchor="middle" fill="#fef3c7" font-size="6.5" ' + F + '>ESCALERA</text>'
      + '<g class="hs-node" data-viol="2"><rect x="24" y="294" width="172" height="74" fill="rgba(255,255,255,0.001)" stroke="' + (found[2] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(2, 190, 300)
      // KITCHEN counter with sink
      + '<rect x="220" y="34" width="360" height="150" rx="4" fill="#10233f" stroke="#e2e8f0" stroke-width="1.5"/>'
      + '<text x="400" y="50" text-anchor="middle" fill="#bae6fd" font-size="9" font-weight="800" ' + F + '>COCINA · ENCIMERA (ELEVACIÓN)</text>'
      + '<rect x="226" y="118" width="348" height="8" fill="#475569"/>'
      + '<path d="M440 118 v26 h70 v-26" fill="#0b162c" stroke="#7dd3fc" stroke-width="1.5"/>'
      + '<path d="M475 118 v-14" stroke="#cbd5e1" stroke-width="2"/>'
      + '<text x="475" y="160" text-anchor="middle" fill="#7dd3fc" font-size="7" ' + F + '>FREGADERO (SINK)</text>'
      // receptacle near sink without GFCI
      + '<g transform="translate(414 92)"><circle r="8" fill="#f1f5f9" stroke="#94a3b8"/><rect x="-3" y="-5" width="2" height="5" fill="#334155"/><rect x="1" y="-5" width="2" height="5" fill="#334155"/><text x="0" y="20" text-anchor="middle" fill="#f8fafc" font-size="6" ' + F + '>20A</text></g>'
      + '<text x="414" y="76" text-anchor="middle" fill="#fca5a5" font-size="6" font-weight="800" ' + F + '>SIN "GFCI"</text>'
      + '<line x1="422" y1="98" x2="440" y2="118" stroke="#fca5a5" stroke-width="1" stroke-dasharray="2 2"/><text x="404" y="112" fill="#fca5a5" font-size="6" ' + F + '>2 ft</text>'
      + '<g class="hs-node" data-viol="1"><rect x="392" y="66" width="46" height="56" fill="rgba(255,255,255,0.001)" stroke="' + (found[1] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(1, 436, 70)
      // GFCI ok far
      + '<g transform="translate(270 92)"><circle r="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="0" y="20" text-anchor="middle" fill="#86efac" font-size="6" ' + F + '>GFCI</text></g>'
      // conduit cross-section overfilled
      + '<g transform="translate(540 92)"><circle r="24" fill="#64748b"/><circle r="20" fill="#0f2238" stroke="#cbd5e1"/>'
      + (function () { var s = ''; for (var i = 0; i < 14; i++) { var a = i * 2.399, r = Math.sqrt(i / 14) * 16; s += '<circle cx="' + (Math.cos(a) * r).toFixed(1) + '" cy="' + (Math.sin(a) * r).toFixed(1) + '" r="4" fill="' + ['#111827', '#f8fafc', '#dc2626', '#16a34a'][i % 4] + '" stroke="#94a3b8" stroke-width=".6"/>'; } return s; })()
      + '<text x="0" y="38" text-anchor="middle" fill="#fca5a5" font-size="6.5" font-weight="800" ' + F + '>EMT 1/2" · 52%</text></g>'
      + '<g class="hs-node" data-viol="3"><circle cx="540" cy="92" r="30" fill="rgba(255,255,255,0.001)" stroke="' + (found[3] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(3, 566, 68)
      // BATH
      + '<rect x="220" y="196" width="360" height="190" rx="4" fill="#10233f" stroke="#e2e8f0" stroke-width="1.5"/>'
      + '<text x="400" y="212" text-anchor="middle" fill="#a7f3d0" font-size="9" font-weight="800" ' + F + '>BAÑO · LAVABO (ELEVACIÓN)</text>'
      + '<ellipse cx="300" cy="300" rx="34" ry="14" fill="none" stroke="#6ee7b7" stroke-width="1.5"/>'
      + '<g transform="translate(316 262)"><circle r="8" fill="#f1f5f9" stroke="#94a3b8"/><text x="0" y="22" text-anchor="middle" fill="#86efac" font-size="6" ' + F + '>GFCI ✓</text></g>'
      // disconnect for AC / water heater without identification
      + '<rect x="470" y="236" width="70" height="100" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>'
      + '<rect x="522" y="262" width="12" height="44" rx="3" fill="#1e293b" stroke="#cbd5e1"/>'
      + '<rect x="518" y="268" width="20" height="12" rx="2" fill="#16a34a"/>'
      + '<rect x="480" y="244" width="34" height="16" rx="2" fill="#1e293b" stroke="#64748b" stroke-dasharray="3 2"/>'
      + '<text x="497" y="255" text-anchor="middle" fill="#94a3b8" font-size="6" ' + F + '>(vacío)</text>'
      + '<text x="505" y="352" text-anchor="middle" fill="#cbd5e1" font-size="7" ' + F + '>DISCONNECT A/C · SIN ETIQUETA</text>'
      + '<text x="505" y="366" text-anchor="middle" fill="#94a3b8" font-size="6" ' + F + '>Sin identificación del equipo servido</text>'
      + '<g class="hs-node" data-viol="4"><rect x="466" y="232" width="78" height="140" fill="rgba(255,255,255,0.001)" stroke="' + (found[4] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(4, 544, 236)
      + '<text x="340" y="372" text-anchor="middle" fill="#cbd5e1" font-size="7" ' + F + '>Toca cada falla en el plano o usa las pistas</text>'
      + '</svg>';
  }

  function indSvg(found, badge) {
    var g = function (i, x, y) { return found[i] ? badge(x, y, i + 1, true) : ''; };
    return '<svg class="hs-svg" viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg">'
      + '<defs><pattern id="v13gi" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(125,211,252,.12)"/></pattern></defs>'
      + '<rect data-insp-bg="1" width="600" height="400" fill="#0b162c"/><rect data-insp-bg="1" width="600" height="400" fill="url(#v13gi)"/>'
      + '<text x="300" y="20" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>CUARTO ELÉCTRICO INDUSTRIAL · 480Y/277V 3Ø</text>'
      // room walls
      + '<rect x="14" y="30" width="572" height="356" fill="none" stroke="#e2e8f0" stroke-width="3"/>'
      // switchboard
      + '<rect x="30" y="44" width="150" height="200" fill="#334155" stroke="#94a3b8" stroke-width="2"/>'
      + '<text x="105" y="60" text-anchor="middle" fill="#fde047" font-size="8" font-weight="800" ' + F + '>SWITCHBOARD 480V</text>'
      + [0, 1, 2].map(function (i) { return '<rect x="44" y="' + (72 + i * 52) + '" width="122" height="42" rx="3" fill="#1e293b" stroke="#64748b"/><rect x="140" y="' + (84 + i * 52) + '" width="16" height="18" rx="2" fill="#0f172a" stroke="#f87171"/>'; }).join('')
      // no label on feeder breaker
      + '<rect x="50" y="128" width="50" height="12" fill="#0f172a" stroke="#64748b" stroke-dasharray="3 2"/><text x="75" y="137" text-anchor="middle" fill="#94a3b8" font-size="6" ' + F + '>(sin nombre)</text>'
      + '<g class="hs-node" data-viol="4"><rect x="40" y="120" width="130" height="50" fill="rgba(255,255,255,0.001)" stroke="' + (found[4] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(4, 170, 122)
      // SDS transformer with missing SBJ
      + '<rect x="210" y="50" width="110" height="90" rx="4" fill="#3b2f63" stroke="#a78bfa" stroke-width="2"/>'
      + '<circle cx="250" cy="92" r="16" fill="none" stroke="#e2e8f0" stroke-width="1.8"/><circle cx="280" cy="92" r="16" fill="none" stroke="#e2e8f0" stroke-width="1.8"/>'
      + '<text x="265" y="66" text-anchor="middle" fill="#ddd6fe" font-size="7.5" font-weight="800" ' + F + '>XFMR 480Δ→208Y/120</text>'
      + '<text x="265" y="130" text-anchor="middle" fill="#fca5a5" font-size="6.5" font-weight="800" ' + F + '>X0 SIN SBJ / SIN GEC</text>'
      + '<g class="hs-node" data-viol="0"><rect x="206" y="46" width="118" height="98" fill="rgba(255,255,255,0.001)" stroke="' + (found[0] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(0, 322, 50)
      // conduit tray overfilled
      + '<rect x="350" y="44" width="220" height="34" rx="3" fill="#1e293b" stroke="#94a3b8"/>'
      + (function () { var s = ''; for (var i = 0; i < 16; i++) s += '<circle cx="' + (362 + i * 13) + '" cy="' + (61 + (i % 2) * 2) + '" r="5.5" fill="' + ['#78350f', '#ea580c', '#eab308', '#9ca3af'][i % 4] + '" stroke="#0f172a"/>'; return s; })()
      + '<text x="460" y="92" text-anchor="middle" fill="#fca5a5" font-size="7" font-weight="800" ' + F + '>RMC 1" · 14 CONDUCTORES · 58% LLENADO</text>'
      + '<g class="hs-node" data-viol="3"><rect x="346" y="40" width="228" height="58" fill="rgba(255,255,255,0.001)" stroke="' + (found[3] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(3, 570, 42)
      // motor + disconnect far away behind wall (out of sight, no lock)
      + '<rect x="360" y="200" width="90" height="70" rx="6" fill="#14532d" stroke="#22c55e" stroke-width="2"/><circle cx="405" cy="235" r="20" fill="#0f2744" stroke="#e2e8f0" stroke-width="2"/><text x="405" y="241" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="900" ' + F + '>M</text>'
      + '<text x="405" y="286" text-anchor="middle" fill="#bbf7d0" font-size="7" font-weight="800" ' + F + '>MOTOR 50 HP</text>'
      + '<line x1="470" y1="190" x2="470" y2="300" stroke="#e2e8f0" stroke-width="5"/>'
      + '<text x="470" y="184" text-anchor="middle" fill="#e2e8f0" font-size="6.5" ' + F + '>PARED</text>'
      + '<rect x="500" y="210" width="60" height="70" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>'
      + '<rect x="540" y="226" width="12" height="38" rx="3" fill="#1e293b" stroke="#cbd5e1"/><rect x="536" y="232" width="20" height="11" rx="2" fill="#16a34a"/>'
      + '<text x="530" y="296" text-anchor="middle" fill="#fca5a5" font-size="6.5" font-weight="800" ' + F + '>DISCONNECT AL OTRO</text>'
      + '<text x="530" y="306" text-anchor="middle" fill="#fca5a5" font-size="6.5" font-weight="800" ' + F + '>LADO DE LA PARED</text>'
      + '<g class="hs-node" data-viol="1"><rect x="496" y="206" width="70" height="106" fill="rgba(255,255,255,0.001)" stroke="' + (found[1] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(1, 566, 208)
      // working space blocked by pallet
      + '<rect x="30" y="256" width="150" height="110" fill="none" stroke="#7dd3fc" stroke-dasharray="5 3"/>'
      + '<text x="105" y="270" text-anchor="middle" fill="#7dd3fc" font-size="6.5" ' + F + '>ESPACIO DE TRABAJO 110.26</text>'
      + '<rect x="50" y="300" width="110" height="20" fill="#a16207" stroke="#fcd34d"/><rect x="56" y="320" width="12" height="30" fill="#a16207"/><rect x="142" y="320" width="12" height="30" fill="#a16207"/>'
      + '<rect x="62" y="276" width="38" height="24" fill="#92400e" stroke="#fcd34d"/><rect x="106" y="276" width="40" height="24" fill="#92400e" stroke="#fcd34d"/>'
      + '<text x="105" y="362" text-anchor="middle" fill="#fde68a" font-size="6.5" ' + F + '>PALLET CON MATERIAL</text>'
      + '<g class="hs-node" data-viol="2"><rect x="28" y="254" width="154" height="114" fill="rgba(255,255,255,0.001)" stroke="' + (found[2] ? '#22c55e' : 'rgba(248,113,113,.55)') + '" stroke-dasharray="4 3"/></g>'
      + g(2, 182, 258)
      + '<text x="300" y="380" text-anchor="middle" fill="#cbd5e1" font-size="7" ' + F + '>Toca cada falla en el plano o usa las pistas</text>'
      + '</svg>';
  }

  S.res.inspector = makeInspector('🕵️ Inspector NEC (5 fallas)', {
    intro: '<b>Eres el inspector (AHJ).</b> En este rough-in residencial hay <b>5 violaciones NEC</b> escondidas. Toca cada una en el plano (o usa las pistas) para marcarla y ver el artículo exacto.',
    svg: resSvg,
    items: [
      { hint: 'Barras N y G del subpanel', title: 'Neutro y tierra unidos en el subpanel', nec: 'NEC 250.24(A)(5) · 250.142(B)', why: 'Después del medio de desconexión del servicio, el neutro (conductor puesto a tierra) no puede volver a conectarse a tierra ni al gabinete. Si se unen, la corriente normal del neutro circula por la tierra y las partes metálicas, creando riesgo de choque.', fix: 'Quitar el tornillo/puente de unión, aislar la barra de neutro del gabinete y llevar el EGC del alimentador a una barra de tierra unida al gabinete (alimentador de 4 hilos, 250.32(B)).' },
      { hint: 'Toma junto al fregadero', title: 'Toma sin GFCI a menos de 6 ft del fregadero', nec: 'NEC 210.8(A)(7) · 210.8(A)(6)', why: 'Todos los receptáculos de 125V a 250V instalados dentro de 6 ft del borde superior interior de un fregadero requieren protección GFCI. La toma está a unos 2 ft y no tiene GFCI.', fix: 'Instalar receptáculo GFCI o proteger el circuito con breaker GFCI; en encimeras de cocina también aplica AFCI (210.12).' },
      { hint: 'Frente al subpanel', title: 'Espacio de trabajo bloqueado (36")', nec: 'NEC 110.26(A)', why: 'El espacio de trabajo frente al equipo debe tener al menos 36" de profundidad (según la condición), 30" de ancho y 6.5 ft de alto, y no puede usarse para almacenar. Cajas, material y escalera impiden operar o desenergizar con seguridad.', fix: 'Retirar todo lo almacenado y mantener el working space libre y dedicado.' },
      { hint: 'Sección del EMT 1/2"', title: 'Conduit sobrellenado (> 40%)', nec: 'NEC Capítulo 9, Tabla 1', why: 'Con 3 o más conductores el llenado máximo es 40% del área interior. Con 52% los cables se pueden dañar al jalarlos y se calientan más.', fix: 'Subir a EMT de mayor tamaño o dividir los conductores en otra canalización; verificar con Ch. 9 Tablas 4 y 5.' },
      { hint: 'Disconnect del A/C', title: 'Disconnect sin identificación', nec: 'NEC 110.22(A)', why: 'Cada medio de desconexión debe estar marcado de forma legible para indicar su propósito, salvo que sea evidente. Sin etiqueta nadie sabe qué equipo desenergiza, lo que pone en riesgo el LOTO.', fix: 'Colocar etiqueta durable: "A/C CONDENSADORA — DISCONNECT" y asegurar que sea apto para bloqueo (110.25 cuando se requiera).' }
    ]
  });

  S.ind.inspector = makeInspector('🕵️ Inspector NEC (5 fallas)', {
    intro: '<b>Eres el inspector (AHJ).</b> En este cuarto eléctrico industrial 480V hay <b>5 violaciones NEC</b> escondidas. Toca cada una en el plano (o usa las pistas) para marcarla y ver el artículo exacto.',
    svg: indSvg,
    items: [
      { hint: 'Transformador 480Δ → 208Y/120', title: 'Sistema derivado separado sin SBJ ni GEC', nec: 'NEC 250.30(A)', why: 'El transformador crea un sistema derivado separado. Sin System Bonding Jumper y sin conductor de electrodo de puesta a tierra (GEC), una falla a tierra no tiene camino de baja impedancia para disparar el breaker.', fix: 'Instalar el SBJ entre X0 y el gabinete/barra de tierra, y el GEC desde X0 al electrodo (acero estructural o tubería de agua) según 250.30(A)(4)–(6).' },
      { hint: 'Disconnect del motor', title: 'Disconnect del motor fuera de la vista y sin bloqueo', nec: 'NEC 430.102(B)', why: 'El disconnect del motor debe estar a la vista desde el motor y la maquinaria accionada (a no más de 50 ft y visible). Aquí está al otro lado de la pared, así que un técnico junto al motor no puede confirmar que está abierto.', fix: 'Reubicar el disconnect a la vista del motor o aplicar la excepción permitida con bloqueo en posición abierta, e identificarlo.' },
      { hint: 'Frente al switchboard', title: 'Espacio de trabajo bloqueado por pallet', nec: 'NEC 110.26(A)', why: 'En 480V el espacio de trabajo debe quedar libre: mínimo 3 ft de profundidad (Condición 1) y más según 110.26(A)(1), 30" de ancho y 6.5 ft de alto. El pallet impide trabajar y escapar ante un arco eléctrico.', fix: 'Retirar el pallet y señalizar el área como zona libre dedicada al equipo eléctrico.' },
      { hint: 'RMC 1" sobre el tablero', title: 'Canalización sobrellenada (58%)', nec: 'NEC Capítulo 9, Tabla 1', why: 'Para 3 o más conductores el máximo es 40%. Con 58% hay daño al aislamiento durante el jalado y mayor temperatura, lo que obliga además a revisar el derating.', fix: 'Usar RMC de mayor tamaño o repartir los conductores; calcular con Ch. 9 Tablas 4 y 5.' },
      { hint: 'Breaker alimentador', title: 'Breaker sin identificación del circuito', nec: 'NEC 408.4(A) · 110.22(A)', why: 'Todo circuito y modificación debe identificarse de forma legible y clara en cuanto a su propósito. Un breaker sin nombre impide aislar la carga correcta durante mantenimiento o emergencia.', fix: 'Completar y actualizar el directorio del tablero (circuit directory) con etiquetas durables.' }
    ]
  });

  /* ---------------------------------------------------------------
     COURSE 3 · Control de Motor / Diagrama Escalera NEMA
     --------------------------------------------------------------- */
  S.ind.ladder = {
    label: '⚙️ Control Motor / Escalera',
    mount: function (box) {
      var run = false, seal = false;
      var fault = null, answered = null;
      var FAULTS = [
        { k: 'fuse', t: 'Fusible de control abierto', d: 'No llega voltaje al circuito de control: ningún botón responde y las luces piloto están apagadas.' },
        { k: 'ol', t: 'Relé Overload 95-96 disparado', d: 'El contacto 95-96 del OL abrió por sobrecarga del motor. Hay que encontrar la causa, dejar enfriar y resetear el OL.' },
        { k: 'aux', t: 'Contacto auxiliar M1 abierto (no se enclava)', d: 'El motor arranca mientras mantienes START, pero se detiene al soltarlo porque el sello (seal-in) no cierra.' },
        { k: 'estop', t: 'Botón E-Stop trabado', d: 'El paro de emergencia quedó presionado/enclavado abierto: el circuito de control está abierto antes de todo.' }
      ];
      function draw() {
        var on = run && seal;
        var energizedToCoil = on && !fault;
        var red = on, green = !on;
        function contact(x, y, closed, lbl, nc) {
          var col = closed ? '#facc15' : '#e2e8f0';
          return '<line x1="' + (x - 26) + '" y1="' + y + '" x2="' + (x - 8) + '" y2="' + y + '" stroke="#94a3b8" stroke-width="2"/>'
            + '<line x1="' + (x + 8) + '" y1="' + y + '" x2="' + (x + 26) + '" y2="' + y + '" stroke="#94a3b8" stroke-width="2"/>'
            + '<circle cx="' + (x - 8) + '" cy="' + y + '" r="3" fill="' + col + '"/><circle cx="' + (x + 8) + '" cy="' + y + '" r="3" fill="' + col + '"/>'
            + (closed ? '<line x1="' + (x - 8) + '" y1="' + y + '" x2="' + (x + 8) + '" y2="' + y + '" stroke="' + col + '" stroke-width="2.5"/>'
              : '<line x1="' + (x - 8) + '" y1="' + y + '" x2="' + (x + 6) + '" y2="' + (y - 12) + '" stroke="' + col + '" stroke-width="2.5"/>')
            + (nc ? '<line x1="' + (x - 10) + '" y1="' + (y - 9) + '" x2="' + (x + 10) + '" y2="' + (y - 9) + '" stroke="' + col + '" stroke-width="2"/>' : '')
            + '<text x="' + x + '" y="' + (y + 20) + '" text-anchor="middle" fill="#cbd5e1" font-size="8" font-weight="700" ' + F + '>' + lbl + '</text>';
        }
        var estopClosed = !(fault && fault.k === 'estop');
        var olClosed = !(fault && fault.k === 'ol');
        var power = !(fault && fault.k === 'fuse');
        var rail = power ? '#f87171' : '#64748b';
        var svg = '<svg class="hs-svg" viewBox="0 0 600 330" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="600" height="330" fill="#0b162c"/>'
          + '<text x="300" y="20" text-anchor="middle" fill="#facc15" font-size="10" font-weight="800" ' + F + '>DIAGRAMA ESCALERA NEMA · ARRANQUE 3 HILOS (SEAL-IN) · 120V CONTROL</text>'
          + '<line x1="50" y1="36" x2="50" y2="310" stroke="' + rail + '" stroke-width="4"/><text x="50" y="32" text-anchor="middle" fill="#fca5a5" font-size="9" font-weight="800" ' + F + '>L1</text>'
          + '<line x1="550" y1="36" x2="550" y2="310" stroke="#60a5fa" stroke-width="4"/><text x="550" y="32" text-anchor="middle" fill="#93c5fd" font-size="9" font-weight="800" ' + F + '>L2</text>'
          // rung 1
          + '<line x1="50" y1="80" x2="104" y2="80" stroke="#94a3b8" stroke-width="2"/>'
          + contact(130, 80, estopClosed, 'E-STOP NC', true)
          + contact(210, 80, true, 'STOP NC', true)
          + contact(300, 80, false, 'START NO', false)
          + contact(420, 80, olClosed, 'OL 95-96 NC', true)
          + '<line x1="156" y1="80" x2="184" y2="80" stroke="#94a3b8" stroke-width="2"/><line x1="236" y1="80" x2="274" y2="80" stroke="#94a3b8" stroke-width="2"/><line x1="326" y1="80" x2="394" y2="80" stroke="#94a3b8" stroke-width="2"/>'
          + '<line x1="446" y1="80" x2="490" y2="80" stroke="#94a3b8" stroke-width="2"/>'
          + '<circle cx="510" cy="80" r="18" fill="' + (energizedToCoil ? '#facc15' : '#1e293b') + '" stroke="' + (energizedToCoil ? '#fef08a' : '#e2e8f0') + '" stroke-width="2"/>'
          + '<text x="510" y="84" text-anchor="middle" fill="' + (energizedToCoil ? '#0f172a' : '#e2e8f0') + '" font-size="9" font-weight="900" ' + F + '>M1</text>'
          + '<line x1="528" y1="80" x2="550" y2="80" stroke="#94a3b8" stroke-width="2"/>'
          // seal-in branch
          + '<line x1="262" y1="80" x2="262" y2="140" stroke="#94a3b8" stroke-width="2"/><line x1="338" y1="80" x2="338" y2="140" stroke="#94a3b8" stroke-width="2"/>'
          + contact(300, 140, on && !(fault && fault.k === 'aux'), 'M1 AUX NO (SELLO)', false)
          + '<line x1="262" y1="140" x2="274" y2="140" stroke="#94a3b8" stroke-width="2"/><line x1="326" y1="140" x2="338" y2="140" stroke="#94a3b8" stroke-width="2"/>'
          // rung 2 green pilot (motor stopped)
          + '<line x1="50" y1="210" x2="484" y2="210" stroke="#94a3b8" stroke-width="2"/>'
          + contact(200, 210, !on, 'M1 NC', true)
          + '<circle cx="510" cy="210" r="16" fill="' + (green && power ? '#22c55e' : '#052e16') + '" stroke="#86efac" stroke-width="2"/><text x="510" y="214" text-anchor="middle" fill="#052e16" font-size="8" font-weight="900" ' + F + '>G</text>'
          + '<line x1="526" y1="210" x2="550" y2="210" stroke="#94a3b8" stroke-width="2"/>'
          + '<text x="110" y="204" fill="#86efac" font-size="7.5" ' + F + '>LUZ VERDE: PARADO</text>'
          // rung 3 red pilot
          + '<line x1="50" y1="280" x2="484" y2="280" stroke="#94a3b8" stroke-width="2"/>'
          + contact(200, 280, on, 'M1 NO', false)
          + '<circle cx="510" cy="280" r="16" fill="' + (red && power ? '#ef4444' : '#450a0a') + '" stroke="#fca5a5" stroke-width="2"/><text x="510" y="284" text-anchor="middle" fill="#fff" font-size="8" font-weight="900" ' + F + '>R</text>'
          + '<line x1="526" y1="280" x2="550" y2="280" stroke="#94a3b8" stroke-width="2"/>'
          + '<text x="110" y="274" fill="#fca5a5" font-size="7.5" ' + F + '>LUZ ROJA: EN MARCHA</text>'
          + (!power ? '<text x="300" y="312" text-anchor="middle" fill="#fca5a5" font-size="9" font-weight="800" ' + F + '>SIN ALIMENTACIÓN DE CONTROL</text>' : '')
          + '</svg>';
        var status = on ? '🟢 MOTOR EN MARCHA · M1 enclavado por el sello M1 AUX' : '⚪ MOTOR DETENIDO';
        if (fault && fault.k === 'aux' && run && !seal) status = '⚠️ START presionado: gira, pero al soltar se detiene (sin sello)';
        var diag = '';
        if (fault) {
          diag = '<div class="sim-out"><b>🎲 Falla inyectada.</b> Observa el diagrama y las luces, y diagnostica:</div>'
            + '<div style="display:flex;flex-direction:column;gap:7px;margin-top:8px">' + FAULTS.map(function (f, i) {
              return '<button type="button" class="sim-pill" style="border-radius:12px;text-align:left" data-lf="' + i + '"' + (answered != null ? ' disabled' : '') + '>' + esc(f.t) + '</button>';
            }).join('') + '</div>';
          if (answered != null) {
            var ok = FAULTS[answered].k === fault.k;
            diag += '<div class="sim-out" style="background:' + (ok ? '#dcfce7' : '#fee2e2') + '"><b>' + (ok ? '✅ Diagnóstico correcto: ' : '❌ No es esa. La falla real era: ') + esc(fault.t) + '</b><br>' + esc(fault.d) + '</div>';
          }
        }
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Opera el arrancador: <b>START</b> energiza la bobina <b>M1</b> y el contacto auxiliar <b>M1</b> mantiene el circuito cerrado (sello). <b>STOP</b> o <b>E-STOP</b> lo abren.</p>'
          + svg
          + '<div class="sim-pills" style="margin-top:8px">'
          + '<button type="button" class="sim-btn" id="ld-start">▶ START</button>'
          + '<button type="button" class="sim-pill" id="ld-stop">■ STOP</button>'
          + '<button type="button" class="sim-pill" id="ld-es">⛔ E-STOP</button>'
          + '<button type="button" class="sim-btn-y" id="ld-fault">🎲 Inyectar Falla Aleatoria</button>'
          + '<button type="button" class="sim-pill" id="ld-reset">↺ Reiniciar</button>'
          + '</div>'
          + '<div class="sim-kpis"><div class="sim-kpi ' + (on ? 'ok' : '') + '"><span>Estado del motor</span><strong>' + status + '</strong></div>'
          + '<div class="sim-kpi"><span>Luces piloto</span><strong>' + (!power ? 'Apagadas' : (red ? 'Roja: RUN' : 'Verde: STOP')) + '</strong></div></div>'
          + diag;
        box.querySelector('#ld-start').addEventListener('click', function () {
          if (fault && (fault.k === 'fuse' || fault.k === 'ol' || fault.k === 'estop')) { run = false; seal = false; draw(); return; }
          run = true; seal = !(fault && fault.k === 'aux'); draw();
        });
        box.querySelector('#ld-stop').addEventListener('click', function () { run = false; seal = false; draw(); });
        box.querySelector('#ld-es').addEventListener('click', function () { run = false; seal = false; draw(); });
        box.querySelector('#ld-fault').addEventListener('click', function () { fault = FAULTS[Math.floor(Math.random() * FAULTS.length)]; answered = null; run = false; seal = false; draw(); });
        box.querySelector('#ld-reset').addEventListener('click', function () { fault = null; answered = null; run = false; seal = false; draw(); });
        box.querySelectorAll('[data-lf]').forEach(function (b) { b.addEventListener('click', function () { answered = Number(b.getAttribute('data-lf')); draw(); }); });
      }
      draw();
    }
  };

  /* ---------------------------------------------------------------
     REGISTRO DE HORAS DE APRENDIZ
     --------------------------------------------------------------- */
  S.hours = {
    label: '⏱️ Horas de Aprendiz',
    mount: function (box) {
      var KEY = 'eae_appr_hours_v13';
      var rows = lsGet(KEY, []);
      var today = new Date().toISOString().slice(0, 10);
      function total(cat) { return rows.filter(function (r) { return !cat || r.cat === cat; }).reduce(function (s, r) { return s + (Number(r.h) || 0); }, 0); }
      function bar(lbl, goal, val, col) {
        var pct = Math.min(100, val / goal * 100);
        return '<div style="margin:8px 0"><div style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:800;color:#0f172a"><span>' + lbl + '</span><span>' + val.toFixed(1) + ' / ' + goal.toLocaleString('en-US') + ' h · ' + pct.toFixed(1) + '%</span></div>'
          + '<div style="height:14px;border-radius:99px;background:#e2e8f0;overflow:hidden;margin-top:4px"><div style="height:100%;width:' + pct.toFixed(1) + '%;background:' + col + '"></div></div></div>';
      }
      function report() {
        var t = total();
        return '⏱️ REGISTRO DE HORAS DE APRENDIZ\nTotal: ' + t.toFixed(1) + ' h\n'
          + 'Residencial: ' + total('Residencial').toFixed(1) + ' h · Comercial: ' + total('Comercial').toFixed(1) + ' h · Industrial: ' + total('Industrial').toFixed(1) + ' h\n'
          + 'Meta Journeyman (4,000 h): ' + Math.min(100, t / 4000 * 100).toFixed(1) + '%\nMeta Master (8,000 h): ' + Math.min(100, t / 8000 * 100).toFixed(1) + '%\n\n'
          + rows.map(function (r) { return '• ' + r.d + ' · ' + r.job + ' · ' + r.h + ' h · ' + r.cat; }).join('\n');
      }
      function draw() {
        var t = total();
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Registra cada turno de trabajo. Tus horas se guardan en este teléfono. Las metas de 4,000 h (Journeyman) y 8,000 h (Master) son referencias comunes; confirma los requisitos exactos con la junta de licencias de tu estado.</p>'
          + '<div class="sim-grid">'
          + '<label class="sim-lbl">Fecha<input id="ah-d" class="sim-inp" type="date" value="' + today + '"></label>'
          + '<label class="sim-lbl">Obra / compañía<input id="ah-j" class="sim-inp" placeholder="Ej: ABC Electric — Obra escuela"></label>'
          + '<label class="sim-lbl">Horas<input id="ah-h" class="sim-inp" type="number" min="0.5" step="0.5" value="8"></label>'
          + '<label class="sim-lbl">Categoría<select id="ah-c" class="sim-inp"><option>Residencial</option><option selected>Comercial</option><option>Industrial</option></select></label>'
          + '</div>'
          + '<div class="sim-pills"><button type="button" class="sim-btn" id="ah-add">＋ Registrar turno</button><button type="button" class="sim-btn-y" id="ah-copy">📋 Copiar reporte</button></div>'
          + '<div class="sim-out"><b>Total acumulado: ' + t.toFixed(1) + ' horas</b>'
          + bar('Journeyman', 4000, t, '#0f172a') + bar('Master', 8000, t, '#facc15')
          + '<div class="sim-kpis"><div class="sim-kpi"><span>Residencial</span><strong>' + total('Residencial').toFixed(1) + ' h</strong></div><div class="sim-kpi"><span>Comercial</span><strong>' + total('Comercial').toFixed(1) + ' h</strong></div><div class="sim-kpi"><span>Industrial</span><strong>' + total('Industrial').toFixed(1) + ' h</strong></div><div class="sim-kpi"><span>Turnos</span><strong>' + rows.length + '</strong></div></div></div>'
          + '<div style="display:flex;flex-direction:column;gap:6px;margin-top:8px">' + (rows.length ? rows.slice().reverse().map(function (r, i) {
            var idx = rows.length - 1 - i;
            return '<div class="sim-out" style="margin-top:0;padding:9px 12px;display:flex;justify-content:space-between;align-items:center;gap:8px"><span><b>' + esc(r.d) + '</b> · ' + esc(r.job) + '<br><span style="font-size:12px;color:#475569">' + esc(r.h) + ' h · ' + esc(r.cat) + '</span></span><button type="button" class="sim-pill" data-ah-del="' + idx + '">Borrar</button></div>';
          }).join('') : '<div class="sim-out" style="margin-top:0">Todavía no hay turnos registrados.</div>') + '</div>';
        box.querySelector('#ah-add').addEventListener('click', function () {
          var h = parseFloat(box.querySelector('#ah-h').value) || 0;
          if (h <= 0) return;
          rows.push({ d: box.querySelector('#ah-d').value || today, job: (box.querySelector('#ah-j').value || 'Sin nombre').trim(), h: h, cat: box.querySelector('#ah-c').value });
          lsSet(KEY, rows); draw();
        });
        box.querySelector('#ah-copy').addEventListener('click', function () { copyText(report(), box.querySelector('#ah-copy'), '📋 Copiar reporte'); });
        box.querySelectorAll('[data-ah-del]').forEach(function (b) { b.addEventListener('click', function () { rows.splice(Number(b.getAttribute('data-ah-del')), 1); lsSet(KEY, rows); draw(); }); });
      }
      draw();
    }
  };

  /* ---------------------------------------------------------------
     GLOSARIO BILINGÜE DE OBRA (65+ términos)
     --------------------------------------------------------------- */
  var GLOSS = [
    ['Knockout', 'nók-aut', 'Agujero pre-marcado', 'Disco troquelado en cajas y tableros que se saca para meter el conector del conduit.', '"Pop out a half-inch knockout on the side of the box."'],
    ['Mud ring', 'mod ring', 'Aro de repello / extensión', 'Anillo que se monta sobre una caja 4" square para dejar el dispositivo al nivel del drywall.', '"Put a single-gang mud ring on that 4-square."'],
    ['Fish tape', 'fish teip', 'Guía jalacables', 'Cinta de acero o nylon para pasar un cordón por dentro del conduit o la pared.', '"Run the fish tape from the panel to the first box."'],
    ['Busway', 'bós-uei', 'Ducto de barras', 'Canal con barras conductoras y derivaciones (tap-off) usado en industria y data centers.', '"The busway runs above the rack row with tap-off boxes."'],
    ['Switchgear', 'suích-guir', 'Tablero de potencia / celdas', 'Conjunto de interruptores, barras y protecciones de gran capacidad.', '"The utility feeds the 480V switchgear in the electrical room."'],
    ['Romex', 'ró-mex', 'Cable NM-B (marca)', 'Nombre comercial común del cable NM-B usado en viviendas.', '"Pull the Romex through the studs before insulation."'],
    ['MC cable', 'em-si kéi-bol', 'Cable armado', 'Cable con armadura metálica flexible, común en comercial.', '"We\'re running MC cable above the ceiling grid."'],
    ['Unistrut', 'iú-ni-strat', 'Riel / canal estructural', 'Canal metálico perforado para soportar conduits, bandejas y equipos.', '"Hang the trapeze from Unistrut under the deck."'],
    ['Beam clamp', 'bim klamp', 'Mordaza para viga', 'Abrazadera que se fija a una viga para colgar soportes sin perforar.', '"Use beam clamps on the steel joists."'],
    ['Locknut', 'lok-nat', 'Contratuerca', 'Tuerca que fija el conector del conduit a la caja.', '"Tighten the locknut inside the panel."'],
    ['Bushing', 'bú-shing', 'Boquilla / buje protector', 'Pieza plástica o metálica que protege los cables del borde del conduit o conector.', '"Put a bushing on the EMT connector before pulling wire."'],
    ['Pigtail', 'píg-teil', 'Rabillo / chicote', 'Tramo corto de cable que une un empalme con un dispositivo.', '"Make a pigtail for the ground on each receptacle."'],
    ['Home run', 'jom ran', 'Circuito troncal al tablero', 'Cable que va desde el tablero hasta la primera caja del circuito.', '"The home run for circuit 12 goes to panel LP-1."'],
    ['Rough-in', 'raf-in', 'Instalación inicial / obra negra', 'Etapa donde se instalan cajas, conduits y cables antes de cerrar paredes.', '"Rough-in inspection is scheduled for Thursday."'],
    ['Trim-out', 'trim-aut', 'Acabado / terminación', 'Etapa final: instalar dispositivos, luminarias y tapas.', '"After paint we come back for trim-out."'],
    ['Whip', 'uíp', 'Latiguillo flexible', 'Tramo corto de conduit flexible o cable armado para conectar luminarias o equipos.', '"Connect the light fixture with a six-foot whip."'],
    ['J-box', 'yéi-box', 'Caja de conexiones', 'Caja donde se empalman o derivan conductores (junction box).', '"Leave the splices accessible inside the J-box."'],
    ['Pull box', 'pul box', 'Caja de jalado', 'Caja grande para facilitar el jalado de conductores en tramos largos.', '"Add a pull box where the conduit turns twice."'],
    ['Disconnect', 'dis-ko-nékt', 'Seccionador / interruptor de corte', 'Medio de desconexión para aislar un equipo.', '"The AC disconnect is mounted next to the condenser."'],
    ['Lug', 'lag', 'Terminal / zapata', 'Conector donde se aprieta un conductor grande.', '"Torque the lugs to the value on the label."'],
    ['Bonding jumper', 'bón-ding yám-per', 'Puente de unión', 'Conductor que une partes metálicas para continuidad de tierra.', '"Install the main bonding jumper in the service panel."'],
    ['Conduit', 'kón-duit', 'Tubería eléctrica', 'Tubo que protege y ruta los conductores.', '"Bend the conduit with a 90-degree stub."'],
    ['EMT', 'i-em-ti', 'Tubería metálica ligera', 'Electrical Metallic Tubing, pared delgada.', '"We need three sticks of 3/4 EMT."'],
    ['Rigid (RMC)', 'rí-yid', 'Tubería rígida roscada', 'Conduit de acero roscado, pared gruesa.', '"Rigid is required on the exterior riser."'],
    ['PVC conduit', 'pi-vi-si', 'Tubería PVC', 'Canalización plástica, común bajo tierra.', '"Glue the PVC conduit before backfilling."'],
    ['Flex', 'flex', 'Tubería flexible', 'Conduit metálico flexible (FMC).', '"Use flex for the motor connection."'],
    ['LB fitting', 'el-bi fí-ring', 'Condulet LB', 'Cuerpo de conduit en forma de L con tapa atrás.', '"Put an LB where the conduit exits the wall."'],
    ['Coupling', 'ká-pling', 'Unión / cople', 'Accesorio que une dos tramos de conduit.', '"Use a compression coupling here."'],
    ['Connector', 'ko-nék-tor', 'Conector', 'Accesorio que une conduit a una caja.', '"Use set-screw connectors for EMT."'],
    ['Receptacle', 're-sép-ta-kol', 'Tomacorriente', 'Dispositivo donde se enchufan equipos.', '"Install tamper-resistant receptacles in the bedrooms."'],
    ['Outlet', 'áut-let', 'Salida', 'Punto de la instalación donde se toma corriente.', '"Mark every outlet on the floor plan."'],
    ['Switch leg', 'suích leg', 'Retorno del apagador', 'Conductor que va del switch a la luminaria.', '"The switch leg is the red conductor."'],
    ['Traveler', 'trá-ve-ler', 'Viajero', 'Conductores entre switches 3-way/4-way.', '"The travelers are the red and black in the 14/3."'],
    ['Three-way switch', 'zri-uei suích', 'Apagador de 3 vías', 'Switch que controla una luz desde dos puntos.', '"Put a three-way at each end of the hallway."'],
    ['Dimmer', 'dí-mer', 'Atenuador', 'Control que regula la intensidad de la luz.', '"Use an LED-rated dimmer."'],
    ['GFCI', 'yi-ef-si-ái', 'Protección falla a tierra', 'Dispositivo que corta si detecta fuga de corriente a tierra.', '"GFCI protection is required in the garage."'],
    ['AFCI', 'ei-ef-si-ái', 'Protección falla de arco', 'Dispositivo que detecta arcos peligrosos.', '"Bedrooms need AFCI breakers."'],
    ['Breaker', 'bréi-ker', 'Interruptor automático', 'Protección contra sobrecorriente que se puede restablecer.', '"Reset the breaker after finding the fault."'],
    ['Panel', 'pá-nel', 'Tablero', 'Gabinete con breakers que distribuye circuitos.', '"Label every circuit in the panel directory."'],
    ['Subpanel', 'sáb-pa-nel', 'Subtablero', 'Tablero alimentado desde otro tablero.', '"Keep neutral and ground separate in the subpanel."'],
    ['Service', 'sér-vis', 'Acometida / servicio', 'Conductores y equipos que traen la energía de la utility.', '"The service is 200 amps."'],
    ['Meter base', 'mí-ter beis', 'Base del medidor', 'Gabinete donde la utility instala el medidor.', '"Mount the meter base at the height the utility requires."'],
    ['Ground rod', 'gráund rod', 'Varilla de tierra', 'Electrodo de 8 ft enterrado.', '"Drive the ground rod flush with the soil."'],
    ['Grounding', 'gráun-ding', 'Puesta a tierra', 'Conexión a tierra del sistema.', '"Check grounding before energizing."'],
    ['Neutral', 'nú-tral', 'Neutro', 'Conductor puesto a tierra, normalmente blanco o gris.', '"Land the neutral on the neutral bar."'],
    ['Hot wire', 'jot uáir', 'Fase / vivo', 'Conductor energizado.', '"Test the hot wire before working."'],
    ['Ampacity', 'am-pá-si-ti', 'Ampacidad', 'Corriente máxima que un conductor puede llevar con seguridad.', '"Check ampacity in Table 310.16."'],
    ['Conduit fill', 'kón-duit fil', 'Llenado de tubería', 'Porcentaje del área del conduit ocupado por cables.', '"Conduit fill cannot exceed 40 percent."'],
    ['Box fill', 'box fil', 'Llenado de caja', 'Cálculo del volumen de caja según conductores y dispositivos.', '"Do the box fill before choosing the box."'],
    ['Voltage drop', 'vól-tich drop', 'Caída de voltaje', 'Pérdida de voltaje a lo largo del conductor.', '"Upsize the wire to reduce voltage drop."'],
    ['Stud', 'stad', 'Montante / paral', 'Pieza vertical de madera o metal en la pared.', '"Drill the studs in the center."'],
    ['Joist', 'yóist', 'Vigueta', 'Pieza horizontal que sostiene piso o techo.', '"Run the cable through the joists."'],
    ['Drywall', 'drái-uol', 'Panel de yeso / tablaroca', 'Placa de yeso para paredes.', '"Cut the drywall around the mud ring."'],
    ['Ceiling grid', 'sí-ling grid', 'Retícula de cielo raso', 'Estructura suspendida de plafón comercial.', '"Support the fixture independently of the ceiling grid."'],
    ['Trench', 'trench', 'Zanja', 'Excavación para conduit subterráneo.', '"The trench needs 18 inches of cover for PVC."'],
    ['Riser', 'rái-ser', 'Montante vertical', 'Tramo vertical de conduit o tubería.', '"The riser goes up to the second floor."'],
    ['Feeder', 'fí-der', 'Alimentador', 'Conductores entre el servicio y un tablero o entre tableros.', '"The feeder to the subpanel is 1/0 aluminum."'],
    ['Branch circuit', 'branch sér-kit', 'Circuito derivado', 'Circuito desde el último breaker hasta las salidas.', '"Each branch circuit gets its own breaker."'],
    ['Transformer', 'trans-fór-mer', 'Transformador', 'Equipo que cambia el voltaje.', '"The transformer steps 480 down to 208."'],
    ['VFD', 'vi-ef-di', 'Variador de frecuencia', 'Equipo que controla la velocidad del motor.', '"Program the VFD ramp time."'],
    ['MCC', 'em-si-si', 'Centro de control de motores', 'Gabinete que agrupa arrancadores.', '"Bucket 3 in the MCC feeds the pump."'],
    ['Starter', 'stár-ter', 'Arrancador', 'Contactor con protección de sobrecarga para motor.', '"The starter coil is 120 volts."'],
    ['Overload', 'óu-ver-loud', 'Sobrecarga', 'Protección térmica del motor.', '"The overload tripped on the conveyor."'],
    ['Lockout/Tagout', 'lók-aut tag-aut', 'Bloqueo y etiquetado', 'Procedimiento para dejar un equipo sin energía de forma segura.', '"Apply lockout/tagout before opening the panel."'],
    ['Punch list', 'panch list', 'Lista de pendientes', 'Lista de detalles por corregir antes de entregar.', '"We have twelve items on the punch list."'],
    ['As-built', 'as-bilt', 'Planos como construido', 'Planos actualizados con lo realmente instalado.', '"Mark the changes on the as-builts."'],
    ['RFI', 'ar-ef-ái', 'Solicitud de información', 'Pregunta formal al diseñador o GC.', '"Send an RFI about the conduit conflict."'],
    ['Change order', 'chéinch ór-der', 'Orden de cambio', 'Documento que aprueba cambios de alcance o costo.', '"Don\'t start extra work without a signed change order."'],
    ['Lift', 'lift', 'Plataforma elevadora', 'Equipo para trabajar en altura.', '"Get certified before using the scissor lift."'],
    ['Wire nut', 'uáir nat', 'Conector de torsión / capuchón', 'Conector que une conductores torcidos.', '"Use the right size wire nut for three #12s."'],
    ['Wire stripper', 'uáir strí-per', 'Pelacables', 'Herramienta para quitar el aislamiento.', '"Strip three quarters of an inch."'],
    ['Lineman pliers', 'láin-man plái-ers', 'Pinzas de electricista', 'Pinzas fuertes para cortar y torcer cable.', '"Cut the MC with lineman pliers."'],
    ['Tape measure', 'teip mé-sher', 'Cinta métrica', 'Herramienta para medir.', '"Measure twice, bend once."'],
    ['Bender', 'bén-der', 'Dobladora', 'Herramienta para doblar conduit.', '"Use the bender arrow for the stub."'],
    ['Stub-up', 'stab ap', 'Salida vertical', 'Tramo de conduit que sube desde el piso o losa.', '"The stub-up is 12 inches above the slab."'],
    ['Offset', 'óf-set', 'Desvío / bayoneta', 'Dos dobleces para librar un obstáculo.', '"Make an offset to clear the beam."'],
    ['Saddle', 'sá-dol', 'Silleta / curva de paso', 'Tres dobleces para pasar sobre un obstáculo.', '"Bend a three-point saddle over the pipe."'],
    ['Junction', 'yánk-shon', 'Empalme / unión', 'Punto donde se unen conductores.', '"Keep every junction accessible."']
  ];
  S.glossary = {
    label: '🌎 Glosario Bilingüe de Obra',
    mount: function (box) {
      var mode = 'search';
      function draw() {
        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px"><b>' + GLOSS.length + ' términos reales de obra en EE. UU.</b> con pronunciación sencilla y una frase real de trabajo.</p>'
          + '<input type="search" id="gl-q" class="sim-inp" placeholder="Buscar en inglés o español: knockout, guía, tierra...">'
          + '<div id="gl-list" style="display:flex;flex-direction:column;gap:7px;margin-top:10px"></div>';
        var inp = box.querySelector('#gl-q'), list = box.querySelector('#gl-list');
        function filter() {
          var q = (inp.value || '').trim().toLowerCase();
          var res = GLOSS.filter(function (g) { return !q || g.join(' ').toLowerCase().indexOf(q) !== -1; });
          list.innerHTML = res.map(function (g) {
            return '<div class="sim-out" style="margin-top:0;padding:10px 12px"><div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline;flex-wrap:wrap"><b style="font-size:15px;color:#0f172a">' + esc(g[0]) + '</b><span style="font-size:12px;color:#92400e;font-weight:800">🔊 ' + esc(g[1]) + '</span></div>'
              + '<div style="font-size:13.5px;color:#0f172a;font-weight:700;margin-top:2px">🇪🇸 ' + esc(g[2]) + '</div>'
              + '<div style="font-size:13px;color:#334155;margin-top:3px">' + esc(g[3]) + '</div>'
              + '<div style="font-size:12.8px;color:#1e293b;margin-top:5px;padding:6px 9px;border-left:3px solid #facc15;background:#fefce8">🇺🇸 ' + esc(g[4]) + '</div></div>';
          }).join('') || '<div class="sim-out">Sin resultados.</div>';
        }
        inp.addEventListener('input', filter); filter();
      }
      draw();
    }
  };

  /* ---------------------------------------------------------------
     COURSE 6 · Reto Diario NEC + Simulador por Capítulo + Áreas Débiles
     --------------------------------------------------------------- */
  var BANK_P = null;
  function loadBank() {
    if (!BANK_P) BANK_P = fetch('./cursos/data/nec-banco.json?v=14').then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
    return BANK_P;
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function dayStr(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function seeded(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  S.lic = S.lic || {};
  S.lic.reto = {
    label: '🔥 Reto Diario NEC + Áreas Débiles',
    mount: function (box) {
      box.innerHTML = '<div class="sim-out">Cargando banco de preguntas NEC…</div>';
      loadBank().then(function (bank) { start(bank); }).catch(function () { box.innerHTML = '<div class="sim-out">No se pudo cargar el banco de preguntas. Revisa tu conexión e intenta de nuevo.</div>'; });
      function start(bank) {
        var QS = bank.questions || bank;
        var chapters = [];
        QS.forEach(function (q) { if (chapters.indexOf(q.chapter) < 0) chapters.push(q.chapter); });
        var mode = 'menu';
        var quiz = null, timer = null;
        var stats = lsGet('eae_nec_stats_v13', {});
        var wrong = lsGet('eae_nec_wrong_v13', []);
        var daily = lsGet('eae_nec_daily_v13', { streak: 0, last: '', best: 0 });
        function stopT() { if (timer) { clearInterval(timer); timer = null; } }
        function record(q, ok) {
          var c = q.chapter;
          stats[c] = stats[c] || { ok: 0, n: 0 };
          stats[c].n++; if (ok) stats[c].ok++;
          var id = q.id;
          if (!ok && wrong.indexOf(id) < 0) wrong.push(id);
          if (ok) wrong = wrong.filter(function (x) { return x !== id; });
          lsSet('eae_nec_stats_v13', stats); lsSet('eae_nec_wrong_v13', wrong);
        }
        function begin(list, opts) {
          stopT();
          quiz = { list: list, i: 0, ok: 0, chosen: null, opts: opts || {}, left: (opts && opts.secs) || 0, done: false };
          mode = 'quiz';
          if (quiz.left) {
            timer = setInterval(function () {
              if (!document.body.contains(box)) { stopT(); return; }
              quiz.left--;
              var el = box.querySelector('#rd-time'); if (el) el.textContent = quiz.left + ' s';
              if (quiz.left <= 0) { stopT(); finish(); }
            }, 1000);
          }
          draw();
        }
        function finish() {
          stopT();
          quiz.done = true;
          if (quiz.opts.daily) {
            var t = dayStr();
            if (daily.last !== t) {
              var y = new Date(); y.setDate(y.getDate() - 1);
              daily.streak = daily.last === dayStr(y) ? (daily.streak || 0) + 1 : 1;
              daily.last = t;
            }
            daily.best = Math.max(daily.best || 0, quiz.ok);
            lsSet('eae_nec_daily_v13', daily);
          }
          draw();
        }
        function bars() {
          return chapters.map(function (c) {
            var s = stats[c] || { ok: 0, n: 0 };
            var pct = s.n ? Math.round(s.ok / s.n * 100) : 0;
            var col = !s.n ? '#cbd5e1' : pct >= 80 ? '#16a34a' : pct >= 60 ? '#facc15' : '#dc2626';
            return '<div style="margin:7px 0"><div style="display:flex;justify-content:space-between;gap:8px;font-size:12.5px;font-weight:800;color:#0f172a"><span>' + esc(c) + '</span><span>' + (s.n ? pct + '% (' + s.ok + '/' + s.n + ')' : 'Sin intentos') + '</span></div>'
              + '<div style="height:12px;border-radius:99px;background:#e2e8f0;overflow:hidden;margin-top:3px"><div style="height:100%;width:' + pct + '%;background:' + col + '"></div></div></div>';
          }).join('');
        }
        function draw() {
          if (mode === 'menu') {
            var doneToday = daily.last === dayStr();
            box.innerHTML = '<div class="sim-kpis"><div class="sim-kpi"><span>Banco NEC 2023/2026</span><strong>' + QS.length + ' preguntas</strong></div>'
              + '<div class="sim-kpi ' + (daily.streak ? 'ok' : '') + '"><span>Racha diaria</span><strong>🔥 ' + (daily.streak || 0) + ' día' + ((daily.streak || 0) === 1 ? '' : 's') + '</strong></div></div>'
              + '<div class="sim-spec"><h3>🔥 Reto Diario (3 preguntas · 60 s)</h3><div class="note">' + (doneToday ? 'Ya completaste el reto de hoy. Puedes repetirlo para practicar; la racha cuenta una vez por día.' : 'Responde 3 preguntas en 60 segundos. Completa el reto cada día para mantener tu racha.') + '</div></div>'
              + '<div class="sim-pills"><button type="button" class="sim-btn" id="rd-daily">🔥 ' + (doneToday ? 'Repetir Reto Diario' : 'Empezar Reto Diario') + '</button></div>'
              + '<div class="sim-spec"><h3>📚 Simulador por Capítulo</h3><div class="note">Practica con sets aleatorios del banco completo o filtra por capítulo NEC.</div></div>'
              + '<div class="sim-grid"><label class="sim-lbl">Capítulo<select id="rd-chap" class="sim-inp"><option value="">Todos los capítulos</option>' + chapters.map(function (c) { return '<option>' + esc(c) + '</option>'; }).join('') + '</select></label>'
              + '<label class="sim-lbl">Cantidad<select id="rd-n" class="sim-inp"><option value="10">10 preguntas</option><option value="20">20 preguntas</option></select></label></div>'
              + '<div class="sim-pills"><button type="button" class="sim-btn" id="rd-start">▶ Iniciar Simulador</button></div>'
              + '<div class="sim-spec"><h3>📊 Diagnóstico de Áreas Débiles</h3><div class="note">Precisión por capítulo NEC, guardada en este teléfono. Las barras rojas son tus áreas a reforzar.</div><div style="padding:8px 14px">' + bars() + '</div></div>'
              + '<div class="sim-pills"><button type="button" class="sim-btn-y" id="rd-wrong"' + (wrong.length ? '' : ' disabled') + '>🎯 Repasar solo mis fallos (' + wrong.length + ')</button></div>';
            box.querySelector('#rd-daily').addEventListener('click', function () {
              var seed = Number(dayStr().replace(/-/g, ''));
              var rnd = seeded(seed);
              var arr = QS.slice();
              for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
              begin(arr.slice(0, 3), { daily: true, secs: 60, title: 'Reto Diario NEC' });
            });
            box.querySelector('#rd-start').addEventListener('click', function () {
              var c = box.querySelector('#rd-chap').value, n = Number(box.querySelector('#rd-n').value);
              var pool = QS.filter(function (q) { return !c || q.chapter === c; });
              begin(shuffle(pool).slice(0, n), { title: c || 'Todos los capítulos' });
            });
            box.querySelector('#rd-wrong').addEventListener('click', function () {
              var pool = QS.filter(function (q) { return wrong.indexOf(q.id) >= 0; });
              if (pool.length) begin(shuffle(pool), { title: 'Repaso de mis fallos' });
            });
            return;
          }
          var q = quiz.list[quiz.i];
          if (quiz.done) {
            var pct = Math.round(quiz.ok / quiz.list.length * 100);
            box.innerHTML = '<div class="sim-kpis"><div class="sim-kpi ' + (pct >= 80 ? 'ok' : 'bad') + '"><span>' + esc(quiz.opts.title || 'Resultado') + '</span><strong>' + quiz.ok + ' / ' + quiz.list.length + ' · ' + pct + '%</strong></div>'
              + (quiz.opts.daily ? '<div class="sim-kpi ok"><span>Racha diaria</span><strong>🔥 ' + (daily.streak || 0) + '</strong></div>' : '') + '</div>'
              + '<div class="sim-out">' + (pct >= 80 ? '✅ ¡Buen trabajo! Nivel de aprobación.' : '📚 Sigue practicando: repasa las explicaciones y tus áreas débiles.') + (quiz.left <= 0 && quiz.opts.secs ? ' (Se terminó el tiempo.)' : '') + '</div>'
              + '<div class="sim-pills"><button type="button" class="sim-btn" id="rd-menu">‹ Volver al menú</button></div>';
            box.querySelector('#rd-menu').addEventListener('click', function () { mode = 'menu'; draw(); });
            return;
          }
          var answered = quiz.chosen != null;
          box.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;color:#64748b;margin-bottom:6px"><span>' + esc(quiz.opts.title || '') + ' · ' + (quiz.i + 1) + ' / ' + quiz.list.length + '</span>'
            + (quiz.opts.secs ? '<span id="rd-time" style="color:#b91c1c">⏱ ' + quiz.left + ' s</span>' : '<span>Aciertos: ' + quiz.ok + '</span>') + '</div>'
            + '<div style="font-size:15px;font-weight:800;color:#0f172a;margin-bottom:10px">' + esc(q.q) + '</div>'
            + '<div style="display:flex;flex-direction:column;gap:7px">' + q.opts.map(function (o, oi) {
              var stl = '';
              if (answered) { if (oi === q.ans) stl = 'background:#dcfce7;border-color:#16a34a'; else if (oi === quiz.chosen) stl = 'background:#fee2e2;border-color:#dc2626'; }
              return '<button type="button" class="sim-pill" style="border-radius:12px;text-align:left;padding:10px 12px;' + stl + '" data-rd-o="' + oi + '"' + (answered ? ' disabled' : '') + '>' + String.fromCharCode(65 + oi) + ') ' + esc(o) + '</button>';
            }).join('') + '</div>'
            + (answered ? '<div class="sim-out"><b>' + (quiz.chosen === q.ans ? '✅ Correcto. ' : '❌ Incorrecto. ') + '</b>' + esc(q.exp) + '<br><span style="font-size:12px;color:#64748b">' + esc(q.chapter) + ' · ' + esc(q.art) + '</span></div>'
              + '<button type="button" class="sim-btn" id="rd-next" style="margin-top:8px">' + (quiz.i < quiz.list.length - 1 ? 'Siguiente ›' : 'Ver resultado ›') + '</button>' : '');
          box.querySelectorAll('[data-rd-o]').forEach(function (b) {
            b.addEventListener('click', function () {
              quiz.chosen = Number(b.getAttribute('data-rd-o'));
              var ok = quiz.chosen === q.ans;
              if (ok) quiz.ok++;
              record(q, ok);
              draw();
            });
          });
          var nx = box.querySelector('#rd-next');
          if (nx) nx.addEventListener('click', function () { if (quiz.i < quiz.list.length - 1) { quiz.i++; quiz.chosen = null; draw(); } else finish(); });
        }
        draw();
      }
    }
  };
})();
