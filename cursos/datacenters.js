/* Curso 4: Infraestructura Eléctrica para Data Centers — 7 Módulos, SVGs, 2 Simuladores, Entrevista y Examen Final */
(function () {
  'use strict';

  var COURSE_ID = 'datacenters';

  var SVGS = {
    powerChain:
      '<div class="eae-svg-card"><div class="eae-svg-title">Cadena Eléctrica Crítica de un Data Center (Utility → Rack A+B)</div>' +
      '<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="175" rx="12" fill="#0f172a"/>' +
      '<rect x="12" y="34" width="84" height="86" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="2"/><text x="54" y="64" fill="#facc15" font-size="11" font-weight="800" text-anchor="middle">UTILITY</text><text x="54" y="82" fill="#cbd5e1" font-size="9.5" text-anchor="middle">13.8–34.5 kV</text><text x="54" y="98" fill="#94a3b8" font-size="9" text-anchor="middle">MV Switchgear</text>' +
      '<line x1="96" y1="77" x2="118" y2="77" stroke="#facc15" stroke-width="2.5"/>' +
      '<rect x="118" y="34" width="86" height="86" rx="8" fill="#132242" stroke="#38bdf8" stroke-width="2"/><text x="161" y="64" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">XFMR</text><text x="161" y="82" fill="#cbd5e1" font-size="9.5" text-anchor="middle">480V / 415V</text><text x="161" y="98" fill="#94a3b8" font-size="9" text-anchor="middle">Step-Down</text>' +
      '<line x1="204" y1="77" x2="226" y2="77" stroke="#38bdf8" stroke-width="2.5"/>' +
      '<rect x="226" y="34" width="96" height="86" rx="8" fill="#132242" stroke="#fb923c" stroke-width="2"/><text x="274" y="62" fill="#fb923c" font-size="11" font-weight="800" text-anchor="middle">ATS + GEN</text><text x="274" y="80" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Diésel 10–15 s</text><text x="274" y="96" fill="#94a3b8" font-size="9" text-anchor="middle">LV Switchgear</text>' +
      '<line x1="322" y1="77" x2="344" y2="77" stroke="#fb923c" stroke-width="2.5"/>' +
      '<rect x="344" y="34" width="98" height="86" rx="8" fill="#14532d" stroke="#4ade80" stroke-width="2"/><text x="393" y="62" fill="#4ade80" font-size="11" font-weight="800" text-anchor="middle">UPS ONLINE</text><text x="393" y="80" fill="#dcfce7" font-size="9.5" text-anchor="middle">0 ms · Baterías</text><text x="393" y="96" fill="#86efac" font-size="9" text-anchor="middle">5–15 min autonomía</text>' +
      '<line x1="442" y1="77" x2="464" y2="77" stroke="#4ade80" stroke-width="2.5"/>' +
      '<rect x="464" y="34" width="90" height="86" rx="8" fill="#132242" stroke="#c084fc" stroke-width="2"/><text x="509" y="62" fill="#c084fc" font-size="11" font-weight="800" text-anchor="middle">PDU / STS</text><text x="509" y="80" fill="#cbd5e1" font-size="9.5" text-anchor="middle">480→208V</text><text x="509" y="96" fill="#94a3b8" font-size="9" text-anchor="middle">STS &lt;4–8 ms</text>' +
      '<line x1="554" y1="77" x2="576" y2="77" stroke="#c084fc" stroke-width="2.5"/>' +
      '<rect x="576" y="34" width="76" height="86" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/><text x="614" y="64" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">RPP /</text><text x="614" y="80" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">BUSWAY</text><text x="614" y="98" fill="#94a3b8" font-size="9" text-anchor="middle">A + B Feeds</text>' +
      '<line x1="652" y1="77" x2="672" y2="77" stroke="#facc15" stroke-width="2.5"/>' +
      '<rect x="672" y="34" width="76" height="86" rx="8" fill="#7c2d12" stroke="#facc15" stroke-width="2"/><text x="710" y="64" fill="#fde047" font-size="11" font-weight="800" text-anchor="middle">RACK IT</text><text x="710" y="82" fill="#fed7aa" font-size="9.5" text-anchor="middle">Dual PSU</text><text x="710" y="98" fill="#fdba74" font-size="9" text-anchor="middle">rPDU A + B</text>' +
      '<text x="380" y="152" fill="#cbd5e1" font-size="11" text-anchor="middle">En topología 2N (Tier IV), esta cadena completa se duplica en Ruta A y Ruta B independientes sin Single Point of Failure (SPOF).</text>' +
      '</svg></div>',

    tiers:
      '<div class="eae-svg-card"><div class="eae-svg-title">Arquitectura de Redundancia Uptime Institute · Tiers I a IV</div>' +
      '<svg viewBox="0 0 760 160" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="160" rx="12" fill="#0f172a"/>' +
      '<rect x="16" y="20" width="172" height="120" rx="10" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/><text x="102" y="46" fill="#e2e8f0" font-size="14" font-weight="800" text-anchor="middle">TIER I · N</text><text x="102" y="68" fill="#facc15" font-size="12" font-weight="700" text-anchor="middle">99.671% Uptime</text><text x="102" y="88" fill="#cbd5e1" font-size="10.5" text-anchor="middle">1 ruta · Sin redundancia</text><text x="102" y="108" fill="#f87171" font-size="10" text-anchor="middle">28.8 h downtime/año</text>' +
      '<rect x="202" y="20" width="172" height="120" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/><text x="288" y="46" fill="#38bdf8" font-size="14" font-weight="800" text-anchor="middle">TIER II · N+1</text><text x="288" y="68" fill="#facc15" font-size="12" font-weight="700" text-anchor="middle">99.741% Uptime</text><text x="288" y="88" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Equipos N+1 · 1 ruta</text><text x="288" y="108" fill="#fbbf24" font-size="10" text-anchor="middle">22.0 h downtime/año</text>' +
      '<rect x="388" y="20" width="172" height="120" rx="10" fill="#132242" stroke="#facc15" stroke-width="2"/><text x="474" y="46" fill="#facc15" font-size="14" font-weight="800" text-anchor="middle">TIER III · N+1</text><text x="474" y="68" fill="#4ade80" font-size="12" font-weight="700" text-anchor="middle">99.982% Uptime</text><text x="474" y="88" fill="#cbd5e1" font-size="10.5" text-anchor="middle">Mant. Concurrente</text><text x="474" y="108" fill="#86efac" font-size="10" text-anchor="middle">1.6 h downtime/año</text>' +
      '<rect x="574" y="20" width="170" height="120" rx="10" fill="#14532d" stroke="#4ade80" stroke-width="2"/><text x="659" y="46" fill="#4ade80" font-size="14" font-weight="800" text-anchor="middle">TIER IV · 2N</text><text x="659" y="68" fill="#fde047" font-size="12" font-weight="700" text-anchor="middle">99.995% Uptime</text><text x="659" y="88" fill="#dcfce7" font-size="10.5" text-anchor="middle">Tolerante a Fallos</text><text x="659" y="108" fill="#86efac" font-size="10" text-anchor="middle">26.3 min downtime/año</text>' +
      '</svg></div>',

    cooling:
      '<div class="eae-svg-card"><div class="eae-svg-title">Contención Hot Aisle / Cold Aisle · Estándar ASHRAE TC 9.9 (64.4°F–80.6°F)</div>' +
      '<svg viewBox="0 0 760 175" xmlns="http://www.w3.org/2000/svg"><rect width="760" height="175" rx="12" fill="#0f172a"/>' +
      '<rect x="24" y="30" width="120" height="110" rx="10" fill="#1e3a8a" stroke="#38bdf8" stroke-width="2"/><text x="84" y="74" fill="#38bdf8" font-size="13" font-weight="800" text-anchor="middle">CRAC / CRAH</text><text x="84" y="94" fill="#e0f2fe" font-size="10.5" text-anchor="middle">Suministro Aire Frío</text><text x="84" y="112" fill="#93c5fd" font-size="10" text-anchor="middle">18–27°C (64–80°F)</text>' +
      '<rect x="190" y="36" width="110" height="100" rx="8" fill="#0c4a6e" stroke="#38bdf8" stroke-dasharray="5,4"/><text x="245" y="76" fill="#7dd3fc" font-size="12" font-weight="800" text-anchor="middle">COLD AISLE</text><text x="245" y="96" fill="#e0f2fe" font-size="10" text-anchor="middle">Frente de Racks</text>' +
      '<rect x="315" y="24" width="90" height="122" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="2"/><text x="360" y="82" fill="#facc15" font-size="12" font-weight="800" text-anchor="middle">RACK IT</text><text x="360" y="100" fill="#cbd5e1" font-size="10" text-anchor="middle">42U · Blanking</text>' +
      '<rect x="420" y="36" width="120" height="100" rx="8" fill="#7f1d1d" stroke="#f87171" stroke-dasharray="5,4"/><text x="480" y="76" fill="#fca5a5" font-size="12" font-weight="800" text-anchor="middle">HOT AISLE</text><text x="480" y="96" fill="#fee2e2" font-size="10" text-anchor="middle">Descarga Trasera</text><text x="480" y="112" fill="#fecaca" font-size="9.5" text-anchor="middle">ΔT 10–15°C</text>' +
      '<rect x="555" y="24" width="90" height="122" rx="8" fill="#1e293b" stroke="#facc15" stroke-width="2"/><text x="600" y="82" fill="#facc15" font-size="12" font-weight="800" text-anchor="middle">RACK IT</text><text x="600" y="100" fill="#cbd5e1" font-size="10" text-anchor="middle">Espalda-Espalda</text>' +
      '<line x1="144" y1="86" x2="190" y2="86" stroke="#38bdf8" stroke-width="3"/><line x1="300" y1="86" x2="315" y2="86" stroke="#38bdf8" stroke-width="3"/><line x1="405" y1="86" x2="420" y2="86" stroke="#f87171" stroke-width="3"/>' +
      '<text x="698" y="80" fill="#f87171" font-size="11" font-weight="700" text-anchor="middle">Retorno</text><text x="698" y="96" fill="#fca5a5" font-size="10" text-anchor="middle">a Chiller /</text><text x="698" y="112" fill="#fca5a5" font-size="10" text-anchor="middle">Cooling Tower</text>' +
      '</svg></div>'
  };

  var MODULES = [
    {
      num: 1,
      title: 'Fundamentos, Tipos de Data Centers, Estándares y Tiers (I–IV)',
      subtitle: 'Arquitectura crítica, Uptime Institute Tiers, disponibilidad (MTBF/MTTR), PUE y DCiE',
      svg: 'tiers',
      sections: [
        {
          heading: '1.1 Clasificación de Data Centers y Estándares Clave',
          body: 'Los Data Centers modernos se clasifican en Enterprise (corporativos propios), Colocation (espacio alquilado a múltiples clientes), Hyperscale (AWS, Microsoft Azure, Google, Meta con decenas o cientos de MW) y Edge (baja latencia cerca del usuario). Los estándares de referencia en EE. UU. e internacionalmente son Uptime Institute (Tiers I–IV), ANSI/TIA-942, ASHRAE TC 9.9 (enfriamiento), NFPA 70 (NEC) y NFPA 75/76 (protección contra incendios).'
        },
        {
          heading: '1.2 Tabla Comparativa Uptime Institute Tiers I–IV',
          table: {
            headers: ['Nivel', 'Nombre', 'Redundancia', 'Mant. Concurrente', 'Uptime', 'Downtime Anual'],
            rows: [
              ['Tier I', 'Capacidad Básica', 'N (sin redundancia)', 'No', '99.671%', '28.8 h / año'],
              ['Tier II', 'Componentes Redundantes', 'N+1 en equipos clave', 'No (1 sola ruta)', '99.741%', '22.0 h / año'],
              ['Tier III', 'Mantenible Concurrentemente', 'N+1 + ruta alternativa', 'Sí (sin corte IT)', '99.982%', '1.6 h / año'],
              ['Tier IV', 'Tolerante a Fallos', '2N o 2N+1 independiente', 'Sí + tolera fallo', '99.995%', '26.3 min / año']
            ]
          },
          callout: 'Fórmulas esenciales: PUE = Potencia Total del Edificio ÷ Potencia IT (objetivo eficiente: 1.2–1.4; un PUE de 1.0 sería ideal teórico). DCiE = (1 ÷ PUE) × 100%. Disponibilidad A = MTBF ÷ (MTBF + MTTR).'
        }
      ],
      quiz: [
        { q: '¿Qué nivel de Tier permite realizar mantenimiento concurrente en cualquier equipo sin apagar la carga crítica IT?', opts: ['Tier I', 'Tier II', 'Tier III (y Tier IV)', 'Ninguno'], a: 2, exp: 'Tier III (99.982%) introduce una ruta alternativa para mantenimiento concurrente sin interrumpir servidores.' },
        { q: '¿Cuál es el uptime anual asociado a un Data Center Tier IV (2N Tolerante a Fallos)?', opts: ['99.671% (28.8 h)', '99.741% (22 h)', '99.982% (1.6 h)', '99.995% (26.3 min/año)'], a: 3, exp: 'Tier IV garantiza tolerancia automática a fallos con menos de 26.3 minutos de downtime estimado al año.' },
        { q: 'Si un Data Center consume 1.5 MW totales en la acometida y 1.0 MW llega a los servidores IT, ¿cuál es su PUE?', opts: ['0.67', '1.20', '1.50', '2.50'], a: 2, exp: 'PUE = Total Facility Power ÷ IT Power = 1.5 MW ÷ 1.0 MW = 1.50.' },
        { q: '¿Qué significa un PUE más cercano a 1.0?', opts: ['Peor eficiencia energética', 'Mayor eficiencia energética (menor desperdicio en enfriamiento y pérdidas eléctricas)', 'Más tiempo de apagón', 'Menos servidores'], a: 1, exp: 'Cuanto más cerca de 1.0 esté el PUE, mayor porcentaje de la electricidad entra realmente a los equipos de cómputo.' },
        { q: '¿Qué indica la fórmula DCiE = (1 / PUE) × 100% para un PUE de 1.25?', opts: ['50%', '65%', '80%', '125%'], a: 2, exp: '1 / 1.25 = 0.80 = 80% de eficiencia de infraestructura.' }
      ]
    },
    {
      num: 2,
      title: 'Cadena Eléctrica y Energía Crítica (Utility → Rack)',
      subtitle: 'Switchgear MV/LV, Transformadores, ATS/STS, Generadores Diésel, UPS Online, PDU, RPP y Busway',
      svg: 'powerChain',
      sections: [
        {
          heading: '2.1 Secuencia Completa de Energía Crítica',
          body: 'En un Data Center moderno en Estados Unidos la energía sigue una cadena rigurosa diseñada para que nunca exista un microcorte en los servidores: Acometida Utility (13.8–34.5 kV) → MV Switchgear → Step-Down Transformer (480V o 415V) → ATS + Generador Diésel (arranque en 10–15 s) → LV Switchgear → UPS Online Doble Conversión + Bancos de Baterías (autonomía 5–15 min, transferencia 0 ms) → PDU / STS → RPP / Overhead Busway → Rack PDU (A+B) → Servidor Dual PSU.'
        },
        {
          heading: '2.2 Niveles de Voltaje en Data Centers EE. UU.',
          table: {
            headers: ['Etapa', 'Voltaje EE. UU.', 'Aplicación'],
            rows: [
              ['Media Tensión (MV)', '13.8 kV – 34.5 kV (3Ø)', 'Acometida Utility y distribución primaria en campus Hyperscale.'],
              ['Baja Tensión Primaria', '480V / 277V (3Ø)', 'Transformadores, Generadores, LV Switchgear, UPS y Chillers.'],
              ['Alta Eficiencia Rack', '415V / 240V (3Ø)', 'Alimenta directo al Rack PDU (240V L-N) eliminando un transformador en la PDU.'],
              ['Distribución Tradicional', '208V / 120V (3Ø)', 'Salida de PDU con transformador reductor hacia RPP y racks estándar.']
            ]
          },
          callout: 'Diferencia clásica de entrevista: el ATS (Automatic Transfer Switch) conmuta entre Utility y Generator en segundos (aguas arriba del UPS). El STS (Static Transfer Switch) usa semiconductores SCR y conmuta entre dos UPS (A y B) en <4–8 ms sin apagar servidores.'
        }
      ],
      quiz: [
        { q: '¿Cuál es el tiempo de transferencia de un UPS Online de Doble Conversión ante un apagón de la red?', opts: ['10–15 segundos', '500 ms', '0 ms (continuo, el inversor siempre alimenta la carga)', '2 minutos'], a: 2, exp: 'En doble conversión online, el inversor alimenta la carga continuamente; al fallar la red las baterías toman el bus DC en 0 ms.' },
        { q: '¿Cuál es la función del Generador Diésel frente al UPS?', opts: ['El generador responde en 0 ms', 'El UPS puentea los 10–15 segundos mientras arranca el generador, y el generador sostiene la planta por 24–72+ horas', 'Ambos hacen exactamente lo mismo', 'El generador solo alimenta luces'], a: 1, exp: 'El UPS ofrece autonomía inmediata corta (5–15 min) y el generador ofrece autonomía prolongada tras arrancar y sincronizarse.' },
        { q: '¿Qué ventaja ofrece distribuir energía a 415V/240V 3Ø hasta el rack frente a 480V→208V?', opts: ['Usa cables más gruesos', 'Elimina el transformador reductor dentro de la PDU, reduciendo pérdidas de calor y mejorando el PUE', 'No requiere UPS', 'Solo sirve para iluminación'], a: 1, exp: '415V L-L entrega 240V L-N directo a las fuentes modernas de servidores sin etapa extra de transformación.' },
        { q: '¿En cuánto tiempo conmuta un STS (Static Transfer Switch) entre fuente UPS A y fuente UPS B?', opts: ['10–15 segundos', 'Menos de 4 a 8 milisegundos', '1 segundo', '5 minutos'], a: 1, exp: 'Gracias a semiconductores (SCR), el STS conmuta por debajo del tiempo de retención (hold-up time) de las fuentes de servidores.' },
        { q: '¿Qué significa RPP en un Data Hall?', opts: ['Remote Power Panel (tablero de distribución de circuitos hacia los racks)', 'Redundant Pump Pressure', 'Rack Protection Plug', 'Relay Power Phase'], a: 0, exp: 'El RPP distribuye los circuitos ramales hacia los gabinetes IT (o se reemplaza por Overhead Busway).' },
        { q: '¿Qué es un SPOF (Single Point of Failure)?', opts: ['Un panel principal 2N', 'Cualquier componente único cuya falla derriba la carga crítica', 'Un sensor de humo', 'Un breaker de repuesto'], a: 1, exp: 'Eliminar SPOFs mediante rutas A+B independientes y servidores Dual PSU es la esencia de la alta disponibilidad.' }
      ]
    },
    {
      num: 3,
      title: 'Enfriamiento, HVAC, ASHRAE TC 9.9 y Contención',
      subtitle: 'CRAC vs. CRAH, Chillers, Cooling Towers, Hot/Cold Aisle Containment y cálculo de carga térmica (kW → TR → CFM)',
      svg: 'cooling',
      sections: [
        {
          heading: '3.1 Estándar ASHRAE TC 9.9 y Contención de Pasillos',
          body: 'Casi el 100% de la potencia eléctrica consumida por un servidor se convierte en calor. ASHRAE TC 9.9 recomienda en la entrada de los racks (Cold Aisle): temperatura de 18–27 °C (64.4–80.6 °F), humedad relativa de 40–60% y punto de rocío de 5.5–15 °C. Separar el aire frío del caliente mediante Hot Aisle Containment (HAC) o Cold Aisle Containment (CAC) —junto con Blanking Panels en espacios U vacíos— evita recirculación y mejora drásticamente el PUE.'
        },
        {
          heading: '3.2 CRAC vs. CRAH y Ejemplo Numérico de Cálculo Térmico',
          body: 'Un CRAC (Computer Room Air Conditioner) utiliza expansión directa (compresor + refrigerante). Un CRAH (Computer Room Air Handler) utiliza agua helada (Chilled Water) proveniente de Chillers y Cooling Towers, siendo mucho más eficiente en Data Centers medianos y grandes. Para cargas extremas de IA (>30–100 kW/rack) se emplea Liquid Cooling (Direct-to-Chip o Inmersión).',
          table: {
            headers: ['Paso de Cálculo HVAC', 'Fórmula Estándar', 'Ejemplo Real (400 kW IT)'],
            rows: [
              ['1. Carga Térmica Total', 'IT + Iluminación + Pérdidas UPS/PDU + Personal', '400 + 5 + 32 + 3 = 440 kW térmicos'],
              ['2. Toneladas de Refrigeración (TR)', 'kW totales ÷ 3.517 kW/TR', '440 ÷ 3.517 = 125.1 TR'],
              ['3. Flujo de Aire (CFM)', 'TR × 400 CFM/TR (típico)', '125.1 × 400 = 50,040 CFM'],
              ['4. Selección N+1 de CRAH', 'Unidades activas + 1 de respaldo', '5 unidades CRAH de 35 TR (4 activas + 1 reserva)']
            ]
          }
        }
      ],
      quiz: [
        { q: '¿Cuál es el rango de temperatura recomendado por ASHRAE TC 9.9 en la entrada frontal de los servidores?', opts: ['10–14 °C (50–57 °F)', '18–27 °C (64.4–80.6 °F)', '32–40 °C (90–104 °F)', '0–10 °C'], a: 1, exp: 'ASHRAE TC 9.9 establece 18–27 °C (64.4–80.6 °F) como rango óptimo de operación eficiente.' },
        { q: '¿Cuál es la diferencia principal entre un equipo CRAC y un CRAH?', opts: ['CRAC usa agua helada y CRAH usa compresor', 'CRAC usa refrigerante en expansión directa (DX); CRAH usa agua helada (Chilled Water) de Chillers', 'Son exactamente iguales', 'CRAH solo funciona en exteriores'], a: 1, exp: 'CRAC = Air Conditioner (DX); CRAH = Air Handler (Chilled Water).' },
        { q: '¿Para qué sirven los Blanking Panels instalados en las unidades U vacías de un rack?', opts: ['Para decorar el frente del rack', 'Para bloquear la recirculación de aire caliente desde el pasillo trasero hacia la entrada fría', 'Para conectar tierra física', 'Para soportar peso adicional'], a: 1, exp: 'Sin Blanking Panels el aire caliente del Hot Aisle regresa al Cold Aisle creando puntos calientes (hot spots).' },
        { q: '¿A cuántos kW equivale aproximadamente 1 Tonelada de Refrigeración (1 TR)?', opts: ['1.0 kW', '2.5 kW', '3.517 kW (12,000 BTU/h)', '10.0 kW'], a: 2, exp: '1 TR = 12,000 BTU/h ≈ 3.517 kW térmicos.' },
        { q: '¿Qué tecnología de enfriamiento se adopta para racks de Inteligencia Artificial (AI) de 40 a 100+ kW por rack?', opts: ['Solo ventiladores de techo', 'Liquid Cooling (Direct-to-Chip / Cold Plates o Inmersión)', 'Aire acondicionado de ventana', 'Abrir puertas de emergencia'], a: 1, exp: 'El aire tiene límite físico práctico alrededor de 20–30 kW/rack; densidades superiores de GPU requieren enfriamiento líquido.' }
      ]
    },
    {
      num: 4,
      title: 'Infraestructura Física, Espacios TIA-942, Racks y Cableado',
      subtitle: 'White Space vs. Gray Space, Raised Floor vs. Overhead Busway, Grounding TMGB/TGB y Fibra OS2/OM4',
      svg: null,
      sections: [
        {
          heading: '4.1 White Space vs. Gray Space (ANSI/TIA-942)',
          body: 'El White Space es el Data Hall donde viven los racks de servidores y almacenamiento. El Gray Space abarca toda la infraestructura de soporte: Electrical Rooms (Switchgear, UPS), Battery Rooms, Mechanical/Chiller Plants, Meet-Me Rooms (MMR para proveedores de fibra), Staging Rooms y el NOC (Network Operations Center).'
        },
        {
          heading: '4.2 Piso Técnico vs. Losa con Overhead Busway y Cableado Estructurado',
          table: {
            headers: ['Elemento', 'Estándar Data Center EE. UU.', 'Detalle Técnico'],
            rows: [
              ['Piso / Distribución', 'Raised Floor (24"×24") vs. Slab + Overhead Busway', 'Los Data Centers modernos prefieren losa sólida (Slab) con Busway aéreo para poder y charolas aéreas separadas para fibra.'],
              ['Racks Estándar', '19" de ancho · 42U a 48U de alto', '1U = 1.75 pulgadas. Doble rPDU vertical (A y B) en la parte trasera.'],
              ['Grounding TIA-607', 'TMGB (Main) → TGB (por sala) → Rack Bonding', 'Cada rack, charola metálica y busway debe aterrizarse con cable verde #6 AWG y zapatas de doble orificio.'],
              ['Cobre & Fibra', 'Cat6A (10G) · Fibra OM4/OM5 (Multimodo) · OS2 (Monomodo)', 'Topologías ToR (Top of Rack), EoR (End of Row) y etiquetado estricto TIA-606.']
            ]
          }
        }
      ],
      quiz: [
        { q: '¿Qué es el "White Space" en un Data Center?', opts: ['El cuarto de generadores diésel', 'El Data Hall donde se ubican los racks de servidores y equipos IT', 'El estacionamiento', 'La sala de baterías'], a: 1, exp: 'White Space = área IT; Gray Space = infraestructura eléctrica, mecánica y de soporte.' },
        { q: '¿Por qué muchos Data Centers nuevos prefieren Overhead Busway sobre losa (Slab Floor) en lugar de cableado bajo Raised Floor?', opts: ['Es ilegal usar piso elevado', 'Evita obstruir el flujo de aire frío bajo piso, facilita cambios en caliente con tap-off boxes y agiliza mantenimiento', 'No requiere tierra', 'Es de plástico'], a: 1, exp: 'El Overhead Busway permite añadir o cambiar alimentaciones de racks rápidamente sin levantar losetas ni bloquear el plenum.' },
        { q: '¿Qué significan TMGB y TGB en el estándar de puesta a tierra TIA-607?', opts: ['Telecommunications Main Grounding Busbar y Telecommunications Grounding Busbar', 'Total Megawatt Grid Bus', 'Thermal Mechanical Gas Breaker', 'Transfer Main Generator Box'], a: 0, exp: 'TMGB es la barra principal de tierra de telecomunicaciones conectada al electrodo principal y a cada TGB.' },
        { q: '¿Cuánto mide verticalmente 1 unidad de rack ("1U")?', opts: ['1.00 pulgada', '1.75 pulgadas', '2.50 pulgadas', '4.00 pulgadas'], a: 1, exp: '1U = 1.75 pulgadas (44.45 mm); un rack estándar de 42U tiene 73.5" de espacio útil de montaje.' },
        { q: '¿Qué tipo de fibra óptica se usa para largas distancias entre edificios o campus (>500 m)?', opts: ['OM3 Multimodo', 'OS2 Monomodo (Single-Mode, chaqueta amarilla)', 'Cat5e', 'Cable coaxial'], a: 1, exp: 'La fibra monomodo OS2 (amarilla) cubre kilómetros con mínima atenuación; OM4 (aqua) se usa para enlaces cortos dentro del Data Hall.' }
      ]
    },
    {
      num: 5,
      title: 'Detección y Supresión Contra Incendios (NFPA 75/76/2001)',
      subtitle: 'VESDA de aspiración temprana, Clean Agents (Novec 1230, FM-200, Inergen), Double-Interlock Pre-Action y EPO',
      svg: null,
      sections: [
        {
          heading: '5.1 Detección Temprana (VESDA) y Cross-Zoning',
          body: 'En un Data Center un incendio debe detectarse antes de que haya llama visible. Los sistemas VESDA (Very Early Smoke Detection Apparatus) aspiran aire continuamente por tuberías perforadas hacia un detector láser capaz de alertar sobre humo microscópico por recalentamiento de cables. Para evitar descargas accidentales costosas, se usa Cross-Zoning: se requieren DOS zonas de detección activas antes de iniciar la cuenta regresiva (30 s) para descargar el agente limpio.'
        },
        {
          heading: '5.2 Agentes Limpios y Rociadores Pre-Action (NFPA 75)',
          table: {
            headers: ['Sistema / Agente', 'Tipo', 'Aplicación en Data Centers'],
            rows: [
              ['Novec 1230 (FK-5-1-12)', 'Clean Agent fluido', 'GWP ≈ 1, seguro para personas, no conduce electricidad ni deja residuos; descarga ≤10 s.'],
              ['FM-200 (HFC-227ea)', 'Clean Agent químico', 'Rápida extinción sin residuos; en transición regulatoria por alto GWP.'],
              ['Inergen (IG-541)', 'Gas Inerte (N₂/Ar/CO₂)', 'Reduce O₂ de 21% a ~12–14%, seguro para ocupantes; requiere venteo de sobrepresión.'],
              ['Double-Interlock Pre-Action', 'Agua (tubería seca)', 'Respaldo final NFPA 75: solo entra agua si se activa detección + se rompe ampolla térmica del rociador.']
            ]
          },
          callout: 'Prueba de hermeticidad (Door Fan Test): exige un Hold Time ≥10 minutos para que el agente limpio no se escape antes de extinguir por completo el fuego. Los interlocks cierran dampers HVAC y pueden vincularse al botón EPO (Emergency Power Off).'
        }
      ],
      quiz: [
        { q: '¿Qué ventaja clave ofrece un sistema VESDA frente a un detector de humo puntual común?', opts: ['Es más barato', 'Aspira aire continuamente hacia un sensor láser para detectar partículas de humo mucho antes de que aparezca llama', 'Descarga agua automáticamente', 'No necesita energía'], a: 1, exp: 'VESDA proporciona alerta muy temprana (Alert/Action/Fire 1/Fire 2) permitiendo intervenir antes de la descarga de supresión.' },
        { q: '¿Cómo funciona un rociador Double-Interlock Pre-Action en un Data Hall?', opts: ['La tubería siempre está llena de agua a presión', 'La tubería permanece seca (con aire/nitrógeno) y solo ingresa agua si se activa el sistema de detección Y se funde la ampolla térmica del rociador', 'Usa espuma conductora', 'Se activa con cualquier golpe'], a: 1, exp: 'Evita daños catastróficos por agua ante golpes mecánicos accidentales en una tubería.' },
        { q: '¿Para qué sirve el Cross-Zoning en la lógica de descarga de un Clean Agent (Novec 1230 / FM-200)?', opts: ['Para duplicar la cantidad de gas', 'Para evitar descargas falsas exigiendo confirmación de dos zonas de detección independientes antes de liberar el agente', 'Para apagar solo una fila de racks', 'Para enfriar el cuarto'], a: 1, exp: 'Cross-Zoning evita falsas descargas provocadas por polvo o falla de un solo sensor.' },
        { q: '¿Qué verifica el Door Fan Test en una sala protegida con Clean Agent?', opts: ['La velocidad de los ventiladores de racks', 'La hermeticidad de la sala para garantizar un Hold Time ≥10 minutos del agente extintor', 'El voltaje del FACP', 'La presión del generador'], a: 1, exp: 'Si la sala tiene fugas de aire, la concentración de Novec 1230 cae demasiado rápido y el fuego puede reavivarse.' },
        { q: '¿Qué significa EPO en la puerta de salida de un Data Hall?', opts: ['Electrical Panel Output', 'Emergency Power Off (corte de emergencia de energía crítica)', 'Environmental Power Optimization', 'Equipment Protection Order'], a: 1, exp: 'El botón EPO (protegido con cubierta abatible para evitar pulsaciones accidentales) corta la energía crítica en emergencias graves.' }
      ]
    },
    {
      num: 6,
      title: 'Monitoreo BMS/EPMS/DCIM, Operación (SOP/MOP/EOP) y IST',
      subtitle: 'Control de planta crítica, procedimientos de mantenimiento seguro y Comisionamiento Nivel 5 con Load Banks',
      svg: null,
      sections: [
        {
          heading: '6.1 BMS / EPMS vs. DCIM',
          body: 'El BMS (Building Management System) controla HVAC, chillers, temperatura, humedad y fugas de agua en tiempo real. El EPMS (Electrical Power Monitoring System) supervisa Switchgear, breakers, UPS, baterías, armónicos y eventos de transferencia al milisegundo. El DCIM (Data Center Infrastructure Management) integra la capa IT (racks, capacidad libre, consumo por cliente, PUE) con la capa de infraestructura.'
        },
        {
          heading: '6.2 Documentación Operativa Crítica (SOP, MOP, EOP) y Nivel 5 IST',
          table: {
            headers: ['Documento / Fase', 'Nombre Completo', 'Cuándo se Usa en Obra / Operación'],
            rows: [
              ['SOP', 'Standard Operating Procedure', 'Tareas rutinarias repetitivas (rondas diarias, lectura de medidores, pruebas de generador).'],
              ['MOP', 'Method of Procedure', 'Trabajos invasivos paso a paso con firmas, LOTO, punto de no retorno y plan de rollback (ej. cambiar breaker o batería UPS).'],
              ['EOP', 'Emergency Operating Procedure', 'Respuesta inmediata ante crisis: apagón total, falla de enfriamiento, fuga de agua o incendio.'],
              ['Level 5 IST', 'Integrated Systems Testing', 'Prueba final real con Load Banks al 100% simulando apagón total (Pull-the-Plug Test) para validar ATS, Generadores, UPS y Chillers juntos.']
            ]
          },
          callout: 'Regla de oro en Data Centers: NUNCA se toca un breaker, transfer switch ni módulo UPS en producción sin un MOP aprobado, LOTO (Lockout/Tagout) y verificación de respaldo.'
        }
      ],
      quiz: [
        { q: '¿Qué documento paso a paso con plan de retorno (rollback) es obligatorio antes de realizar un mantenimiento invasivo en un UPS o Switchgear?', opts: ['Un correo informal', 'MOP (Method of Procedure)', 'Invoice', 'Catálogo comercial'], a: 1, exp: 'El MOP detalla cada paso, responsables, verificación de redundancia, LOTO y plan de contingencia.' },
        { q: '¿Qué es una prueba Level 5 IST (Integrated Systems Testing)?', opts: ['Revisar el voltaje con multímetro en una toma', 'Probar todos los sistemas eléctricos y mecánicos integrados bajo carga real con Load Banks simulando fallas y apagón total', 'Pintar el piso del cuarto eléctrico', 'Instalar software en servidores'], a: 1, exp: 'IST demuestra bajo condiciones reales de carga que el Data Center soporta apagones y fallas antes de recibir clientes.' },
        { q: '¿Qué supervisa específicamente un sistema EPMS?', opts: ['Solo cámaras de seguridad', 'Energía eléctrica crítica: Switchgear, breakers, UPS, generadores, calidad de energía y eventos de falla', 'Correo electrónico del personal', 'Control de acceso vehicular'], a: 1, exp: 'EPMS (Electrical Power Monitoring System) brinda telemetría eléctrica de alta precisión.' },
        { q: '¿Para qué sirve un EOP (Emergency Operating Procedure)?', opts: ['Para compras mensuales', 'Guía de acción inmediata ante emergencias críticas (apagón, incendio, fuga de agua, sobretemperatura)', 'Para diseñar planos nuevos', 'Para contratar personal'], a: 1, exp: 'Un EOP probado reduce el tiempo de respuesta (MTTR) y evita errores humanos bajo presión.' },
        { q: '¿Qué son los Load Banks usados durante el comisionamiento de un Data Center?', opts: ['Bancos de baterías', 'Resistencias/cargas artificiales calibradas que simulan cientos o miles de kW de servidores para probar UPS, generadores y enfriamiento', 'Estantes de almacenamiento', 'Transformadores pequeños'], a: 1, exp: 'Los Load Banks permiten probar capacidad eléctrica y térmica al 100% antes de instalar los servidores reales.' }
      ]
    },
    {
      num: 7,
      title: 'Banco Técnico de Entrevista (15 Preguntas) y Glosario ES/EN',
      subtitle: 'Prepárate para entrevistas de Data Center Electrical Technician / Critical Facilities Engineer en EE. UU.',
      svg: null,
      sections: [
        {
          heading: '7.1 Cómo destacar en entrevistas de Data Centers en Estados Unidos',
          body: 'En entrevistas para técnicos electricistas de Data Centers (AWS, Google, Meta, Digital Realty, Equinix, QTS), los reclutadores evalúan tres pilares: 1) Seguridad LOTO y cero improvisación (siempre seguir MOP/EOP), 2) Dominio de la cadena eléctrica crítica (diferencia UPS vs. Generador, ATS vs. STS, 2N vs. N+1), y 3) Capacidad calmada de diagnóstico ante fallas (aislar causa raíz sin poner en riesgo la ruta sana).'
        }
      ],
      quiz: [
        { q: 'En una entrevista técnica, si se dispara un breaker alimentando la Ruta A de racks con Dual PSU en un Data Center 2N, ¿cuál es el primer paso correcto?', opts: ['Subir el breaker inmediatamente sin revisar nada', 'Confirmar que la Ruta B sostiene el 100% de la carga IT estable, NO reenergizar a ciegas, aislar e investigar la causa raíz con EPMS/termografía y seguir el EOP', 'Apagar la Ruta B también', 'Cambiar el breaker por uno más grande'], a: 1, exp: 'Reenergizar a ciegas sobre un cortocircuito puede provocar arc flash o derribar un nivel superior. En 2N la carga está segura en Ruta B.' },
        { q: '¿Cuál es el parámetro clave que determina si un servidor con una sola fuente (Single PSU) sobrevive una falla de UPS?', opts: ['El color del rack', 'Estar alimentado a través de un STS (Static Transfer Switch) conectado a UPS A y UPS B', 'Tener un cable Cat6A', 'Usar piso elevado'], a: 1, exp: 'Los equipos Single-Corded requieren un STS para conmutar de A a B en <4–8 ms.' },
        { q: '¿Qué debes hacer si notas que el pasillo frío (Cold Aisle) subió de 72°F a 88°F repentinamente?', opts: ['Ignorarlo hasta mañana', 'Activar el EOP de pérdida de enfriamiento, revisar alarmas en BMS (chiller/CRAH/bombas), verificar válvulas y coordinar con el NOC', 'Abrir el breaker principal del UPS', 'Quitar los Blanking Panels'], a: 1, exp: 'El aumento térmico rápido puede provocar apagado térmico masivo de servidores en minutos si no se restablece el flujo de agua helada o aire.' },
        { q: '¿Por qué en una entrevista se valora tanto conocer LOTO (Lockout/Tagout) y NFPA 70E?', opts: ['Solo para gerentes', 'Porque en cuartos de Switchgear 480V y Media Tensión el riesgo de Arc Flash es mortal y se exige cero incidentes', 'Solo aplica en viviendas', 'No se usa en Data Centers'], a: 1, exp: 'La cultura de seguridad eléctrica (NFPA 70E, EPP contra Arc Flash, LOTO) es el filtro #1 en contrataciones de Data Centers en EE. UU.' },
        { q: '¿Qué significa "Concurrent Maintainability" (Mantenibilidad Concurrente)?', opts: ['Reparar dos servidores a la vez', 'Capacidad de retirar de servicio cualquier componente o ruta de energía/enfriamiento para mantenimiento sin interrumpir la carga IT', 'Tener dos técnicos en turno', 'Hacer mantenimiento solo los domingos'], a: 1, exp: 'Es el requisito definitorio del Tier III y Tier IV.' }
      ]
    }
  ];

  var INTERVIEW_QA = [
    ['1. ¿Qué es un UPS y por qué es crítico en un Data Center?', 'Entrega energía continua sin microcortes (0 ms en doble conversión online) usando baterías durante un apagón o perturbación de red, puenteando los 10–15 segundos que tarda en arrancar el Generador.'],
    ['2. ¿Diferencia clave entre UPS y Generator?', 'El UPS responde al instante (0 ms) con autonomía corta (5–15 min). El Generator tarda 10–15 s en arrancar y sincronizar, pero sostiene toda la planta por 24–72+ horas con diésel.'],
    ['3. ¿Diferencia entre ATS y STS?', 'ATS (Automatic Transfer Switch) conmuta entre Utility y Generator en segundos (mecánico, aguas arriba del UPS). STS (Static Transfer Switch) conmuta entre UPS A y UPS B en <4–8 ms usando semiconductores (SCR).'],
    ['4. ¿Qué significa redundancia N+1 frente a 2N?', 'N+1 añade un equipo de respaldo (ej. 3+1 UPS) pero puede compartir ruta. 2N duplica dos sistemas completos independientes (Ruta A y Ruta B), cada uno capaz de sostener 100% de la carga.'],
    ['5. ¿Qué es un SPOF y cómo se elimina?', 'Single Point of Failure: cualquier componente único cuya falla tumba el servicio. Se elimina con arquitectura 2N, servidores Dual PSU, STS para cargas single-corded y rutas físicas separadas.'],
    ['6. ¿Qué haces si se dispara un Breaker en Ruta A (sistema 2N)?', 'Nunca cierres el breaker a ciegas. Verifica estabilidad en Ruta B, revisa alarmas en EPMS, investiga causa raíz (corto, sobrecarga, falla a tierra) y actúa bajo EOP/MOP.'],
    ['7. ¿Qué es PUE y cómo se mejora?', 'Power Usage Effectiveness = Potencia Total ÷ Potencia IT. Se mejora con contención Hot/Cold Aisle, Blanking Panels, temperaturas ASHRAE óptimas, free cooling, 415V y UPS de alta eficiencia (>96%).'],
    ['8. ¿Diferencia entre CRAC y CRAH?', 'CRAC usa refrigerante en expansión directa (compresor DX). CRAH usa serpentín de agua helada (Chilled Water) suministrada por Chillers, mucho más eficiente a gran escala.'],
    ['9. ¿Cuál es el rango de temperatura recomendado por ASHRAE TC 9.9?', '18–27 °C (64.4–80.6 °F) en la entrada frontal de los racks, con humedad relativa entre 40% y 60%.'],
    ['10. ¿Qué es un MOP vs. SOP vs. EOP?', 'SOP = rutina diaria estándar; MOP = procedimiento paso a paso aprobado con LOTO y rollback para trabajo invasivo; EOP = protocolo de emergencia ante crisis.'],
    ['11. ¿Qué es VESDA y por qué se usa con Cross-Zoning?', 'VESDA es detección temprana por aspiración láser. Cross-Zoning exige 2 zonas confirmadas antes de descargar Novec 1230/FM-200 para evitar falsas descargas.'],
    ['12. ¿Cómo funciona un rociador Double-Interlock Pre-Action?', 'Tubería seca que solo se llena de agua si ocurren DOS eventos: activación del sistema de detección Y ruptura térmica de la ampolla del rociador.'],
    ['13. ¿Qué es un Level 5 IST?', 'Integrated Systems Testing: prueba integral con Load Banks simulando apagón total (Pull-the-Plug) para validar que Utility, ATS, Generadores, UPS y Chillers respondan coordinados.'],
    ['14. ¿Qué es el White Space vs. Gray Space?', 'White Space = Data Hall con racks IT. Gray Space = cuartos eléctricos, UPS, baterías, chillers, MMR y áreas de soporte.'],
    ['15. ¿Por qué no debes cargar un lado A o B por encima del 40–45% en arquitectura 2N?', 'Porque si falla completamente la Ruta A, la Ruta B absorberá el 100% de la carga (45% + 45% = 90%), evitando sobrecargar UPS o breakers durante la contingencia.']
  ];

  var FINAL_EXAM = [
    { q: '¿Qué nivel Uptime Tier ofrece redundancia 2N Tolerante a Fallos con ~99.995% de disponibilidad?', opts: ['Tier I', 'Tier II', 'Tier III', 'Tier IV'], a: 3, exp: 'Tier IV ofrece rutas activas independientes 2N/2N+1 y tolerancia automática a fallos.' },
    { q: '¿Cuál es el PUE de un Data Center con 2.6 MW totales y 2.0 MW de carga IT?', opts: ['1.15', '1.30', '1.60', '0.77'], a: 1, exp: 'PUE = 2.6 ÷ 2.0 = 1.30.' },
    { q: '¿Qué equipo puentea los 10–15 segundos entre un apagón de Utility y el arranque del Generador Diésel?', opts: ['El transformador', 'El UPS Online + Bancos de Baterías', 'El CRAH', 'El RPP'], a: 1, exp: 'El UPS sostiene la carga crítica sin microcorte (0 ms) hasta que el generador toma la barra.' },
    { q: '¿Qué dispositivo conmuta entre fuente UPS A y UPS B en menos de 4–8 ms para equipos de una sola fuente?', opts: ['ATS mecánico', 'STS (Static Transfer Switch)', 'Breaker térmico', 'Chiller'], a: 1, exp: 'El STS usa semiconductores SCR para transferir en milisegundos.' },
    { q: 'En arquitectura 2N, ¿por qué se mantiene cada ruta (A y B) normalmente por debajo del 40–45% de su capacidad nominal?', opts: ['Por estética', 'Para que si falla una ruta completa, la ruta sobreviviente pueda absorber el 100% de la carga sin sobrecargarse', 'Porque el UPS no funciona al 60%', 'Por norma de iluminación'], a: 1, exp: 'Si Ruta A y Ruta B operan al 45% cada una, al caer A la ruta B sube al 90% de forma segura.' },
    { q: '¿Cuál es la secuencia correcta de la cadena eléctrica crítica?', opts: ['Utility → Rack → UPS → Generator', 'Utility → MV Switchgear → Transformer → ATS/Gen → LV Switchgear → UPS → PDU/STS → RPP/Busway → Rack', 'Generator → Utility → Rack → UPS', 'UPS → Utility → Transformer → Rack'], a: 1, exp: 'Esa es la cadena completa de potencia desde la acometida hasta los servidores.' },
    { q: '¿Cuál es el voltaje de alta eficiencia que entrega 240V L-N directo al rack eliminando un transformador PDU?', opts: ['208V / 120V 3Ø', '415V / 240V 3Ø', '120/240V 1Ø', '600V'], a: 1, exp: '415V/240V 3Ø elimina la pérdida de transformación de 480V a 208V en la PDU.' },
    { q: '¿Cuál es el rango de temperatura ASHRAE TC 9.9 recomendado en la entrada de racks?', opts: ['18–27 °C (64.4–80.6 °F)', '5–10 °C', '35–45 °C', '0–15 °C'], a: 0, exp: 'ASHRAE TC 9.9 recomienda 18–27 °C y 40–60% de humedad relativa.' },
    { q: '¿A cuántas Toneladas de Refrigeración (TR) equivalen aproximadamente 351.7 kW de carga térmica?', opts: ['10 TR', '50 TR', '100 TR', '350 TR'], a: 2, exp: '351.7 kW ÷ 3.517 kW/TR = 100 TR.' },
    { q: '¿Qué diferencia a un CRAH de un CRAC?', opts: ['CRAH usa agua helada (Chilled Water) y CRAC usa expansión directa con refrigerante (DX)', 'CRAC no usa electricidad', 'CRAH solo calienta aire', 'No existe diferencia'], a: 0, exp: 'CRAH = Air Handler con agua helada; CRAC = Air Conditioner con compresor DX.' },
    { q: '¿Qué función cumplen los Blanking Panels en un rack de 42U?', opts: ['Aumentan la capacidad de peso', 'Impiden la recirculación de aire caliente hacia el pasillo frío', 'Sirven como fusibles', 'Mejoran el Wi-Fi'], a: 1, exp: 'Bloquean el bypass de aire caliente manteniendo separado el Hot Aisle del Cold Aisle.' },
    { q: '¿Qué es el Gray Space en un Data Center TIA-942?', opts: ['El Data Hall de servidores', 'Las salas de soporte eléctrico, UPS, baterías, chillers y generadores', 'Las oficinas externas únicamente', 'El techo del edificio'], a: 1, exp: 'White Space = sala IT; Gray Space = salas de infraestructura crítica.' },
    { q: '¿Qué barra colectora principal concentra el sistema de tierra de telecomunicaciones bajo TIA-607?', opts: ['TMGB', 'FACP', 'VFD', 'RPP'], a: 0, exp: 'TMGB = Telecommunications Main Grounding Busbar.' },
    { q: '¿Qué ventaja tiene Novec 1230 (FK-5-1-12) como agente de supresión en Data Halls?', opts: ['Usa agua a alta presión', 'Es un agente limpio no conductor, sin residuos, seguro para personas y con GWP ≈ 1', 'Deja polvo químico seco', 'Tarda 5 minutos en descargarse'], a: 1, exp: 'Novec 1230 extingue en ≤10 s sin dañar electrónica ni ozono.' },
    { q: '¿Qué protege contra descargas accidentales de agua en un Data Hall bajo NFPA 75?', opts: ['Rociadores de tubería húmeda abierta', 'Sistema Double-Interlock Pre-Action (requiere detección + calor en ampolla)', 'Mangueras manuales únicamente', 'Ventiladores'], a: 1, exp: 'La doble validación impide inundaciones accidentales por golpes mecánicos.' },
    { q: '¿Qué sistema aspira aire continuamente para detectar humo microscópico antes de que exista llama?', opts: ['VESDA', 'ATS', 'PDU', 'DCIM'], a: 0, exp: 'VESDA = Very Early Smoke Detection Apparatus.' },
    { q: '¿Qué documento obligatorio con plan de rollback debe aprobarse antes de un mantenimiento invasivo en Switchgear o UPS?', opts: ['MOP (Method of Procedure)', 'Invoice', 'Manual de ventas', 'Sheet Index'], a: 0, exp: 'El MOP garantiza ejecución controlada, LOTO y retorno seguro.' },
    { q: '¿Qué se prueba en el Comisionamiento Nivel 5 (IST)?', opts: ['Solo pintura y puertas', 'Operación integrada real de todos los sistemas eléctricos y mecánicos bajo carga con Load Banks simulando apagón', 'Velocidad de internet de oficina', 'Solo luces de emergencia'], a: 1, exp: 'IST valida el funcionamiento conjunto real ante fallas.' },
    { q: '¿Qué herramienta supervisa en tiempo real Switchgear, breakers, UPS y eventos eléctricos críticos?', opts: ['EPMS', 'Procore', 'AutoCAD', 'Excel'], a: 0, exp: 'EPMS = Electrical Power Monitoring System.' },
    { q: 'Si un Data Center tiene MTBF = 9,990 horas y MTTR = 10 horas, ¿cuál es su disponibilidad A = MTBF / (MTBF + MTTR)?', opts: ['90.0%', '99.0%', '99.9%', '95.0%'], a: 2, exp: '9,990 ÷ (9,990 + 10) = 9,990 ÷ 10,000 = 0.999 = 99.9%.' }
  ];

  function mount(root) {
    var H = window.EAE_HUB;
    var esc = H.esc;
    var state = {
      tab: 'modulos',
      activeMod: null,
      tier: 'T4',
      faults: { utility: false, upsA: false, maintA: false, genA: false },
      qaFilter: ''
    };

    function render() {
      var prog = H.getCourseProgress(COURSE_ID);
      var pct = H.calcCoursePct(COURSE_ID, MODULES.length);

      root.innerHTML =
        H.renderTopBar({ inCourse: true, courseLabel: 'CURSO 4 · DATA CENTERS' }) +
        '<section class="eae-course-hero"><div class="eae-course-hero-in">' +
        '<div class="eae-kicker">🏢 Energía Crítica · Tiers I–IV · ASHRAE · TIA-942 · NFPA 75/76</div>' +
        '<h1>CURSO DE INFRAESTRUCTURA ELÉCTRICA PARA DATA CENTERS</h1>' +
        '<p>7 módulos integrales con diagramas SVG, 2 simuladores interactivos (Calculadora PUE/Carga 480V y Simulador de Fallas Tier I–IV), banco de entrevistas técnico y examen final. Avance: <b>' + pct + '%</b>.</p>' +
        '</div></section>' +
        '<nav class="eae-tabs"><div class="eae-tabs-in">' +
        '<button type="button" class="eae-tab ' + (state.tab === 'modulos' ? 'active' : '') + '" data-tab="modulos">📚 Módulos (7)</button>' +
        '<button type="button" class="eae-tab ' + (state.tab === 'simuladores' ? 'active' : '') + '" data-tab="simuladores">⚡ Simuladores (2)</button>' +
        '<button type="button" class="eae-tab ' + (state.tab === 'entrevista' ? 'active' : '') + '" data-tab="entrevista">💼 Banco Entrevista (15)</button>' +
        '<button type="button" class="eae-tab ' + (state.tab === 'examen' ? 'active' : '') + '" data-tab="examen">🎓 Examen Final (20)</button>' +
        '</div></nav>' +
        '<main class="eae-wrap" id="dcMainBody"></main>';

      H.wireTopBar(root);
      root.querySelectorAll('[data-tab]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.tab = b.getAttribute('data-tab');
          state.activeMod = null;
          render();
        });
      });

      var body = document.getElementById('dcMainBody');
      if (state.tab === 'modulos') {
        if (state.activeMod != null) renderModuleDetail(body, MODULES[state.activeMod]);
        else renderModuleGrid(body, prog);
      } else if (state.tab === 'simuladores') {
        renderSimulators(body);
      } else if (state.tab === 'entrevista') {
        renderInterview(body);
      } else if (state.tab === 'examen') {
        H.renderQuizBlock(body, {
          courseId: COURSE_ID,
          quizId: 'final',
          isExam: true,
          title: 'Examen Final · Infraestructura Eléctrica para Data Centers (80% para aprobar)',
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
          (qScore != null ? '<span>🏆 Mejor: ' + qScore + '%</span>' : '') +
          '</div></button>';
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
        '<button type="button" class="eae-btn-top solid" id="dcBackMods">← Todos los módulos</button>' +
        '<button type="button" class="eae-btn-top" style="background:' + (isDone ? '#15803d' : '#0f172a') + ';color:#fff;border-color:' + (isDone ? '#15803d' : '#0f172a') + '" id="dcToggleDone">' +
        (isDone ? '✅ Módulo completado' : 'Marcar módulo como completado') + '</button>' +
        '</div>' +
        '<article class="eae-lesson-box">' +
        '<span class="eae-mod-pill">Módulo ' + m.num + ' de ' + MODULES.length + '</span>' +
        '<h2 style="margin-top:8px">' + esc(m.title) + '</h2>' +
        '<p style="color:#475569;font-weight:600">' + esc(m.subtitle) + '</p>';

      if (m.svg && SVGS[m.svg]) h += SVGS[m.svg];
      m.sections.forEach(function (sec) {
        h += '<h3>' + esc(sec.heading) + '</h3>';
        if (sec.body) h += '<p>' + esc(sec.body) + '</p>';
        if (sec.table) {
          h += '<div class="eae-table-wrap"><table class="eae-table"><thead><tr>' +
            sec.table.headers.map(function (th) { return '<th>' + esc(th) + '</th>'; }).join('') +
            '</tr></thead><tbody>' +
            sec.table.rows.map(function (r) {
              return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
            }).join('') +
            '</tbody></table></div>';
        }
        if (sec.callout) h += '<div class="eae-callout gold"><b>💡 Clave de ingeniería:</b> ' + esc(sec.callout) + '</div>';
      });
      h += '</article><div id="dcModQuiz"></div>';
      body.innerHTML = h;

      document.getElementById('dcBackMods').addEventListener('click', function () { state.activeMod = null; render(); });
      document.getElementById('dcToggleDone').addEventListener('click', function () {
        var pr = H.getCourseProgress(COURSE_ID);
        var i = pr.doneModules.indexOf(m.num);
        if (i === -1) pr.doneModules.push(m.num);
        else pr.doneModules.splice(i, 1);
        H.saveCourseProgress(COURSE_ID, pr);
        render();
      });

      H.renderQuizBlock(document.getElementById('dcModQuiz'), {
        courseId: COURSE_ID,
        quizId: 'm' + m.num,
        isExam: false,
        title: 'Quiz del Módulo ' + m.num + ' · ' + m.title,
        passPct: 80,
        questions: m.quiz
      });
    }

    function evaluateTierFaults(tier, f) {
      var online = true;
      var reason = '✅ Carga crítica IT 100% EN LÍNEA. Operación estable.';
      if (tier === 'T1') {
        if (f.upsA || f.maintA || (f.utility && f.genA)) {
          online = false;
          reason = '🔴 CAÍDA DE CARGA CRÍTICA (Tier I · N): sin redundancia ni ruta alternativa; cualquier falla de UPS, mantenimiento o fallo de generador apaga los servidores.';
        } else if (f.utility) {
          reason = '🟡 EN LÍNEA EN GENERADOR: UPS puenteó 12 s y el generador único tomó la carga, pero sin respaldo (SPOF activo).';
        }
      } else if (tier === 'T2') {
        if (f.maintA) {
          online = false;
          reason = '🔴 CAÍDA DE CARGA CRÍTICA (Tier II · N+1): aunque hay componentes redundantes (UPS/Gen N+1), existe UNA sola ruta de distribución, por lo que el mantenimiento de ruta exige apagado.';
        } else if (f.upsA || (f.utility && f.genA)) {
          reason = '🟡 EN LÍNEA CON MÓDULO +1: el componente redundante (+1) absorbió la falla, pero perdiste redundancia hasta reparar.';
        } else if (f.utility) {
          reason = '🟡 EN LÍNEA EN GENERADORES N+1: transferencia exitosa tras apagón de Utility.';
        }
      } else if (tier === 'T3') {
        if (f.maintA && f.upsA) {
          online = false;
          reason = '🔴 CAÍDA DE CARGA CRÍTICA (Tier III): soporta mantenimiento concurrente (1 ruta pasiva), pero si ocurre una falla imprevista durante el mantenimiento simultáneo puede perder la carga.';
        } else if (f.maintA) {
          reason = '✅ MANTENIMIENTO CONCURRENTE EXITOSO (Tier III): la ruta alternativa sostiene el 100% de la carga IT sin corte mientras se interviene la Ruta A.';
        } else if (f.upsA || f.utility || f.genA) {
          reason = '✅ EN LÍNEA (Tier III · N+1): el respaldo N+1 + ruta alternativa mantienen la carga IT operando sin interrupción.';
        }
      } else if (tier === 'T4') {
        if (f.utility && f.genA && f.upsA && f.maintA) {
          reason = '🟡 EN LÍNEA EN RUTA B (Tier IV · 2N): toda la Ruta A está caída/en mantenimiento, pero la Ruta B independiente (Utility/Gen B + UPS B) sostiene el 100% de los servidores Dual PSU sin corte.';
        } else if (f.utility || f.upsA || f.maintA || f.genA) {
          reason = '✅ TOLERANTE A FALLOS (Tier IV · 2N): Ruta B completamente independiente sostiene la carga crítica al 100% de forma automática (0 ms).';
        }
      }
      return { online: online, reason: reason };
    }

    function renderSimulators(body) {
      var ev = evaluateTierFaults(state.tier, state.faults);
      body.innerHTML =
        /* SIMULADOR 1: Calculadora PUE, Carga por Rack y Capacidad 480V */
        '<section class="eae-sim-card">' +
        '<div class="eae-sim-head"><h3>📊 Simulador 1 · Calculadora de PUE, Carga por Rack y Capacidad Eléctrica</h3><span class="eae-badge gold">IT kW · MW · TR · Amps 3Ø</span></div>' +
        '<div class="eae-sim-body"><div class="eae-sim-grid">' +
        '<div>' +
        '<div class="eae-ctrl-group"><label><span>Cantidad de Racks IT</span><b id="dcRacksVal">60 racks</b></label><input type="range" id="dcRacks" min="10" max="300" step="10" value="60"></div>' +
        '<div class="eae-ctrl-group"><label><span>Densidad promedio por Rack (kW/rack)</span><b id="dcKwRackVal">12 kW</b></label><input type="range" id="dcKwRack" min="3" max="50" step="1" value="12"></div>' +
        '<div class="eae-ctrl-group"><label><span>Overhead Cooling + Pérdidas (Factor PUE)</span><b id="dcPueSliderVal">1.35</b></label><input type="range" id="dcPueSlider" min="1.10" max="2.10" step="0.05" value="1.35"></div>' +
        '<div class="eae-ctrl-group"><label><span>Voltaje Trifásico de Distribución</span></label>' +
        '<select id="dcVoltSel"><option value="480" selected>480V 3Ø (Estándar primario EE. UU.)</option><option value="415">415V 3Ø (Alta eficiencia directa a rack)</option><option value="208">208V 3Ø (Distribución tradicional PDU)</option></select></div>' +
        '</div>' +
        '<div>' +
        '<div class="eae-kpi-grid">' +
        '<div class="eae-kpi"><span>Carga IT Crítica</span><strong id="dcItOut">—</strong></div>' +
        '<div class="eae-kpi"><span>Potencia Total Planta</span><strong id="dcTotOut">—</strong></div>' +
        '<div class="eae-kpi ok" id="dcPueBox"><span>PUE / DCiE</span><strong id="dcPueOut">—</strong></div>' +
        '<div class="eae-kpi"><span>Corriente Trifásica</span><strong id="dcAmpOut">—</strong></div>' +
        '<div class="eae-kpi"><span>Enfriamiento (TR)</span><strong id="dcTrOut">—</strong></div>' +
        '<div class="eae-kpi"><span>Flujo de Aire (CFM)</span><strong id="dcCfmOut">—</strong></div>' +
        '</div>' +
        '<div class="eae-callout" id="dcSimNote" style="margin-top:12px"></div>' +
        '</div></div></div></section>' +

        /* SIMULADOR 2: Redundancia Tier I-IV y Fallas en Cadena */
        '<section class="eae-sim-card">' +
        '<div class="eae-sim-head"><h3>🛡️ Simulador 2 · Redundancia Tier I–IV y Fallas en Cadena</h3><span class="eae-badge gold">N · N+1 · 2N Interactivo</span></div>' +
        '<div class="eae-sim-body">' +
        '<div style="font-size:13px;font-weight:800;margin-bottom:8px;color:#0f172a">1. Elige la topología del Data Center:</div>' +
        '<div class="eae-chip-row">' +
        [['T1', 'Tier I (N)'], ['T2', 'Tier II (N+1)'], ['T3', 'Tier III (N+1 Concurrente)'], ['T4', 'Tier IV (2N Tolerante)']].map(function (t) {
          return '<button type="button" class="eae-chip ' + (state.tier === t[0] ? 'active' : '') + '" data-tier="' + t[0] + '">' + t[1] + '</button>';
        }).join('') +
        '</div>' +
        '<div style="font-size:13px;font-weight:800;margin:12px 0 8px;color:#0f172a">2. Inyecta fallas o mantenimiento en vivo:</div>' +
        '<div class="eae-chip-row">' +
        [
          ['utility', '⚡ Apagón Utility'],
          ['upsA', '🔋 Falla UPS Ruta A'],
          ['maintA', '🔧 Mantenimiento Ruta A'],
          ['genA', '⛽ Falla Generador A']
        ].map(function (fl) {
          var on = !!state.faults[fl[0]];
          return '<button type="button" class="eae-chip ' + (on ? 'fault-on' : '') + '" data-fault="' + fl[0] + '">' + fl[1] + (on ? ' (ACTIVO)' : '') + '</button>';
        }).join('') +
        '</div>' +
        '<div class="eae-kpi-grid" style="margin-bottom:12px">' +
        '<div class="eae-kpi ' + (ev.online ? 'ok' : 'bad') + '"><span>Estado Carga Crítica IT</span><strong>' + (ev.online ? '100% ONLINE' : 'DOWN / APAGADO') + '</strong></div>' +
        '<div class="eae-kpi"><span>Topología Activa</span><strong>' + esc(state.tier === 'T1' ? 'Tier I · N' : state.tier === 'T2' ? 'Tier II · N+1' : state.tier === 'T3' ? 'Tier III · Conc.' : 'Tier IV · 2N') + '</strong></div>' +
        '</div>' +
        '<div class="eae-callout ' + (ev.online ? '' : 'danger') + '"><b>Resultado de la simulación:</b> ' + esc(ev.reason) + '</div>' +
        '</div></section>';

      function recalcDc() {
        var racks = Number(document.getElementById('dcRacks').value);
        var kwRack = Number(document.getElementById('dcKwRack').value);
        var pue = Number(document.getElementById('dcPueSlider').value);
        var volt = Number(document.getElementById('dcVoltSel').value);

        document.getElementById('dcRacksVal').textContent = racks + ' racks';
        document.getElementById('dcKwRackVal').textContent = kwRack + ' kW';
        document.getElementById('dcPueSliderVal').textContent = pue.toFixed(2);

        var itKw = racks * kwRack;
        var totKw = itKw * pue;
        var dcie = (1 / pue) * 100;
        var amps = (totKw * 1000) / (1.732 * volt * 0.95);
        var tr = (itKw * 1.1) / 3.517;
        var cfm = tr * 400;

        document.getElementById('dcItOut').textContent = itKw >= 1000 ? (itKw / 1000).toFixed(2) + ' MW' : itKw + ' kW';
        document.getElementById('dcTotOut').textContent = totKw >= 1000 ? (totKw / 1000).toFixed(2) + ' MW' : Math.round(totKw) + ' kW';
        document.getElementById('dcPueOut').textContent = pue.toFixed(2) + ' (' + Math.round(dcie) + '%)';
        document.getElementById('dcAmpOut').textContent = Math.round(amps).toLocaleString() + ' A';
        document.getElementById('dcTrOut').textContent = Math.round(tr) + ' TR';
        document.getElementById('dcCfmOut').textContent = Math.round(cfm).toLocaleString() + ' CFM';

        var box = document.getElementById('dcPueBox');
        box.className = 'eae-kpi ' + (pue <= 1.4 ? 'ok' : pue <= 1.65 ? 'warn' : 'bad');

        var coolingNote = kwRack >= 30
          ? '⚠️ Densidad de IA/HPC (' + kwRack + ' kW/rack): supera el límite práctico del enfriamiento solo por aire; planifica Liquid Cooling (Direct-to-Chip).'
          : '✅ Densidad compatible con enfriamiento por aire + Contención Hot/Cold Aisle.';
        document.getElementById('dcSimNote').innerHTML =
          '<b>Cálculo a ' + volt + 'V 3Ø (PF 0.95):</b> ' + coolingNote + ' En arquitectura 2N necesitarías 2 transformadores/UPS de al menos <b>' +
          Math.ceil(totKw / 0.85) + ' kVA</b> cada uno (Ruta A y Ruta B).';
      }

      ['dcRacks', 'dcKwRack', 'dcPueSlider', 'dcVoltSel'].forEach(function (id) {
        document.getElementById(id).addEventListener('input', recalcDc);
        document.getElementById(id).addEventListener('change', recalcDc);
      });
      recalcDc();

      body.querySelectorAll('[data-tier]').forEach(function (b) {
        b.addEventListener('click', function () {
          state.tier = b.getAttribute('data-tier');
          renderSimulators(body);
        });
      });
      body.querySelectorAll('[data-fault]').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-fault');
          state.faults[k] = !state.faults[k];
          renderSimulators(body);
        });
      });
    }

    function renderInterview(body) {
      var q = state.qaFilter.toLowerCase().trim();
      var list = INTERVIEW_QA.filter(function (item) {
        return !q || item[0].toLowerCase().indexOf(q) !== -1 || item[1].toLowerCase().indexOf(q) !== -1;
      });
      body.innerHTML =
        '<article class="eae-lesson-box">' +
        '<h2>💼 Banco Técnico de Entrevista · Data Centers (' + INTERVIEW_QA.length + ' Preguntas)</h2>' +
        '<input type="search" class="eae-search" id="dcQaSearch" placeholder="Filtrar por tema (ej. UPS, STS, 2N, PUE, MOP, VESDA, ASHRAE)..." value="' + esc(state.qaFilter) + '">' +
        list.map(function (it) {
          return '<div class="eae-quiz-card"><div class="eae-quiz-q">' + esc(it[0]) + '</div><p style="margin:0;color:#334155">' + esc(it[1]) + '</p></div>';
        }).join('') +
        '</article>';
      var inp = document.getElementById('dcQaSearch');
      inp.addEventListener('input', function () {
        state.qaFilter = inp.value;
        renderInterview(body);
        var n = document.getElementById('dcQaSearch');
        if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); }
      });
    }

    render();
  }

  window.EAE_COURSE_DC = { mount: mount };
})();
