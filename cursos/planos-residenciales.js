/* Curso 2: Lectura de Planos Residenciales (EE. UU.) — 100% NEC (NFPA 70) · 120/240V · 60 Hz · AWG */
(function () {
  'use strict';

  var COURSE_ID = 'planos_res';

  var SVGS = {
    panel200:
      '<div class="eae-svg-card"><div class="eae-svg-title">Diagrama Técnico · Servicio Residencial 120/240V Split-Phase · Panel 200A (NEC)</div>' +
      '<svg viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="760" height="270" rx="12" fill="#0f172a"/>' +
      '<rect x="20" y="25" width="150" height="80" rx="10" fill="#1e293b" stroke="#facc15" stroke-width="2"/>' +
      '<text x="95" y="54" fill="#facc15" font-size="13" font-weight="800" text-anchor="middle">METER BASE (200A)</text>' +
      '<text x="95" y="74" fill="#cbd5e1" font-size="11" text-anchor="middle">Utility 120/240V · 1Ø</text>' +
      '<text x="95" y="90" fill="#94a3b8" font-size="10" text-anchor="middle">L1 (Black) · L2 (Red) · N</text>' +
      '<line x1="170" y1="65" x2="235" y2="65" stroke="#facc15" stroke-width="3"/>' +
      '<rect x="235" y="18" width="250" height="234" rx="12" fill="#132242" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="360" y="42" fill="#38bdf8" font-size="14" font-weight="800" text-anchor="middle">MAIN SERVICE PANEL 200A</text>' +
      '<rect x="315" y="52" width="90" height="28" rx="6" fill="#facc15"/>' +
      '<text x="360" y="70" fill="#0f172a" font-size="12" font-weight="800" text-anchor="middle">200A MAIN</text>' +
      '<line x1="340" y1="80" x2="340" y2="230" stroke="#ef4444" stroke-width="5"/>' +
      '<line x1="380" y1="80" x2="380" y2="230" stroke="#f8fafc" stroke-width="5"/>' +
      '<text x="330" y="98" fill="#fca5a5" font-size="10" text-anchor="end">L1</text>' +
      '<text x="390" y="98" fill="#e2e8f0" font-size="10">L2</text>' +
      '<rect x="250" y="106" width="82" height="24" rx="5" fill="#1e293b" stroke="#94a3b8"/><text x="291" y="122" fill="#fff" font-size="10" text-anchor="middle">20A AFCI/GFCI</text>' +
      '<rect x="250" y="138" width="82" height="24" rx="5" fill="#1e293b" stroke="#94a3b8"/><text x="291" y="154" fill="#fff" font-size="10" text-anchor="middle">15A AFCI Luz</text>' +
      '<rect x="250" y="170" width="82" height="44" rx="5" fill="#7c2d12" stroke="#fb923c"/><text x="291" y="190" fill="#fed7aa" font-size="10" font-weight="700" text-anchor="middle">50A 2-Pole</text><text x="291" y="204" fill="#fdba74" font-size="9" text-anchor="middle">240V Range #6</text>' +
      '<rect x="388" y="106" width="82" height="24" rx="5" fill="#1e293b" stroke="#94a3b8"/><text x="429" y="122" fill="#fff" font-size="10" text-anchor="middle">20A Cocina #1</text>' +
      '<rect x="388" y="138" width="82" height="24" rx="5" fill="#1e293b" stroke="#94a3b8"/><text x="429" y="154" fill="#fff" font-size="10" text-anchor="middle">20A Baño GFCI</text>' +
      '<rect x="388" y="170" width="82" height="44" rx="5" fill="#7c2d12" stroke="#fb923c"/><text x="429" y="190" fill="#fed7aa" font-size="10" font-weight="700" text-anchor="middle">30A 2-Pole</text><text x="429" y="204" fill="#fdba74" font-size="9" text-anchor="middle">240V Dryer #10</text>' +
      '<rect x="530" y="30" width="210" height="92" rx="10" fill="#14532d" stroke="#4ade80" stroke-width="2"/>' +
      '<text x="635" y="54" fill="#4ade80" font-size="12" font-weight="800" text-anchor="middle">BONDING &amp; GROUNDING</text>' +
      '<text x="635" y="74" fill="#dcfce7" font-size="10.5" text-anchor="middle">Main Bonding Jumper (MBJ)</text>' +
      '<text x="635" y="92" fill="#dcfce7" font-size="10.5" text-anchor="middle">2× Ground Rods (8 ft, sep. ≥6 ft)</text>' +
      '<text x="635" y="108" fill="#86efac" font-size="10" text-anchor="middle">GEC #4 CU / #6 CU (NEC 250.66)</text>' +
      '<line x1="485" y1="76" x2="530" y2="76" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="5,4"/>' +
      '<rect x="530" y="142" width="210" height="104" rx="10" fill="#1e293b" stroke="#facc15" stroke-width="1.5"/>' +
      '<text x="635" y="164" fill="#facc15" font-size="12" font-weight="800" text-anchor="middle">CALIBRES SER / SEU (200A)</text>' +
      '<text x="635" y="185" fill="#e2e8f0" font-size="11" text-anchor="middle">Cobre (CU): 2/0 AWG (NEC 310.12)</text>' +
      '<text x="635" y="204" fill="#e2e8f0" font-size="11" text-anchor="middle">Aluminio (AL): 4/0 AWG (NEC 310.12)</text>' +
      '<text x="635" y="224" fill="#94a3b8" font-size="10" text-anchor="middle">120V: L1–N o L2–N · 240V: L1–L2</text>' +
      '</svg></div>',

    threeWay:
      '<div class="eae-svg-card"><div class="eae-svg-title">Diagrama Técnico · Control 3-Way (S3) y 4-Way (S4) con NM-B 14/3 (EE. UU.)</div>' +
      '<svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="760" height="220" rx="12" fill="#0f172a"/>' +
      '<rect x="20" y="65" width="110" height="90" rx="10" fill="#1e293b" stroke="#facc15" stroke-width="2"/>' +
      '<text x="75" y="96" fill="#facc15" font-size="12" font-weight="800" text-anchor="middle">PANEL 120V</text>' +
      '<text x="75" y="114" fill="#cbd5e1" font-size="10.5" text-anchor="middle">15A AFCI</text>' +
      '<text x="75" y="132" fill="#94a3b8" font-size="10" text-anchor="middle">14/2 NM-B</text>' +
      '<rect x="175" y="55" width="135" height="110" rx="10" fill="#132242" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="242" y="80" fill="#38bdf8" font-size="12" font-weight="800" text-anchor="middle">SWITCH S3 #1</text>' +
      '<text x="242" y="100" fill="#fde047" font-size="10.5" text-anchor="middle">Common = Line (Hot)</text>' +
      '<text x="242" y="120" fill="#cbd5e1" font-size="10" text-anchor="middle">Travelers: Black &amp; Red</text>' +
      '<text x="242" y="140" fill="#86efac" font-size="9.5" text-anchor="middle">White = Neutral (404.2C)</text>' +
      '<rect x="355" y="55" width="135" height="110" rx="10" fill="#132242" stroke="#a855f7" stroke-width="2"/>' +
      '<text x="422" y="80" fill="#d8b4fe" font-size="12" font-weight="800" text-anchor="middle">SWITCH S4 (Opc.)</text>' +
      '<text x="422" y="102" fill="#e2e8f0" font-size="10.5" text-anchor="middle">2 IN · 2 OUT</text>' +
      '<text x="422" y="122" fill="#cbd5e1" font-size="10" text-anchor="middle">Cruza Travelers</text>' +
      '<text x="422" y="140" fill="#94a3b8" font-size="9.5" text-anchor="middle">14/3 NM-B</text>' +
      '<rect x="535" y="55" width="135" height="110" rx="10" fill="#132242" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="602" y="80" fill="#38bdf8" font-size="12" font-weight="800" text-anchor="middle">SWITCH S3 #2</text>' +
      '<text x="602" y="100" fill="#fb923c" font-size="10.5" text-anchor="middle">Common = Switch Leg</text>' +
      '<text x="602" y="120" fill="#cbd5e1" font-size="10" text-anchor="middle">→ Lámpara (Load)</text>' +
      '<text x="602" y="140" fill="#86efac" font-size="9.5" text-anchor="middle">Ground Bare CU</text>' +
      '<circle cx="715" cy="110" r="28" fill="#fef08a" stroke="#facc15" stroke-width="3"/>' +
      '<text x="715" y="114" fill="#0f172a" font-size="11" font-weight="800" text-anchor="middle">LUZ</text>' +
      '<line x1="130" y1="110" x2="175" y2="110" stroke="#facc15" stroke-width="3"/>' +
      '<line x1="310" y1="95" x2="355" y2="95" stroke="#ef4444" stroke-width="2.5"/>' +
      '<line x1="310" y1="125" x2="355" y2="125" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="490" y1="95" x2="535" y2="95" stroke="#ef4444" stroke-width="2.5"/>' +
      '<line x1="490" y1="125" x2="535" y2="125" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<line x1="670" y1="110" x2="687" y2="110" stroke="#fb923c" stroke-width="3"/>' +
      '<text x="380" y="198" fill="#94a3b8" font-size="11" text-anchor="middle">En el plano residencial se dibuja una línea curva punteada (Switch Leg) uniendo S3 — S4 — S3 — Luminaria</text>' +
      '</svg></div>',

    spacingNec:
      '<div class="eae-svg-card"><div class="eae-svg-title">Regla NEC 210.52 · Espaciamiento de Tomacorrientes en Pared (6′ / 12′) y Cocina (2′ / 4′)</div>' +
      '<svg viewBox="0 0 760 205" xmlns="http://www.w3.org/2000/svg">' +
      '<rect x="0" y="0" width="760" height="205" rx="12" fill="#0f172a"/>' +
      '<text x="30" y="32" fill="#facc15" font-size="13" font-weight="800">HABITACIONES (SALA, DORMITORIO, COMEDOR) — NEC 210.52(A)</text>' +
      '<line x1="40" y1="62" x2="720" y2="62" stroke="#94a3b8" stroke-width="6"/>' +
      '<circle cx="170" cy="62" r="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="430" cy="62" r="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="620" cy="62" r="10" fill="#38bdf8" stroke="#fff" stroke-width="2"/>' +
      '<text x="105" y="90" fill="#fde047" font-size="11" font-weight="700" text-anchor="middle">Máx. 6 ft desde puerta</text>' +
      '<text x="300" y="90" fill="#4ade80" font-size="11" font-weight="700" text-anchor="middle">Máx. 12 ft entre tomacorrientes</text>' +
      '<text x="525" y="90" fill="#4ade80" font-size="11" font-weight="700" text-anchor="middle">Pared ≥ 2 ft requiere toma</text>' +
      '<text x="30" y="132" fill="#facc15" font-size="13" font-weight="800">ENCIMERA DE COCINA (COUNTERTOP) — NEC 210.52(C) · 20A GFCI</text>' +
      '<rect x="40" y="148" width="680" height="18" rx="4" fill="#334155" stroke="#64748b"/>' +
      '<circle cx="130" cy="157" r="9" fill="#4ade80" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="330" cy="157" r="9" fill="#4ade80" stroke="#fff" stroke-width="2"/>' +
      '<circle cx="530" cy="157" r="9" fill="#4ade80" stroke="#fff" stroke-width="2"/>' +
      '<text x="230" y="188" fill="#86efac" font-size="11" font-weight="700" text-anchor="middle">Máx. 24" (2 ft) del borde · Máx. 48" (4 ft) entre tomas GFCI</text>' +
      '<text x="615" y="188" fill="#cbd5e1" font-size="11" text-anchor="middle">Mín. 2 circuitos 20A</text>' +
      '</svg></div>'
  };

  var MODULES = [
    {
      num: 1,
      title: 'Anatomía de Planos Residenciales en EE. UU.',
      subtitle: 'Cómo leer un juego de planos de vivienda (Floor Plan, Electrical Plan, RCP, Escala 1/4" = 1′-0")',
      svg: null,
      image: {
        file: 'assets/planos/us_residential_rcp_plan.png',
        caption: 'Plano eléctrico residencial real en Estados Unidos: distribución de luminarias, interruptores, switch legs punteados y alturas en pulgadas.'
      },
      sections: [
        {
          heading: '1.1 Hojas clave en una vivienda de Estados Unidos',
          body: 'En obra residencial en Estados Unidos (Single-Family Dwelling o Townhome), el electricista trabaja siempre cruzando cuatro hojas del juego de construcción (Construction Documents): el Floor Plan arquitectónico (A1.1), el Electrical Plan (E1.1), el Reflected Ceiling Plan o RCP (A2.1) y los Mechanical/Plumbing Plans (M1/P1) para ubicar el Air Handler, Condenser, Water Heater y bombas.',
          table: {
            headers: ['Hoja', 'Nombre en EE. UU.', 'Qué busca el electricista'],
            rows: [
              ['A1.1', 'Architectural Floor Plan', 'Paredes, puertas (hacia dónde abren para poner el interruptor del lado de la chapa), gabinetes y closet.'],
              ['E1.1', 'Electrical / Power & Lighting Plan', 'Tomacorrientes, luminarias, interruptores, Home Runs (flechas al panel), circuitos 240V y panel principal.'],
              ['A2.1', 'Reflected Ceiling Plan (RCP)', 'Alturas de cielo raso (8 ft, 9 ft, 10 ft o bóveda), vigas, ventiladores de techo y distribución exacta de Recessed Cans.'],
              ['M1 / P1', 'Mechanical & Plumbing', 'Amperaje del HVAC (MCA/MOCP en nameplate), Water Heater, Garbage Disposal, Dishwasher y Sump Pump.']
            ]
          }
        },
        {
          heading: '1.2 Escala imperial residencial y Home Runs',
          body: 'La escala estándar de planos residenciales en EE. UU. es 1/4" = 1′-0" (cada cuarto de pulgada en el papel equivale a 1 pie real en la casa). Nunca asumas medidas a ojo: usa escala triangular o Architectural Scale. Las flechas curvas que salen de un grupo de salidas hacia el panel se llaman Home Runs (HR) y muestran el número de circuito (por ejemplo, CKT #1, #3) y cuántas rayitas (tick marks) indican conductores calientes, neutro y tierra.',
          callout: 'Regla de campo EE. UU.: antes de perforar studs en Rough-in, confirma siempre el sentido de apertura de cada puerta en el plano A1.1. Un interruptor detrás de la puerta abierta reprueba calidad y obliga a reabrir drywall.'
        },
        {
          heading: '1.3 Etapas de obra residencial (Rough-in vs. Trim-out)',
          body: 'El plano guía dos fases distintas: en Rough-in (obra gris sin drywall) se fijan cajas a la altura AFF correcta (tomas a 16"–18" AFF, interruptores a 48" AFF, encimera de cocina a 44" AFF), se tira el cable NM-B (Romex) con grapas dentro de 8" de cajas plásticas y cada 4.5 ft, y se pasa la Rough-in Inspection. En Trim-out (obra blanca pintada) se instalan dispositivos TR/WR, GFCI/AFCI, luminarias, breakers y se pasa la Final Inspection.'
        }
      ],
      quiz: [
        { q: '¿Cuál es la escala imperial más común en planos eléctricos residenciales de EE. UU.?', opts: ['1/8" = 1′-0"', '1/4" = 1′-0"', '1:50 métrico', '1" = 10′-0"'], a: 1, exp: 'En viviendas de Estados Unidos la escala estándar es 1/4" = 1′-0", lo que permite ver claramente muebles, puertas y ubicaciones de cajas.' },
        { q: '¿Qué indica una flecha curva con el texto "HR-3" saliendo de un circuito en el plano eléctrico?', opts: ['Altura de 3 pies sobre el piso', 'Home Run hacia el circuito #3 del panel principal', 'Tres luminarias en serie', 'Interruptor de 3 vías'], a: 1, exp: 'HR significa Home Run: la alimentación que regresa directamente al panel eléctrico, en este caso al breaker del circuito #3.' },
        { q: '¿Para qué revisa el electricista el Architectural Floor Plan (A1.1) antes de clavar cajas de interruptores?', opts: ['Para calcular el calibre de la acometida', 'Para confirmar hacia dónde abre cada puerta y ubicar el interruptor del lado de la chapa', 'Para ver el diagrama unifilar de 480V', 'Para escoger la marca del breaker'], a: 1, exp: 'El plano arquitectónico muestra el arco de apertura de cada puerta para que el interruptor quede accesible al entrar.' },
        { q: '¿Cuál es la altura típica de instalación (AFF) de un interruptor residencial en EE. UU.?', opts: ['18 pulgadas AFF', '30 pulgadas AFF', '48 pulgadas AFF', '72 pulgadas AFF'], a: 2, exp: 'Los interruptores residenciales estándar se montan a 48 pulgadas (4 pies) Above Finished Floor (AFF), cumpliendo también accesibilidad.' },
        { q: '¿Qué contiene el Reflected Ceiling Plan (RCP)?', opts: ['Ubicación de tomacorrientes en piso', 'Distribución de luminarias empotradas, ventiladores y alturas de techo', 'Cálculo de caída de tensión', 'Esquema interno del medidor'], a: 1, exp: 'El RCP muestra el techo visto como en un espejo: alturas de cielo raso, vigas, ventiladores y luces empotradas (Recessed Cans).' },
        { q: '¿En qué etapa de la obra se instalan las cajas, el cableado NM-B (Romex) y se hace la primera inspección eléctrica?', opts: ['Final Trim-out', 'Rough-in', 'Commissioning Nivel 5', 'As-Built'], a: 1, exp: 'Rough-in es la etapa previa al cierre con drywall donde se instalan cajas, cableado y se verifica el cumplimiento NEC antes de tapar paredes.' }
      ]
    },
    {
      num: 2,
      title: 'Simbología Eléctrica Residencial NEC (Bilingüe ES/EN)',
      subtitle: 'Identifica al instante cada símbolo de tomacorriente, interruptor, luminaria y equipo 240V',
      svg: null,
      sections: [
        {
          heading: '2.1 Símbolos de tomacorrientes (Receptacles)',
          body: 'En planos de EE. UU. el círculo con dos líneas paralelas representa un Duplex Receptacle de 120V. Las letras al lado del símbolo son críticas porque definen la protección exigida por el NEC y el tipo de caja o circuito.',
          table: {
            headers: ['Símbolo / Letra', 'Nombre en Inglés', 'Significado en Obra EE. UU.'],
            rows: [
              ['Duplex (círculo + 2 líneas)', '120V 15A/20A Duplex Receptacle', 'Tomacorriente doble estándar; debe ser Tamper-Resistant (TR) en viviendas (NEC 406.12).'],
              ['GFCI o GFI', 'Ground-Fault Circuit Interrupter', 'Protección contra falla a tierra (4–6 mA) en zonas húmedas (cocina, baño, exterior, garaje).'],
              ['WP / WR', 'Weatherproof / Weather-Resistant', 'Exterior: requiere receptáculo marcado WR + tapa In-Use Cover (Extra-Duty).'],
              ['240V (3 líneas / NEMA)', 'Dedicated 240V Receptacle', 'Estufa (NEMA 14-50R, 50A), Secadora (NEMA 14-30R, 30A) o Cargador EV (50A/60A).'],
              ['Half-Hot (círculo mitad negro)', 'Switched / Split Receptacle', 'Una toma siempre energizada y la otra controlada por un interruptor de pared.']
            ]
          }
        },
        {
          heading: '2.2 Símbolos de interruptores y seguridad de vida',
          body: 'Cada letra junto a la "S" indica el tipo de control de iluminación. Además, los planos residenciales EE. UU. siempre marcan detectores de humo (SD) y monóxido de carbono (CO) interconectados a 120V con batería de respaldo.',
          table: {
            headers: ['Símbolo', 'Nombre en Inglés', 'Uso Residencial'],
            rows: [
              ['S', 'Single-Pole Switch', 'Controla una o más luminarias desde un solo punto.'],
              ['S3', 'Three-Way Switch', 'Controla la misma luminaria desde 2 ubicaciones (pasillos, escaleras).'],
              ['S4', 'Four-Way Switch', 'Se instala entre dos S3 para controlar desde 3 o más puntos.'],
              ['SD / S_D', 'Dimmer Switch', 'Regulador de intensidad compatible con LED.'],
              ['SM / CO', 'Smoke / Carbon Monoxide Alarm', '120V interconectados con cable 14/3 (hilo rojo de interconexión) + batería.']
            ]
          },
          callout: 'Nota NEC 406.12: En viviendas de Estados Unidos prácticamente todos los tomacorrientes de 15A y 20A a 125V deben ser Tamper-Resistant (TR) para evitar que los niños introduzcan objetos.'
        }
      ],
      quiz: [
        { q: '¿Qué significa la marca "WP" junto a un símbolo de tomacorriente en el patio trasero?', opts: ['Wiring Panel', 'Weatherproof (resistente a la intemperie, requiere WR + tapa In-Use)', 'Water Pump', 'Wall Plate blanca'], a: 1, exp: 'WP indica Weatherproof: en exteriores el NEC exige receptáculo Weather-Resistant (WR), protección GFCI y cubierta Extra-Duty In-Use.' },
        { q: '¿Qué tipo de tomacorriente representa un círculo mitad sombreado de negro en una sala?', opts: ['Tomacorriente 240V', 'Half-Hot (una toma controlada por interruptor y la otra fija)', 'Solo para aire acondicionado', 'Tomacorriente sin tierra'], a: 1, exp: 'El círculo mitad relleno indica un Split/Switched Receptacle (Half-Hot), típico en dormitorios o salas sin lámpara de techo.' },
        { q: '¿Qué símbolo indica un interruptor para controlar una luz desde DOS lugares distintos?', opts: ['S', 'S2', 'S3', 'SD'], a: 2, exp: 'S3 significa Three-Way Switch; siempre se instalan en pares para controlar una luz desde 2 ubicaciones.' },
        { q: '¿Qué cable NM-B se usa para interconectar los Smoke Alarms (120V) de toda la casa?', opts: ['14/2 (sin hilo viajero)', '14/3 (usando el conductor rojo para la señal de interconexión)', '10/2', '6/3'], a: 1, exp: 'El hilo rojo del 14/3 interconecta todos los detectores para que si uno detecta humo, suenen todos en la vivienda.' },
        { q: '¿Qué significa el requisito "TR" en tomacorrientes residenciales de EE. UU.?', opts: ['Triple Rating', 'Tamper-Resistant (con compuertas internas de seguridad infantil)', 'Thermal Relay', 'Transformer Ready'], a: 1, exp: 'NEC 406.12 exige tomacorrientes Tamper-Resistant (TR) en áreas residenciales.' },
        { q: '¿Qué configuración NEMA estándar usa hoy una secadora eléctrica nueva de 30A 120/240V en EE. UU.?', opts: ['NEMA 5-15R', 'NEMA 14-30R (4 hilos: L1, L2, Neutro y Tierra)', 'NEMA 14-50R', 'NEMA 6-20R'], a: 1, exp: 'Las secadoras modernas de 30A usan NEMA 14-30R de 4 hilos con neutro y tierra separados.' }
      ]
    },
    {
      num: 3,
      title: 'Iluminación, Switch Legs y Circuitos 3-Way / 4-Way',
      subtitle: 'Interpretación de líneas punteadas de control, NM-B 14/2 y 14/3, y neutro obligatorio NEC 404.2(C)',
      svg: 'threeWay',
      sections: [
        {
          heading: '3.1 Cómo leer las líneas curvas de control (Switch Legs)',
          body: 'En un plano eléctrico residencial, una línea curva punteada que une un interruptor "S" con tres círculos de luminarias NO indica el recorrido físico del cable por el techo; indica únicamente la relación lógica de control (qué interruptor enciende qué luces). El electricista decide la ruta más limpia y segura para tirar el NM-B (Romex) 14/2 (breaker 15A) o 12/2 (breaker 20A).'
        },
        {
          heading: '3.2 Cableado de 3-Way (S3) y 4-Way (S4) sin errores',
          body: 'Todo interruptor 3-Way tiene un tornillo oscuro llamado Common (Común) y dos tornillos dorados llamados Travelers (Viajeros). La regla de oro en campo: la fase caliente (Line/Hot) llega al Common del primer S3; dos viajeros (negro y rojo del cable 14/3) viajan hasta el segundo S3; y del Common del segundo S3 sale el Switch Leg hacia la luminaria. Si hay un tercer punto de control, se intercala un 4-Way (S4) en medio de los dos viajeros.',
          callout: 'Regla NEC 404.2(C): Hoy es obligatorio llevar un conductor neutro (blanco) a casi todas las cajas de interruptores, incluso si el interruptor actual es mecánico, para permitir la instalación futura de dimmers inteligentes o sensores de ocupación.'
        },
        {
          heading: '3.3 Colores de cubierta NM-B (Romex) en EE. UU.',
          body: 'Identificar el calibre por el color de la chaqueta ahorra errores en obra y acelera las inspecciones:',
          table: {
            headers: ['Color Chaqueta NM-B', 'Calibre AWG', 'Breaker Máximo NEC', 'Uso Residencial Típico'],
            rows: [
              ['Blanco (White)', '14 AWG (14/2, 14/3)', '15 A', 'Iluminación general, dormitorios, Smoke Alarms.'],
              ['Amarillo (Yellow)', '12 AWG (12/2, 12/3)', '20 A', 'Cocina (Small Appliance), baño, lavandería, garaje, exteriores.'],
              ['Naranja (Orange)', '10 AWG (10/2, 10/3)', '30 A', 'Secadora eléctrica (10/3), Water Heater (10/2), A/C mediano.'],
              ['Negro (Black)', '8 AWG / 6 AWG', '40 A / 50 A', 'Estufa eléctrica (6/3, 50A), cargador EV (6/2 o 6/3, 50A).']
            ]
          }
        }
      ],
      quiz: [
        { q: '¿Qué indica la línea curva punteada entre un interruptor y una lámpara en un plano residencial?', opts: ['La ruta exacta donde perforar las vigas', 'La relación lógica de control (qué interruptor controla qué luminaria)', 'Un cable subterráneo UF-B', 'Un circuito de 240V'], a: 1, exp: 'Las líneas curvas en planos representan control lógico (Switch Leg), no el tendido físico exacto.' },
        { q: 'En un circuito 3-Way estándar, ¿qué se conecta al tornillo oscuro (Common) del primer interruptor?', opts: ['El neutro blanco', 'La alimentación caliente (Line/Hot)', 'Los dos viajeros', 'La tierra desnuda'], a: 1, exp: 'El Common del primer S3 recibe el Hot de alimentación, y el Common del segundo S3 envía el Switch Leg a la luminaria.' },
        { q: '¿Por qué exige el NEC 404.2(C) presencia de neutro en las cajas de interruptores?', opts: ['Para conectar la tierra al neutro', 'Para alimentar futuros interruptores inteligentes, dimmers o sensores', 'Para subir el voltaje a 240V', 'Solo en edificios comerciales'], a: 1, exp: 'Muchos dispositivos electrónicos (smart switches, sensores) requieren un neutro real para su circuito interno sin devolver corriente por la tierra.' },
        { q: '¿De qué color es la chaqueta del cable NM-B (Romex) calibre 12 AWG en EE. UU.?', opts: ['Blanco', 'Amarillo', 'Naranja', 'Azul'], a: 1, exp: 'En EE. UU. el NM-B 12 AWG viene en chaqueta amarilla y se protege con breaker de 20A.' },
        { q: '¿Dónde se instala un interruptor 4-Way (S4)?', opts: ['Al inicio del circuito antes del panel', 'Entre dos interruptores 3-Way (S3) sobre los cables viajeros', 'Solo en exteriores', 'En paralelo con la lámpara'], a: 1, exp: 'Un S4 siempre se coloca en medio de dos S3 para sumar un tercer, cuarto o más puntos de control.' },
        { q: '¿Cuál es el breaker máximo permitido por NEC 240.4(D) para cable de cobre 14 AWG?', opts: ['10 A', '15 A', '20 A', '25 A'], a: 1, exp: 'NEC 240.4(D) limita la protección contra sobrecorriente de cobre 14 AWG a 15 Amperios.' }
      ]
    },
    {
      num: 4,
      title: 'Tomacorrientes, Regla 6′/12′ y Protección GFCI/AFCI',
      subtitle: 'Domina NEC 210.8 (GFCI), NEC 210.12 (AFCI) y NEC 210.52 (distancias por habitación)',
      svg: 'spacingNec',
      sections: [
        {
          heading: '4.1 La Regla de 6 pies y 12 pies (NEC 210.52(A))',
          body: 'En habitaciones habitables (sala, dormitorios, comedor, estudio), ningún punto a lo largo de la línea de piso de una pared puede quedar a más de 6 pies (6′) medidos horizontalmente de un tomacorriente. En la práctica esto significa: un tomacorriente dentro de los primeros 6 ft desde cualquier puerta o abertura, y máximo 12 ft entre tomacorrientes. Además, toda pared independiente de 2 ft o más de ancho debe llevar al menos un tomacorriente.'
        },
        {
          heading: '4.2 Encimeras de cocina (Countertops — NEC 210.52(C))',
          body: 'En la cocina las distancias se reducen a la mitad para los cables cortos de electrodomésticos: ningún punto del countertop puede quedar a más de 24 pulgadas (2 ft) de un tomacorriente, lo que equivale a un máximo de 48 pulgadas (4 ft) entre tomacorrientes. Deben ser alimentados por al menos DOS circuitos ramales de 20A exclusivos para Small Appliances (12 AWG, protección GFCI y AFCI).'
        },
        {
          heading: '4.3 Mapa de Protección GFCI (NEC 210.8) y AFCI (NEC 210.12)',
          body: 'Hoy la forma más limpia de cumplir ambos requisitos en planos nuevos de EE. UU. es usar breakers Dual-Function (AFCI + GFCI) en el panel principal.',
          table: {
            headers: ['Área de la Casa', 'Circuito Mínimo', 'GFCI (210.8)', 'AFCI (210.12)'],
            rows: [
              ['Cocina (Encimeras)', 'Mín. 2× 20A (12 AWG)', 'SÍ (Obligatorio)', 'SÍ (Obligatorio)'],
              ['Baños (Bathrooms)', '1× 20A dedicado (12 AWG)', 'SÍ (Obligatorio)', 'No obligatorio (salvo enmienda local)'],
              ['Dormitorios / Sala / Comedor', '15A o 20A', 'No (salvo cerca de fregadero)', 'SÍ (Obligatorio)'],
              ['Lavandería (Laundry)', '1× 20A dedicado (12 AWG)', 'SÍ (Obligatorio)', 'SÍ (Obligatorio)'],
              ['Garaje y Exteriores', '20A dedicado (Garaje)', 'SÍ (Obligatorio)', 'No obligatorio'],
              ['Sótano sin terminar', '15A o 20A', 'SÍ (Obligatorio)', 'No obligatorio']
            ]
          },
          callout: 'Diferencia vital para examen e inspección: el GFCI protege a las PERSONAS contra electrocución (dispara a 4–6 mA de fuga a tierra); el AFCI protege a la CASA contra incendios (detecta arcos eléctricos peligrosos en cables dañados o conexiones flojas).'
        }
      ],
      quiz: [
        { q: 'Según NEC 210.52(A), ¿cuál es la distancia máxima permitida entre dos tomacorrientes en la pared de un dormitorio?', opts: ['6 pies', '10 pies', '12 pies', '16 pies'], a: 2, exp: 'Ningún punto de la pared puede quedar a más de 6 pies de una toma, lo que resulta en un espaciamiento máximo de 12 pies entre tomacorrientes.' },
        { q: 'En una encimera de cocina (countertop), ¿cuál es la distancia máxima entre tomacorrientes según NEC 210.52(C)?', opts: ['24 pulgadas (2 ft)', '48 pulgadas (4 ft)', '72 pulgadas (6 ft)', '12 pies'], a: 1, exp: 'Ningún punto del countertop puede estar a más de 24" de una toma, por lo que el máximo entre tomas es 48" (4 pies).' },
        { q: '¿Cuántos circuitos ramales de 20A exige el NEC como mínimo para Small Appliances en la cocina?', opts: ['1 circuito de 15A', '1 circuito de 20A', '2 circuitos de 20A', '4 circuitos de 20A'], a: 2, exp: 'NEC 210.11(C)(1) exige mínimo dos circuitos ramales de 20A para Small Appliances en cocina/comedor.' },
        { q: '¿Cuál es la función principal de un breaker AFCI?', opts: ['Ahorrar energía eléctrica', 'Detectar arcos eléctricos peligrosos para prevenir incendios', 'Estabilizar el voltaje a 240V', 'Reemplazar la varilla de tierra'], a: 1, exp: 'AFCI (Arc-Fault Circuit Interrupter) detecta arcos en serie o paralelo que un breaker térmico normal no vería a tiempo.' },
        { q: '¿Qué combinación de protección exige el NEC moderno en el área de Lavandería (Laundry)?', opts: ['Ninguna especial', 'Solo GFCI', 'Solo AFCI', 'Ambas: GFCI + AFCI (Dual-Function) en circuito dedicado de 20A'], a: 3, exp: 'La lavandería requiere circuito dedicado de 20A con protección tanto GFCI (210.8) como AFCI (210.12).' },
        { q: '¿A partir de qué ancho una pared independiente en una sala requiere su propio tomacorriente?', opts: ['1 pie', '2 pies o más', '4 pies o más', '6 pies o más'], a: 1, exp: 'NEC 210.52(A)(2) exige al menos un tomacorriente en cualquier espacio de pared de 2 pies (24 pulgadas) o más de ancho.' }
      ]
    },
    {
      num: 5,
      title: 'Equipos 240V, Circuitos Dedicados y Panel Principal 200A',
      subtitle: 'Cómo leer el Panel Schedule residencial, cargas 2-Pole 240V y sistema de puesta a tierra NEC Art. 250',
      svg: 'panel200',
      sections: [
        {
          heading: '5.1 Circuitos dedicados de 120V y 240V en una vivienda EE. UU.',
          body: 'En el plano residencial verás etiquetas como "DED. 20A", "RANGE 50A" o "EV 50A". Un circuito dedicado alimenta un solo equipo o una sola área exigida por código.',
          table: {
            headers: ['Equipo / Carga', 'Voltaje', 'Breaker NEC', 'Cable NM-B / Calibre Típico'],
            rows: [
              ['Estufa Eléctrica (Electric Range)', '120/240V (2-Pole)', '50 A', '6/3 AWG CU (o 6/3 AL SE)'],
              ['Secadora Eléctrica (Dryer)', '120/240V (2-Pole)', '30 A', '10/3 AWG CU (NEMA 14-30R)'],
              ['Calentador de Agua (Water Heater)', '240V (2-Pole)', '30 A', '10/2 AWG CU (blanco re-identificado)'],
              ['Cargador Vehículo Eléctrico (EV Level 2)', '240V (2-Pole)', '50 A / 60 A', '6 AWG CU (regla 125% carga continua)'],
              ['Microondas / Dishwasher / Disposal', '120V (1-Pole)', '20 A dedicado', '12/2 AWG CU (GFCI en lavavajillas)'],
              ['Aire Acondicionado (Condenser)', '240V (2-Pole)', 'Según MOCP', 'Cable según MCA del nameplate + Disconnect']
            ]
          }
        },
        {
          heading: '5.2 Panel Principal 200A, Neutro y Tierra (NEC Art. 250)',
          body: 'En una vivienda estándar de EE. UU. el servicio es 120/240V monofásico Split-Phase a 60 Hz, típicamente de 200 Amperios (conductores de acometida 2/0 AWG Cobre o 4/0 AWG Aluminio según NEC 310.12). El Main Bonding Jumper (tornillo verde o puente metálico) une las barras de Neutro y Tierra ÚNICAMENTE en el Primer Medio de Desconexión (Main Service Panel). En cualquier Subpanel secundario, las barras de Neutro y Tierra deben ir estrictamente SEPARADAS.'
        }
      ],
      quiz: [
        { q: '¿Qué calibre de aluminio (AL) permite NEC 310.12 para una acometida residencial de 200A?', opts: ['2/0 AWG AL', '3/0 AWG AL', '4/0 AWG AL', '2 AWG AL'], a: 2, exp: 'Para servicio residencial de 200A monofásico 120/240V, NEC 310.12 especifica 2/0 AWG en Cobre o 4/0 AWG en Aluminio.' },
        { q: '¿Dónde deben estar unidos el Neutro y la Tierra mediante el Main Bonding Jumper?', opts: ['En todos los subpaneles de la casa', 'ÚNICAMENTE en el Main Service Panel (primer medio de desconexión)', 'Dentro de cada caja de tomacorriente', 'Nunca se unen'], a: 1, exp: 'Unir neutro y tierra en un subpanel crea corrientes de retorno peligrosas sobre las tuberías y carcasas metálicas.' },
        { q: '¿Qué breaker y cable NM-B de cobre se usa típicamente para un Electric Range (estufa) de 120/240V?', opts: ['30A con 10/3', '40A con 10/2', '50A 2-Pole con 6/3 AWG CU', '20A con 12/2'], a: 2, exp: 'La estufa residencial estándar en EE. UU. usa breaker 2-Pole de 50A con cable 6/3 AWG CU y receptáculo NEMA 14-50R.' },
        { q: 'En la placa (nameplate) del aire acondicionado exterior, ¿qué indican MCA y MOCP?', opts: ['Marca y Modelo', 'Minimum Circuit Ampacity (para elegir calibre de cable) y Max Overcurrent Protection (breaker máximo)', 'Voltaje mínimo y máximo', 'Peso y toneladas'], a: 1, exp: 'MCA define el calibre mínimo del conductor y MOCP el tamaño máximo del breaker o fusible permitido.' },
        { q: 'Si instalas un cargador EV continuo de 40A (Level 2), ¿de cuánto debe ser el breaker según la regla del 125% del NEC?', opts: ['40 A', '45 A', '50 A (40A × 1.25 = 50A)', '30 A'], a: 2, exp: 'Los cargadores EV son cargas continuas (≥3 horas), por lo que el circuito debe dimensionarse al 125% (40A × 1.25 = 50A).' },
        { q: '¿Cuál es la separación mínima entre dos varillas de tierra (Ground Rods) de 8 pies según NEC 250.53?', opts: ['2 pies', '4 pies', '6 pies', '20 pies'], a: 2, exp: 'NEC 250.53(A)(3) requiere al menos 6 pies de separación entre electrodos de varilla.' }
      ]
    },
    {
      num: 6,
      title: 'Cálculo de Carga Residencial NEC Art. 220 y Checklist de Inspección',
      subtitle: 'Cómo verificar si el servicio 100A/200A del plano es suficiente y aprobar la inspección a la primera',
      svg: null,
      sections: [
        {
          heading: '6.1 Método Estándar NEC Art. 220 paso a paso',
          body: 'Antes de comprar el panel principal, el electricista o maestro verifica la demanda total en Volt-Amperios (VA) según el Artículo 220 del NEC:',
          table: {
            headers: ['Paso', 'Cálculo NEC Art. 220', 'Ejemplo (Casa 2,000 ft²)'],
            rows: [
              ['1. Iluminación y tomas generales', 'Área (ft²) × 3 VA/ft²', '2,000 × 3 = 6,000 VA'],
              ['2. Small Appliances + Laundry', 'Mín. 2× 1,500 VA + 1× 1,500 VA', '4,500 VA'],
              ['3. Factor de demanda general', '100% primeros 3,000 VA + 35% resto', '3,000 + (7,500 × 0.35) = 5,625 VA'],
              ['4. Estufa, Secadora, Equipos fijos', 'Según NEC 220.53 / 220.54 / 220.55', 'Range 8,000 VA + Dryer 5,000 VA + WH 4,500 VA'],
              ['5. HVAC (Mayor entre Calor o A/C)', '100% de la mayor carga térmica', '5,000 VA (A/C)'],
              ['6. Amperaje total de servicio', 'VA Totales ÷ 240 V', '28,125 VA ÷ 240V = 117.2 A → Panel 150A o 200A']
            ]
          }
        },
        {
          heading: '6.2 Checklist de Inspección Residencial (Rough-in y Final)',
          body: 'Repasa estos 8 puntos críticos antes de llamar al inspector municipal en EE. UU.:',
          table: {
            headers: ['#', 'Punto de Verificación NEC', 'Criterio de Aprobación'],
            rows: [
              ['1', 'Espacio de trabajo del Panel (NEC 110.26)', '36" libre al frente, 30" de ancho y altura libre de 6.5 ft. ¡Nunca en closet de ropa ni baño!'],
              ['2', 'Protección física de cables (Nail Plates)', 'Placa metálica (1/16") obligatoria cuando el agujero en el stud está a menos de 1-1/4" del borde.'],
              ['3', 'Grapado de NM-B (NEC 334.30)', 'Dentro de 12" de caja metálica (8" si es plástica sin clamp) y cada 4.5 ft máximo.'],
              ['4', 'Llenado de caja (Box Fill NEC 314.16)', 'Respetar volumen en pulgadas cúbicas (2.0 in³ por #14, 2.25 in³ por #12).'],
              ['5', 'Dispositivos TR / WR / GFCI / AFCI', 'Verificar prueba física del botón TEST/RESET en cada GFCI y AFCI.'],
              ['6', 'Directorio del Panel (NEC 408.4)', 'Cada breaker rotulado con ubicación clara en el Panel Schedule.'],
              ['7', 'Grounding & Bonding (NEC 250)', '2 Ground Rods verificables, puente de tubería de agua fría/gas si aplica y torqueado en terminales.'],
              ['8', 'Smoke & CO Alarms', '1 en cada dormitorio, 1 fuera de áreas de dormir y 1 en cada nivel, todos interconectados.']
            ]
          },
          callout: 'Consejo de campo: el 70% de las fallas en Rough-in Inspection se deben a falta de Nail Plates, cables sin grapar cerca de la caja o cajas sobrellenadas. Revisarlo 15 minutos antes ahorra días de retraso.'
        }
      ],
      quiz: [
        { q: 'Según NEC Art. 220, ¿cuántos VA por pie cuadrado se usan para iluminación y tomas generales en una vivienda?', opts: ['1 VA/ft²', '2 VA/ft²', '3 VA/ft²', '5 VA/ft²'], a: 2, exp: 'NEC Tabla 220.12 / 220.14(J) establece 3 VA por pie cuadrado para cargas generales de vivienda.' },
        { q: '¿Qué espacio libre mínimo al frente de un panel residencial de 120/240V exige NEC 110.26?', opts: ['24 pulgadas', '30 pulgadas', '36 pulgadas (3 pies)', '48 pulgadas'], a: 2, exp: 'NEC 110.26 exige 36 pulgadas de profundidad libre al frente y 30 pulgadas de ancho.' },
        { q: '¿En qué ubicación está ESTRICTAMENTE PROHIBIDO instalar un panel de breakers residencial según NEC 240.24?', opts: ['Garaje', 'Sótano', 'Dentro de un baño o closet de ropa', 'Pasillo'], a: 2, exp: 'Los paneles de sobrecorriente no pueden ubicarse en baños (240.24(E)) ni cerca de materiales fácilmente inflamables como closets de ropa (240.24(D)).' },
        { q: '¿Cuándo es obligatorio instalar una Nail Plate (placa protectora) en un stud de madera?', opts: ['Siempre en todos los studs', 'Cuando el borde del agujero queda a menos de 1-1/4 pulgadas del borde del stud', 'Solo en circuitos 240V', 'Nunca en cable NM-B'], a: 1, exp: 'NEC 300.4(A)(1) exige placa de acero de al menos 1/16" si el agujero está a menos de 1-1/4" del borde donde entrarán clavos o tornillos de drywall.' },
        { q: 'En el cálculo Art. 220, ¿cuál es el factor de demanda para la carga general que excede los primeros 3,000 VA (hasta 120,000 VA)?', opts: ['100%', '75%', '50%', '35%'], a: 3, exp: 'NEC Tabla 220.42 aplica 100% a los primeros 3,000 VA y 35% al resto hasta 120,000 VA.' },
        { q: '¿Cuánto volumen de caja (Box Fill NEC 314.16) consume cada conductor calibre 12 AWG?', opts: ['1.50 in³', '2.00 in³', '2.25 in³', '3.00 in³'], a: 2, exp: 'Según NEC Tabla 314.16(B), un conductor #14 AWG ocupa 2.00 in³ y un #12 AWG ocupa 2.25 in³.' }
      ]
    }
  ];

  var FINAL_EXAM = [
    { q: '¿Cuál es el voltaje y frecuencia estándar de una vivienda en Estados Unidos?', opts: ['120V únicamente a 400 Hz', '120/240V Split-Phase a 60 Hz', '120/208V trifásico únicamente', '277/480V a 60 Hz'], a: 1, exp: 'Las viviendas en EE. UU. operan con servicio monofásico Split-Phase 120/240V a 60 Hz.' },
    { q: '¿Qué escala imperial es estándar en planos eléctricos residenciales de EE. UU.?', opts: ['1/4" = 1′-0"', '1/16" = 1′-0"', '1:100', '1" = 20′'], a: 0, exp: '1/4" = 1′-0" es la escala estándar para Floor Plans y Electrical Plans residenciales.' },
    { q: '¿Qué significa la abreviatura "AFF" en una nota del plano?', opts: ['All Feeders Fused', 'Above Finished Floor (altura sobre piso terminado)', 'Arc Fault Feeder', 'Aluminum Flat Flex'], a: 1, exp: 'AFF indica la altura exacta de montaje desde el piso ya terminado.' },
    { q: '¿Qué protege el dispositivo GFCI y a qué umbral aproximado dispara?', opts: ['Incendios por arco / 15A', 'Personas contra descarga eléctrica / 4–6 mA', 'Sobrecarga térmica / 20A', 'Picos de rayos / 100A'], a: 1, exp: 'El GFCI Clase A protege la vida humana disparando entre 4 y 6 miliamperios de fuga a tierra.' },
    { q: '¿Cuál es la distancia máxima entre tomacorrientes en la pared de una sala según NEC 210.52(A)?', opts: ['6 pies', '8 pies', '12 pies', '15 pies'], a: 2, exp: 'Regla 6′/12′: máximo 6 ft desde una puerta y máximo 12 ft entre tomacorrientes.' },
    { q: '¿Cuál es la distancia máxima entre tomacorrientes en una encimera (countertop) de cocina?', opts: ['12 pulgadas', '24 pulgadas', '48 pulgadas (4 pies)', '72 pulgadas'], a: 2, exp: 'Ningún punto de la encimera puede quedar a más de 24" de una toma, es decir máximo 48" entre tomas.' },
    { q: '¿Cuántos circuitos de 20A exige el NEC como mínimo para Small Appliances de cocina?', opts: ['1', '2', '3', '4'], a: 1, exp: 'NEC 210.11(C)(1) exige mínimo dos circuitos ramales de 20A (12 AWG).' },
    { q: '¿Qué color de chaqueta tiene el cable NM-B (Romex) 12 AWG?', opts: ['Blanco', 'Amarillo', 'Naranja', 'Negro'], a: 1, exp: '14 AWG es blanco, 12 AWG es amarillo, 10 AWG es naranja.' },
    { q: '¿Qué color de chaqueta tiene el cable NM-B (Romex) 10 AWG?', opts: ['Blanco', 'Amarillo', 'Naranja', 'Verde'], a: 2, exp: 'El cable NM-B 10 AWG (30A) se identifica por su chaqueta naranja.' },
    { q: '¿Dónde va conectado el Main Bonding Jumper (unión Neutro–Tierra)?', opts: ['En el panel principal (Service Disconnect) únicamente', 'En cada subpanel', 'En los tomacorrientes GFCI', 'En el medidor solamente'], a: 0, exp: 'Neutro y Tierra se unen solo una vez en el primer medio de desconexión.' },
    { q: '¿Qué calibre de aluminio (AL) se usa para una acometida residencial de 200A según NEC 310.12?', opts: ['1/0 AWG AL', '2/0 AWG AL', '4/0 AWG AL', '6 AWG AL'], a: 2, exp: 'NEC 310.12 permite 4/0 AWG Aluminio o 2/0 AWG Cobre para servicio residencial de 200A.' },
    { q: '¿Qué tipo de interruptor se simboliza como "S3" en un plano EE. UU.?', opts: ['Single-Pole', 'Three-Way Switch', 'Four-Way Switch', 'Switch con sensor'], a: 1, exp: 'S3 es un Three-Way Switch para controlar luz desde 2 ubicaciones.' },
    { q: '¿Qué cable se utiliza entre dos interruptores 3-Way para llevar los dos viajeros + neutro/retorno?', opts: ['14/2 NM-B', '14/3 NM-B', '10/2 NM-B', '6/3 NM-B'], a: 1, exp: 'Un cable de 3 conductores + tierra (14/3 o 12/3) provee los viajeros necesarios y permite cumplir con neutro en caja.' },
    { q: '¿Qué significa "HR-7" en un plano eléctrico residencial?', opts: ['Altura 7 pies', 'Home Run hacia el circuito #7 del panel', '7 tomacorrientes en paralelo', 'Circuito de calefacción'], a: 1, exp: 'HR indica el Home Run hacia el circuito correspondiente del panel.' },
    { q: '¿Qué protección especial exige el NEC en dormitorios (Bedrooms)?', opts: ['Solo GFCI', 'AFCI (Arc-Fault) obligatorio', 'Solo breaker térmico estándar', 'NEMA 4X'], a: 1, exp: 'NEC 210.12 exige protección AFCI en dormitorios y prácticamente todas las áreas habitables.' },
    { q: '¿Cuál es el breaker y receptáculo estándar para una secadora eléctrica nueva de 120/240V?', opts: ['20A / NEMA 5-20R', '30A 2-Pole / NEMA 14-30R', '50A 2-Pole / NEMA 14-50R', '15A / NEMA 5-15R'], a: 1, exp: 'Las secadoras residenciales usan circuito dedicado de 30A (10/3 CU) con NEMA 14-30R de 4 hilos.' },
    { q: '¿Cuál es el espacio libre mínimo al frente de un panel residencial según NEC 110.26?', opts: ['24 pulgadas', '30 pulgadas', '36 pulgadas (3 pies)', '60 pulgadas'], a: 2, exp: '36 pulgadas de profundidad libre al frente y 30 pulgadas de ancho.' },
    { q: '¿Qué carga unitaria aplica NEC Art. 220 por pie cuadrado para iluminación y tomas generales?', opts: ['1.5 VA/ft²', '3 VA/ft²', '5 VA/ft²', '10 VA/ft²'], a: 1, exp: '3 VA/ft² es la base del Método Estándar NEC Art. 220 para viviendas.' },
    { q: '¿Cuándo se requiere una Nail Plate metálica en un stud de madera?', opts: ['Cuando el agujero está a menos de 1-1/4" del borde del stud', 'Cuando el agujero está a más de 2" del borde', 'Solo en paredes exteriores', 'Nunca'], a: 0, exp: 'NEC 300.4 exige placa protectora de acero si el cable queda a menos de 1-1/4" de la cara del stud.' },
    { q: '¿Qué exige NEC 406.9 para un tomacorriente exterior (Exterior Receptacle)?', opts: ['Solo tapa de plástico plana', 'Receptáculo Weather-Resistant (WR) + GFCI + cubierta Extra-Duty In-Use', 'Breaker de 30A', 'Cable sin tierra'], a: 1, exp: 'En exteriores se requiere GFCI, receptáculo WR y cubierta Weatherproof In-Use Extra-Duty.' }
  ];

  var ROOM_RULES = {
    cocina: {
      name: 'Cocina — Encimeras (Kitchen Countertops)',
      circuit: 'Mín. 2 circuitos dedicados 20A (12 AWG Amarillo)',
      gfci: 'SÍ · Obligatorio (NEC 210.8(A)(6))',
      afci: 'SÍ · Obligatorio (NEC 210.12) → Usar Breaker Dual-Function',
      trwr: 'Tamper-Resistant (TR) obligatorio',
      spacing: 'Máx. 24" (2 ft) desde borde · Máx. 48" (4 ft) entre tomas',
      nec: 'NEC 210.52(C) & 210.11(C)(1)',
      tip: 'No mezcles iluminación del techo en los 2 circuitos de Small Appliances de encimera.'
    },
    bano: {
      name: 'Baño (Bathroom)',
      circuit: '1 circuito dedicado 20A (12 AWG) para tomacorrientes de baño',
      gfci: 'SÍ · Obligatorio en todos los tomacorrientes (NEC 210.8(A)(1))',
      afci: 'No obligatorio por NEC base (verificar enmienda local)',
      trwr: 'Tamper-Resistant (TR) obligatorio',
      spacing: 'Al menos 1 toma dentro de 36" (3 ft) del borde exterior del lavabo',
      nec: 'NEC 210.11(C)(3) & 210.52(D)',
      tip: 'Nunca instales un panel de breakers ni luminarias colgantes dentro de la zona de ducha.'
    },
    dormitorio: {
      name: 'Dormitorio / Sala / Comedor',
      circuit: '15A (14 AWG Blanco) o 20A (12 AWG Amarillo)',
      gfci: 'No obligatorio (salvo si está a ≤6 ft de un lavabo)',
      afci: 'SÍ · Obligatorio (NEC 210.12)',
      trwr: 'Tamper-Resistant (TR) obligatorio',
      spacing: 'Regla 6′/12′: máx. 6 ft de puerta, máx. 12 ft entre tomas, pared ≥2 ft lleva toma',
      nec: 'NEC 210.52(A) & 210.12',
      tip: 'Recuerda instalar 1 Smoke Alarm 120V interconectado (14/3) dentro de cada dormitorio.'
    },
    lavanderia: {
      name: 'Lavandería (Laundry Area)',
      circuit: '1 circuito dedicado 20A (12 AWG) + 30A 240V (10/3) para Dryer',
      gfci: 'SÍ · Obligatorio (NEC 210.8(A)(10))',
      afci: 'SÍ · Obligatorio (NEC 210.12) → Breaker Dual-Function 20A',
      trwr: 'Tamper-Resistant (TR) obligatorio',
      spacing: 'Al menos 1 tomacorriente 20A cerca de la lavadora',
      nec: 'NEC 210.11(C)(2) & 210.52(F)',
      tip: 'La secadora eléctrica moderna requiere receptáculo NEMA 14-30R de 4 hilos (L1, L2, Neutro, Tierra).'
    },
    garaje: {
      name: 'Garaje (Garage)',
      circuit: 'Mín. 1 circuito dedicado 20A (12 AWG) exclusivo para tomas de garaje',
      gfci: 'SÍ · Obligatorio en TODOS los tomacorrientes 125V–250V (NEC 210.8(A)(2))',
      afci: 'No obligatorio por NEC base',
      trwr: 'Tamper-Resistant (TR) obligatorio',
      spacing: 'Al menos 1 toma por cada espacio de vehículo (car bay)',
      nec: 'NEC 210.11(C)(4) & 210.52(G)(1)',
      tip: 'Si agregas cargador EV Level 2 (50A), calcula el cable y breaker al 125% por ser carga continua.'
    },
    exterior: {
      name: 'Exteriores (Front & Back Exterior)',
      circuit: '15A o 20A (recomendado 20A 12 AWG)',
      gfci: 'SÍ · Obligatorio (NEC 210.8(A)(3))',
      afci: 'No obligatorio',
      trwr: 'Weather-Resistant (WR) + Tamper-Resistant (TR) + Tapa Extra-Duty In-Use',
      spacing: 'Mín. 1 en frente y 1 atrás, a ≤6.5 ft sobre el nivel del suelo',
      nec: 'NEC 210.52(E) & 406.9(B)',
      tip: 'Sella correctamente la caja exterior con silicón para evitar filtración de agua al muro.'
    }
  };

  function renderSectionHtml(sec, esc) {
    var h = '<h3>' + esc(sec.heading) + '</h3>';
    if (sec.body) h += '<p>' + esc(sec.body) + '</p>';
    if (sec.table) {
      h += '<div class="eae-table-wrap"><table class="eae-table"><thead><tr>';
      sec.table.headers.forEach(function (th) { h += '<th>' + esc(th) + '</th>'; });
      h += '</tr></thead><tbody>';
      sec.table.rows.forEach(function (row) {
        h += '<tr>';
        row.forEach(function (cell) { h += '<td>' + esc(cell) + '</td>'; });
        h += '</tr>';
      });
      h += '</tbody></table></div>';
    }
    if (sec.callout) {
      h += '<div class="eae-callout gold"><b>💡 En obra EE. UU.:</b> ' + esc(sec.callout) + '</div>';
    }
    return h;
  }

  function mount(root) {
    var H = window.EAE_HUB;
    var esc = H.esc;
    var state = { tab: 'modulos', activeMod: null, room: 'cocina' };

    function render() {
      var prog = H.getCourseProgress(COURSE_ID);
      var pct = H.calcCoursePct(COURSE_ID, MODULES.length);

      var html =
        H.renderTopBar({ inCourse: true, courseLabel: 'CURSO 2 · PLANOS RESIDENCIALES EE. UU.' }) +
        '<section class="eae-course-hero"><div class="eae-course-hero-in">' +
        '<div class="eae-kicker">🏠 100% Estados Unidos · NEC (NFPA 70) · 120/240V · 60 Hz · AWG</div>' +
        '<h1>CURSO DE LECTURA DE PLANOS RESIDENCIALES (EE. UU.)</h1>' +
        '<p>Domina la interpretación y diseño en obra de viviendas 120/240V Split-Phase: simbología NEC, circuitos 3-way/4-way, reglas GFCI/AFCI por habitación, panel 200A y cálculo Art. 220. Avance actual: <b>' + pct + '%</b>.</p>' +
        '</div></section>' +
        '<nav class="eae-tabs"><div class="eae-tabs-in">' +
        '<button type="button" class="eae-tab ' + (state.tab === 'modulos' ? 'active' : '') + '" data-tab="modulos">📚 Módulos (6)</button>' +
        '<button type="button" class="eae-tab ' + (state.tab === 'simuladores' ? 'active' : '') + '" data-tab="simuladores">⚡ Simuladores NEC (2)</button>' +
        '<button type="button" class="eae-tab ' + (state.tab === 'examen' ? 'active' : '') + '" data-tab="examen">🎓 Examen Final (20)</button>' +
        '</div></nav>' +
        '<main class="eae-wrap" id="resMainBody"></main>';

      root.innerHTML = html;
      H.wireTopBar(root);
      root.querySelectorAll('[data-tab]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.tab = b.getAttribute('data-tab');
          state.activeMod = null;
          render();
        });
      });

      var body = document.getElementById('resMainBody');
      if (state.tab === 'modulos') {
        if (state.activeMod != null) renderModuleDetail(body, MODULES[state.activeMod]);
        else renderModuleGrid(body, prog);
      } else if (state.tab === 'simuladores') {
        renderSimulators(body);
      } else if (state.tab === 'examen') {
        H.renderQuizBlock(body, {
          courseId: COURSE_ID,
          quizId: 'final',
          isExam: true,
          title: 'Examen Final · Planos Residenciales EE. UU. (NEC · 80% para aprobar)',
          passPct: 80,
          questions: FINAL_EXAM
        });
      }
    }

    function renderModuleGrid(body, prog) {
      var h = '<div class="eae-mod-grid">';
      MODULES.forEach(function (m, idx) {
        var isDone = prog.doneModules.indexOf(m.num) !== -1;
        var qScore = prog.quizScores['m' + m.num];
        h += '<button type="button" class="eae-mod-card ' + (isDone ? 'done' : '') + '" data-open-mod="' + idx + '">' +
          '<div class="eae-mod-head"><span class="eae-mod-pill">Módulo ' + m.num + '</span>' +
          '<span style="font-size:12px;font-weight:800;color:' + (isDone ? '#15803d' : '#64748b') + '">' + (isDone ? '✅ Completado' : 'Pendiente') + '</span></div>' +
          '<h3>' + esc(m.title) + '</h3>' +
          '<p style="margin:0;font-size:13.5px;color:#475569">' + esc(m.subtitle) + '</p>' +
          '<div class="eae-mod-meta"><span>📖 ' + m.sections.length + ' lecciones</span><span>📝 Quiz (' + m.quiz.length + ' preg.)</span>' +
          (qScore != null ? '<span>🏆 Mejor: ' + qScore + '%</span>' : '') + '</div>' +
          '</button>';
      });
      h += '</div>';
      body.innerHTML = h;
      body.querySelectorAll('[data-open-mod]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.activeMod = Number(btn.getAttribute('data-open-mod'));
          render();
          window.scrollTo(0, 0);
        });
      });
    }

    function renderModuleDetail(body, m) {
      var prog = H.getCourseProgress(COURSE_ID);
      var isDone = prog.doneModules.indexOf(m.num) !== -1;
      var h =
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;flex-wrap:wrap">' +
        '<button type="button" class="eae-btn-top solid" id="resBackMods">← Todos los módulos</button>' +
        '<button type="button" class="eae-btn-top ' + (isDone ? 'solid' : 'ghost') + '" style="background:' + (isDone ? '#15803d' : '#0f172a') + ';color:#fff;border-color:' + (isDone ? '#15803d' : '#0f172a') + '" id="resToggleDone">' +
        (isDone ? '✅ Módulo completado' : 'Marcar módulo como completado') + '</button>' +
        '</div>' +
        '<article class="eae-lesson-box">' +
        '<span class="eae-mod-pill">Módulo ' + m.num + ' de ' + MODULES.length + '</span>' +
        '<h2 style="margin-top:8px">' + esc(m.title) + '</h2>' +
        '<p style="color:#475569;font-weight:600">' + esc(m.subtitle) + '</p>';

      if (m.image) {
        h += '<div class="eae-bp-grid"><div class="eae-bp-card" data-lb-src="' + esc(m.image.file) + '" data-lb-cap="' + esc(m.image.caption) + '">' +
          '<img src="' + esc(m.image.file) + '" alt="' + esc(m.image.caption) + '">' +
          '<div class="eae-bp-cap"><span>' + esc(m.image.caption) + '</span><span class="eae-bp-zoom">🔍 Ampliar</span></div>' +
          '</div></div>';
      }
      if (m.svg && SVGS[m.svg]) h += SVGS[m.svg];
      m.sections.forEach(function (sec) { h += renderSectionHtml(sec, esc); });
      h += '</article><div id="resModQuiz"></div>';

      body.innerHTML = h;
      document.getElementById('resBackMods').addEventListener('click', function () { state.activeMod = null; render(); });
      document.getElementById('resToggleDone').addEventListener('click', function () {
        var pr = H.getCourseProgress(COURSE_ID);
        var i = pr.doneModules.indexOf(m.num);
        if (i === -1) pr.doneModules.push(m.num);
        else pr.doneModules.splice(i, 1);
        H.saveCourseProgress(COURSE_ID, pr);
        render();
      });
      body.querySelectorAll('[data-lb-src]').forEach(function (card) {
        card.addEventListener('click', function () {
          H.openLightbox(card.getAttribute('data-lb-src'), card.getAttribute('data-lb-cap'));
        });
      });
      H.renderQuizBlock(document.getElementById('resModQuiz'), {
        courseId: COURSE_ID,
        quizId: 'm' + m.num,
        isExam: false,
        title: 'Quiz del Módulo ' + m.num + ' · ' + m.title,
        passPct: 80,
        questions: m.quiz
      });
    }

    function renderSimulators(body) {
      var r = ROOM_RULES[state.room];
      var html =
        /* SIMULADOR 1: GFCI / AFCI por Habitación NEC */
        '<section class="eae-sim-card">' +
        '<div class="eae-sim-head"><h3>🏠 Simulador 1 · Requisitos GFCI / AFCI y Circuitos por Habitación (NEC)</h3><span class="eae-badge gold">NEC 210.8 · 210.12 · 210.52</span></div>' +
        '<div class="eae-sim-body">' +
        '<p style="margin-top:0;color:#475569">Selecciona cualquier ambiente de una casa en Estados Unidos para verificar al instante el circuito, calibre AWG, protección GFCI/AFCI y espaciamiento exigido por el NEC.</p>' +
        '<div class="eae-chip-row">' +
        Object.keys(ROOM_RULES).map(function (k) {
          return '<button type="button" class="eae-chip ' + (state.room === k ? 'active' : '') + '" data-room="' + k + '">' + esc(ROOM_RULES[k].name.split(' (')[0]) + '</button>';
        }).join('') +
        '</div>' +
        '<div class="eae-lesson-box" style="margin-bottom:0;background:#f8fafc">' +
        '<h3 style="margin-top:0;border:0;padding:0;color:#0f172a">' + esc(r.name) + '</h3>' +
        '<div class="eae-table-wrap"><table class="eae-table"><tbody>' +
        '<tr><th>Circuito / Calibre</th><td><b>' + esc(r.circuit) + '</b></td></tr>' +
        '<tr><th>Protección GFCI</th><td>' + esc(r.gfci) + '</td></tr>' +
        '<tr><th>Protección AFCI</th><td>' + esc(r.afci) + '</td></tr>' +
        '<tr><th>Tipo de Dispositivo</th><td>' + esc(r.trwr) + '</td></tr>' +
        '<tr><th>Regla de Ubicación</th><td>' + esc(r.spacing) + '</td></tr>' +
        '<tr><th>Referencia Código</th><td><b>' + esc(r.nec) + '</b></td></tr>' +
        '</tbody></table></div>' +
        '<div class="eae-callout gold"><b>💡 Consejo de inspección:</b> ' + esc(r.tip) + '</div>' +
        '</div></div></section>' +

        /* SIMULADOR 2: Calculadora Panel Residencial 120/240V 200A NEC Art. 220 */
        '<section class="eae-sim-card">' +
        '<div class="eae-sim-head"><h3>⚡ Simulador 2 · Calculadora de Panel Residencial 120/240V (NEC Art. 220)</h3><span class="eae-badge gold">100A / 150A / 200A / 400A</span></div>' +
        '<div class="eae-sim-body"><div class="eae-sim-grid">' +
        '<div>' +
        '<div class="eae-ctrl-group"><label><span>Área habitable (Square Feet)</span><b id="resSqftVal">2,200 ft²</b></label><input type="range" id="resSqft" min="800" max="5000" step="100" value="2200"></div>' +
        '<div class="eae-ctrl-group"><label><span>Circuitos Small Appliance (20A)</span><b id="resSaVal">2</b></label><input type="range" id="resSa" min="2" max="5" step="1" value="2"></div>' +
        '<div class="eae-ctrl-group"><label><span>Equipos 240V incluidos en el plano:</span></label>' +
        '<div class="eae-chip-row" style="margin-top:6px">' +
        '<label style="display:flex;align-items:center;gap:6px;background:#f1f5f9;padding:8px 10px;border-radius:10px;font-size:12.5px;cursor:pointer"><input type="checkbox" id="eqRange" checked> Estufa (8 kVA)</label>' +
        '<label style="display:flex;align-items:center;gap:6px;background:#f1f5f9;padding:8px 10px;border-radius:10px;font-size:12.5px;cursor:pointer"><input type="checkbox" id="eqDryer" checked> Secadora (5 kVA)</label>' +
        '<label style="display:flex;align-items:center;gap:6px;background:#f1f5f9;padding:8px 10px;border-radius:10px;font-size:12.5px;cursor:pointer"><input type="checkbox" id="eqWh" checked> Water Heater (4.5 kVA)</label>' +
        '<label style="display:flex;align-items:center;gap:6px;background:#f1f5f9;padding:8px 10px;border-radius:10px;font-size:12.5px;cursor:pointer"><input type="checkbox" id="eqHvac" checked> HVAC A/C (6 kVA)</label>' +
        '<label style="display:flex;align-items:center;gap:6px;background:#f1f5f9;padding:8px 10px;border-radius:10px;font-size:12.5px;cursor:pointer"><input type="checkbox" id="eqEv"> Cargador EV 50A (9.6 kVA)</label>' +
        '</div></div></div>' +
        '<div>' +
        '<div class="eae-kpi-grid">' +
        '<div class="eae-kpi"><span>Demanda NEC Art. 220</span><strong id="resKvaOut">—</strong></div>' +
        '<div class="eae-kpi"><span>Corriente a 240V</span><strong id="resAmpOut">—</strong></div>' +
        '<div class="eae-kpi ok"><span>Panel Recomendado</span><strong id="resPanelOut">—</strong></div>' +
        '<div class="eae-kpi"><span>Conductor Acometida</span><strong id="resWireOut" style="font-size:18px">—</strong></div>' +
        '</div>' +
        '<div class="eae-callout" id="resCalcNote" style="margin-top:12px"></div>' +
        '</div></div></div></section>';

      body.innerHTML = html;

      body.querySelectorAll('[data-room]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.room = b.getAttribute('data-room');
          renderSimulators(body);
        });
      });

      function recalc() {
        var sqft = Number(document.getElementById('resSqft').value);
        var sa = Number(document.getElementById('resSa').value);
        document.getElementById('resSqftVal').textContent = sqft.toLocaleString() + ' ft²';
        document.getElementById('resSaVal').textContent = sa;

        var gen = sqft * 3 + sa * 1500 + 1500; // +1500 Laundry
        var genDemand = Math.min(gen, 3000) + Math.max(0, gen - 3000) * 0.35;
        var extra = 0;
        if (document.getElementById('eqRange').checked) extra += 8000;
        if (document.getElementById('eqDryer').checked) extra += 5000;
        if (document.getElementById('eqWh').checked) extra += 4500;
        if (document.getElementById('eqHvac').checked) extra += 6000;
        if (document.getElementById('eqEv').checked) extra += 9600;

        var totalVa = Math.round(genDemand + extra);
        var amps = totalVa / 240;
        var panel = '100A';
        var wire = '4 AWG CU / 2 AWG AL';
        if (amps > 200) { panel = '400A (2×200A)'; wire = '400 kcmil CU / 600 kcmil AL'; }
        else if (amps > 150) { panel = '200A'; wire = '2/0 CU / 4/0 AL'; }
        else if (amps > 100) { panel = '150A–200A'; wire = '1/0 CU / 3/0 AL (o 200A)'; }

        document.getElementById('resKvaOut').textContent = (totalVa / 1000).toFixed(1) + ' kVA';
        document.getElementById('resAmpOut').textContent = amps.toFixed(1) + ' A';
        document.getElementById('resPanelOut').textContent = panel;
        document.getElementById('resWireOut').textContent = wire;
        document.getElementById('resCalcNote').innerHTML =
          '<b>Desglose NEC 220:</b> Carga general conectada ' + gen.toLocaleString() + ' VA → con factor de demanda (100% primeros 3 kVA + 35% resto) = <b>' +
          Math.round(genDemand).toLocaleString() + ' VA</b> + cargas fijas 240V (<b>' + extra.toLocaleString() + ' VA</b>) = <b>' + totalVa.toLocaleString() + ' VA ÷ 240V</b>.';
      }

      ['resSqft', 'resSa', 'eqRange', 'eqDryer', 'eqWh', 'eqHvac', 'eqEv'].forEach(function (id) {
        document.getElementById(id).addEventListener('input', recalc);
        document.getElementById(id).addEventListener('change', recalc);
      });
      recalc();
    }

    render();
  }

  window.EAE_COURSE_PLANOS_RES = { mount: mount };
})();
