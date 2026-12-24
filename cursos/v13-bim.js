/* =====================================================================
   v13-bim — Planos Digitales y BIM 3D en Obra EE. UU.
   Lección adaptada por curso (C3 Bluebeam/takeoff, C4 BIM/clash, C5 Foreman/Procore)
   + Simulador de Tablet de Obra. Solo agrega contenido; no borra nada. 100% EE. UU.
   ===================================================================== */
(function () {
  'use strict';
  var S = window.EAE_SIMS || (window.EAE_SIMS = {});
  var F = 'font-family="system-ui,sans-serif"';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  var LESSONS = {
    c3: {
      k: '📐 PLANOS DIGITALES EN CAMPO',
      title: 'Bluebeam Revu y Procore para Leer y Medir Planos Industriales',
      lead: 'En una nave industrial de EE. UU. el plano impreso ya casi no existe: el electricista abre el juego de planos en la tablet y mide directo sobre el PDF. Esta sección te enseña a leer y cuantificar planos industriales con Bluebeam Revu y a confirmar en Procore que estás trabajando con la revisión vigente.',
      blocks: [
        { h: '1. Confirma que es el Current Set (Procore)', items: [
          'Abre Procore Drawings y revisa la etiqueta de cada hoja: <b>Current</b> es la versión vigente; <b>Superseded</b> es una versión vieja que ya no se debe usar para instalar.',
          'Compara el número de revisión del bloque de título (Rev 0, Rev 1, Rev 2…) con el índice de planos (Sheet Index). Si no coinciden, pide la hoja actualizada antes de cortar conduit.',
          'Ejemplo de campo: la hoja E-401 “Power Plan – Production Area” dice Rev 3, pero tu copia guardada dice Rev 2. Instalar con Rev 2 puede dejarte un panel en el lugar equivocado.'
        ] },
        { h: '2. Lee las Revision Clouds (nubes de revisión)', items: [
          'La nube de revisión es una línea ondulada que rodea lo que cambió en esa revisión. Junto a ella aparece un triángulo o delta (Δ) con el número de revisión.',
          'Toca la nube en la tablet para ver la descripción del cambio en el historial de revisiones (por ejemplo, “Δ3: Panel LP-2 moved 6 ft east”).',
          'Revisa también las nubes de las hojas relacionadas: un cambio en el one-line (E-601) casi siempre afecta el plano de potencia y el panel schedule.'
        ] },
        { h: '3. Calibra la escala imperial en Bluebeam Revu', items: [
          'Antes de medir, usa <b>Calibrate</b> (Tools › Measure › Calibrate) y marca los dos extremos de una cota conocida del plano, por ejemplo una pared acotada de 20\'-0".',
          'Verifica la escala escrita en el bloque de título, como 1/8" = 1\'-0" o 1/4" = 1\'-0". En EE. UU. las escalas son imperiales (pulgadas y pies), nunca métricas.',
          'Comprueba la calibración midiendo una segunda cota conocida. Si el PDF fue impreso “Fit to page”, la escala escrita puede estar equivocada; por eso siempre se calibra.'
        ] },
        { h: '4. Haz el Takeoff de conduit y cable', items: [
          'Con la herramienta <b>Length</b> o <b>PolyLength</b> sigue la ruta del conduit desde el panel hasta el equipo; Bluebeam suma los pies lineales automáticamente.',
          'Agrega las subidas y bajadas verticales (drops) que el plano en planta no muestra: usa las elevaciones o la altura del techo. Ejemplo: 148 LF en planta + 12 ft de bajada al disconnect = 160 LF.',
          'Usa colores distintos por sistema (potencia 480V, control, alumbrado) y exporta el resumen del <b>Markups List</b> a CSV para la lista de materiales.'
        ] },
        { h: '5. Compara revisiones con Overlay Pages', items: [
          'En Bluebeam, <b>Document › Overlay Pages</b> superpone la revisión anterior y la nueva con colores distintos (rojo la vieja, azul la nueva).',
          'Lo que aparece en un solo color cambió: así encuentras conduits re-ruteados o equipos movidos aunque el ingeniero olvidó poner la nube.',
          'Anota cada diferencia y, si afecta tu trabajo, avísale al foreman para que abra un RFI.'
        ] }
      ],
      vocab: [['Current Set', 'Juego de planos vigente'], ['Superseded', 'Revisión reemplazada / obsoleta'], ['Revision Cloud', 'Nube de revisión'], ['Takeoff', 'Cuantificación de materiales'], ['Overlay', 'Superposición de revisiones'], ['LF (Linear Feet)', 'Pies lineales']],
      link: '📐 Practica la revisión y el takeoff en <b>Práctica › 📱 Tablet de Obra · Bluebeam Takeoff</b>.', scope: 'Escalas imperiales (1/8" = 1\'-0", 1/4" = 1\'-0"), pies y pulgadas, NEC y planos de construcción de EE. UU.'
    },
    c4: {
      k: '🧊 BIM 3D Y COORDINACIÓN MEP',
      title: 'Navisworks y Revizto: Detectar Choques en un Data Center antes de Instalar',
      lead: 'Un data center está lleno arriba del techo: busways, cable trays, ductos de HVAC y tuberías de agua helada o de enfriamiento líquido comparten el mismo espacio. Con un modelo BIM 3D el equipo eléctrico “camina” la sala antes de instalar y encuentra los choques cuando todavía son fáciles de corregir.',
      blocks: [
        { h: '1. Camina el modelo 3D (Walk / Fly)', items: [
          'En Navisworks usa <b>Walk</b> para recorrer la sala de datos a la altura de una persona y ver por dónde pasan las rutas eléctricas sobre los racks.',
          'En Revizto abre el modelo en la tablet o laptop y usa los puntos de vista guardados (Viewpoints) de cada sala: sala de UPS, sala de PDU, data hall.',
          'Guardar un Viewpoint de cada problema te permite mostrarlo en la reunión de coordinación sin buscarlo de nuevo.'
        ] },
        { h: '2. Prende y apaga capas MEP', items: [
          'En el árbol de selección (Selection Tree) puedes mostrar solo <b>Eléctrico</b>, o combinar Eléctrico + HVAC, o Eléctrico + Plomería/Proceso.',
          'Para revisar busways, deja visible Eléctrico + Estructura: así ves si el soporte del busway choca con una viga o con el acero del techo.',
          'Para revisar cable tray sobre el pasillo caliente, enciende Eléctrico + HVAC y observa la separación entre el tray y los ductos.'
        ] },
        { h: '3. Clash Detection: encuentra los choques', items: [
          '<b>Clash Detective</b> en Navisworks compara dos grupos de elementos y lista cada interferencia: dura (Hard Clash, dos objetos ocupan el mismo lugar) o de separación (Clearance Clash, no respetan la distancia mínima).',
          'Choques típicos en data centers: busway contra ducto de retorno, cable tray contra tubería de agua helada, CDU (Coolant Distribution Unit) y sus tuberías de líquido contra rutas de conduit, y PDU contra el espacio de trabajo requerido.',
          'Cada choque se marca como New, Active, Reviewed, Approved o Resolved, y se asigna a un responsable. El eléctrico propone mover su ruta o pide que se mueva el ducto.'
        ] },
        { h: '4. Lee elevaciones (AFF) y propiedades del equipo', items: [
          'Al tocar un conduit, tray o equipo, el panel <b>Properties</b> muestra datos como elevación, tamaño, voltaje, circuito, número de panel y fabricante.',
          '<b>AFF</b> (Above Finished Floor) es la altura sobre el piso terminado. Ejemplo: “Cable tray bottom elevation 12\'-6" AFF” significa que la parte inferior del tray está a 12 pies 6 pulgadas del piso.',
          'Compara la elevación del tray con la del ducto o la tubería que lo cruza para saber cuál pasa por arriba y cuánto espacio libre queda.'
        ] },
        { h: '5. Lleva el resultado a la obra', items: [
          'Los choques resueltos en el modelo se convierten en planos coordinados (coordination drawings) que el instalador usa en campo.',
          'Si en obra encuentras una condición distinta al modelo, repórtala con foto y ubicación para que se actualice el BIM (modelo as-built).',
          'Coordinar en 3D antes de instalar evita retrabajos caros, sobre todo en salas con equipo energizado o en operación.'
        ] }
      ],
      vocab: [['Clash Detection', 'Detección de interferencias'], ['Hard Clash', 'Choque físico entre dos objetos'], ['Clearance Clash', 'Choque por falta de separación'], ['Viewpoint', 'Punto de vista guardado'], ['CDU', 'Unidad de distribución de refrigerante'], ['AFF', 'Altura sobre el piso terminado']],
      link: '🧊 Revisa un choque real en <b>Práctica › 📱 Tablet de Obra · BIM Clash DC</b>.', scope: 'Elevaciones en pies y pulgadas AFF, sistemas 480V / 415/240V / 208Y/120V de data centers en EE. UU., NEC Art. 645 y coordinación MEP.'
    },
    c5: {
      k: '👷 TABLET DEL FOREMAN',
      title: 'Procore, Autodesk Construction Cloud y PlanGrid: Documentar y Dirigir la Cuadrilla desde el iPad',
      lead: 'El foreman eléctrico en EE. UU. lleva la obra en el iPad: pregunta al ingeniero, revisa materiales aprobados, cierra pendientes y deja registro de lo que realmente se instaló. Esta sección explica cómo hacerlo con Procore, Autodesk Construction Cloud (que incluye PlanGrid) directamente desde el plano.',
      blocks: [
        { h: '1. Abre un RFI desde un punto del plano', items: [
          'Un <b>RFI</b> (Request for Information) es una pregunta formal cuando el plano no está claro o hay un conflicto.',
          'En Procore o ACC, toca el lugar exacto del plano y coloca un <b>pin</b>; luego crea el RFI vinculado a ese pin, con foto y la hoja de referencia (por ejemplo E-201, detalle 3).',
          'Escribe la pregunta clara y, si puedes, propone una solución: “El plano muestra el disconnect detrás de la unidad AHU-2. ¿Se aprueba moverlo 4 ft a la derecha?”. Asigna fecha límite y responsable.'
        ] },
        { h: '2. Revisa los Submittals antes de instalar', items: [
          'Un <b>Submittal</b> es la documentación del fabricante (switchgear, paneles, luminarias, busway) que el ingeniero aprueba antes de comprar o instalar.',
          'Revisa el sello: <b>Approved</b>, <b>Approved as Noted</b>, <b>Revise and Resubmit</b> o <b>Rejected</b>. No instales equipo con submittal rechazado o pendiente.',
          'Compara lo aprobado con lo que llegó a la obra: voltaje, amperaje, NEMA rating del gabinete y accesorios.'
        ] },
        { h: '3. Cierra el Punch List', items: [
          'El <b>Punch List</b> es la lista de detalles pendientes o mal hechos que se levanta antes de entregar.',
          'Desde la tablet, toca la ubicación en el plano, agrega foto, responsable y fecha. Ejemplos: falta etiqueta en un disconnect, tapa de caja sin instalar, luminaria dañada.',
          'Cuando la cuadrilla corrige, sube la foto del arreglo y marca el punto como completado para que el GC lo verifique.'
        ] },
        { h: '4. Registra los As-Builts (redlines)', items: [
          'Los <b>As-Builts</b> muestran lo que realmente se instaló. En campo se marcan en rojo (redlines) sobre el plano digital.',
          'Marca cambios de ruta, cajas agregadas, circuitos movidos y medidas reales desde referencias fijas (columnas, paredes).',
          'Entrega los redlines al final del proyecto; el dibujante los pasa a planos limpios para el dueño y para mantenimiento futuro.'
        ] },
        { h: '5. Organiza a la cuadrilla con la tablet', items: [
          'Comparte con cada equipo solo las hojas y revisiones vigentes que necesita, y explica en la reunión diaria (toolbox talk) los cambios recientes.',
          'Usa fotos, anotaciones y tareas asignadas para dejar constancia de avances y problemas; esto protege a la empresa en disputas de pago o de tiempo.',
          'Practica todo esto en el <b>Simulador de Tablet de Obra</b> en la pestaña Práctica de este curso.'
        ] }
      ],
      vocab: [['RFI', 'Solicitud de información'], ['Pin', 'Marcador sobre el plano'], ['Submittal', 'Documentación para aprobación'], ['Punch List', 'Lista de pendientes'], ['As-Built / Redlines', 'Planos de lo instalado / marcas rojas'], ['GC (General Contractor)', 'Contratista general']],
      link: '👷 Usa el iPad del foreman en <b>Práctica › 📱 Simulador de Tablet de Obra</b>.', scope: 'Documentación de obra en EE. UU.: Procore, Autodesk Construction Cloud / PlanGrid, NEC, OSHA y requisitos del contratista general.'
    }
  };

  function keyOf(cfg) {
    var id = cfg && cfg.id;
    if (id === 'planos' || id === 'planos-industriales') return 'c3';
    if (id === 'datacenters') return 'c4';
    if (id === 'foreman') return 'c5';
    return null;
  }

  function card(cfg) {
    var k = keyOf(cfg);
    if (!k) return '';
    var L = LESSONS[k];
    return '<details class="v12-card v13-bim" id="v13BimCard"><summary><span class="v12-k">' + L.k + '</span><b>' + esc(L.title) + '</b></summary>'
      + '<p class="v13-bim-lead">' + L.lead + '</p>'
      + L.blocks.map(function (b) {
        return '<p class="v12-h">' + esc(b.h) + '</p><ul class="v12-ul">' + b.items.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
      }).join('')
      + '<p class="v12-h">Vocabulario de tablet en obra</p><div class="t-wrap"><table class="v13-bim-tbl"><thead><tr><th>English (obra EE. UU.)</th><th>Español</th></tr></thead><tbody>'
      + L.vocab.map(function (v) { return '<tr><td><b>' + esc(v[0]) + '</b></td><td>' + esc(v[1]) + '</td></tr>'; }).join('') + '</tbody></table></div>'
      + '<div class="v12-scope"><b>Estándar EE. UU.:</b> ' + esc(L.scope) + '</div>'
      + '<p class="v13-bim-link">' + L.link + '</p></details>';
  }

  /* ---------------- Simulador de Tablet de Obra ---------------- */
  var SCEN = {
    c3: {
      label: '📱 Tablet de Obra · Bluebeam Takeoff',
      intro: 'Tablet del electricista en una nave industrial: revisa la revisión vigente, mide el conduit con escala imperial y detecta choques en 3D antes de instalar.',
      sheet: 'E-401 · POWER PLAN · PRODUCTION AREA', mode2d: '📐 2D · Revisión y Takeoff', mode3d: '🧊 3D · Choque antes de instalar',
      cur: 'Rev 3 · CURRENT', old: 'Rev 2 · SUPERSEDED',
      cloud: 'Δ3 · Panel LP-2 moved 6 ft east', pin: 'Medición PolyLength',
      t2a: { t: '☁️ Nube de revisión Δ3', rows: [['Estado de la hoja', 'Rev 3 · Current (Rev 2 = Superseded)'], ['Cambio', 'Panel LP-2 se movió 6 ft hacia el este'], ['Qué hacer', 'Mide desde la nueva posición de LP-2; no uses la ruta vieja de Rev 2.']] },
      t2b: { t: '📏 Takeoff de conduit', rows: [['Escala calibrada', '1/8" = 1\'-0"'], ['Ruta en planta', '148 LF de EMT 3/4"'], ['Bajada al disconnect', '+ 12 ft'], ['Total', '160 LF (+10% desperdicio ≈ 176 LF)']] },
      t3: { t: '🧊 Choque en 3D', rows: [['Elementos', 'EMT 2" hacia LP-2 vs. ducto de extracción'], ['Tipo', 'Hard Clash'], ['Elevaciones', 'Ducto fondo 13\'-2" AFF · conduit 13\'-6" AFF'], ['Solución', 'Bajar el conduit a 12\'-6" AFF y pasar por debajo del ducto.']] }
    },
    c4: {
      label: '📱 Tablet de Obra · BIM Clash DC',
      intro: 'Tablet de coordinación en un data center: revisa el plano 2D de la sala eléctrica y luego el modelo BIM 3D para encontrar choques entre busway, cable tray, ductos y tuberías de enfriamiento.',
      sheet: 'E-501 · DATA HALL A · OVERHEAD SERVICES', mode2d: '📐 2D · Plano de referencia', mode3d: '🧊 3D BIM · Clash Check',
      cur: 'Rev 4 · CURRENT', old: 'Rev 3 · SUPERSEDED',
      cloud: 'Δ4 · Busway B-2 re-routed', pin: 'Viewpoint coordinación',
      t2a: { t: '☁️ Nube de revisión Δ4', rows: [['Estado de la hoja', 'Rev 4 · Current'], ['Cambio', 'Busway B-2 re-ruteado sobre el pasillo frío'], ['Qué revisar en 3D', 'Nueva ruta del busway contra ductos y tuberías.']] },
      t2b: { t: '📍 Punto de coordinación', rows: [['Sala', 'Data Hall A · fila de racks 7'], ['Modelo vinculado', 'Navisworks / Revizto · vista “DHA-Busway-B2”'], ['Capas', 'Eléctrico + HVAC + Proceso (líquido)']] },
      t3: { t: '🧊 Clash · Busway vs. tubería CDU', rows: [['Elementos', 'Busway 800A 415/240V vs. tubería de suministro del CDU'], ['Tipo', 'Hard Clash (New)'], ['Elevaciones', 'Busway 14\'-0" AFF · tubería CDU 14\'-3" AFF'], ['Propiedades', 'Busway B-2 · 800 A · Datos del modelo BIM · Circuito MSB-2'], ['Solución', 'Subir la tubería del CDU a 15\'-6" AFF o desplazar el busway 18" al norte; asignar responsable y marcar Resolved.']] }
    },
    c5: {
      label: '📱 Simulador de Tablet de Obra (Procore / Bluebeam / BIM)',
      intro: 'iPad del foreman en un cuarto eléctrico: coloca un pin y abre un RFI sobre la nube de revisión, revisa submittals y punch list, y cambia al modelo 3D para revisar choques antes de mandar a la cuadrilla.',
      sheet: 'E-301 · ELECTRICAL ROOM 1 · POWER', mode2d: '📐 2D · Nube de revisión / Pin RFI', mode3d: '🧊 3D BIM · Clash Check',
      cur: 'Rev 2 · CURRENT', old: 'Rev 1 · SUPERSEDED',
      cloud: 'Δ2 · XFMR T-1 relocated', pin: 'RFI-027',
      t2a: { t: '☁️ Nube de revisión Δ2', rows: [['Estado de la hoja', 'Rev 2 · Current (Rev 1 = Superseded)'], ['Cambio', 'Transformador T-1 reubicado; cambia el espacio de trabajo'], ['Acción del foreman', 'Confirmar que la cuadrilla trabaja con Rev 2 antes del rough-in.']] },
      t2b: { t: '📌 Pin RFI-027', rows: [['Pregunta', 'Con T-1 en la nueva posición, ¿se mantiene el espacio de trabajo de 110.26 frente al switchboard?'], ['Propuesta', 'Girar T-1 90° para dejar 36" libres al frente.'], ['Estado', 'Open · Responsable: Ingeniero eléctrico · Vence en 5 días'], ['Relacionado', 'Submittal T-1: Approved as Noted · Punch List: 2 puntos abiertos · As-Built: redline pendiente']] },
      t3: { t: '🧊 Clash · Cable tray vs. ducto', rows: [['Elementos', 'Cable tray 24" saliendo del switchboard vs. ducto de suministro'], ['Tipo', 'Clearance Clash (separación insuficiente)'], ['Elevaciones', 'Tray fondo 11\'-8" AFF · ducto fondo 11\'-4" AFF'], ['Solución', 'Subir el tray a 12\'-8" AFF; registrar Viewpoint y avisar al coordinador MEP antes de instalar soportes.']] }
    }
  };

  function svg2d(c, sel) {
    var s = '<svg class="v13-tab-svg" viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg">'
      + '<defs><pattern id="v13bg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(125,211,252,.14)"/></pattern></defs>'
      + '<rect width="600" height="360" fill="#0b162c"/><rect width="600" height="360" fill="url(#v13bg)"/>'
      + '<text x="18" y="26" fill="#facc15" font-size="12" font-weight="800" ' + F + '>' + esc(c.sheet) + '</text>'
      + '<rect x="404" y="12" width="178" height="22" rx="11" fill="#14532d"/><text x="493" y="27" text-anchor="middle" fill="#bbf7d0" font-size="11" font-weight="800" ' + F + '>' + esc(c.cur) + '</text>'
      + '<rect x="30" y="50" width="540" height="250" fill="none" stroke="#cbd5e1" stroke-width="2"/>'
      + '<rect x="50" y="72" width="120" height="70" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/><text x="110" y="112" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800" ' + F + '>SWBD / PANEL</text>'
      + '<rect x="420" y="200" width="110" height="70" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/><text x="475" y="240" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800" ' + F + '>EQUIPO</text>'
      // old route (superseded) dashed
      + '<path d="M170 107 H330 V235 H420" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>'
      + '<text x="250" y="100" fill="#94a3b8" font-size="10" ' + F + '>Ruta anterior (' + esc(c.old.split(' · ')[0]) + ')</text>'
      // new route
      + '<path d="M170 125 H290 V255 H420" fill="none" stroke="#facc15" stroke-width="3.5"/>'
      + '<text x="300" y="276" fill="#fde047" font-size="10" font-weight="700" ' + F + '>Ruta nueva</text>'
      // dimension
      + '<path d="M50 320 H550" stroke="#7dd3fc" stroke-width="1"/><path d="M50 314 V326 M550 314 V326" stroke="#7dd3fc"/>'
      + '<text x="300" y="314" text-anchor="middle" fill="#7dd3fc" font-size="10" ' + F + '>60\'-0" · escala 1/8" = 1\'-0"</text>'
      // revision cloud
      + '<g data-tab="a" class="v13-tabhit"><path d="M372 176 q10 -16 24 -6 q12 -14 26 -2 q16 -8 22 8 q16 4 8 18 q8 16 -8 20 q-2 16 -18 12 q-12 12 -26 2 q-14 10 -26 -2 q-16 2 -18 -12 q-14 -8 -6 -20 q-4 -14 22 -18 z" fill="rgba(248,113,113,.12)" stroke="#f87171" stroke-width="2.5"/>'
      + '<path d="M446 160 l8 -14 l8 14 z" fill="#f87171"/><text x="454" y="157" text-anchor="middle" fill="#0b162c" font-size="8" font-weight="900" ' + F + '>Δ</text>'
      + '<text x="560" y="192" text-anchor="end" fill="#fecaca" font-size="9.5" font-weight="700" ' + F + '>' + esc(c.cloud) + '</text>'
      + (sel === 'a' ? '<circle cx="417" cy="196" r="52" fill="none" stroke="#facc15" stroke-width="3" class="v13-pulse"/>' : '') + '</g>'
      // pin
      + '<g data-tab="b" class="v13-tabhit"><path d="M262 150 c0 -12 20 -12 20 0 c0 9 -10 20 -10 20 c0 0 -10 -11 -10 -20 z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="1.5"/><circle cx="272" cy="150" r="4" fill="#0b162c"/>'
      + '<text x="286" y="172" text-anchor="middle" fill="#bae6fd" font-size="10" font-weight="800" ' + F + '>' + esc(c.pin) + '</text>'
      + (sel === 'b' ? '<circle cx="272" cy="155" r="26" fill="none" stroke="#facc15" stroke-width="3" class="v13-pulse"/>' : '') + '</g>'
      + '</svg>';
    return s;
  }

  function svg3d(c, sel, layers) {
    var L = layers;
    var s = '<svg class="v13-tab-svg" viewBox="0 0 600 360" xmlns="http://www.w3.org/2000/svg">'
      + '<rect width="600" height="360" fill="#0b162c"/>'
      + '<text x="18" y="26" fill="#facc15" font-size="12" font-weight="800" ' + F + '>MODELO BIM 3D · VISTA DE COORDINACIÓN</text>';
    // floor grid
    s += '<path d="M60 300 L300 200 L540 300 L300 350 Z" fill="#0f1d36" stroke="#1e3a5f"/>';
    for (var i = 1; i < 6; i++) {
      s += '<path d="M' + (60 + i * 40) + ' ' + (300 - i * 16.7) + ' L' + (300 + i * 40) + ' ' + (350 - i * 16.7) + '" stroke="#1e3a5f"/>';
      s += '<path d="M' + (540 - i * 40) + ' ' + (300 - i * 16.7) + ' L' + (300 - i * 40) + ' ' + (350 - i * 16.7) + '" stroke="#1e3a5f"/>';
    }
    if (L.struct) {
      s += '<path d="M70 60 H530 V84 H70 Z" fill="#334155" stroke="#64748b"/><text x="80" y="77" fill="#cbd5e1" font-size="10" ' + F + '>ESTRUCTURA · viga de acero</text>';
      s += '<path d="M110 84 V300 M490 84 V300" stroke="#475569" stroke-width="6"/>';
    }
    if (L.hvac) {
      s += '<path d="M150 120 L420 120 L450 138 L180 138 Z" fill="#0e7490" stroke="#67e8f9"/><path d="M420 120 L450 138 V190 L420 172 Z" fill="#155e75" stroke="#67e8f9"/><path d="M180 138 H450 V190 H180 Z" fill="#0891b2" stroke="#67e8f9"/>'
        + '<text x="300" y="170" text-anchor="middle" fill="#ecfeff" font-size="11" font-weight="800" ' + F + '>HVAC · DUCTO</text>';
    }
    if (L.plumb) {
      s += '<path d="M120 215 H480" stroke="#a78bfa" stroke-width="12" stroke-linecap="round"/><text x="130" y="238" fill="#ddd6fe" font-size="10" font-weight="700" ' + F + '>TUBERÍA AGUA HELADA / CDU</text>';
    }
    if (L.elec) {
      s += '<path d="M250 96 H282 V300 H250 Z" fill="#ca8a04" stroke="#fde047" stroke-width="1.5"/><path d="M282 96 L296 86 V290 L282 300 Z" fill="#a16207"/>'
        + '<text x="266" y="290" text-anchor="middle" fill="#fef9c3" font-size="9" font-weight="800" ' + F + ' transform="rotate(-90 266 290)">BUSWAY / TRAY</text>';
    }
    if (L.elec && (L.hvac || L.plumb)) {
      s += '<g data-tab="c" class="v13-tabhit"><circle cx="266" cy="160" r="22" fill="rgba(239,68,68,.35)" stroke="#ef4444" stroke-width="3"/>'
        + '<text x="266" y="166" text-anchor="middle" fill="#fff" font-size="16" font-weight="900" ' + F + '>!</text>'
        + '<text x="300" y="150" fill="#fca5a5" font-size="11" font-weight="800" ' + F + '>CLASH · toca aquí</text>'
        + (sel === 'c' ? '<circle cx="266" cy="160" r="34" fill="none" stroke="#facc15" stroke-width="3" class="v13-pulse"/>' : '') + '</g>';
    } else if (!L.elec) {
      s += '<text x="300" y="250" text-anchor="middle" fill="#94a3b8" font-size="11" ' + F + '>Capa Eléctrico apagada</text>';
    }
    s += '</svg>';
    return s;
  }

  function makeTablet(k) {
    var c = SCEN[k];
    return {
      label: c.label,
      mount: function (box) {
        var mode = '2d', sel = null;
        var layers = { elec: true, hvac: true, plumb: true, struct: true };
        function info() {
          if (!sel) return '<div class="sim-out">👆 Toca la <b>nube de revisión</b> o el <b>pin</b> en el plano 2D, o cambia a <b>3D BIM</b> y toca el <b>clash</b> rojo.</div>';
          var t = sel === 'a' ? c.t2a : sel === 'b' ? c.t2b : c.t3;
          return '<div class="sim-spec"><h3>' + esc(t.t) + '</h3>' + t.rows.map(function (r) { return '<div class="row"><span>' + esc(r[0]) + '</span><b>' + esc(r[1]) + '</b></div>'; }).join('') + '</div>';
        }
        function draw() {
          var ln = [['elec', '⚡ Eléctrico'], ['hvac', '🌬️ HVAC'], ['plumb', '🚰 Tuberías'], ['struct', '🏗️ Estructura']];
          box.innerHTML = '<p style="font-size:13px;color:#475569;margin:0 0 8px">' + esc(c.intro) + '</p>'
            + '<div class="sim-pills"><button type="button" class="sim-pill ' + (mode === '2d' ? 'on' : '') + '" data-tabmode="2d">' + c.mode2d + '</button>'
            + '<button type="button" class="sim-pill ' + (mode === '3d' ? 'on' : '') + '" data-tabmode="3d">' + c.mode3d + '</button></div>'
            + '<div class="v13-tablet"><div class="v13-tablet-bar"><span>📱 iPad de Obra</span><span>' + (mode === '2d' ? 'Procore · Bluebeam Revu' : 'Navisworks · Revizto') + '</span></div>'
            + (mode === '2d' ? svg2d(c, sel) : svg3d(c, sel, layers)) + '</div>'
            + (mode === '3d' ? '<div class="sim-pills">' + ln.map(function (l) { return '<button type="button" class="sim-pill ' + (layers[l[0]] ? 'on' : '') + '" data-tablayer="' + l[0] + '">' + l[1] + '</button>'; }).join('') + '</div>' : '')
            + '<div id="v13TabOut">' + info() + '</div>';
          box.querySelectorAll('[data-tabmode]').forEach(function (b) { b.addEventListener('click', function () { mode = b.getAttribute('data-tabmode'); sel = null; draw(); }); });
          box.querySelectorAll('[data-tablayer]').forEach(function (b) { b.addEventListener('click', function () { var l = b.getAttribute('data-tablayer'); layers[l] = !layers[l]; if (sel === 'c' && !(layers.elec && (layers.hvac || layers.plumb))) sel = null; draw(); }); });
          box.querySelectorAll('[data-tab]').forEach(function (g) { g.addEventListener('click', function () { sel = g.getAttribute('data-tab'); draw(); }); });
        }
        draw();
      }
    };
  }

  window.EAE_BIM = { card: card, tablet: { c3: makeTablet('c3'), c4: makeTablet('c4'), c5: makeTablet('c5') } };
})();
