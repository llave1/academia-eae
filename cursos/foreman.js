/* =====================================================================
   CURSO 5: ELECTRICAL FOREMAN — LÍDER ELÉCTRICO (EDICIÓN EE. UU.)
   100% Contenido Completo · 8 Módulos · 4 SVGs · 2 Simuladores · 34 Términos
   ===================================================================== */
(function () {
  'use strict';

  var SVGS = {
    chain: '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cadena de mando en obra EE. UU.">'
      + '<rect width="680" height="190" rx="12" fill="#0f172a"/>'
      + '<text x="340" y="24" text-anchor="middle" fill="#facc15" font-size="13" font-weight="800" font-family="system-ui,sans-serif">CADENA DE MANDO EN OBRA ELÉCTRICA (EE. UU.)</text>'
      + '<g font-family="system-ui,sans-serif" font-size="10.5" font-weight="700" text-anchor="middle">'
      + '<rect x="18" y="48" width="114" height="58" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>'
      + '<text x="75" y="72" fill="#f8fafc">Owner / EOR</text><text x="75" y="90" fill="#94a3b8" font-size="9" font-weight="600">Dueño &amp; Arquitecto</text>'
      + '<path d="M132 77 L152 77" stroke="#facc15" stroke-width="2" marker-end="url(#arF)"/>'
      + '<rect x="154" y="48" width="114" height="58" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>'
      + '<text x="211" y="72" fill="#38bdf8">GC Supt / PM</text><text x="211" y="90" fill="#94a3b8" font-size="9" font-weight="600">Contratista General</text>'
      + '<path d="M268 77 L288 77" stroke="#facc15" stroke-width="2"/>'
      + '<rect x="290" y="48" width="114" height="58" rx="8" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5"/>'
      + '<text x="347" y="72" fill="#c4b5fd">Electrical PM</text><text x="347" y="90" fill="#94a3b8" font-size="9" font-weight="600">Presupuesto &amp; COs</text>'
      + '<path d="M404 77 L424 77" stroke="#facc15" stroke-width="2"/>'
      + '<rect x="426" y="42" width="122" height="70" rx="10" fill="#78350f" stroke="#facc15" stroke-width="2.5"/>'
      + '<text x="487" y="68" fill="#fde047" font-size="11.5">ELECTRICAL</text><text x="487" y="84" fill="#fff" font-size="12">FOREMAN</text><text x="487" y="100" fill="#fef08a" font-size="8.5">Producción · Seguridad</text>'
      + '<path d="M548 77 L566 77" stroke="#facc15" stroke-width="2"/>'
      + '<rect x="568" y="48" width="96" height="58" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="1.5"/>'
      + '<text x="616" y="72" fill="#6ee7b7">Crew</text><text x="616" y="90" fill="#d1fae5" font-size="8.5" font-weight="600">Journeymen + Appr.</text>'
      + '</g>'
      + '<rect x="24" y="130" width="632" height="44" rx="8" fill="#1e293b" stroke="#334155"/>'
      + '<text x="340" y="149" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">5 Pilares del Foreman: Seguridad (OSHA/70E) · Planificación · Productividad (PF ≥ 1.0) · Calidad NEC · Documentación</text>'
      + '<text x="340" y="165" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="system-ui,sans-serif">Regla de oro: nunca dejes a tu cuadrilla esperando material, planos o acceso.</text>'
      + '</svg>',

    lookahead: '<svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Horizonte 3-Week Look-Ahead">'
      + '<rect width="680" height="200" rx="12" fill="#0f172a"/>'
      + '<text x="340" y="24" text-anchor="middle" fill="#facc15" font-size="13" font-weight="800" font-family="system-ui,sans-serif">HORIZONTE MÓVIL: 3-WEEK LOOK-AHEAD DEL FOREMAN</text>'
      + '<g font-family="system-ui,sans-serif">'
      + '<rect x="20" y="42" width="200" height="138" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>'
      + '<text x="120" y="64" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">SEMANA 1 · EJECUCIÓN</text>'
      + '<text x="32" y="88" fill="#ecfdf5" font-size="10">• Material 100% en zona (Staging)</text>'
      + '<text x="32" y="108" fill="#ecfdf5" font-size="10">• Lifts, herramientas y planos listos</text>'
      + '<text x="32" y="128" fill="#ecfdf5" font-size="10">• Metas diarias medibles por Crew</text>'
      + '<text x="32" y="148" fill="#ecfdf5" font-size="10">• Cero improvisación a las 7:00 AM</text>'
      + '<rect x="240" y="42" width="200" height="138" rx="10" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>'
      + '<text x="340" y="64" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">SEMANA 2 · PREPARACIÓN</text>'
      + '<text x="252" y="88" fill="#f0f9ff" font-size="10">• Ordenar material (48–72h antes)</text>'
      + '<text x="252" y="108" fill="#f0f9ff" font-size="10">• Confirmar entregas y Lead Times</text>'
      + '<text x="252" y="128" fill="#f0f9ff" font-size="10">• Coordinar acceso con GC y MEP</text>'
      + '<text x="252" y="148" fill="#f0f9ff" font-size="10">• Kitting y prefabricación en taller</text>'
      + '<rect x="460" y="42" width="200" height="138" rx="10" fill="#451a03" stroke="#fbbf24" stroke-width="2"/>'
      + '<text x="560" y="64" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">SEMANA 3 · RESTRICCIONES</text>'
      + '<text x="472" y="88" fill="#fefce8" font-size="10">• Enviar RFIs de choques en planos</text>'
      + '<text x="472" y="108" fill="#fefce8" font-size="10">• Revisar Submittals aprobados</text>'
      + '<text x="472" y="128" fill="#fefce8" font-size="10">• Verificar Switchgear / Panelboards</text>'
      + '<text x="472" y="148" fill="#fefce8" font-size="10">• Eliminar bloqueos antes de llegar</text>'
      + '</g></svg>',

    rfi: '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flujo RFI y Change Order">'
      + '<rect width="680" height="185" rx="12" fill="#0f172a"/>'
      + '<text x="340" y="24" text-anchor="middle" fill="#facc15" font-size="13" font-weight="800" font-family="system-ui,sans-serif">FLUJO DE PROTECCIÓN FINANCIERA: RFI → PCO / T&amp;M → CHANGE ORDER</text>'
      + '<g font-family="system-ui,sans-serif" text-anchor="middle">'
      + '<rect x="18" y="48" width="145" height="66" rx="8" fill="#1e293b" stroke="#f87171" stroke-width="1.8"/>'
      + '<text x="90" y="72" fill="#fca5a5" font-size="11" font-weight="800">1. Conflicto / Extra</text>'
      + '<text x="90" y="90" fill="#cbd5e1" font-size="9">Fuera de contrato o choque</text>'
      + '<text x="90" y="104" fill="#cbd5e1" font-size="9">en planos A / S / M / E</text>'
      + '<path d="M163 81 L184 81" stroke="#facc15" stroke-width="2"/>'
      + '<rect x="186" y="48" width="145" height="66" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>'
      + '<text x="258" y="72" fill="#7dd3fc" font-size="11" font-weight="800">2. RFI con Propuesta</text>'
      + '<text x="258" y="90" fill="#cbd5e1" font-size="9">Hoja + foto + solución</text>'
      + '<text x="258" y="104" fill="#cbd5e1" font-size="9">+ fecha límite de impacto</text>'
      + '<path d="M331 81 L352 81" stroke="#facc15" stroke-width="2"/>'
      + '<rect x="354" y="48" width="145" height="66" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8"/>'
      + '<text x="426" y="72" fill="#fde047" font-size="11" font-weight="800">3. T&amp;M Ticket / PCO</text>'
      + '<text x="426" y="90" fill="#cbd5e1" font-size="9">Firma diaria del GC Supt</text>'
      + '<text x="426" y="104" fill="#cbd5e1" font-size="9">Horas + material exacto</text>'
      + '<path d="M499 81 L520 81" stroke="#facc15" stroke-width="2"/>'
      + '<rect x="522" y="48" width="140" height="66" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="2"/>'
      + '<text x="592" y="72" fill="#6ee7b7" font-size="11" font-weight="800">4. Change Order</text>'
      + '<text x="592" y="90" fill="#d1fae5" font-size="9">Cobro garantizado</text>'
      + '<text x="592" y="104" fill="#d1fae5" font-size="9">+ Redlines As-Builts</text>'
      + '</g>'
      + '<text x="340" y="152" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="700" font-family="system-ui,sans-serif">⚠ NUNCA ejecutes trabajo extra de palabra ("luego lo arreglamos") sin firma diaria en T&amp;M Ticket o autorización escrita del PM.</text>'
      + '</svg>',

    loto: '<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Secuencia LOTO 6 pasos">'
      + '<rect width="680" height="195" rx="12" fill="#0f172a"/>'
      + '<text x="340" y="24" text-anchor="middle" fill="#f87171" font-size="13" font-weight="800" font-family="system-ui,sans-serif">SECUENCIA OBLIGATORIA LOCKOUT / TAGOUT (OSHA 1910.147 &amp; NFPA 70E)</text>'
      + '<g font-family="system-ui,sans-serif" text-anchor="middle">'
      + '<rect x="16" y="44" width="102" height="82" rx="8" fill="#1e293b" stroke="#94a3b8"/><text x="67" y="66" fill="#facc15" font-size="13" font-weight="900">1</text><text x="67" y="86" fill="#f8fafc" font-size="10" font-weight="700">Preparar</text><text x="67" y="102" fill="#94a3b8" font-size="8.5">Identificar fuentes</text><text x="67" y="114" fill="#94a3b8" font-size="8.5">y notificar</text>'
      + '<rect x="126" y="44" width="102" height="82" rx="8" fill="#1e293b" stroke="#94a3b8"/><text x="177" y="66" fill="#facc15" font-size="13" font-weight="900">2</text><text x="177" y="86" fill="#f8fafc" font-size="10" font-weight="700">Shutdown</text><text x="177" y="102" fill="#94a3b8" font-size="8.5">Apagar carga</text><text x="177" y="114" fill="#94a3b8" font-size="8.5">normalmente</text>'
      + '<rect x="236" y="44" width="102" height="82" rx="8" fill="#1e293b" stroke="#38bdf8"/><text x="287" y="66" fill="#38bdf8" font-size="13" font-weight="900">3</text><text x="287" y="86" fill="#f8fafc" font-size="10" font-weight="700">Aislar</text><text x="287" y="102" fill="#94a3b8" font-size="8.5">Abrir breaker /</text><text x="287" y="114" fill="#94a3b8" font-size="8.5">disconnect</text>'
      + '<rect x="346" y="44" width="102" height="82" rx="8" fill="#7f1d1d" stroke="#f87171" stroke-width="2"/><text x="397" y="66" fill="#fca5a5" font-size="13" font-weight="900">4</text><text x="397" y="86" fill="#fff" font-size="10" font-weight="700">Candado</text><text x="397" y="102" fill="#fecaca" font-size="8.5">1 Persona =</text><text x="397" y="114" fill="#fecaca" font-size="8.5">1 Candado + Tag</text>'
      + '<rect x="456" y="44" width="102" height="82" rx="8" fill="#1e293b" stroke="#fbbf24"/><text x="507" y="66" fill="#fde047" font-size="13" font-weight="900">5</text><text x="507" y="86" fill="#f8fafc" font-size="10" font-weight="700">Descargar</text><text x="507" y="102" fill="#94a3b8" font-size="8.5">Capacitores, VFD,</text><text x="507" y="114" fill="#94a3b8" font-size="8.5">baterías / UPS</text>'
      + '<rect x="566" y="44" width="98" height="82" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="2"/><text x="615" y="66" fill="#6ee7b7" font-size="13" font-weight="900">6</text><text x="615" y="86" fill="#fff" font-size="10" font-weight="700">Verificar 0V</text><text x="615" y="102" fill="#d1fae5" font-size="8.5">Live-Dead-Live</text><text x="615" y="114" fill="#d1fae5" font-size="8.5">CAT III/IV + PPE</text>'
      + '</g>'
      + '<rect x="20" y="142" width="640" height="36" rx="8" fill="#1e293b" stroke="#334155"/>'
      + '<text x="340" y="164" text-anchor="middle" fill="#e2e8f0" font-size="10" font-weight="700" font-family="system-ui,sans-serif">Prueba Live-Dead-Live: 1) Mide fuente viva conocida → 2) Mide circuito bloqueado (0V fase-fase y fase-tierra) → 3) Re-verifica fuente viva.</text>'
      + '</svg>'
  };

  var MODULES = [
    {
      num: 1,
      icon: '👷',
      title: 'Rol y Mentalidad del Electrical Foreman',
      subtitle: 'Del Journeyman al líder responsable de producción, seguridad y rentabilidad en EE. UU.',
      svgHtml: SVGS.chain,
      sections: [
        {
          heading: '1.1 El Salto de Journeyman a Electrical Foreman',
          body: 'Cuando pasas de Journeyman a Foreman en una obra de Estados Unidos, tu medida de éxito cambia por completo: ya no se mide cuántos pies de Conduit doblas tú mismo con tus herramientas, sino cuánta producción segura, de calidad NEC y rentable logra toda tu cuadrilla (Crew) cada día.'
        },
        {
          heading: '1.2 Cadena de Mando en Construcción EE. UU.',
          body: 'Conocer quién tiene autoridad contractual evita errores costosos y roces políticos en obra:',
          bullets: [
            'Owner / Architect / EOR (Engineer of Record): dueños del diseño y únicos que aprueban cambios técnicos vía RFI o Bulletin.',
            'General Contractor (GC PM & Superintendent): coordina el Master Schedule, accesos, seguridad general y pagos.',
            'Electrical PM (Project Manager): controla contrato, presupuesto, compras grandes, Submittals y Change Orders.',
            'Electrical Foreman: líder directo en campo — dirige Journeymen y Apprentices, planifica el día y protege horas y seguridad.'
          ]
        },
        {
          heading: '1.3 Las 5 Responsabilidades No Negociables',
          bullets: [
            '1. Seguridad primero: cero accidentes, cumplimiento OSHA Subpart K y NFPA 70E todos los días.',
            '2. Planificación anticipada: nunca dejar a la cuadrilla parada esperando material, planos o lifts.',
            '3. Productividad y control de horas: medir avance real contra horas presupuestadas cada semana.',
            '4. Calidad NEC sin retrabajo: inspeccionar antes de que cierren muros o vacíen concreto.',
            '5. Documentación diaria: Daily Logs, fotos, T&M Tickets firmados y Redlines al día.'
          ]
        }
      ],
      quiz: [
        { q: '¿Cuál es el cambio principal de mentalidad al pasar de Journeyman a Electrical Foreman?', opts: ['Doblar más conduit que nadie en la obra', 'Pasar de producción individual a liderar producción segura, rentable y con calidad de toda la cuadrilla', 'Dejar de leer planos eléctricos', 'Negociar contratos directamente con el Owner sin el PM'], ans: 1, exp: 'El éxito del Foreman se mide por la producción segura, de calidad y rentable de toda su cuadrilla (Crew), no por su trabajo manual individual.' },
        { q: '¿Quién es el responsable directo del contrato, compras grandes y aprobación comercial de Change Orders en tu empresa eléctrica?', opts: ['El Inspector (AHJ)', 'El Electrical Project Manager (PM)', 'El Apprentice de primer año', 'El operador del elevador'], ans: 1, exp: 'El Electrical PM maneja presupuesto, compras mayores, Submittals y Change Orders; el Foreman documenta el campo y coordina con el PM.' },
        { q: '¿Cuál de estas NO es una responsabilidad no negociable del Foreman?', opts: ['Seguridad OSHA / NFPA 70E', 'Planificación anticipada de material y planos', 'Ejecutar trabajo extra verbalmente sin documentar', 'Documentación diaria (Daily Log y Redlines)'], ans: 2, exp: 'Todo trabajo extra fuera de planos debe documentarse con T&M Ticket firmado o PCO a través del PM.' }
      ]
    },
    {
      num: 2,
      icon: '🤝',
      title: 'Liderazgo Diario de Cuadrilla (Crew Management)',
      subtitle: 'Liderazgo situacional, delegación en 6 pasos y corrección profesional en campo.',
      sections: [
        {
          heading: '2.1 Liderazgo Situacional en Campo',
          body: 'No todos los electricistas necesitan el mismo nivel de supervisión. Un buen Foreman adapta su estilo según la competencia técnica y la motivación de cada persona:',
          table: {
            headers: ['Estilo', 'A quién aplica', 'Cómo actúa el Foreman'],
            rows: [
              ['Directing / Telling', 'Aprendices nuevos (1er año)', 'Instrucciones paso a paso claras, demostración física y revisión frecuente.'],
              ['Coaching / Selling', 'Aprendices intermedios', 'Explica el "por qué" del NEC, permite ejecutar y corrige en el momento.'],
              ['Supporting', 'Journeymen con dudas o área nueva', 'Resuelve dudas, provee recursos y escucha sus sugerencias técnicas.'],
              ['Delegating', 'Journeymen confiables y expertos', 'Entrega plano, meta y estándar de calidad; confía y hace check-in puntual.']
            ]
          }
        },
        {
          heading: '2.2 Regla de Delegación en 6 Pasos',
          bullets: [
            '1. Definir el resultado esperado con claridad (ej. "4 tramos de 1" EMT del Panel LP-2 al Cuarto 204").',
            '2. Entregar plano, material, herramienta y acceso listos antes de enviar al trabajador.',
            '3. Fijar estándar de calidad NEC y tiempo meta (ej. "terminado antes de las 2:30 PM").',
            '4. Confirmar comprensión pidiendo al trabajador que repita el plan con sus palabras.',
            '5. Definir puntos de revisión (Check-ins) antes de que avance demasiado si hay dudas.',
            '6. Reconocer públicamente el buen trabajo al finalizar.'
          ]
        },
        {
          heading: '2.3 Corrección Profesional y Retención de Talento',
          body: 'Regla de oro de liderazgo en Estados Unidos: corrige en privado, reconoce en público. Cuando haya un error técnico o de seguridad, enfócate siempre en el estándar (el código NEC o la norma OSHA), nunca en ataques personales ni gritos frente a la cuadrilla.'
        }
      ],
      quiz: [
        { q: '¿Qué estilo de liderazgo situacional debes usar con un aprendiz nuevo en su primera semana en obra?', opts: ['Delegating sin supervisión', 'Directing / Telling (instrucciones claras paso a paso y revisión frecuente)', 'Ignorarlo hasta el viernes', 'Dejar que lea el contrato'], ans: 1, exp: 'Los aprendices nuevos necesitan Directing/Telling: instrucciones precisas, demostración y check-ins frecuentes.' },
        { q: '¿Cuál es la regla profesional para corregir un error de un electricista en obra?', opts: ['Regañarlo frente al GC', 'Corregir en privado enfocándote en el estándar técnico/seguridad, y reconocer en público', 'Descontarle horas sin avisar', 'Publicarlo en el grupo de WhatsApp'], ans: 1, exp: 'Corregir en privado y reconocer en público mantiene el respeto, la moral y el cumplimiento del estándar.' },
        { q: '¿Por qué es clave el Paso 4 de la delegación ("Confirmar comprensión")?', opts: ['Para perder tiempo', 'Para verificar que el electricista entendió el alcance, ruta y estándar antes de cortar material', 'Porque lo exige OSHA 1910', 'Para evitar entregar planos'], ans: 1, exp: 'Confirmar comprensión previene retrabajos costosos por malentendidos de ruta, altura o calibre.' }
      ]
    },
    {
      num: 3,
      icon: '📅',
      title: 'Planificación, 3-Week Look-Ahead y Logística',
      subtitle: 'Elimina el 30% de tiempos muertos usando kitting, staging y control de Lead Times.',
      svgHtml: SVGS.lookahead,
      sections: [
        {
          heading: '3.1 Del Master Schedule (CPM) al 3-Week Look-Ahead',
          body: 'El Master Schedule del GC marca la Ruta Crítica (Critical Path) del proyecto completo, pero en campo el Foreman gobierna un horizonte móvil de 3 semanas actualizado cada jueves:',
          bullets: [
            'Semana 1 (Ejecución): 100% libre de restricciones — material en zona, planos vigentes, permisos y área despejada.',
            'Semana 2 (Preparación): pedidos de material (48–72h antes), reservas de scissor lifts y coordinación de acceso con otros gremios.',
            'Semana 3 (Eliminación de restricciones): detección de choques en planos, envío de RFIs y validación de Submittals.'
          ]
        },
        {
          heading: '3.2 Logística sin Tiempos Muertos (Kitting & Staging)',
          body: 'Estudios de productividad en construcción eléctrica en EE. UU. muestran que hasta el 30% del tiempo pagado se pierde caminando al contenedor por material, esperando elevadores o sin acceso al área. Usa Kitting (armar paquetes completos de cajas, conectores, soportes y tornillería por habitación) y Staging (colocar carros con ruedas en el punto exacto de trabajo antes de las 7:00 AM).'
        },
        {
          heading: '3.3 Equipos de Largo Lead Time (Switchgear & Panelboards)',
          body: 'Switchgear, transformadores secos, generadores y paneles especiales pueden tener tiempos de entrega (Lead Time) de 16 a 52 semanas. Verifica con tu PM la fecha real de llegada y confirma con el GC Superintendent las rutas físicas de ingreso (puertas, grúas, huecos en losa) antes de que cierren muros.'
        }
      ],
      quiz: [
        { q: 'En el 3-Week Look-Ahead, ¿cuál es el enfoque principal de la Semana 3?', opts: ['Instalar luminarias hoy mismo', 'Detectar restricciones, revisar Submittals y enviar RFIs antes de que bloqueen a la cuadrilla', 'Hacer el Punch List final', 'Cobrar retenciones'], ans: 1, exp: 'La Semana 3 sirve para detectar y eliminar restricciones (RFIs, Submittals, entregas) con tiempo suficiente.' },
        { q: '¿Qué porcentaje aproximado de productividad eléctrica se pierde en obra por caminar a buscar material o falta de acceso?', opts: ['2%', 'Hasta un 30%', '85%', '0%'], ans: 1, exp: 'Hasta el 30% de la pérdida de productividad proviene de mala logística, búsquedas de material y falta de acceso.' },
        { q: '¿Con cuánta anticipación mínima debe el Foreman pedir material consumible de campo?', opts: ['El mismo día a las 10 AM', '48 a 72 horas antes (Semana 2)', 'Después de terminar el proyecto', 'Solo los domingos'], ans: 1, exp: 'Pedir con 48–72 horas de anticipación evita viajes urgentes a la casa eléctrica (supply house) que destruyen horas-hombre.' }
      ]
    },
    {
      num: 4,
      icon: '📐',
      title: 'Planos, RFIs, Submittals, Change Orders y As-Builts',
      subtitle: 'Protección técnica y financiera del proyecto en obra comercial e industrial.',
      svgHtml: SVGS.rfi,
      sections: [
        {
          heading: '4.1 Lectura Cruzada Obligatoria (A / S / M / P / E)',
          body: 'Nunca instales mirando únicamente la hoja eléctrica E-101. Cruza siempre contra planos Arquitectónicos (A: alturas de cielo, sentido de apertura de puertas, gabinetes), Estructurales (S: vigas de acero, losas post-tension que NO puedes taladrar sin escaneo X-Ray) y Mecánicos/Plomería (M/P: ductos HVAC y tuberías de drenaje).'
        },
        {
          heading: '4.2 Cómo Redactar un RFI Profesional en 5 Partes',
          bullets: [
            '1. Referencia exacta: número de hoja, eje estructural (Gridline) y detalle.',
            '2. Descripción breve y objetiva del conflicto o dato faltante.',
            '3. Foto de campo o croquis marcado con medidas reales.',
            '4. Solución propuesta ("Suggested Resolution"): ahorra días al ingeniero.',
            '5. Fecha límite requerida antes de impactar el Critical Path.'
          ]
        },
        {
          heading: '4.3 Protección Financiera: T&M Tickets, PCOs y As-Builts',
          body: 'Si el GC Superintendent pide mover un panel o agregar circuitos fuera del contrato, documenta ese mismo día con un T&M Ticket (Time & Material) detallando horas y materiales y obtén su firma diaria, o solicita autorización vía PCO (Potential Change Order) a tu Electrical PM. Al cierre de cada día, marca en rojo en el juego oficial de obra (Redlines / As-Builts) cualquier cambio de ruta subterránea o caja de paso.'
        }
      ],
      quiz: [
        { q: 'Antes de taladrar anclajes en una losa de concreto post-tensada (Post-Tension Slab), ¿qué planos debes cruzar?', opts: ['Solo la hoja de iluminación', 'Planos Estructurales (S) y autorización/escaneo para no cortar cables tensados', 'Solo el catálogo de luminarias', 'Ninguno'], ans: 1, exp: 'Cortar un tendón post-tensado es un peligro mortal y un daño estructural gravísimo; siempre cruza planos S y verifica escaneo.' },
        { q: '¿Por qué es tan valioso incluir una "Solución Propuesta" dentro de un RFI?', opts: ['Para culpar al arquitecto', 'Porque facilita al EOR aprobar rápido ("Approved as noted") y ahorra días de espera', 'Porque es opcional y no sirve', 'Para cobrar más sin hacer nada'], ans: 1, exp: 'Proponer una solución técnica viable acelera la respuesta del ingeniero y evita retrasos en el schedule.' },
        { q: '¿Qué debes hacer si el GC te pide verbalmente instalar 4 circuitos extra urgentes que no están en planos?', opts: ['Hacerlos sin anotar nada', 'Avisar al Electrical PM y obtener firma diaria en un T&M Ticket o autorización de PCO', 'Negarte groseramente y abandonar la obra', 'Esperar 3 meses para recordarlo'], ans: 1, exp: 'El T&M Ticket firmado el mismo día o el PCO aprobado protege financieramente a tu empresa.' }
      ]
    },
    {
      num: 5,
      icon: '💰',
      title: 'Estimación, Labor Units y Control de Costos',
      subtitle: 'Cómo medir Earned Hours, Performance Factor (PF) y eliminar el costo 3×–5× del retrabajo.',
      sections: [
        {
          heading: '5.1 Costos Directos vs. Indirectos en Proyectos Eléctricos',
          body: 'En EE. UU. toda oferta eléctrica separa Costos Directos (Material, Labor/Horas-Hombre, Equipment/Lifts y Subcontractors) de Costos Indirectos (General Conditions, seguros, camionetas, Overhead de oficina y Profit). La variable más volátil que controla directamente el Foreman en campo es Labor (Horas-Hombre).'
        },
        {
          heading: '5.2 Control de Productividad: Earned Hours & Performance Factor (PF)',
          body: 'Cada semana compara tus Horas Ganadas contra las Horas Reales trabajadas por la cuadrilla:',
          table: {
            headers: ['Indicador', 'Fórmula', 'Interpretación en Obra'],
            rows: [
              ['Horas Ganadas (Earned Hours)', '% Avance Físico × Horas Presupuestadas', 'Cuánto presupuesto real "ganó" la cuadrilla con lo instalado.'],
              ['Performance Factor (PF)', 'Horas Ganadas ÷ Horas Reales', 'PF ≥ 1.00 = en meta o ganando dinero. PF < 1.00 = perdiendo horas.'],
              ['Costo de Retrabajo', '3× a 5× el costo original', 'Demoler, comprar material nuevo, reinstalar y retrasar a otros gremios.']
            ]
          },
          callout: 'Si PF baja de 1.00 (ej. 0.82), no trabajes "más rápido a ciegas": diagnostica la causa raíz (espera de material, cuadrilla sobredimensionada en un cuarto pequeño, falta de información o retrabajo).'
        }
      ],
      quiz: [
        { q: 'Una tarea tiene 100 horas presupuestadas. La cuadrilla lleva 60% de avance físico real y ha consumido 75 horas reales. ¿Cuál es el Performance Factor (PF)?', opts: ['1.25 (ganando dinero)', '0.80 (perdiendo horas — requiere diagnóstico inmediato)', '1.00 exacto', '0.60'], ans: 1, exp: 'Horas Ganadas = 0.60 × 100 = 60 hrs. PF = 60 ÷ 75 = 0.80 (< 1.00, sobre presupuesto).' },
        { q: '¿Cuánto cuesta aproximadamente corregir un error eléctrico después del Rough-in comparado con hacerlo bien la primera vez?', opts: ['Lo mismo (1×)', 'Entre 3× y 5× el costo original', 'La mitad (0.5×)', 'No tiene costo'], ans: 1, exp: 'El retrabajo post-Rough-in multiplica el costo 3× a 5× por demolición, material extra, mano de obra y retrasos.' },
        { q: '¿Cuál es el costo más volátil que depende directamente de la gestión diaria del Foreman en campo?', opts: ['El precio del seguro de oficina', 'Labor (Horas-Hombre de la cuadrilla)', 'La renta de la bodega central', 'El logo de la empresa'], ans: 1, exp: 'La mano de obra (Labor) es la variable que más impacta la rentabilidad y depende directamente de la organización del Foreman.' }
      ]
    },
    {
      num: 6,
      icon: '🦺',
      title: 'Seguridad: OSHA, NFPA 70E, LOTO y Toolbox Talks',
      subtitle: 'Liderazgo en seguridad eléctrica, trabajo desenergizado y charlas de 5–10 minutos.',
      svgHtml: SVGS.loto,
      sections: [
        {
          heading: '6.1 Normativa OSHA Subpart K y NFPA 70E (Arc Flash)',
          body: 'En EE. UU. rigen OSHA 29 CFR 1926 Subpart K (construcción eléctrica: GFCI obligatorio en energía temporal, escaleras de fibra de vidrio no conductivas, protección de cables) y OSHA 29 CFR 1910.147 (control de energía peligrosa). Bajo NFPA 70E, trabajar en circuitos energizados está PROHIBIDO salvo justificación documentada con Energized Electrical Work Permit (EEWP), análisis de Arc Flash y PPE de la categoría correspondiente.'
        },
        {
          heading: '6.2 Secuencia LOTO de 6 Pasos y Prueba Live-Dead-Live',
          bullets: [
            '1. Preparar y notificar a personal afectado e identificar TODAS las fuentes de energía.',
            '2. Apagar el equipo (Shutdown) mediante sus controles normales.',
            '3. Aislar todas las fuentes abriendo breakers o desconectadores.',
            '4. Aplicar candado personal + etiqueta (Regla de oro: 1 persona = 1 candado; nadie quita el candado de otro).',
            '5. Liberar energía almacenada (descargar capacitores, VFDs, bancos de baterías).',
            '6. Verificar energía cero con prueba Live-Dead-Live usando multímetro CAT III/IV y PPE.'
          ]
        },
        {
          heading: '6.3 Toolbox Talks Efectivos (5–10 Minutos)',
          body: 'Una buena charla diaria de seguridad (Toolbox Talk) dura 5 a 10 minutos, se conecta directamente con el riesgo real de HOY (uso de scissor lift, LOTO en cuarto eléctrico, excavación, calor extremo o GFCI), usa lenguaje directo, incluye una pregunta abierta a la cuadrilla y termina con hoja de asistencia firmada (JHA / PTP).'
        }
      ],
      quiz: [
        { q: '¿En qué consiste la prueba "Live-Dead-Live" del Paso 6 de LOTO?', opts: ['Tocar el cable rápidamente con la mano', 'Probar el multímetro en fuente viva conocida → verificar 0V en el circuito aislado → volver a probar en fuente viva conocida', 'Apagar la luz del cuarto', 'Confiar únicamente en un lápiz probador sin contacto'], ans: 1, exp: 'Live-Dead-Live garantiza que tu multímetro CAT III/IV realmente funcionaba antes y después de leer 0V.' },
        { q: '¿Qué documento exige NFPA 70E si es estrictamente inevitable trabajar cerca de partes energizadas?', opts: ['Solo un mensaje de texto', 'Energized Electrical Work Permit (EEWP) firmado + evaluación Arc Flash + PPE adecuado', 'Ninguno si el Foreman tiene prisa', 'Un recibo de material'], ans: 1, exp: 'NFPA 70E prohíbe el trabajo en vivo salvo justificación formal con EEWP aprobado y PPE certificado.' },
        { q: 'En LOTO, si 3 electricistas trabajan en el mismo Feeder desenergizado, ¿cuántos candados deben colocarse en la aldaba (hasp)?', opts: ['1 candado solo del Foreman', '3 candados personales (1 persona = 1 candado individual)', 'Ninguno, solo cinta roja', '2 candados'], ans: 1, exp: 'La regla absoluta de OSHA 1910.147 es 1 persona = 1 candado personal con llave única.' }
      ]
    },
    {
      num: 7,
      icon: '✅',
      title: 'Control de Calidad (QA/QC), Inspecciones y Punch List',
      subtitle: 'Prevención con Mockups, secuencia por fases y cierre Zero-Defect.',
      sections: [
        {
          heading: '7.1 QA (Prevención) vs. QC (Inspección)',
          body: 'Quality Assurance (QA) previene errores ANTES de instalar — revisando Submittals aprobados y construyendo un First-Work-In-Place Mockup (por ejemplo, la primera habitación terminada y aprobada como modelo para las 80 siguientes). Quality Control (QC) verifica lo ya instalado mediante Checklists (ITPs) y Hold Points obligatorios antes de cubrir.'
        },
        {
          heading: '7.2 Secuencia de Calidad por Fases en Obra EE. UU.',
          table: {
            headers: ['Fase', 'Verificaciones Críticas del Foreman'],
            rows: [
              ['Underground / Slab', 'Profundidad NEC Table 300.5, curvas rígidas en salidas, fotos con cinta métrica antes del concreto.'],
              ['Rough-in', 'Soportes EMT/MC según NEC, Box Fill 314.16, alturas ADA (≤48" switches), etiquetado de home runs.'],
              ['Wire Pull & Terminations', 'Prueba de aislamiento Megger en feeders, torqueo calibrado con marca de pintura (Torque Seal).'],
              ['Trim-out & Punch List', 'Polaridad/GFCI en cada toma, directorio de panel legible, Commissioning y Zero-Defect Punch List.']
            ]
          }
        }
      ],
      quiz: [
        { q: '¿Para qué sirve un "First-Work-In-Place Mockup" en QA?', opts: ['Para gastar material sobrante', 'Para aprobar el estándar exacto en la primera unidad antes de repetir errores en 50 habitaciones', 'Para reemplazar al inspector', 'Para evitar usar planos'], ans: 1, exp: 'Un Mockup aprobado alinea a toda la cuadrilla y al GC antes de la producción masiva.' },
        { q: '¿Qué demuestra la marca de pintura "Torque Seal" en las zapatas (lugs) de un Switchgear?', opts: ['Que el panel es usado', 'Que el tornillo fue apretado con llave dinamométrica al torque del fabricante e inspeccionado', 'Que el cable es de aluminio', 'Que el circuito está desenergizado'], ans: 1, exp: 'El Torque Seal deja evidencia visual de torque calibrado y revela si una conexión se afloja con el tiempo.' },
        { q: '¿Qué debes hacer SIEMPRE antes de que el GC vacíe concreto sobre tus conduits subterráneos (Underground)?', opts: ['Retirar los tapones de los conduits', 'Tomar fotos fechadas con cinta métrica visible, aprobar inspección AHJ y marcar Redlines', 'Esperar a que fragüe para medir', 'Dejar cables sueltos sin sellar'], ans: 1, exp: 'Las fotos con cinta métrica y los As-Builts protegen contra perforaciones futuras y prueban el cumplimiento NEC.' }
      ]
    },
    {
      num: 8,
      icon: '🏛️',
      title: 'GC, Inspectores (AHJ), MEP y Checklist Diario',
      subtitle: 'Juntas OAC, jerarquía espacial MEP, trato con inspectores y Daily Logs defensivos.',
      sections: [
        {
          heading: '8.1 Juntas OAC / Foreman Coordination y Jerarquía MEP',
          body: 'Llega a toda junta de coordinación con tu 3-Week Look-Ahead, lista de RFIs abiertos y fechas exactas de bloqueos. Habla con datos, nunca con excusas. En cielos rasos congestionados respeta la jerarquía espacial MEP de EE. UU.: 1) Tuberías por gravedad (Plumbing/Sanitary) → 2) Ductos principales HVAC → 3) Fire Sprinklers → 4) Conduit y Cable Tray eléctrico (el más flexible).'
        },
        {
          heading: '8.2 Trato Profesional con el Inspector (AHJ) y Daily Logs Defensivos',
          body: 'Con el inspector (AHJ): ten permisos y planos aprobados listos, área limpia, tapas de paneles/cajas listas para ver y cero actitud defensiva. Al cerrar cada jornada dedica 5 minutos a tu Daily Log (personal, áreas, impedimentos de terceros y fotos fechadas): es tu mejor escudo legal contra Backcharges y reclamos de retraso.'
        },
        {
          heading: '8.3 Checklist Diario y Semanal del Electrical Foreman',
          bullets: [
            'Inicio (6:30–7:15 AM): clima/accesos, JHA/PTP + Toolbox Talk, PPE/GFCI, metas claras por persona y material en punto.',
            'Mediodía (11:30 AM–1:00 PM): recorrer todas las áreas, comparar avance vs meta, destrabar choques MEP y auditar calidad NEC.',
            'Cierre de día (2:45–3:30 PM): Housekeeping, resguardo de cobre/herramientas, Redlines, Daily Log con fotos, firmas de T&M Tickets y preparación de mañana.',
            'Cierre semanal (Jue/Vie): actualizar 3-Week Look-Ahead, Timesheets + PF al PM, seguimiento de RFIs y pedidos de Semana 2.'
          ]
        }
      ],
      quiz: [
        { q: 'En coordinación MEP sobre cielo raso, ¿qué gremio suele tener la máxima prioridad espacial porque depende de pendiente física?', opts: ['Cableado de datos', 'Plumbing / Sanitary (tubería por gravedad)', 'Iluminación LED', 'Alarma contra incendios'], ans: 1, exp: 'Las tuberías sanitarias por gravedad necesitan pendiente constante y mandan en la jerarquía espacial MEP.' },
        { q: '¿Por qué es vital llenar el Daily Log con fotos fechadas al final de cada turno?', opts: ['Solo para decorar informes', 'Protege legal y financieramente a tu empresa frente a reclamos de retraso y Backcharges', 'Porque sustituye al permiso eléctrico', 'Para evitar hablar con el PM'], ans: 1, exp: 'Un Daily Log objetivo con fotos documenta impedimentos causados por terceros y defiende tu contrato.' },
        { q: '¿Cuál es la mejor actitud ante una observación técnica del inspector (AHJ)?', opts: ['Discutir agresivamente frente al GC', 'Escuchar profesionalmente, corregir rápido según NEC y aprender su criterio para futuras fases', 'Esconder la falla detrás del drywall', 'Ignorar la nota de inspección'], ans: 1, exp: 'Una relación profesional, transparente y ordenada con el AHJ acelera todas las inspecciones del proyecto.' }
      ]
    }
  ];

  var EXAM = [
    { q: 'El éxito del Electrical Foreman en EE. UU. se mide principalmente por:', opts: ['Cuántos pies de EMT dobla solo', 'Producción segura, de calidad NEC y rentable de toda su cuadrilla', 'Número de reuniones a las que falta', 'Evitar hablar con el PM'], ans: 1, exp: 'Módulo 1: liderazgo de cuadrilla.' },
    { q: 'En Liderazgo Situacional, ¿qué estilo aplica mejor a un Journeyman confiable y experimentado?', opts: ['Directing paso a paso', 'Delegating con metas claras y check-in puntual', 'Microgestión cada 5 minutos', 'Ninguno'], ans: 1, exp: 'Módulo 2: Delegating para personal competente y motivado.' },
    { q: '¿Qué horizonte móvil utiliza el Foreman para gobernar la ejecución semanal?', opts: ['1-Day Look-Ahead', '3-Week Look-Ahead (Semana 1 Ejecución, Semana 2 Preparación, Semana 3 Restricciones)', '5-Year Plan', 'Solo el cierre'], ans: 1, exp: 'Módulo 3: 3-Week Look-Ahead.' },
    { q: '¿Qué técnica logística consiste en empacar cajas, conectores y soportes por habitación antes de enviar a la cuadrilla?', opts: ['Backcharge', 'Kitting & Staging', 'Punch List', 'Commissioning'], ans: 1, exp: 'Módulo 3: Kitting elimina caminatas innecesarias.' },
    { q: 'Si una tarea tiene 200 horas presupuestadas, 50% de avance físico y 80 horas reales gastadas, ¿cuál es el PF?', opts: ['0.80', '1.25 (productividad superior a la meta)', '0.50', '2.50'], ans: 1, exp: 'Earned = 100 hrs. PF = 100 / 80 = 1.25.' },
    { q: 'Un PF de 0.78 indica que la cuadrilla:', opts: ['Está ganando 22% más rápido', 'Está consumiendo más horas reales que las ganadas — requiere diagnóstico', 'Terminó el proyecto', 'No necesita material'], ans: 1, exp: 'PF < 1.00 significa sobrecosto de mano de obra.' },
    { q: '¿Cuánto cuesta típicamente el retrabajo después del Rough-in?', opts: ['1×', '3× a 5× el costo original', '0.2×', 'Es gratis'], ans: 1, exp: 'Módulo 5: regla 3×–5× del retrabajo.' },
    { q: '¿Qué norma OSHA regula la seguridad eléctrica en construcción en EE. UU.?', opts: ['OSHA 29 CFR 1926 Subpart K', 'ISO 9001', 'NFPA 13', 'IEEE 802.3'], ans: 0, exp: 'Módulo 6: OSHA 1926 Subpart K.' },
    { q: '¿Qué norma rige el control de energía peligrosa (Lockout/Tagout)?', opts: ['OSHA 29 CFR 1910.147', 'NEC Art. 800', 'ANSI Z87', 'ASHRAE 90.1'], ans: 0, exp: 'Módulo 6: OSHA 1910.147.' },
    { q: 'En LOTO, ¿cuál es el último paso obligatorio antes de tocar conductores?', opts: ['Poner una nota adhesiva', 'Verificar energía cero con prueba Live-Dead-Live y multímetro CAT III/IV', 'Preguntar al aprendiz si apagó el breaker', 'Usar guantes de tela'], ans: 1, exp: 'Paso 6 de LOTO: verificación Live-Dead-Live.' },
    { q: '¿Qué exige NFPA 70E antes de realizar cualquier trabajo energizado justificado?', opts: ['Solo permiso verbal', 'Energized Electrical Work Permit (EEWP) + análisis Arc Flash + PPE adecuado', 'Nada en 120V', 'Solo gafas oscuras'], ans: 1, exp: 'Módulo 6: NFPA 70E.' },
    { q: '¿Cuánto debe durar idealmente un Toolbox Talk diario en obra?', opts: ['60 minutos', '5 a 10 minutos enfocado en los riesgos reales de ese día', '10 segundos', '3 horas'], ans: 1, exp: 'Módulo 6: breve, práctico y firmado.' },
    { q: '¿Qué diferencia a QA de QC?', opts: ['Son idénticos', 'QA previene errores en el proceso (Mockups/Submittals); QC inspecciona lo instalado (ITPs/Hold Points)', 'QC se hace antes de comprar material', 'QA solo lo hace el inspector'], ans: 1, exp: 'Módulo 7: QA vs QC.' },
    { q: '¿Qué documento firma diariamente el GC para respaldar el cobro de trabajos extra por horas y material?', opts: ['Submittal', 'T&M Ticket (Time & Material Ticket)', 'As-Built', 'JHA'], ans: 1, exp: 'Módulo 4: T&M Ticket.' },
    { q: '¿Qué significa AHJ en una obra en Estados Unidos?', opts: ['All High Junctions', 'Authority Having Jurisdiction (autoridad/inspector con jurisdicción del código)', 'Automatic Handle Jumper', 'American Hardware Journal'], ans: 1, exp: 'Glosario de campo EE. UU.' },
    { q: '¿Qué es un Backcharge?', opts: ['Recarga de batería', 'Cargo económico que el GC descuenta al subcontratista por daños, retrasos o limpieza incumplida', 'Un bono por productividad', 'Un tipo de transformador'], ans: 1, exp: 'Glosario y Módulo 8: los Daily Logs evitan Backcharges injustos.' },
    { q: '¿Cuándo deben actualizarse los planos Redlines / As-Builts?', opts: ['El último día del año de memoria', 'El mismo día que ocurre cualquier cambio de ruta, circuito o caja', 'Nunca', 'Solo si el cliente paga extra'], ans: 1, exp: 'Módulo 4: actualizar el mismo día.' },
    { q: 'En la jerarquía espacial MEP sobre cielo raso, ¿qué suele acomodarse al final por ser más flexible?', opts: ['Tubería sanitaria por gravedad', 'Conduit eléctrico', 'Vigas de acero estructurales', 'Ductos principales de retorno'], ans: 1, exp: 'Módulo 8: jerarquía MEP.' },
    { q: '¿Qué debe incluir obligatoriamente un RFI profesional?', opts: ['Quejas personales', 'Hoja/detalle exacto, descripción del conflicto, foto/croquis, solución propuesta y fecha límite', 'Solo "favor revisar planos"', 'Factura final'], ans: 1, exp: 'Módulo 4: 5 partes del RFI.' },
    { q: '¿Cuándo se debe realizar el JHA / PTP y el Toolbox Talk?', opts: ['Al inicio del turno (6:30–7:15 AM) antes de comenzar tareas de riesgo', 'El viernes al salir', 'Solo después de un accidente', 'Una vez al año'], ans: 0, exp: 'Checklist diario del Foreman.' }
  ];

  var GLOSSARY = [["AHJ","Authority Having Jurisdiction — Autoridad local o inspector eléctrico que aprueba el cumplimiento del NEC."],["Arc Flash","Relámpago de arco eléctrico de altísima energía térmica regulado por NFPA 70E."],["As-Builts (Redlines)","Planos marcados en rojo con los cambios reales ejecutados en campo para entrega final al cliente."],["Backcharge","Cargo económico que el GC descuenta a un subcontratista por daños, retrabajo o limpieza incumplida."],["Blueprint / Plans","Juego de planos de construcción (E-Series eléctricos, A arquitectónicos, S estructurales, M mecánicos)."],["Change Order (CO)","Modificación formal escrita al contrato que ajusta alcance, costo y/o tiempo de ejecución."],["Commissioning (Cx)","Pruebas funcionales integradas para demostrar que todos los sistemas operan según diseño."],["Critical Path (CPM)","Secuencia más larga de actividades dependientes que determina la fecha mínima de terminación de obra."],["Daily Log / Field Report","Bitácora diaria del Foreman: personal presente, tareas ejecutadas, clima, entregas e incidentes."],["Float (Slack)","Holgura disponible en una actividad antes de afectar la ruta crítica del proyecto."],["General Contractor (GC)","Contratista general responsable de coordinar todos los gremios y entregar la obra al dueño."],["Hold Point","Punto de parada obligatorio en un ITP donde no se puede continuar sin inspección y firma."],["ITP","Inspection and Test Plan — Plan de inspecciones y pruebas de calidad por cada etapa de obra."],["JHA / PTP","Job Hazard Analysis / Pre-Task Plan — Análisis diario de riesgos antes de iniciar la tarea."],["Journeyman / Apprentice","Electricista calificado con licencia/experiencia vs aprendiz en formación bajo supervisión."],["Labor Units","Horas-hombre estándar estimadas para instalar cada unidad de material (ej. 100 ft de EMT)."],["Laydown Area / Staging","Zona designada en obra para recibir, almacenar y organizar materiales y equipos antes de instalar."],["Lead Time","Tiempo de fabricación y entrega desde que se aprueba el Submittal hasta que el equipo llega a obra."],["Look-Ahead Schedule","Cronograma móvil de 2 a 3 semanas usado por el Foreman para planear cuadrillas y materiales."],["LOTO (Lockout/Tagout)","Bloqueo y etiquetado físico obligatorio (OSHA 1910.147) para trabajar con energía cero."],["MEP Coordination","Coordinación espacial entre Mechanical (HVAC), Electrical y Plumbing/Fire Protection."],["NEC (NFPA 70)","National Electrical Code — Código eléctrico nacional que rige las instalaciones en EE. UU."],["NFPA 70E","Estándar de seguridad eléctrica en el lugar de trabajo (Arc Flash, fronteras de choque y PPE)."],["OAC / Foreman Meeting","Reunión semanal de coordinación entre Owner, Architect, GC y los Foremen de cada gremio."],["OSHA 29 CFR 1926","Reglamento federal de seguridad y salud ocupacional para la industria de la construcción en EE. UU."],["PCO / COR","Potential Change Order / Change Order Request — Propuesta formal de cambio antes de aprobación."],["PPE","Personal Protective Equipment — Casco, lentes, guantes dieléctricos/corte, chaleco, botas EH, traje Arc Flash."],["Punch List","Lista final de detalles o correcciones menores antes del cierre y cobro de retenciones."],["QA / QC","Quality Assurance (prevención de errores en el proceso) vs Quality Control (inspección del producto)."],["RFI","Request for Information — Consulta técnica formal enviada al arquitecto/ingeniero ante dudas en planos."],["Rough-in / Trim-out","Fase de canalización y cableado oculto (Rough-in) vs instalación de accesorios y luminarias (Trim-out)."],["Submittal / Shop Drawing","Ficha técnica o plano de taller enviado a aprobación antes de comprar o fabricar un equipo."],["T&M Ticket","Time & Material Ticket — Boleta diaria firmada por el GC para cobrar trabajo extra por horas y material."],["Toolbox Talk","Charla breve de seguridad (5–10 min) dirigida por el Foreman para enfocar a la cuadrilla en riesgos del día."]];

  var SIMULATORS = [
    {
      id: 'sim-pf',
      title: 'Calculadora de Labor Units & Performance Factor (PF)',
      badge: 'SIMULADOR 1',
      desc: 'Evalúa en segundos si tu cuadrilla está ganando o perdiendo horas-hombre frente al presupuesto.',
      html: '<div class="sim-grid">'
        + '<label class="sim-lbl">Horas presupuestadas de la actividad<input id="fm-bud" class="sim-inp" type="number" value="120" min="1"></label>'
        + '<label class="sim-lbl">% de avance físico real completado<input id="fm-pct" class="sim-inp" type="number" value="65" min="0" max="100"></label>'
        + '<label class="sim-lbl">Horas-hombre reales consumidas<input id="fm-act" class="sim-inp" type="number" value="72" min="1"></label>'
        + '</div>'
        + '<button class="sim-btn" id="fm-calc">Calcular Performance Factor ▸</button>'
        + '<div class="sim-out" id="fm-out">Ingresa los datos de tu semana y pulsa Calcular.</div>',
      bind: function (root) {
        var btn = root.querySelector('#fm-calc');
        var out = root.querySelector('#fm-out');
        function run() {
          var bud = Math.max(1, parseFloat(root.querySelector('#fm-bud').value) || 0);
          var pct = Math.min(100, Math.max(0, parseFloat(root.querySelector('#fm-pct').value) || 0));
          var act = Math.max(1, parseFloat(root.querySelector('#fm-act').value) || 1);
          var earned = bud * (pct / 100);
          var pf = earned / act;
          var variance = earned - act;
          var estTotal = pf > 0 ? (bud / pf) : 0;
          var status = pf >= 1.05 ? '✅ EXCELENTE: Cuadrilla ganando presupuesto.'
            : pf >= 0.98 ? '🟡 EN META: Vigila logística y tiempos muertos.'
            : '🔴 ALERTA (PF < 1.00): Diagnostica hoy mismo — falta de material, retrabajo, mala asignación o área congestionada.';
          out.innerHTML = '<strong>Horas Ganadas (Earned):</strong> ' + earned.toFixed(1) + ' hrs<br>'
            + '<strong>Performance Factor (PF):</strong> <span style="font-size:1.15em;font-weight:900;color:' + (pf >= 1 ? '#15803d' : '#b91c1c') + '">' + pf.toFixed(2) + '</span>'
            + ' &nbsp;|&nbsp; <strong>Varianza:</strong> ' + (variance >= 0 ? '+' : '') + variance.toFixed(1) + ' hrs<br>'
            + '<strong>Proyección al 100%:</strong> ' + (estTotal ? estTotal.toFixed(1) + ' hrs totales' : '—') + '<br>'
            + '<div style="margin-top:6px;font-weight:700">' + status + '</div>';
        }
        btn.addEventListener('click', run);
        run();
      }
    },
    {
      id: 'sim-rfi',
      title: 'Simulador de Decisión: Look-Ahead, RFI & Change Order',
      badge: 'SIMULADOR 2',
      desc: 'Elige la acción correcta del Electrical Foreman ante escenarios reales en obra comercial EE. UU.',
      html: '<div id="fm-sc-box"></div>',
      bind: function (root) {
        var SC = [
          {
            s: 'El GC Superintendent te dice el martes a las 9 AM: "Agrégale 6 salidas 20A dedicadas en el cuarto de servidores para mañana, luego arreglamos el dinero".',
            opts: [
              'Instalas de inmediato sin anotar nada para quedar bien con el GC.',
              'Notificas al Electrical PM, abres un T&M Ticket diario con horas/material y pides firma del GC antes de proceder.',
              'Te niegas a hablar con el GC y apagas el teléfono.'
            ],
            ok: 1,
            why: 'Nunca ejecutes extras de palabra sin respaldo. El T&M Ticket firmado el mismo día o PCO aprobado por el PM protege el cobro y mantiene relación profesional.'
          },
          {
            s: 'Al revisar los planos para la Semana 3 del Look-Ahead, notas que el ducto principal de HVAC cruza exactamente donde va tu Cable Tray de 18 pulgadas.',
            opts: [
              'Esperas a la Semana 1 para ver quién llega primero al cielo raso.',
              'Envías un RFI hoy con hoja/eje, croquis de la interferencia y una ruta alternativa propuesta + lo llevas a la junta MEP.',
              'Cortas el ducto de HVAC cuando nadie esté mirando.'
            ],
            ok: 1,
            why: 'Resolver choques en Semana 3 con RFI + solución propuesta y junta MEP evita parar la cuadrilla y previene retrabajos 3×–5×.'
          },
          {
            s: 'Un aprendiz necesita cambiar un breaker dañado en un panel 277/480V y te sugiere "hacerlo en vivo rápido para no apagar las luces del pasillo".',
            opts: [
              'Lo autorizas si usa guantes de cuero.',
              'Lo detienes de inmediato: prohíbes trabajo en vivo sin EEWP (NFPA 70E), coordinas apagón programado y aplicas LOTO de 6 pasos con Live-Dead-Live.',
              'Lo haces tú en vivo sin PPE para ahorrar 10 minutos.'
            ],
            ok: 1,
            why: 'Seguridad primero (OSHA / NFPA 70E). Un Arc Flash en 480V puede ser fatal; el trabajo desenergizado con LOTO es la regla obligatoria.'
          }
        ];
        var box = root.querySelector('#fm-sc-box');
        var idx = 0;
        function render() {
          var item = SC[idx];
          var h = '<div style="font-size:12px;font-weight:800;color:#94a3b8;margin-bottom:4px">ESCENARIO ' + (idx + 1) + ' DE ' + SC.length + '</div>'
            + '<div style="font-size:14px;font-weight:700;color:#0f172a;margin-bottom:10px">' + item.s + '</div>'
            + '<div style="display:flex;flex-direction:column;gap:8px">';
          item.opts.forEach(function (o, oi) {
            h += '<button class="sim-opt" data-oi="' + oi + '" style="text-align:left;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:10px;background:#fff;cursor:pointer;font-size:13px;font-weight:600;color:#0f172a">' + o + '</button>';
          });
          h += '</div><div id="fm-sc-fb" style="margin-top:10px;font-size:13px"></div>';
          box.innerHTML = h;
          box.querySelectorAll('.sim-opt').forEach(function (b) {
            b.addEventListener('click', function () {
              var oi = parseInt(b.getAttribute('data-oi'), 10);
              var fb = box.querySelector('#fm-sc-fb');
              var good = oi === item.ok;
              fb.innerHTML = '<div style="padding:10px 12px;border-radius:10px;background:' + (good ? '#dcfce7;color:#14532d' : '#fee2e2;color:#7f1d1d') + ';font-weight:600">'
                + (good ? '✅ Decisión de Foreman Pro: ' : '❌ Riesgo en obra: ') + item.why + '</div>'
                + (idx < SC.length - 1 ? '<button class="sim-btn" id="fm-sc-next" style="margin-top:8px">Siguiente escenario ›</button>' : '<button class="sim-btn" id="fm-sc-next" style="margin-top:8px">Reiniciar escenarios ↺</button>');
              fb.querySelector('#fm-sc-next').addEventListener('click', function () {
                idx = (idx + 1) % SC.length;
                render();
              });
            });
          });
        }
        render();
      }
    }
  ];

  function mount(host) {
    if (!window.EAE_HUB || !window.EAE_HUB.mountCourse) return;
    window.EAE_HUB.mountCourse(host, {
      id: 'foreman',
      dataFile: 'foreman.json',
      badge: 'BETA · EDICIÓN EE. UU.',
      shortTitle: 'Electrical Foreman',
      title: 'Electrical Foreman (Líder Eléctrico EE. UU.)',
      subtitle: 'Liderazgo de cuadrilla, 3-Week Look-Ahead, RFIs, Labor Units, OSHA/NFPA 70E, QA/QC y trato con GC/AHJ.',
      modules: MODULES,
      simulators: (window.EAE_SIMS ? [window.EAE_SIMS.foreman.dailyLog, window.EAE_SIMS.hours, window.EAE_SIMS.glossary, window.EAE_BIM && window.EAE_BIM.tablet.c5, window.EAE_V14 && window.EAE_V14.sims.c5Phrases, window.EAE_SIMS.foreman.scenarios, window.EAE_SIMS.foreman.loto, window.EAE_SIMS.makeSearchFlash("🔍 Buscador 34 Términos + Flashcards", GLOSSARY.map(function(g){return [g[0], g[1], "Obra EE. UU."];}), "Buscar RFI, T&M, LOTO, AHJ, PF...")] : []).concat(SIMULATORS),
      exam: EXAM,
      glossary: GLOSSARY
    });
  }

  window.EAE_COURSE_FOREMAN = { mount: mount, MODULES: MODULES, EXAM: EXAM, GLOSSARY: GLOSSARY };
})();
