/* =====================================================================
   v14-pro — Descargables PDF EAE, Lecciones Especializadas 2026 (sin
   duplicados entre cursos) y 5 Simuladores Interactivos:
   C2 Takeoff 200A · C3 Takeoff 480V · C4 MOP UPS Bypass ·
   C5 Frases Inglés de Obra · C6 Calculadora Motores 430 & XFMR 450.
   100% Estándar EE. UU. (NEC 2023/2026, ANSI, NEMA, OSHA, NFPA 70E).
   ===================================================================== */
(function () {
  'use strict';
  var F = 'font-family="system-ui,sans-serif"';
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function courseKey(cfg) {
    var id = cfg && cfg.id;
    if (id === 'planos_res' || id === 'planos-residenciales') return 'c2';
    if (id === 'planos' || id === 'planos-industriales') return 'c3';
    if (id === 'datacenters') return 'c4';
    if (id === 'foreman') return 'c5';
    if (id === 'licencia_usa' || id === 'licencia-usa') return 'c6';
    return null;
  }

  var PDFS = {
    c2: { file: './cursos/descargas/EAE-Plano-Residencial-200A-EEUU.pdf', title: 'Plano Residencial 200A (E1.0 + Panel Schedule + Takeoff)', sub: '2 páginas · 120/240V 1Ø · Cálculo Art. 220 y alturas AFF' },
    c3: { file: './cursos/descargas/EAE-Plano-Comercial-Industrial-480V-EEUU.pdf', title: 'Plano Comercial / Industrial 480V (E-101 + Art. 500 & FA)', sub: '480Y/277V & 208Y/120V · Cuadro de motores y hoja Takeoff' },
    c4: { file: './cursos/descargas/EAE-Unifilar-Data-Center-12.47kV-480V-EEUU.pdf', title: 'Unifilar Data Center IA 12.47 kV → 480V + Checklist MOP', sub: 'Arquitectura 2N · Racks 136 kW · CDU · Bypass seguro de UPS' },
    c5: { file: './cursos/descargas/EAE-Kit-Plantillas-Foreman-EEUU.pdf', title: 'Kit Imprimible de 5 Plantillas Electrical Foreman EE. UU.', sub: '5 páginas · Look-Ahead, RFI/T&M, Takeoff, Toolbox Talk y LOTO 480V' },
    c6: { file: './cursos/descargas/EAE-Guia-Pestanas-NEC-Referencia-Rapida.pdf', title: 'Guía de Pestañas del Libro NEC + Referencia Rápida Open-Book', sub: 'Capítulos 1–9, tablas críticas y fórmulas PSI / ICC / NCBEEC' }
  };

  var LESSONS = {
    c2: [
      {
        k: '⚡ TECNOLOGÍA RESIDENCIAL 2026',
        title: 'Cargadores EV (Art. 625), Solar + Baterías (Art. 690/706) y Generadores',
        lead: 'Las viviendas modernas en EE. UU. ya no solo tienen luces y tomas: hoy el electricista residencial instala cargadores de autos eléctricos, paneles solares con baterías y respaldo con generador. Domina las reglas NEC clave que revisa todo inspector.',
        blocks: [
          { h: '1. Cargadores de Vehículos Eléctricos — EVSE (NEC Art. 625)', items: [
            '<b>Carga continua al 125% (NEC 625.41):</b> Un cargador de 40 A requiere circuito y breaker de <b>50 A</b> (40 × 1.25). Un cargador de 48 A requiere circuito fijo (hardwired) de <b>60 A</b> (48 × 1.25).',
            '<b>Circuito individual (625.40):</b> Cada salida EVSE debe ir en su propio circuito dedicado sin otras tomas.',
            '<b>NEMA 14-50 vs. Hardwired:</b> Si instalas receptáculo NEMA 14-50 en garage, <b>NEC 625.54 exige protección GFCI</b> (breaker 2P 50A GFCI) y receptáculo grado industrial para EV; en conexión fija (hardwired) a 60 A no se usa receptáculo y se evitan puntos calientes.'
          ] },
          { h: '2. Solar Fotovoltaico + Baterías ESS (NEC Art. 690, 705 y 706)', items: [
            '<b>Regla del 120% (NEC 705.12):</b> En un panel con barra de 200 A y main breaker de 200 A: 200 A × 120% = 240 A → máximo <b>40 A</b> para el breaker solar backfed colocado en el extremo opuesto al main breaker.',
            '<b>Rapid Shutdown (NEC 690.12):</b> Obligatorio en techos de edificios para bajar el voltaje del arreglo solar en 30 segundos y proteger a los bomberos.',
            '<b>Baterías ESS (NEC Art. 706):</b> Conductores al 125% (706.30) y medio de desconexión fácilmente accesible (706.15).'
          ] },
          { h: '3. Generadores Residenciales (NEC Art. 702)', items: [
            '<b>ATS vs. Interlock Kit:</b> Un Automatic Transfer Switch (ATS) transfiere solo al irse la luz; un <b>Interlock Kit</b> mecánico en el panel principal permite conectar un generador portátil (inlet 30A/50A) bloqueando físicamente el main breaker para impedir backfeed a la calle.',
            '<b>Neutro conmutado vs. no conmutado:</b> Si el transfer switch NO corta el neutro, el generador debe tener <b>neutro flotante</b> (sin puente N-G en el generador) para no crear un lazo ilegal neutro-tierra.'
          ] }
        ],
        scope: 'NEC 2023/2026 Art. 625, 690, 702, 705 y 706 · 120/240V 1Ø EE. UU.'
      },
      {
        k: '📏 GUÍA PRÁCTICA DE ROUGH-IN',
        title: 'Alturas Estándar AFF, Smoke/CO (NM-B 14/3) y Box Fill (NEC 314.16)',
        lead: 'Durante el rough-in (obra gris en madera) una buena altura de cajas y un cálculo correcto de Box Fill evitan reprobaciones del inspector antes de cerrar el drywall.',
        blocks: [
          { h: '1. Alturas Estándar AFF (Above Finished Floor)', items: [
            '<b>Tomas generales (Duplex):</b> 12" a 18" al centro (ADA mínimo 15").',
            '<b>Interruptores (S, S3, S4):</b> 48" al centro desde el piso terminado.',
            '<b>Encimera de cocina y lavabo de baño (GFCI):</b> 42" a 44" al centro (sobre el backsplash).',
            '<b>Panel principal 200A:</b> La palanca del breaker más alto nunca debe superar <b>6\'-7" (79")</b> (NEC 404.8(A)).'
          ] },
          { h: '2. Detectores de Humo y Monóxido (Smoke & CO Alarms)', items: [
            'Se alimentan en 120V (protegido AFCI en vivienda) e <b>interconectados entre sí con cable NM-B 14/3</b>: el hilo <b>rojo</b> es el cable de interconexión para que al sonar un detector suenen todos en la casa.',
            'Ubicación típica: uno dentro de cada dormitorio, uno fuera del área de dormitorios y al menos uno en cada nivel (incluyendo sótano).'
          ] },
          { h: '3. Cálculo Práctico de Box Fill (NEC Table 314.16(B))', items: [
            'Volumen por conductor: <b>14 AWG = 2.00 in³</b> · <b>12 AWG = 2.25 in³</b> · <b>10 AWG = 2.50 in³</b>.',
            'Regla rápida: cada hilo que entra = 1; cada dispositivo (yugo) = <b>2</b> del calibre mayor conectado; todas las tierras juntas (hasta 4) = <b>1</b> del mayor calibre de tierra; abrazaderas internas = <b>1</b>. Pigtails no cuentan.'
          ] }
        ],
        scope: 'NEC 314.16, 404.8(A), 210.52 y práctica residencial EE. UU. (pulgadas y pies).'
      }
    ],
    c3: [
      {
        k: '☣️ ÁREAS CLASIFICADAS / PELIGROSAS',
        title: 'Ubicaciones Peligrosas en Planos Industriales (NEC Art. 500–503)',
        lead: 'En plantas químicas, cabinas de pintura, gasolineras y silos de granos, una chispa común puede provocar una explosión. Aprende a leer las áreas clasificadas en planos industriales de EE. UU.',
        blocks: [
          { h: '1. Classes I, II y III (Qué material peligroso existe)', items: [
            '<b>Class I (Art. 501):</b> Gases o vapores inflamables (solventes, gasolina, hidrógeno, cabinas de pintura).',
            '<b>Class II (Art. 502):</b> Polvos combustibles en suspensión o capas (granos, azúcar, carbón, polvo de aluminio).',
            '<b>Class III (Art. 503):</b> Fibras o pelusas fácilmente inflamables (textiles, aserraderos).'
          ] },
          { h: '2. Division 1 vs. Division 2', items: [
            '<b>Division 1 (CL I DIV 1):</b> La atmósfera explosiva está presente durante la operación normal o mantenimiento frecuente.',
            '<b>Division 2 (CL I DIV 2):</b> La atmósfera peligrosa solo aparece en una falla anormal (fuga, ruptura de tubería o falla de ventilación).'
          ] },
          { h: '3. Canalización, Cajas XP y Sellos EYS en Obra', items: [
            'En <b>CL I DIV 1</b> se usa conduit metálico rígido roscado (<b>RMC</b> o <b>IMC</b>) con al menos 5 hilos completos acoplados y cajas a prueba de explosión (Explosionproof).',
            '<b>Sellos antiexplosión (EYS / EYD — NEC 501.15):</b> Deben instalarse a <b>máximo 18 pulgadas</b> del gabinete que produce chispas y en el límite entre área clasificada y no clasificada; el llenado máximo en el sello es <b>25%</b>.'
          ] }
        ],
        scope: 'NEC Art. 500, 501, 502 y 503 · Simbología ANSI/NEMA en planos EE. UU.'
      },
      {
        k: '🚨 ALARMA CONTRA INCENDIOS (HOJAS FA)',
        title: 'Lectura de Hojas FA y Diagrama Riser de Fire Alarm (NEC Art. 760)',
        lead: 'En proyectos comerciales e industriales de EE. UU., las hojas FA (Fire Alarm) tienen reglas estrictas de seguridad de vida (Life Safety) supervisadas por el Fire Marshal.',
        blocks: [
          { h: '1. Panel FACP y Circuito de Alimentación', items: [
            'El <b>FACP</b> (Fire Alarm Control Panel) lleva un <b>circuito dedicado 120V 20A</b> con breaker pintado/identificado en rojo y candado mecánico (breaker lock), sin GFCI ni AFCI que pueda dispararlo accidentalmente (NEC 760.41 / 760.121).'
          ] },
          { h: '2. SLC (Iniciación) vs. NAC (Notificación)', items: [
            '<b>SLC (Signaling Line Circuit):</b> Lazo de comunicación direccionable para detectores de humo (<b>SD</b>), detectores de ducto, estaciones manuales (<b>Pull Stations / F</b>) y módulos de monitoreo.',
            '<b>NAC (Notification Appliance Circuit):</b> Circuitos de potencia para bocinas y estrobos (<b>Horn/Strobes — HS</b>) y luces estroboscópicas de evacuación.'
          ] },
          { h: '3. Cable Rojo FPLR / FPLP y Separación de Potencia', items: [
            'Usa cable rojo listado <b>FPLR</b> (Riser / vertical) o <b>FPLP</b> (Plenum, sobre cielo raso con retorno de aire).',
            '<b>Separación obligatoria (NEC 760.136):</b> Los cables PLFA de alarma nunca comparten conduit ni caja con conductores de potencia 120V/277V/480V. Soportados de la estructura del edificio, jamás sobre las tejas.'
          ] }
        ],
        scope: 'NEC Art. 760 y NFPA 72 · Hojas FA y Riser Diagrams en EE. UU.'
      }
    ],
    c4: [
      {
        k: '🤖 DATA CENTERS DE IA 2026',
        title: 'Alta Densidad (60–136 kW/Rack) y Enfriamiento Líquido Direct-to-Chip',
        lead: 'Los data centers de Inteligencia Artificial en EE. UU. multiplicaron la densidad eléctrica por diez: de 8–10 kW por rack en servidores tradicionales a 60–136 kW por rack en clústeres de GPU.',
        blocks: [
          { h: '1. Racks de Alta Densidad (NVIDIA GB200 / GB300)', items: [
            'Un rack AI moderno consume entre <b>60 kW y 136 kW</b> continuos. Eso exige alimentación <b>415Y/240V</b> trifásica con doble ruta independiente <b>2N (Path A + Path B)</b> y múltiples whip/plug-in units de alta corriente por rack.',
            'El enfriamiento por aire solo ya no alcanza por encima de ~40 kW/rack: el calor se extrae directo de los chips.'
          ] },
          { h: '2. Direct-to-Chip Liquid Cooling, CDU y Leak Detection', items: [
            '<b>Direct-to-Chip:</b> Placas frías (cold plates) montadas sobre cada GPU llevan refrigerante mediante colectores (manifolds) dentro del rack.',
            '<b>CDU (Coolant Distribution Unit):</b> Intercambiador y bombas que controlan presión, caudal y temperatura del refrigerante; lleva alimentación eléctrica redundante y monitoreo BMS.',
            '<b>Leak Detection (Detección de fugas):</b> Cables sensores alrededor de cada CDU, tubería y bajo los racks disparan alarma inmediata al NOC y válvulas de corte antes de que el líquido alcance equipos energizados.'
          ] },
          { h: '3. Busways 800A / 1200A en Doble Ruta 2N', items: [
            'Sobre cada fila de racks se montan dos <b>Busways aéreos de 800 A o 1,200 A</b> (Bus A y Bus B) con <b>Tap-Off Boxes</b> enchufables para alimentar cada rack sin detener la fila.',
            'Practica el paso seguro de UPS a Maintenance Bypass en <b>Práctica › 🛡️ MOP: UPS a Maintenance Bypass</b>.'
          ] }
        ],
        scope: 'NEC Art. 645, ASHRAE Liquid Cooling Guidelines y Data Centers AI en EE. UU.'
      }
    ]
  };

  function cards(cfg) {
    var k = courseKey(cfg);
    if (!k) return '';
    var pdf = PDFS[k];
    var out = '';
    if (pdf) {
      out += '<div class="v14-dl-card"><div class="v14-dl-txt"><span class="v14-dl-k">📄 RECURSO DESCARGABLE · MARCA EAE</span><b>' + esc(pdf.title) + '</b><small>' + esc(pdf.sub) + '</small></div>'
        + '<a class="v14-dl-btn" href="' + esc(pdf.file) + '" download target="_blank" rel="noopener">📥 Descargar PDF (Marca EAE)</a></div>';
    }
    var list = LESSONS[k] || [];
    for (var i = 0; i < list.length; i++) {
      var L = list[i];
      out += '<details class="v12-card v14-lesson" data-v14-lesson="' + k + '-' + i + '"><summary><span class="v12-k">' + L.k + '</span><b>' + esc(L.title) + '</b></summary>'
        + '<p class="v13-bim-lead">' + L.lead + '</p>'
        + L.blocks.map(function (b) {
          return '<p class="v12-h">' + esc(b.h) + '</p><ul class="v12-ul">' + b.items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
        }).join('')
        + '<div class="v12-scope"><b>Estándar EE. UU.:</b> ' + esc(L.scope) + '</div></details>';
    }
    return out;
  }

  /* ==================== 1. C2 TALLER TAKEOFF RESIDENCIAL 200A ==================== */
  var c2Takeoff = {
    label: '📐 Taller Takeoff Residencial 200A',
    mount: function (box) {
      var ITEMS = [
        { id: 'gfci', lbl: 'Receptáculos GFCI 20A (Cocina, Baño, Laundry, Garage)', ans: 5, exp: 'Plano E1.0: 2 en Cocina (SAB1/SAB2) + 1 Baño + 1 Laundry + 1 Garage = 5 GFCI (NEC 210.8(A)).' },
        { id: 's3', lbl: 'Interruptores 3-Way (símbolo S3)', ans: 4, exp: '2 en Living/Hall + 2 en Bedroom 2 = 4 switches 3-Way (cable 14/3 para travelers).' },
        { id: 'c240', lbl: 'Circuitos dedicados 240V (incluye A/C y Water Heater)', ans: 5, exp: 'Range 50A + Dryer 30A + EVSE 50A + A/C 30A + Water Heater 30A = 5 circuitos 240V.' },
        { id: 'nm12', lbl: 'Rollos de NM-B 12/2 (250 ft c/u) para los 7 circuitos 20A', ans: 2, exp: '7 circuitos 20A (~450 ft con holgura 10%) → 2 rollos de 250 ft (500 ft).' },
        { id: 'nm14', lbl: 'Rollos de NM-B 14/2 (250 ft c/u) para 15A alumbrado/cuartos', ans: 2, exp: 'Master, Bedroom 2 y Living/Hall lighting → 2 rollos de 250 ft (500 ft).' }
      ];
      var svg = '<svg class="hs-svg" viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg">'
        + '<rect width="600" height="250" fill="#0b162c"/>'
        + '<text x="300" y="20" text-anchor="middle" fill="#facc15" font-size="11" font-weight="800" ' + F + '>PLANO RESIDENCIAL E1.0 · SERVICIO 200A 120/240V (1,850 SQ FT)</text>'
        + '<rect x="20" y="32" width="380" height="200" fill="#10203a" stroke="#e2e8f0" stroke-width="2"/>'
        + '<line x1="150" y1="32" x2="150" y2="232" stroke="#64748b"/><line x1="275" y1="32" x2="275" y2="232" stroke="#64748b"/><line x1="20" y1="132" x2="400" y2="132" stroke="#64748b"/>'
        + '<text x="85" y="50" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" ' + F + '>COCINA</text>'
        + '<text x="212" y="50" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" ' + F + '>LIVING / HALL</text>'
        + '<text x="337" y="50" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" ' + F + '>GARAGE</text>'
        + '<text x="85" y="150" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" ' + F + '>MASTER (14/2)</text>'
        + '<text x="212" y="150" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" ' + F + '>BAÑO / LAUNDRY</text>'
        + '<text x="337" y="150" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" ' + F + '>BED 2 (14/2)</text>'
        + '<circle cx="48" cy="78" r="6" fill="#22c55e"/><text x="48" y="96" text-anchor="middle" fill="#86efac" font-size="8" ' + F + '>GFCI 1</text>'
        + '<circle cx="92" cy="78" r="6" fill="#22c55e"/><text x="92" y="96" text-anchor="middle" fill="#86efac" font-size="8" ' + F + '>GFCI 2</text>'
        + '<rect x="112" y="70" width="32" height="16" fill="#ef4444"/><text x="128" y="81" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="800" ' + F + '>RNG</text>'
        + '<text x="172" y="114" fill="#facc15" font-size="11" font-weight="900" ' + F + '>S3</text><text x="248" y="76" fill="#facc15" font-size="11" font-weight="900" ' + F + '>S3</text>'
        + '<rect x="290" y="70" width="44" height="18" fill="#2563eb"/><text x="312" y="82" text-anchor="middle" fill="#fff" font-size="8" font-weight="800" ' + F + '>EV 50A</text>'
        + '<circle cx="366" cy="96" r="6" fill="#22c55e"/><text x="366" y="114" text-anchor="middle" fill="#86efac" font-size="8" ' + F + '>GFCI 3</text>'
        + '<circle cx="176" cy="184" r="6" fill="#22c55e"/><text x="176" y="202" text-anchor="middle" fill="#86efac" font-size="8" ' + F + '>GFCI 4</text>'
        + '<circle cx="248" cy="184" r="6" fill="#22c55e"/><text x="248" y="202" text-anchor="middle" fill="#86efac" font-size="8" ' + F + '>GFCI 5</text>'
        + '<rect x="196" y="208" width="48" height="16" fill="#ef4444"/><text x="220" y="219" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="800" ' + F + '>DRYER</text>'
        + '<text x="292" y="212" fill="#facc15" font-size="11" font-weight="900" ' + F + '>S3</text><text x="368" y="212" fill="#facc15" font-size="11" font-weight="900" ' + F + '>S3</text>'
        + '<rect x="414" y="32" width="168" height="200" rx="6" fill="#10203a" stroke="#facc15"/>'
        + '<text x="498" y="54" text-anchor="middle" fill="#facc15" font-size="9.5" font-weight="800" ' + F + '>NOTAS DEL PLANO E1.0</text>'
        + '<text x="424" y="76" fill="#e2e8f0" font-size="8.5" ' + F + '>• 7 circuitos 20A (12/2)</text>'
        + '<text x="424" y="94" fill="#e2e8f0" font-size="8.5" ' + F + '>  ≈ 450 ft (rollos 250 ft)</text>'
        + '<text x="424" y="114" fill="#e2e8f0" font-size="8.5" ' + F + '>• 3 circuitos 15A (14/2)</text>'
        + '<text x="424" y="132" fill="#e2e8f0" font-size="8.5" ' + F + '>  ≈ 440 ft (rollos 250 ft)</text>'
        + '<text x="424" y="156" fill="#fca5a5" font-size="8.5" font-weight="700" ' + F + '>• Exterior (240V):</text>'
        + '<text x="424" y="174" fill="#cbd5e1" font-size="8.5" ' + F + '>  A/C Condenser 30A</text>'
        + '<text x="424" y="192" fill="#cbd5e1" font-size="8.5" ' + F + '>  Water Heater 30A</text>'
        + '<text x="424" y="218" fill="#86efac" font-size="8" ' + F + '>PDF completo arriba ↑</text></svg>';

      box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Inspecciona el plano residencial 200A (E1.0), ingresa tu conteo de Takeoff y pulsa <b>Evaluar Takeoff</b>.</p>'
        + svg
        + '<div class="v14-tk-form">' + ITEMS.map(function (it) {
          return '<label class="v14-tk-row"><span>' + esc(it.lbl) + '</span><input type="number" min="0" max="99" inputmode="numeric" id="tk2-' + it.id + '" placeholder="0"></label>';
        }).join('') + '</div>'
        + '<div class="sim-pills"><button type="button" class="sim-btn" id="tk2Eval">✅ Evaluar Takeoff</button>'
        + '<button type="button" class="sim-pill" id="tk2Sol">💡 Ver respuestas</button>'
        + '<button type="button" class="sim-pill" id="tk2Clr">↺ Limpiar</button></div>'
        + '<div id="tk2Out"></div>';

      function grade() {
        var ok = 0;
        var rows = ITEMS.map(function (it) {
          var v = Number(box.querySelector('#tk2-' + it.id).value);
          var good = v === it.ans;
          if (good) ok++;
          return '<div class="v14-tk-res ' + (good ? 'ok' : 'bad') + '"><b>' + (good ? '✅' : '❌') + ' ' + esc(it.lbl) + '</b><div>Tu conteo: <b>' + (isNaN(v) ? '—' : v) + '</b> · Correcto: <b>' + it.ans + '</b></div><small>' + esc(it.exp) + '</small></div>';
        }).join('');
        box.querySelector('#tk2Out').innerHTML = '<div class="sim-kpis"><div class="sim-kpi ' + (ok === ITEMS.length ? 'ok' : '') + '"><span>Resultado Takeoff</span><strong>' + ok + ' / ' + ITEMS.length + ' aciertos</strong></div><div class="sim-kpi"><span>Nivel</span><strong>' + (ok === ITEMS.length ? '🏆 Listo para pedir material' : '📋 Revisa las notas del plano') + '</strong></div></div>' + rows;
      }
      box.querySelector('#tk2Eval').addEventListener('click', grade);
      box.querySelector('#tk2Sol').addEventListener('click', function () {
        ITEMS.forEach(function (it) { box.querySelector('#tk2-' + it.id).value = it.ans; });
        grade();
      });
      box.querySelector('#tk2Clr').addEventListener('click', function () {
        ITEMS.forEach(function (it) { box.querySelector('#tk2-' + it.id).value = ''; });
        box.querySelector('#tk2Out').innerHTML = '';
      });
    }
  };

  /* ==================== 2. C3 TALLER TAKEOFF INDUSTRIAL 480V ==================== */
  var c3Takeoff = {
    label: '📐 Taller Takeoff Industrial 480V',
    mount: function (box) {
      var ITEMS = [
        { id: 'disc', lbl: 'Disconnects 480V 3Ø (M-1, M-2, RTU-1 y Motor XP)', ans: 4, exp: 'M-1 (60A 3R), M-2 (30A 3R), RTU-1 (60A 3R) y XP-1 (30A CL I DIV 2) = 4 disconnects.' },
        { id: 'emt', lbl: 'Corridas de EMT 1" 480V en Production Floor', ans: 3, exp: '3 corridas EMT 1" desde MSB-1 hacia M-1, M-2 y RTU-1 (XP-1 usa RMC roscado).' },
        { id: 'xfmr', lbl: 'Alimentador de Transformador 75 kVA (480V → 208Y/120V)', ans: 1, exp: '1 conjunto: MSB-1 → XFMR T-1 (75 kVA) → Panel LP-1 225A en EMT 2".' },
        { id: 'fa', lbl: 'Dispositivos Fire Alarm (SD, Horn/Strobe y Pull Station)', ans: 5, exp: '2 Smoke Detectors (SD) + 2 Horn/Strobes (HS) + 1 Pull Station (F) = 5 dispositivos (NEC Art. 760).' },
        { id: 'eys', lbl: 'Sellos antiexplosión EYS (CL I DIV 2 · NEC 501.15)', ans: 2, exp: '1 sello EYS a ≤18" del disconnect/motor XP + 1 sello en el límite del área clasificada = 2 sellos.' }
      ];
      var svg = '<svg class="hs-svg" viewBox="0 0 600 245" xmlns="http://www.w3.org/2000/svg">'
        + '<rect width="600" height="245" fill="#0b162c"/>'
        + '<text x="300" y="20" text-anchor="middle" fill="#facc15" font-size="10.5" font-weight="800" ' + F + '>PLANO INDUSTRIAL E-101 · 480Y/277V · MOTORES, CL I DIV 2 Y FIRE ALARM</text>'
        + '<rect x="18" y="32" width="160" height="196" fill="#10203a" stroke="#e2e8f0" stroke-width="2"/>'
        + '<text x="98" y="49" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" ' + F + '>ELECTRICAL ROOM</text>'
        + '<rect x="30" y="58" width="136" height="34" fill="#1e293b" stroke="#facc15"/><text x="98" y="79" text-anchor="middle" fill="#facc15" font-size="8.5" font-weight="800" ' + F + '>MSB-1 800A 480V</text>'
        + '<rect x="30" y="104" width="64" height="34" fill="#312e81" stroke="#a5b4fc"/><text x="62" y="124" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="800" ' + F + '>XFMR 75k</text>'
        + '<rect x="102" y="104" width="64" height="34" fill="#1e293b" stroke="#94a3b8"/><text x="134" y="124" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="800" ' + F + '>LP-1 225A</text>'
        + '<rect x="30" y="152" width="136" height="34" fill="#7f1d1d" stroke="#fca5a5"/><text x="98" y="172" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="800" ' + F + '>FACP (ART. 760)</text>'
        + '<rect x="178" y="32" width="404" height="196" fill="#0d1b33" stroke="#e2e8f0" stroke-width="2"/>'
        + '<text x="380" y="49" text-anchor="middle" fill="#7dd3fc" font-size="9" font-weight="800" ' + F + '>PRODUCTION FLOOR (3 CORRIDAS EMT 1" 480V)</text>'
        + '<rect x="200" y="60" width="104" height="38" rx="4" fill="#14532d" stroke="#4ade80"/><text x="252" y="77" text-anchor="middle" fill="#fff" font-size="8" font-weight="800" ' + F + '>M-1 25HP</text><text x="252" y="90" text-anchor="middle" fill="#bbf7d0" font-size="7" ' + F + '>Disc 60A 3R</text>'
        + '<rect x="326" y="60" width="104" height="38" rx="4" fill="#14532d" stroke="#4ade80"/><text x="378" y="77" text-anchor="middle" fill="#fff" font-size="8" font-weight="800" ' + F + '>M-2 15HP</text><text x="378" y="90" text-anchor="middle" fill="#bbf7d0" font-size="7" ' + F + '>Disc 30A 3R</text>'
        + '<rect x="452" y="60" width="108" height="38" rx="4" fill="#14532d" stroke="#4ade80"/><text x="506" y="77" text-anchor="middle" fill="#fff" font-size="8" font-weight="800" ' + F + '>RTU-1 HVAC</text><text x="506" y="90" text-anchor="middle" fill="#bbf7d0" font-size="7" ' + F + '>Disc 60A 3R</text>'
        + '<rect x="200" y="114" width="196" height="100" fill="rgba(239,68,68,.12)" stroke="#f87171" stroke-dasharray="5 3"/>'
        + '<text x="298" y="132" text-anchor="middle" fill="#fca5a5" font-size="8.5" font-weight="800" ' + F + '>CL I, DIV 2 (ART. 501)</text>'
        + '<text x="298" y="154" text-anchor="middle" fill="#fed7aa" font-size="8" ' + F + '>Motor XP 10HP + Disc 30A XP</text>'
        + '<text x="298" y="176" text-anchor="middle" fill="#fde047" font-size="8" font-weight="700" ' + F + '>RMC 3/4" + 2 Sellos EYS (≤18")</text>'
        + '<circle cx="440" cy="144" r="9" fill="#dc2626"/><text x="440" y="147" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="900" ' + F + '>SD</text>'
        + '<circle cx="520" cy="144" r="9" fill="#dc2626"/><text x="520" y="147" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="900" ' + F + '>SD</text>'
        + '<rect x="432" y="170" width="18" height="16" fill="#dc2626"/><text x="441" y="181" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="900" ' + F + '>HS</text>'
        + '<rect x="512" y="170" width="18" height="16" fill="#dc2626"/><text x="521" y="181" text-anchor="middle" fill="#fff" font-size="7.5" font-weight="900" ' + F + '>HS</text>'
        + '<polygon points="480,192 490,208 470,208" fill="#dc2626"/><text x="480" y="220" text-anchor="middle" fill="#fca5a5" font-size="7.5" ' + F + '>PULL (F)</text></svg>';

      box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Cuenta los equipos 480V, corridas EMT, transformador, Fire Alarm y sellos EYS del plano E-101.</p>'
        + svg
        + '<div class="v14-tk-form">' + ITEMS.map(function (it) {
          return '<label class="v14-tk-row"><span>' + esc(it.lbl) + '</span><input type="number" min="0" max="99" inputmode="numeric" id="tk3-' + it.id + '" placeholder="0"></label>';
        }).join('') + '</div>'
        + '<div class="sim-pills"><button type="button" class="sim-btn" id="tk3Eval">✅ Evaluar Takeoff</button>'
        + '<button type="button" class="sim-pill" id="tk3Sol">💡 Ver respuestas</button>'
        + '<button type="button" class="sim-pill" id="tk3Clr">↺ Limpiar</button></div>'
        + '<div id="tk3Out"></div>';

      function grade() {
        var ok = 0;
        var rows = ITEMS.map(function (it) {
          var v = Number(box.querySelector('#tk3-' + it.id).value);
          var good = v === it.ans;
          if (good) ok++;
          return '<div class="v14-tk-res ' + (good ? 'ok' : 'bad') + '"><b>' + (good ? '✅' : '❌') + ' ' + esc(it.lbl) + '</b><div>Tu conteo: <b>' + (isNaN(v) ? '—' : v) + '</b> · Correcto: <b>' + it.ans + '</b></div><small>' + esc(it.exp) + '</small></div>';
        }).join('');
        box.querySelector('#tk3Out').innerHTML = '<div class="sim-kpis"><div class="sim-kpi ' + (ok === ITEMS.length ? 'ok' : '') + '"><span>Resultado Takeoff</span><strong>' + ok + ' / ' + ITEMS.length + ' aciertos</strong></div><div class="sim-kpi"><span>Estado</span><strong>' + (ok === ITEMS.length ? '🏆 Takeoff industrial perfecto' : '📋 Revisa cada partida') + '</strong></div></div>' + rows;
      }
      box.querySelector('#tk3Eval').addEventListener('click', grade);
      box.querySelector('#tk3Sol').addEventListener('click', function () {
        ITEMS.forEach(function (it) { box.querySelector('#tk3-' + it.id).value = it.ans; });
        grade();
      });
      box.querySelector('#tk3Clr').addEventListener('click', function () {
        ITEMS.forEach(function (it) { box.querySelector('#tk3-' + it.id).value = ''; });
        box.querySelector('#tk3Out').innerHTML = '';
      });
    }
  };

  /* ==================== 3. C4 PRÁCTICA GUIADA MOP: UPS A MAINTENANCE BYPASS ==================== */
  var c4Mop = {
    label: '🛡️ MOP: UPS a Maintenance Bypass',
    mount: function (box) {
      var STEPS = [
        { id: 'chk', btn: '1. Verificar Path B saludable y sincronismo = 0°', whyWrong: 'Siempre debes verificar primero redundancia en Path B y sincronismo antes de operar el UPS-A.' },
        { id: 'sb', btn: '2. Pasar UPS-A a Static Bypass (HMI)', whyWrong: 'Si cierras el MBB sin pasar a Static Bypass primero, provocas un cortocircuito fuera de fase.' },
        { id: 'mbb', btn: '3. CERRAR Maintenance Bypass Breaker (MBB)', whyWrong: 'Debes cerrar el MBB ANTES de abrir el UOB; de lo contrario desconectas y apagas los racks IT.' },
        { id: 'uob', btn: '4. ABRIR UPS Output Breaker (UOB)', whyWrong: 'Aísla la salida del módulo UPS solo después de confirmar que el MBB ya lleva la carga.' },
        { id: 'uib', btn: '5. ABRIR UPS Input (UIB) + Battery Breaker (BB) + LOTO', whyWrong: 'El UIB y BB se abren al final para dejar el módulo UPS-A 100% desenergizado y aplicar LOTO + Live-Dead-Live.' }
      ];
      // Shuffle display order deterministically so the user actually thinks
      var ORDER = [2, 0, 4, 1, 3];
      var step = 0;
      var msg = null;
      var err = false;

      function draw() {
        var onSB = step >= 2;
        var mbbClosed = step >= 3;
        var uobOpen = step >= 4;
        var uibOpen = step >= 5;
        var svg = '<svg class="hs-svg" viewBox="0 0 600 210" xmlns="http://www.w3.org/2000/svg">'
          + '<rect width="600" height="210" fill="#0b162c"/>'
          + '<text x="300" y="20" text-anchor="middle" fill="#facc15" font-size="11" font-weight="800" ' + F + '>UNIFILAR MOP · UPS-A 2 MW → MAINTENANCE BYPASS (480V)</text>'
          // Main path
          + '<line x1="30" y1="120" x2="110" y2="120" stroke="#facc15" stroke-width="3"/>'
          + '<text x="58" y="108" text-anchor="middle" fill="#cbd5e1" font-size="8.5" ' + F + '>480V IN</text>'
          // MBB upper bypass branch
          + '<path d="M85 120 V56 H515 V120" fill="none" stroke="' + (mbbClosed ? '#22c55e' : '#475569') + '" stroke-width="3"/>'
          + '<rect x="255" y="40" width="90" height="32" rx="5" fill="' + (mbbClosed ? '#14532d' : '#1e293b') + '" stroke="' + (mbbClosed ? '#4ade80' : '#94a3b8') + '" stroke-width="2"/>'
          + '<text x="300" y="59" text-anchor="middle" fill="#fff" font-size="9" font-weight="800" ' + F + '>MBB: ' + (mbbClosed ? 'CLOSED' : 'OPEN') + '</text>'
          // UIB
          + '<rect x="110" y="102" width="76" height="36" rx="5" fill="' + (uibOpen ? '#1e293b' : '#14532d') + '" stroke="' + (uibOpen ? '#94a3b8' : '#4ade80') + '" stroke-width="2"/>'
          + '<text x="148" y="124" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="800" ' + F + '>UIB: ' + (uibOpen ? 'OPEN' : 'CLOSED') + '</text>'
          + '<line x1="186" y1="120" x2="224" y2="120" stroke="' + (uibOpen ? '#475569' : '#facc15') + '" stroke-width="3"/>'
          // UPS Module
          + '<rect x="224" y="92" width="152" height="56" rx="6" fill="' + (uibOpen ? '#0f172a' : (onSB ? '#1e3a8a' : '#132645')) + '" stroke="' + (uibOpen ? '#64748b' : '#38bdf8') + '" stroke-width="2"/>'
          + '<text x="300" y="114" text-anchor="middle" fill="#facc15" font-size="9.5" font-weight="800" ' + F + '>UPS-A 2 MW</text>'
          + '<text x="300" y="131" text-anchor="middle" fill="#e2e8f0" font-size="8" ' + F + '>' + (uibOpen ? 'DESENERGIZADO · LOTO OK' : (onSB ? 'ON STATIC BYPASS' : 'ONLINE INVERTER')) + '</text>'
          // UOB
          + '<line x1="376" y1="120" x2="414" y2="120" stroke="' + (uobOpen ? '#475569' : '#facc15') + '" stroke-width="3"/>'
          + '<rect x="414" y="102" width="76" height="36" rx="5" fill="' + (uobOpen ? '#1e293b' : '#14532d') + '" stroke="' + (uobOpen ? '#94a3b8' : '#4ade80') + '" stroke-width="2"/>'
          + '<text x="452" y="124" text-anchor="middle" fill="#fff" font-size="8.5" font-weight="800" ' + F + '>UOB: ' + (uobOpen ? 'OPEN' : 'CLOSED') + '</text>'
          // Output to Critical IT Load
          + '<line x1="490" y1="120" x2="575" y2="120" stroke="#22c55e" stroke-width="3.5"/>'
          + '<rect x="524" y="148" width="66" height="44" rx="5" fill="#14532d" stroke="#4ade80"/>'
          + '<text x="557" y="168" text-anchor="middle" fill="#fff" font-size="8" font-weight="800" ' + F + '>CARGA IT</text>'
          + '<text x="557" y="182" text-anchor="middle" fill="#86efac" font-size="7.5" ' + F + '>100% VIVA</text>'
          + '<line x1="557" y1="120" x2="557" y2="148" stroke="#22c55e" stroke-width="2.5"/>'
          + '<text x="300" y="188" text-anchor="middle" fill="#93c5fd" font-size="8.5" ' + F + '>Paso actual: ' + step + ' / 5 · Ejecuta en el orden exacto del MOP</text></svg>';

        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">Ejecuta la secuencia exacta del <b>MOP (Method of Procedure)</b> para pasar el UPS-A a Maintenance Bypass sin interrumpir los racks de IA.</p>'
          + '<div class="sim-kpis"><div class="sim-kpi ' + (step === 5 ? 'ok' : '') + '"><span>Avance del MOP</span><strong>' + step + ' / 5 pasos</strong></div>'
          + '<div class="sim-kpi"><span>Carga Crítica IT</span><strong>' + (err ? '⚠️ ALERTA BLOQUEADA' : (step === 5 ? '✅ 100% Viva por MBB' : '🟢 Energizada')) + '</strong></div></div>'
          + svg
          + '<div class="v14-mop-list">' + ORDER.map(function (idx) {
            var st = STEPS[idx];
            var done = idx < step;
            return '<button type="button" class="v14-mop-btn ' + (done ? 'done' : '') + '" data-mop="' + idx + '" ' + (done ? 'disabled' : '') + '>' + (done ? '✅ ' : '⚡ ') + esc(st.btn.replace(/^\d+\.\s*/, '')) + '</button>';
          }).join('') + '</div>'
          + '<div class="sim-pills"><button type="button" class="sim-pill" id="mopReset">↺ Reiniciar MOP</button></div>'
          + (msg ? '<div class="sim-out" style="background:' + (err ? '#fee2e2;color:#7f1d1d' : '#dcfce7;color:#14532d') + '">' + msg + '</div>' : '');

        box.querySelectorAll('[data-mop]').forEach(function (b) {
          b.addEventListener('click', function () {
            var idx = Number(b.getAttribute('data-mop'));
            if (idx === step) {
              step++;
              err = false;
              msg = step === 5
                ? '🏆 <b>¡MOP completado sin incidentes!</b> El UPS-A está aislado para mantenimiento y la carga IT siguió 100% energizada por el Maintenance Bypass Breaker (MBB).'
                : '✅ <b>Paso ' + step + ' correcto:</b> ' + esc(STEPS[idx].btn.replace(/^\d+\.\s*/, '')) + '. Selecciona el siguiente paso.';
            } else {
              err = true;
              msg = '🚨 <b>SECUENCIA INCORRECTA (Bloqueada por seguridad):</b> ' + esc(STEPS[step].whyWrong);
            }
            draw();
          });
        });
        box.querySelector('#mopReset').addEventListener('click', function () { step = 0; msg = null; err = false; draw(); });
      }
      draw();
    }
  };

  /* ==================== 4. C5 FRASES CLAVE EN INGLÉS DE OBRA (ES ↔ EN) ==================== */
  var PHRASES = {
    gc: [
      ['¿Esta área ya está liberada para empezar el rough-in?', 'Is this area cleared for us to start electrical rough-in?', 'is dis é-ria clird for os tu start...'],
      ['Necesitamos que HVAC mueva ese ducto; choca con nuestro cable tray.', 'We need HVAC to relocate that duct; it clashes with our cable tray.', 'ui nid eich-vi-ei-si tu ri-lo-kéit dat doct...'],
      ['El plano que tengo es Rev 2; ¿ya salió Rev 3 en Procore?', 'The sheet I have is Rev 2; is Rev 3 posted on Procore?', 'da shit ai jav is rev tu...'],
      ['Este cambio está fuera del contrato; necesito un ticket T&M firmado.', 'This change is out of scope; I need a signed T&M ticket before we proceed.', 'dis cheinch is aut of escóup; ai nid a saind ti-an-em tí-ket...'],
      ['La entrega del switchgear llega el jueves a las 7 AM; necesitamos el dock libre.', 'The switchgear delivery arrives Thursday at 7 AM; we need the loading dock clear.', 'da suich-guir di-lí-ve-ri a-ráivs zérs-dei...'],
      ['Necesitamos un scissor lift de 19 pies para los alimentadores de nivel 2.', 'We need a 19-foot scissor lift for the Level 2 overhead feeders.', 'ui nid a nain-tin fut sí-sor lift...'],
      ['Aquí está nuestro 3-Week Look-Ahead actualizado para la reunión.', 'Here is our updated 3-Week Look-Ahead for the coordination meeting.', 'jir is áur op-déi-ted zri-uík luk-a-jed...'],
      ['Tenemos un problema de seguridad: falta barandal en el borde.', 'We have a safety hazard: the guardrail is missing at the leading edge.', 'ui jav a séif-ti já-zard: da gard-réil is mí-sing...'],
      ['Vamos a desenergizar Panel LP-2 mañana a las 6 AM con LOTO.', 'We are shutting down Panel LP-2 tomorrow at 6 AM under LOTO.', 'ui ar shá-ting daun pá-nel el-pi tu...'],
      ['Cerramos los 8 puntos del Punch List con fotos en Procore.', 'We closed all 8 Punch List items with photos uploaded to Procore.', 'ui clóusd ol eit ponch list ái-tems...']
    ],
    ahj: [
      ['Buenos días inspector, estamos listos para la inspección de rough-in.', 'Good morning Inspector, we are ready for the electrical rough-in inspection.', 'gud mór-ning in-spéc-tor, ui ar ré-di...'],
      ['Aquí están los planos sellados y el permiso de obra.', 'Here are the stamped permit drawings and the jobsite permit card.', 'jir ar da estampt pér-mit dró-ings...'],
      ['En este subpanel el neutro y la tierra están completamente separados.', 'In this subpanel, the neutral and ground bars are completely isolated.', 'in dis sob-pá-nel, da niú-tral and graund bars ar áiso-léi-ted.'],
      ['Todas las tomas a menos de 6 pies del fregadero tienen protección GFCI.', 'All receptacles within 6 feet of the sink are GFCI protected.', 'ol ri-sép-ta-cols ui-dín six fit of da sink ar yi-ef-si-ái...'],
      ['El espacio de trabajo frente al panel tiene 36 pulgadas libres de profundidad.', 'The working space in front of the panel has 36 inches of clear depth.', 'da uór-king espéis jas zér-ti-six ín-ches...'],
      ['Instalamos dos varillas de tierra de 8 pies separadas más de 6 pies.', 'We drove two 8-foot ground rods spaced more than 6 feet apart.', 'ui dróuv tu eit-fut graund rods...'],
      ['Los cables de Fire Alarm van en su propia canalización separados de potencia.', 'The Fire Alarm cables are in their own raceway, separated from power.', 'da fáir a-larm kéi-bols ar sé-pa-rei-ted from pá-uer.'],
      ['¿Puede indicarnos el artículo del NEC para corregir este punto hoy mismo?', 'Could you give us the NEC article so we can correct this item today?', 'cud yu guiv os da en-i-si ár-ti-col...'],
      ['El disconnect del motor está a la vista y bloqueable en posición abierta.', 'The motor disconnect is within sight and lockable in the open position.', 'da mó-tor dis-co-néct is ui-dín sait and ló-ka-bol.'],
      ['Ya corregimos la observación; ¿podemos agendar la reinspección?', 'We fixed the correction notice; can we schedule the re-inspection?', 'ui fixt da co-réc-shon nó-tis...']
    ],
    supply: [
      ['Necesito 500 pies de EMT de 3/4 con 20 conectores de compresión.', 'I need 500 feet of 3/4-inch EMT with 20 compression connectors.', 'ai nid faiv ján-dred fit of zri-cuór-ters i-em-ti...'],
      ['Dame un carrete de THHN #12 trenzado en negro, rojo, azul, blanco y verde.', 'Give me a spool of #12 stranded THHN in black, red, blue, white, and green.', 'guiv mi a espúl of nám-ber tuélv estrán-ded...'],
      ['¿Tienen en stock breakers 20A 1-polo Dual Function AFCI/GFCI Square D QO?', 'Do you have Square D QO 20-amp 1-pole Dual Function breakers in stock?', 'du yu jav escuér di kiu-ou tuén-ti amp...'],
      ['Necesito 30 cajas 4-square profundas con mud rings de 5/8 single-gang.', 'I need 30 deep 4-square boxes with 5/8-inch single-gang mud rings.', 'ai nid zér-ti dip for-escuér bóc-ses...'],
      ['Ponlo en la orden de compra (PO) número 4821 para Will Call.', 'Put it on PO number 4821 for Will Call pickup.', 'put it on pi-ou nám-ber... for uil col pí-cop.'],
      ['Necesito 2 rollos de cable MC 12/2 de 250 pies y conectores anti-short.', 'I need two 250-foot coils of 12/2 MC cable with anti-short bushings.', 'ai nid tu coils of tuélv-tu em-si kéi-bol...'],
      ['¿Cuándo llega el backorder del panel de 400 amperios 480V?', 'What is the ETA on the backordered 400-amp 480-volt panelboard?', 'uat is da i-ti-éi on da bac-ór-derd...'],
      ['Necesito dos desconectadores 60A 3-polos NEMA 3R heavy duty fusibles.', 'I need two 60-amp 3-pole NEMA 3R heavy-duty fusible disconnects.', 'ai nid tu síx-ti amp ní-ma zri-ar...'],
      ['Dame 10 tiras de Unistrut 1-5/8 ranurado, tuercas de resorte y varilla 3/8.', 'Give me 10 sticks of slotted 1-5/8 Unistrut, spring nuts, and 3/8 all-thread.', 'guiv mi ten estics of yú-ni-strot and ol-zred.'],
      ['Necesito un kit de sellos EYS de 3/4 con fibra y compuesto sellador.', 'I need a 3/4-inch EYS seal-off fitting with fiber and sealing compound.', 'ai nid a zri-cuór-ter i-uai-es sil-of fí-ting.']
    ],
    pm: [
      ['Envié el RFI-027 con fotos y medidas en Procore; detiene el trabajo en Nivel 2.', 'I submitted RFI-027 with photos on Procore; it is holding up Level 2.', 'ai sob-mí-ted ar-ef-ái... it is jól-ding op lé-vel tu.'],
      ['El submittal del transformador T-1 regresó "Revise and Resubmit".', 'The submittal for Transformer T-1 came back "Revise and Resubmit".', 'da sob-mí-tal keim bac ri-váis and ri-sob-mít.'],
      ['Esta semana completamos el 85% del overhead rough-in bajo presupuesto.', 'This week we finished 85% of the overhead rough-in under budget.', 'dis uík ui fí-nishd éi-ti-faiv per-sént ónder bó-yet.'],
      ['Necesitamos 2 electricistas adicionales por 2 semanas para cumplir la fecha.', 'We need 2 additional journeymen for 2 weeks to hit the milestone date.', 'ui nid tu a-dí-sho-nal yér-ni-men...'],
      ['Adjunto los tickets T&M firmados por el GC para facturar el Change Order.', 'Attached are the GC-signed T&M tickets to bill the Change Order.', 'a-tácht ar da yi-si saind ti-an-em tí-kets...'],
      ['Nuestro Performance Factor esta semana está en 0.92 (por delante del plan).', 'Our Performance Factor this week is 0.92, ahead of schedule.', 'áur per-fór-mans fác-tor is zí-ro point náin-ti-tu.'],
      ['El material del cuarto eléctrico llegó incompleto; faltan las zapatas (lugs).', 'The electrical room shipment arrived short; the mechanical lugs are missing.', 'da shíp-ment a-ráivd short; da logs ar mí-sing.'],
      ['Ya marqué todos los redlines de As-Built en el plano digital.', 'I marked up all As-Built redlines on the digital drawing set.', 'ai markt op ol as-bilt réd-lains.'],
      ['El cliente pidió agregar 4 cargadores EV; hay que cotizar Change Order.', 'The owner asked to add 4 EV chargers; we need to price a Change Order.', 'da óu-ner askt tu ad for i-vi chár-yers...'],
      ['¿Podemos hacer el corte eléctrico el sábado en tiempo extra (OT) aprobado?', 'Can we perform the shutdown on Saturday with approved overtime?', 'can ui per-fórm da shót-daun on sá-tur-dei...']
    ]
  };

  var c5Phrases = {
    label: '🗣️ Inglés de Obra (40 Frases)',
    mount: function (box) {
      var TABS = [
        ['gc', '👷 General Contractor (GC)'],
        ['ahj', '🏛️ Inspector (AHJ)'],
        ['supply', '📦 Supply House (Materiales)'],
        ['pm', '📊 Project Manager / CO']
      ];
      var cat = 'gc';
      var q = '';
      function draw() {
        var list = q.trim()
          ? Object.keys(PHRASES).reduce(function (acc, k) {
              return acc.concat(PHRASES[k].map(function (p) { return { k: k, p: p }; }));
            }, []).filter(function (x) {
              var s = (x.p[0] + ' ' + x.p[1] + ' ' + x.p[2]).toLowerCase();
              return s.indexOf(q.trim().toLowerCase()) !== -1;
            })
          : PHRASES[cat].map(function (p) { return { k: cat, p: p }; });

        box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">40 frases reales para comunicarte con seguridad en obras de EE. UU. Filtra por interlocutor o busca cualquier palabra.</p>'
          + '<input type="search" id="v14PhQ" class="c-search-inp" style="margin-bottom:8px" placeholder="🔍 Buscar frase (ej: rough-in, GFCI, LOTO, T&M, EMT, RFI)..." value="' + esc(q) + '">'
          + '<div class="sim-pills">' + TABS.map(function (t) {
            return '<button type="button" class="sim-pill ' + (!q.trim() && cat === t[0] ? 'on' : '') + '" data-phcat="' + t[0] + '">' + t[1] + '</button>';
          }).join('') + '</div>'
          + '<div style="font-size:12px;color:#64748b;margin:0 0 8px;font-weight:700">' + list.length + ' frase' + (list.length === 1 ? '' : 's') + '</div>'
          + list.map(function (x) {
            return '<div class="v14-ph-card"><div class="v14-ph-es">🇪🇸 ' + esc(x.p[0]) + '</div>'
              + '<div class="v14-ph-en">🇺🇸 "' + esc(x.p[1]) + '"</div>'
              + '<div class="v14-ph-pr">🗣️ Pronunciación: <b>' + esc(x.p[2]) + '</b></div></div>';
          }).join('');

        var inp = box.querySelector('#v14PhQ');
        inp.addEventListener('input', function () { q = inp.value; draw(); var i2 = box.querySelector('#v14PhQ'); if (i2) { i2.focus(); i2.setSelectionRange(q.length, q.length); } });
        box.querySelectorAll('[data-phcat]').forEach(function (b) {
          b.addEventListener('click', function () { cat = b.getAttribute('data-phcat'); q = ''; draw(); });
        });
      }
      draw();
    }
  };

  /* ==================== 5. C6 CALCULADORA MOTORES (ART. 430) & XFMR (ART. 450) ==================== */
  var STD_OCPD = [15,20,25,30,35,40,45,50,60,70,80,90,100,110,125,150,175,200,225,250,300,350,400,450,500,600,700,800,1000,1200,1600,2000,2500,3000,4000];
  function nextStd(a) { for (var i = 0; i < STD_OCPD.length; i++) if (STD_OCPD[i] >= a - 0.001) return STD_OCPD[i]; return Math.ceil(a); }
  function prevStd(a) { var res = STD_OCPD[0]; for (var i = 0; i < STD_OCPD.length; i++) { if (STD_OCPD[i] <= a + 0.001) res = STD_OCPD[i]; else break; } return res; }
  // Authentic NEC Table 430.248 (1Ø 230V) & Table 430.250 (3Ø 208V / 230V / 460V)
  var MOTOR_TBL = {
    '1p230': { name: '1Ø 230V (Table 430.248)', flc: { 1:8, 1.5:10, 2:12, 3:17, 5:28, 7.5:40, 10:50 } },
    '3p208': { name: '3Ø 208V (Table 430.250)', flc: { 1:4.6, 1.5:6.6, 2:7.5, 3:10.6, 5:16.7, 7.5:24.2, 10:30.8, 15:46.2, 20:59.4, 25:74.8, 30:88, 40:114, 50:143, 60:169, 75:211, 100:273 } },
    '3p230': { name: '3Ø 230V (Table 430.250)', flc: { 1:4.2, 1.5:6.0, 2:6.8, 3:9.6, 5:15.2, 7.5:22, 10:28, 15:42, 20:54, 25:68, 30:80, 40:104, 50:130, 60:154, 75:192, 100:248 } },
    '3p460': { name: '3Ø 460V (Table 430.250)', flc: { 1:2.1, 1.5:3.0, 2:3.4, 3:4.8, 5:7.6, 7.5:11, 10:14, 15:21, 20:27, 25:34, 30:40, 40:52, 50:65, 60:77, 75:96, 100:124 } }
  };
  var CU75 = [[15,'14 AWG'],[20,'12 AWG'],[35,'10 AWG'],[50,'8 AWG'],[65,'6 AWG'],[85,'4 AWG'],[100,'3 AWG'],[115,'2 AWG'],[130,'1 AWG'],[150,'1/0 AWG'],[175,'2/0 AWG'],[200,'3/0 AWG'],[230,'4/0 AWG'],[255,'250 kcmil'],[285,'300 kcmil'],[310,'350 kcmil'],[335,'400 kcmil'],[380,'500 kcmil']];
  function pickCu(a) { for (var i = 0; i < CU75.length; i++) if (CU75[i][0] >= a - 0.001) return CU75[i][1] + ' (' + CU75[i][0] + ' A @ 75°C)'; return 'Paralelo Cu (ver Table 310.16)'; }

  var c6MotorXfmr = {
    label: '⚡ Calc. Motores (430) & XFMR (450)',
    mount: function (box) {
      var mode = 'motor';
      var mSys = '3p460', mHp = 25, mSf = 1.15;
      var xKva = 75, xVp = 480, xVs = 208, xPh = 3, xProt = 'pri';

      function draw() {
        var html = '<div class="sim-pills">'
          + '<button type="button" class="sim-pill ' + (mode === 'motor' ? 'on' : '') + '" data-c6m="motor">⚙️ Motores (NEC Art. 430)</button>'
          + '<button type="button" class="sim-pill ' + (mode === 'xfmr' ? 'on' : '') + '" data-c6m="xfmr">🔌 Transformadores (NEC Art. 450)</button></div>';

        if (mode === 'motor') {
          var tbl = MOTOR_TBL[mSys];
          var hps = Object.keys(tbl.flc).map(Number).sort(function (a, b) { return a - b; });
          if (!tbl.flc[mHp]) mHp = hps[hps.length - 1];
          var flc = tbl.flc[mHp];
          var condA = +(flc * 1.25).toFixed(2);
          var olPct = mSf >= 1.15 ? 1.25 : 1.15;
          var olA = +(flc * olPct).toFixed(2);
          var rawBrk = +(flc * 2.50).toFixed(2);
          var maxBrk = nextStd(rawBrk);

          html += '<p style="font-size:13px;color:#475569;margin:0 0 8px">Calcula FLC oficial (Tablas 430.248 / 430.250), conductor mínimo, overload y breaker Inverse Time paso a paso.</p>'
            + '<div class="v14-calc-grid">'
            + '<label><span>Sistema / Voltaje</span><select id="mSys">' + Object.keys(MOTOR_TBL).map(function (k) { return '<option value="' + k + '"' + (k === mSys ? ' selected' : '') + '>' + MOTOR_TBL[k].name + '</option>'; }).join('') + '</select></label>'
            + '<label><span>Potencia (HP)</span><select id="mHp">' + hps.map(function (h) { return '<option value="' + h + '"' + (h === mHp ? ' selected' : '') + '>' + h + ' HP</option>'; }).join('') + '</select></label>'
            + '<label><span>Service Factor (430.32)</span><select id="mSf"><option value="1.15"' + (mSf >= 1.15 ? ' selected' : '') + '>SF ≥ 1.15 o ≤40°C (125%)</option><option value="1.0"' + (mSf < 1.15 ? ' selected' : '') + '>SF = 1.0 (115%)</option></select></label>'
            + '</div>'
            + '<div class="sim-kpis">'
            + '<div class="sim-kpi"><span>FLC Oficial NEC</span><strong>' + flc + ' A</strong></div>'
            + '<div class="sim-kpi"><span>Conductor Mín. (125%)</span><strong>' + condA + ' A</strong></div>'
            + '<div class="sim-kpi"><span>Overload Máx. (' + Math.round(olPct * 100) + '%)</span><strong>' + olA + ' A</strong></div>'
            + '<div class="sim-kpi ok"><span>Breaker Inv-Time Máx.</span><strong>' + maxBrk + ' A</strong></div></div>'
            + '<div class="sim-spec"><h3>📐 Desarrollo Paso a Paso (NEC Art. 430)</h3>'
            + '<div class="row"><span>1. FLC de Tabla</span><b>' + flc + ' A (' + tbl.name + ', ' + mHp + ' HP)</b></div>'
            + '<div class="row"><span>2. Conductor (430.22)</span><b>' + flc + ' × 1.25 = ' + condA + ' A → ' + pickCu(condA) + '</b></div>'
            + '<div class="row"><span>3. Overload (430.32)</span><b>FLA placa × ' + Math.round(olPct * 100) + '% ≈ ' + olA + ' A</b></div>'
            + '<div class="row"><span>4. Breaker (Table 430.52)</span><b>' + flc + ' × 250% = ' + rawBrk + ' A → sig. estándar 240.6(A): ' + maxBrk + ' A</b></div></div>';
        } else {
          var mult = xPh === 3 ? 1.732 : 1;
          var flaP = +((xKva * 1000) / (xVp * mult)).toFixed(1);
          var flaS = +((xKva * 1000) / (xVs * mult)).toFixed(1);
          var rawP = +(flaP * (xProt === 'pri' ? 1.25 : 2.50)).toFixed(1);
          var ocpdP = xProt === 'pri' ? nextStd(rawP) : prevStd(rawP);
          var rawS = +(flaS * 1.25).toFixed(1);
          var ocpdS = nextStd(rawS);

          html += '<p style="font-size:13px;color:#475569;margin:0 0 8px">Calcula corrientes primaria/secundaria y OCPD máximo según <b>NEC Table 450.3(B)</b> (≤ 1,000 V y referencia MV).</p>'
            + '<div class="v14-calc-grid">'
            + '<label><span>Capacidad (kVA)</span><input type="number" id="xKva" min="5" max="5000" step="any" value="' + xKva + '"></label>'
            + '<label><span>Fases</span><select id="xPh"><option value="3"' + (xPh === 3 ? ' selected' : '') + '>Trifásico (3Ø · ×1.732)</option><option value="1"' + (xPh === 1 ? ' selected' : '') + '>Monofásico (1Ø)</option></select></label>'
            + '<label><span>Voltaje Primario (V)</span><select id="xVp">' + [480, 208, 240, 12470].map(function (v) { return '<option value="' + v + '"' + (v === xVp ? ' selected' : '') + '>' + v.toLocaleString('en-US') + ' V</option>'; }).join('') + '</select></label>'
            + '<label><span>Voltaje Secundario (V)</span><select id="xVs">' + [208, 240, 480, 415].map(function (v) { return '<option value="' + v + '"' + (v === xVs ? ' selected' : '') + '>' + v + ' V</option>'; }).join('') + '</select></label>'
            + '<label><span>Protección (Table 450.3(B))</span><select id="xProt"><option value="pri"' + (xProt === 'pri' ? ' selected' : '') + '>Solo Primario (125% + sig. estándar)</option><option value="both"' + (xProt === 'both' ? ' selected' : '') + '>Primario (250%) + Secundario (125%)</option></select></label>'
            + '</div>'
            + '<div class="sim-kpis">'
            + '<div class="sim-kpi"><span>FLA Primario</span><strong>' + flaP + ' A</strong></div>'
            + '<div class="sim-kpi"><span>FLA Secundario</span><strong>' + flaS + ' A</strong></div>'
            + '<div class="sim-kpi ok"><span>OCPD Primario Máx.</span><strong>' + ocpdP + ' A</strong></div>'
            + '<div class="sim-kpi"><span>OCPD Secundario Máx.</span><strong>' + (xProt === 'both' ? ocpdS + ' A' : 'N/A (Solo Pri.)') + '</strong></div></div>'
            + '<div class="sim-spec"><h3>📐 Desarrollo Paso a Paso (NEC Art. 450)</h3>'
            + '<div class="row"><span>1. FLA Primario</span><b>(' + xKva + ' × 1000) ÷ (' + xVp + (xPh === 3 ? ' × 1.732' : '') + ') = ' + flaP + ' A</b></div>'
            + '<div class="row"><span>2. FLA Secundario</span><b>(' + xKva + ' × 1000) ÷ (' + xVs + (xPh === 3 ? ' × 1.732' : '') + ') = ' + flaS + ' A</b></div>'
            + '<div class="row"><span>3. OCPD Primario</span><b>' + flaP + ' × ' + (xProt === 'pri' ? '125% = ' + rawP + ' A → Nota 1 sig. estándar: ' : '250% = ' + rawP + ' A → máx. sin exceder: ') + ocpdP + ' A</b></div>'
            + (xProt === 'both' ? '<div class="row"><span>4. OCPD Secundario</span><b>' + flaS + ' × 125% = ' + rawS + ' A → Nota 1 sig. estándar: ' + ocpdS + ' A</b></div>' : '')
            + '</div>';
        }

        box.innerHTML = html;
        box.querySelectorAll('[data-c6m]').forEach(function (b) { b.addEventListener('click', function () { mode = b.getAttribute('data-c6m'); draw(); }); });
        if (mode === 'motor') {
          box.querySelector('#mSys').addEventListener('change', function (e) { mSys = e.target.value; draw(); });
          box.querySelector('#mHp').addEventListener('change', function (e) { mHp = Number(e.target.value); draw(); });
          box.querySelector('#mSf').addEventListener('change', function (e) { mSf = Number(e.target.value); draw(); });
        } else {
          box.querySelector('#xKva').addEventListener('change', function (e) { var v = Number(e.target.value); if (v > 0) { xKva = v; draw(); } });
          box.querySelector('#xPh').addEventListener('change', function (e) { xPh = Number(e.target.value); draw(); });
          box.querySelector('#xVp').addEventListener('change', function (e) { xVp = Number(e.target.value); draw(); });
          box.querySelector('#xVs').addEventListener('change', function (e) { xVs = Number(e.target.value); draw(); });
          box.querySelector('#xProt').addEventListener('change', function (e) { xProt = e.target.value; draw(); });
        }
      }
      draw();
    }
  };

  window.EAE_V14 = {
    cards: cards,
    sims: {
      c2Takeoff: c2Takeoff,
      c3Takeoff: c3Takeoff,
      c4Mop: c4Mop,
      c5Phrases: c5Phrases,
      c6MotorXfmr: c6MotorXfmr
    }
  };
})();
