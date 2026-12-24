/* =====================================================================
   CURSO 6: LICENCIA DE ELECTRICISTA EE. UU. (JOURNEYMAN & MASTER / NEC)
   100% Edición EE. UU. (NFPA 70 · PSI · ICC · NCBEEC North Carolina)
   6 Módulos · 3 SVGs · 2 Simuladores · Banco Completo de 35 Preguntas NEC
   ===================================================================== */
(function () {
  'use strict';

  var SVGS = {
    necMap: '<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa de los 9 Capítulos del NEC 90.3">'
      + '<rect width="680" height="215" rx="12" fill="#0f172a"/>'
      + '<text x="340" y="24" text-anchor="middle" fill="#facc15" font-size="13" font-weight="800" font-family="system-ui,sans-serif">MAPA DE LOS 9 CAPÍTULOS DEL NEC (REGLA DE ORO 90.3)</text>'
      + '<g font-family="system-ui,sans-serif" text-anchor="middle">'
      + '<rect x="18" y="40" width="290" height="106" rx="10" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>'
      + '<text x="163" y="59" fill="#7dd3fc" font-size="11" font-weight="800">CAPÍTULOS 1 AL 4 · APLICACIÓN GENERAL</text>'
      + '<text x="163" y="79" fill="#f8fafc" font-size="10">Cap 1: General (Art. 100 Defs · 110 Working Space)</text>'
      + '<text x="163" y="97" fill="#f8fafc" font-size="10">Cap 2: Wiring &amp; Protection (210 · 220 · 240 · 250)</text>'
      + '<text x="163" y="115" fill="#f8fafc" font-size="10">Cap 3: Wiring Methods (300 · 310.16 · 314.16)</text>'
      + '<text x="163" y="133" fill="#f8fafc" font-size="10">Cap 4: Equipment General (404 · 408 · 430 · 450)</text>'
      + '<rect x="320" y="40" width="212" height="106" rx="10" fill="#451a03" stroke="#fbbf24" stroke-width="2"/>'
      + '<text x="426" y="59" fill="#fde047" font-size="11" font-weight="800">CAPÍTULOS 5 AL 7 · MODIFICAN 1–4</text>'
      + '<text x="426" y="83" fill="#fefce8" font-size="10">Cap 5: Special Occupancies (500–590)</text>'
      + '<text x="426" y="104" fill="#fefce8" font-size="10">Cap 6: Special Equipment (625 EV · 680 · 690)</text>'
      + '<text x="426" y="125" fill="#fefce8" font-size="10">Cap 7: Special Conditions (700 · 702 · 725)</text>'
      + '<rect x="544" y="40" width="118" height="106" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>'
      + '<text x="603" y="64" fill="#6ee7b7" font-size="11" font-weight="800">CAPÍTULO 8</text>'
      + '<text x="603" y="84" fill="#ecfdf5" font-size="10" font-weight="700">Comunicaciones</text>'
      + '<text x="603" y="103" fill="#d1fae5" font-size="9">INDEPENDIENTE</text>'
      + '<text x="603" y="118" fill="#d1fae5" font-size="9">de Caps 1–7</text>'
      + '<text x="603" y="133" fill="#d1fae5" font-size="9">(Art. 800–840)</text>'
      + '<rect x="18" y="158" width="644" height="42" rx="8" fill="#1e293b" stroke="#a78bfa" stroke-width="1.5"/>'
      + '<text x="340" y="177" fill="#ddd6fe" font-size="11" font-weight="800">CAPÍTULO 9 (TABLAS DE CONDUIT FILL / RESISTENCIA) + ANEXO C (LLENADO RÁPIDO POR TIPO DE CONDUIT)</text>'
      + '<text x="340" y="193" fill="#94a3b8" font-size="9.5">Clave de examen: busca primero la palabra clave en el Índice, confirma en Cap 1–4 y verifica excepciones en Cap 5–7.</text>'
      + '</g></svg>',

    ohm: '<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rueda de Ley de Ohm y Potencia">'
      + '<rect width="680" height="195" rx="12" fill="#0f172a"/>'
      + '<text x="340" y="24" text-anchor="middle" fill="#facc15" font-size="13" font-weight="800" font-family="system-ui,sans-serif">FÓRMULAS CLAVE DE EXAMEN: LEY DE OHM, POTENCIA 1Ø / 3Ø Y VOLTAGE DROP</text>'
      + '<g font-family="system-ui,sans-serif" text-anchor="middle">'
      + '<rect x="18" y="42" width="152" height="134" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="1.8"/>'
      + '<text x="94" y="64" fill="#38bdf8" font-size="12" font-weight="800">VOLTAJE (E)</text>'
      + '<text x="94" y="90" fill="#f8fafc" font-size="12" font-weight="700">E = I × R</text>'
      + '<text x="94" y="114" fill="#f8fafc" font-size="12" font-weight="700">E = P ÷ I</text>'
      + '<text x="94" y="138" fill="#f8fafc" font-size="12" font-weight="700">E = √(P × R)</text>'
      + '<text x="94" y="162" fill="#94a3b8" font-size="9">Unidades: Volts (V)</text>'
      + '<rect x="182" y="42" width="152" height="134" rx="10" fill="#1e293b" stroke="#34d399" stroke-width="1.8"/>'
      + '<text x="258" y="64" fill="#34d399" font-size="12" font-weight="800">CORRIENTE (I)</text>'
      + '<text x="258" y="90" fill="#f8fafc" font-size="12" font-weight="700">I = E ÷ R</text>'
      + '<text x="258" y="114" fill="#f8fafc" font-size="12" font-weight="700">I = P ÷ E (1Ø)</text>'
      + '<text x="258" y="138" fill="#fde047" font-size="11.5" font-weight="700">I = VA ÷ (V × 1.732)</text>'
      + '<text x="258" y="162" fill="#94a3b8" font-size="9">Unidades: Amperes (A)</text>'
      + '<rect x="346" y="42" width="152" height="134" rx="10" fill="#1e293b" stroke="#fbbf24" stroke-width="1.8"/>'
      + '<text x="422" y="64" fill="#fbbf24" font-size="12" font-weight="800">POTENCIA (P / VA)</text>'
      + '<text x="422" y="90" fill="#f8fafc" font-size="12" font-weight="700">P = E × I</text>'
      + '<text x="422" y="114" fill="#f8fafc" font-size="12" font-weight="700">P = I² × R</text>'
      + '<text x="422" y="138" fill="#f8fafc" font-size="12" font-weight="700">P = E² ÷ R</text>'
      + '<text x="422" y="162" fill="#94a3b8" font-size="9">3Ø: VA = V × I × 1.732</text>'
      + '<rect x="510" y="42" width="152" height="134" rx="10" fill="#1e293b" stroke="#f87171" stroke-width="1.8"/>'
      + '<text x="586" y="64" fill="#f87171" font-size="11.5" font-weight="800">VOLTAGE DROP</text>'
      + '<text x="586" y="90" fill="#f8fafc" font-size="11" font-weight="700">1Ø: (2×K×I×D) ÷ CM</text>'
      + '<text x="586" y="114" fill="#f8fafc" font-size="10.5" font-weight="700">3Ø: (1.732×K×I×D)÷CM</text>'
      + '<text x="586" y="138" fill="#fde047" font-size="10" font-weight="700">K Cu=12.9 · K Al=21.2</text>'
      + '<text x="586" y="162" fill="#94a3b8" font-size="9">Límite: 3% Branch / 5% Tot</text>'
      + '</g></svg>',

    grounding: '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="GEC Table 250.66 vs EGC Table 250.122">'
      + '<rect width="680" height="190" rx="12" fill="#0f172a"/>'
      + '<text x="340" y="24" text-anchor="middle" fill="#facc15" font-size="13" font-weight="800" font-family="system-ui,sans-serif">NEC ARTÍCULO 250: GEC (TABLE 250.66) vs. EGC (TABLE 250.122)</text>'
      + '<g font-family="system-ui,sans-serif">'
      + '<rect x="18" y="42" width="310" height="130" rx="10" fill="#064e3b" stroke="#34d399" stroke-width="2"/>'
      + '<text x="173" y="64" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="800">GEC · TABLE 250.66 (Acometida → Tierra)</text>'
      + '<text x="30" y="88" fill="#ecfdf5" font-size="10.5">• Se dimensiona por el CALIBRE de entrada de servicio</text>'
      + '<text x="30" y="108" fill="#ecfdf5" font-size="10.5">• Servicio 200A (2/0 Cu) → #4 AWG Cu (Agua / Ufer)</text>'
      + '<text x="30" y="128" fill="#fde047" font-size="10.5" font-weight="700">• Tope Ground Rod (250.66(A)): Máx. #6 AWG Cu</text>'
      + '<text x="30" y="148" fill="#fde047" font-size="10.5" font-weight="700">• Tope Ufer concreto (250.66(B)): Máx. #4 AWG Cu</text>'
      + '<rect x="352" y="42" width="310" height="130" rx="10" fill="#1e3a5f" stroke="#38bdf8" stroke-width="2"/>'
      + '<text x="507" y="64" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">EGC · TABLE 250.122 (Breaker → Equipos)</text>'
      + '<text x="364" y="88" fill="#f0f9ff" font-size="10.5">• Se dimensiona por el AMPERAJE del Breaker (OCPD)</text>'
      + '<text x="364" y="108" fill="#f0f9ff" font-size="10.5">• Breaker 15A=#14 · 20A=#12 · 60A=#10 · 100A=#8 Cu</text>'
      + '<text x="364" y="128" fill="#f0f9ff" font-size="10.5">• Breaker 200A = #6 AWG Cu · 400A = #3 AWG Cu</text>'
      + '<text x="364" y="148" fill="#fca5a5" font-size="10.5" font-weight="700">• Main Bonding Jumper (MBJ): SOLO en el 1er Main!</text>'
      + '</g></svg>'
  };

  var EXAM = [{"q":"¿Qué capítulo del NEC es independiente de los Capítulos 1 al 7, salvo donde se haga referencia específica a ellos?","opts":["Capítulo 5 (Special Occupancies)","Capítulo 7 (Special Conditions)","Capítulo 8 (Communications Systems)","Capítulo 9 (Tables)"],"ans":2,"exp":"(NEC 90.3) — La regla de oro 90.3 establece que los Capítulos 1–4 aplican de forma general, 5–7 los modifican o complementan, y el Capítulo 8 (Comunicaciones) es completamente independiente salvo referencia expresa."},{"q":"¿Cuál es la ampacidad de un conductor de cobre 8 AWG THHN a 75°C según Table 310.16 (sin factores de corrección)?","opts":["40 A","50 A","55 A","65 A"],"ans":1,"exp":"(NEC Table 310.16) — En Table 310.16 para cobre 8 AWG: columna 60°C = 40 A, columna 75°C = 50 A, columna 90°C = 55 A."},{"q":"Un circuito derivado alimenta una carga continua de 24 A (iluminación comercial >3 horas) y una carga no continua de 6 A. ¿Cuál es el tamaño mínimo del OCPD (Breaker)?","opts":["30 A","35 A","40 A","45 A"],"ans":2,"exp":"(NEC 210.20(A) y 240.6(A)) — 125% de 24 A = 30 A; más 100% de 6 A = 36 A. El siguiente tamaño estándar de breaker en 240.6(A) es 40 A."},{"q":"¿Cuál es el porcentaje máximo de llenado (Conduit Fill) permitido para 3 o más conductores en una tubería EMT de 15 pies?","opts":["31%","40%","53%","60%"],"ans":1,"exp":"(NEC Chapter 9, Table 1) — Para 1 conductor = 53%, 2 conductores = 31%, 3 o más conductores = 40%. El 60% aplica únicamente a nipples ≤ 24 pulgadas (Note 4)."},{"q":"Un nipple de tubería EMT de 18 pulgadas entre dos cajas contiene 6 conductores. ¿Qué porcentaje máximo de llenado permite el NEC?","opts":["40%","53%","60%","75%"],"ans":2,"exp":"(NEC Chapter 9, Notes to Tables, Note (4)) — Cuando la longitud del conduit o tubing no excede 24 pulgadas (nipple), el llenado máximo permitido es 60% de su área transversal interna y no aplican los factores de ajuste por agrupamiento de 310.15(C)(1)."},{"q":"Según Table 314.16(B), ¿qué volumen en pulgadas cúbicas (in³) se asigna a cada conductor calibre 12 AWG en un cálculo de Box Fill?","opts":["2.00 in³","2.25 in³","2.50 in³","3.00 in³"],"ans":1,"exp":"(NEC Table 314.16(B)) — Volúmenes clave: 14 AWG = 2.00 in³, 12 AWG = 2.25 in³, 10 AWG = 2.50 in³, 8 AWG = 3.00 in³, 6 AWG = 5.00 in³."},{"q":"Una caja metálica contiene: cuatro conductores 12 AWG que entran y salen, un receptáculo dúplex (1 yoke) conectado con 12 AWG, abrazaderas internas y dos cables EGC 12 AWG. ¿Cuál es el volumen mínimo requerido?","opts":["15.75 in³","18.00 in³","20.25 in³","22.50 in³"],"ans":1,"exp":"(NEC 314.16(B)(1)–(5)) — Conteo de unidades 12 AWG: 4 conductores + 2 por el yoke del dispositivo + 1 por abrazaderas internas + 1 por los EGCs (hasta 4 EGCs cuentan como 1) = 8 unidades × 2.25 in³ = 18.00 in³."},{"q":"¿Qué tamaño mínimo de Equipment Grounding Conductor (EGC) de cobre requiere un Feeder protegido por un breaker de 100 A?","opts":["10 AWG Cu","8 AWG Cu","6 AWG Cu","4 AWG Cu"],"ans":1,"exp":"(NEC Table 250.122) — En Table 250.122, para OCPD de 100 A corresponde un EGC mínimo de 8 AWG en cobre (o 6 AWG en aluminio)."},{"q":"Para una acometida residencial de 200 A con conductores de entrada de servicio 2/0 AWG Cobre, ¿cuál es el Grounding Electrode Conductor (GEC) mínimo requerido hacia una tubería metálica de agua?","opts":["8 AWG Cu","6 AWG Cu","4 AWG Cu","2 AWG Cu"],"ans":2,"exp":"(NEC Table 250.66) — En Table 250.66, para conductores de servicio de cobre 2/0 o 3/0 AWG corresponde un GEC mínimo de 4 AWG Cu."},{"q":"En el mismo servicio de 200 A (conductores 2/0 AWG Cu), si el GEC va ÚNICAMENTE a una varilla de tierra (Ground Rod), ¿cuál es el calibre máximo de cobre que exige el NEC?","opts":["8 AWG Cu","6 AWG Cu","4 AWG Cu","2 AWG Cu"],"ans":1,"exp":"(NEC 250.66(A)) — Cuando el GEC conecta únicamente a electrodos tipo varilla (rod), tubo o placa, no se requiere que sea mayor a 6 AWG Cobre."},{"q":"¿Cuál es el calibre máximo de GEC de cobre exigido para un electrodo embebido en concreto (Concrete-Encased Electrode / Ufer)?","opts":["8 AWG Cu","6 AWG Cu","4 AWG Cu","2 AWG Cu"],"ans":2,"exp":"(NEC 250.66(B)) — Para un electrodo embebido en concreto (Ufer), el NEC no exige un GEC de cobre mayor a 4 AWG."},{"q":"¿Dónde debe instalarse el Main Bonding Jumper (MBJ) que une el conductor puesto a tierra (Neutro) con el sistema de puesta a tierra?","opts":["En todos los subpaneles","Solo en el primer medio de desconexión de servicio (Service Disconnect)","En el último panel del edificio","En cada caja de conexiones"],"ans":1,"exp":"(NEC 250.24(A)(5) y 250.28) — El neutro y la tierra se unen ÚNICAMENTE en el equipo de servicio (o en el primer medio de desconexión). Aguas abajo, en cualquier subpanel, el neutro debe permanecer aislado del chasis."},{"q":"Un motor trifásico de inducción jaula de ardilla de 10 HP, 230 V tiene un FLA en placa de 26 A y un FLC en Table 430.250 de 28 A. ¿Cuál es la ampacidad mínima de los conductores del circuito derivado del motor?","opts":["32.5 A","35.0 A","40.0 A","70.0 A"],"ans":1,"exp":"(NEC 430.6(A)(1), 430.22 y Table 430.250) — Los conductores del motor se dimensionan al 125% del FLC de la Tabla 430.250 (NO del FLA de placa): 28 A × 1.25 = 35.0 A."},{"q":"Para ese mismo motor de 10 HP, 230 V, 3Ø (FLC = 28 A), ¿cuál es el tamaño máximo estándar de un Inverse Time Circuit Breaker para protección contra cortocircuito y falla a tierra?","opts":["40 A","50 A","70 A","80 A"],"ans":2,"exp":"(NEC Table 430.52) — Table 430.52 permite hasta 250% del FLC para Inverse Time Breaker: 28 A × 2.50 = 70 A (que es tamaño estándar en 240.6(A))."},{"q":"En ese mismo motor (FLA de placa = 26 A, Service Factor = 1.15), ¿con qué valor y porcentaje se ajusta la protección de sobrecarga (Overloads)?","opts":["125% del FLC de tabla (35 A)","125% del FLA de placa (32.5 A)","115% del FLC de tabla (32.2 A)","250% del FLA de placa (65 A)"],"ans":1,"exp":"(NEC 430.32(A)(1)) — Los overloads SIEMPRE usan el FLA de la placa del motor (nameplate), NO la tabla. Para Service Factor ≥ 1.15 se usa 125%: 26 A × 1.25 = 32.5 A."},{"q":"¿Cuál es la caída de voltaje (Voltage Drop) máxima recomendada por el NEC para un circuito derivado (Branch Circuit) y para el total combinado (Feeder + Branch)?","opts":["2% rama / 4% total","3% rama / 5% total","5% rama / 8% total","1% rama / 3% total"],"ans":1,"exp":"(NEC 210.19 Informational Note y 215.2 Informational Note) — El NEC recomienda un máximo de 3% en el circuito derivado o feeder por separado, y no más de 5% combinado desde la acometida hasta la carga más lejana."},{"q":"Un circuito monofásico de 120 V lleva 16 A a 100 pies de distancia (un sentido) usando cable 12 AWG Cobre (CM = 6,530; K = 12.9). ¿Cuál es la caída de voltaje aproximada?","opts":["3.16 V (2.6%)","6.32 V (5.3%)","4.50 V (3.75%)","1.98 V (1.65%)"],"ans":1,"exp":"(Fórmula VD Monofásico + Chapter 9 Table 8) — VD = (2 × K × I × L) / CM = (2 × 12.9 × 16 × 100) / 6,530 = 41,280 / 6,530 = 6.32 V (5.27%, excede el 3% recomendado; requeriría subir a 10 AWG)."},{"q":"En un cálculo residencial de carga (Standard Method, Art. 220), ¿cuántos circuitos de Small-Appliance y Laundry se deben incluir como mínimo y a cuántos VA cada uno?","opts":["1 Small-Appliance + 1 Laundry a 1,200 VA c/u","2 Small-Appliance + 1 Laundry a 1,500 VA c/u","3 Small-Appliance + 2 Laundry a 1,800 VA c/u","2 Small-Appliance a 2,000 VA c/u sin Laundry"],"ans":1,"exp":"(NEC 220.52(A) y (B)) — Mínimo dos circuitos de Small-Appliance (2 × 1,500 VA = 3,000 VA) y uno de Laundry (1,500 VA), totalizando 4,500 VA que se suman a la iluminación general antes de aplicar los Demand Factors de Table 220.42."},{"q":"En el Optional Method para vivienda unifamiliar (NEC 220.82), después de sumar la carga general (iluminación, small-appliance, laundry y electrodomésticos fijos), ¿qué porcentajes se aplican?","opts":["Primeros 3,000 VA al 100%, resto al 35%","Primeros 10,000 VA al 100%, resto al 40%","Primeros 10,000 VA al 100%, resto al 50%","Todo al 80%"],"ans":1,"exp":"(NEC 220.82(B)) — En el Método Opcional (220.82), los primeros 10,000 VA van al 100% y el remanente al 40%; luego se suma la mayor entre la carga de A/C (100%) o calefacción eléctrica según 220.82(C)."},{"q":"¿Qué factor de ajuste por agrupamiento (Adjustment Factor) aplica cuando se instalan 6 conductores portadores de corriente (Current-Carrying Conductors) en un mismo conduit?","opts":["100%","80%","70%","50%"],"ans":1,"exp":"(NEC Table 310.15(C)(1)) — De 4 a 6 conductores portadores de corriente = 80%; de 7 a 9 = 70%; de 10 a 20 = 50%."},{"q":"Si instalas 6 conductores 10 AWG THHN Cobre (90°C = 40 A) en un conduit a 30°C ambiente, ¿cuál es su ampacidad ajustada final?","opts":["28 A","30 A","32 A","35 A"],"ans":1,"exp":"(NEC 310.15(C)(1) y 240.4(D)(7)) — 40 A × 0.80 = 32 A de ampacidad ajustada; sin embargo, para 10 AWG Cu, 240.4(D)(7) limita la protección OCPD estándar a 30 A (salvo excepciones de motores/HVAC)."},{"q":"¿Cuál es la profundidad mínima de espacio de trabajo (Working Space) al frente de un panel de 480Y/277 V (277 V a tierra) en Condición 2 (partes energizadas en un lado y puestas a tierra en el lado opuesto, como pared de concreto)?","opts":["3 pies (914 mm)","3 pies 6 pulgadas (1.07 m)","4 pies (1.22 m)","5 pies (1.52 m)"],"ans":1,"exp":"(NEC Table 110.26(A)(1)) — Para 151–600 V nominales a tierra: Condición 1 = 3 ft, Condición 2 = 3.5 ft (3 ft 6 in), Condición 3 = 4 ft."},{"q":"¿Cuál es el ancho mínimo del espacio de trabajo (Working Space Width) al frente de un panel eléctrico de 20 pulgadas de ancho?","opts":["20 pulgadas","24 pulgadas","30 pulgadas","36 pulgadas"],"ans":2,"exp":"(NEC 110.26(A)(2)) — El ancho del espacio de trabajo debe ser el mayor entre el ancho del equipo o 30 pulgadas (762 mm), y debe permitir abrir las puertas al menos 90 grados."},{"q":"¿Cuál es la altura máxima permitida al centro de la palanca del breaker o desconectador en su posición más alta?","opts":["6 pies 0 pulgadas (1.83 m)","6 pies 7 pulgadas (2.0 m)","7 pies 0 pulgadas (2.13 m)","5 pies 6 pulgadas (1.68 m)"],"ans":1,"exp":"(NEC 240.24(A) y 404.8(A)) — El centro de la palanca de operación en su posición más alta no debe exceder 6 pies 7 pulgadas (2.0 m) sobre el piso o plataforma de trabajo."},{"q":"En una cocina residencial, ¿a qué distancia horizontal máxima a lo largo de la pared del mesón (countertop) puede estar cualquier punto respecto a un receptáculo?","opts":["12 pulgadas","24 pulgadas","36 pulgadas","48 pulgadas"],"ans":1,"exp":"(NEC 210.52(C)(1)) — Ningún punto a lo largo de la línea de pared del mesón puede quedar a más de 24 pulgadas (600 mm) de un receptáculo (espaciamiento máximo de 48 pulgadas entre receptáculos)."},{"q":"¿Cuándo se exige protección GFCI en receptáculos de 125V a 250V en cocinas, baños, garajes y exteriores residenciales?","opts":["Solo en circuitos de 15 A","Solo en receptáculos a menos de 6 pies del agua","En todos los receptáculos de 125V–250V en áreas listadas por 210.8(A)","Solo en viviendas multifamiliares"],"ans":2,"exp":"(NEC 210.8(A) (Ediciones 2020/2023)) — Desde el NEC 2020/2023, 210.8(A) amplió la protección GFCI a receptáculos de 125V hasta 250V en baños, garajes, exteriores, sótanos, lavanderías y cocinas (en 2023 toda la cocina)."},{"q":"El medio de desconexión para equipos de aire acondicionado o refrigeración debe estar a la vista ('within sight'), EXCEPTO:","opts":["Cuando esté en una oficina administrativa","Cuando sea bloqueable (lockable) y el equipo sea esencial para un proceso industrial","En viviendas unifamiliares","Cuando el breaker esté a menos de 100 pies"],"ans":1,"exp":"(NEC 440.14 Exception No. 1) — Pregunta real del curso Navigating the NEC (Mitch Hegman): 440.14 exige desconectador a la vista (≤50 ft), excepto en instalaciones industriales con condiciones calificadas de mantenimiento donde el desconectador es bloqueable y la parada súbita genera mayor peligro."},{"q":"¿Qué significa exactamente la frase 'Within Sight From' (a la vista desde) en el NEC?","opts":["Visible y a no más de 25 pies","Visible y a no más de 50 pies","Visible y a no más de 75 pies","En la misma habitación sin límite de distancia"],"ans":1,"exp":"(NEC Article 100 (Definitions)) — En el Artículo 100, 'In Sight From / Within Sight' significa visible y a una distancia NO mayor de 50 pies (15 m) desde el otro equipo."},{"q":"¿A qué porcentaje mínimo se debe dimensionar el circuito derivado y el OCPD de un cargador de vehículo eléctrico (EVSE) de 40 A nominales?","opts":["100% → 40 A","115% → 45 A","125% → 50 A","150% → 60 A"],"ans":2,"exp":"(NEC 625.41 y 625.42) — Las cargas de equipos de carga de vehículos eléctricos (EVSE) se consideran cargas continuas; por tanto requieren 125%: 40 A × 1.25 = 50 A."},{"q":"En una piscina instalada permanentemente, ¿cuál es el calibre mínimo del conductor sólido de cobre para la malla de unión equipotencial (Equipotential Bonding)?","opts":["12 AWG sólido","10 AWG trenzado","8 AWG sólido de cobre","6 AWG trenzado"],"ans":2,"exp":"(NEC 680.26(B)) — El Artículo 680.26 exige un conductor sólido de cobre mínimo 8 AWG para unir todas las partes metálicas de la piscina, el refuerzo de acero y el perímetro equipotencial."},{"q":"Un transformador seco trifásico de 45 kVA con primario a 480 V tiene una corriente primaria nominal de 54.1 A. Si se protege ÚNICAMENTE en el primario, ¿cuál es el breaker estándar máximo permitido?","opts":["60 A","70 A","80 A","100 A"],"ans":1,"exp":"(NEC Table 450.3(B) y 240.6(A)) — I = 45,000 / (1.732 × 480) = 54.1 A. Con protección solo en primario (>9 A), se permite hasta 125%: 54.1 × 1.25 = 67.6 A; la Nota 1 de Table 450.3(B) permite subir al siguiente tamaño estándar = 70 A."},{"q":"¿Cuál es la corriente a plena carga de un circuito trifásico balanceado de 30 kVA a 208 V?","opts":["83.3 A","100.0 A","144.2 A","62.5 A"],"ans":0,"exp":"(Fórmula Trifásica 3Ø) — I = VA / (1.732 × V) = 30,000 / (1.732 × 208) = 30,000 / 360.26 = 83.27 A ≈ 83.3 A."},{"q":"¿Cuál es la distancia máxima de soporte para tubería EMT (Electrical Metallic Tubing) desde una caja o gabinete, y el espaciamiento máximo entre soportes a lo largo del tramo?","opts":["1 pie de la caja / cada 6 pies","3 pies de la caja / cada 10 pies","4.5 pies de la caja / cada 12 pies","2 pies de la caja / cada 8 pies"],"ans":1,"exp":"(NEC 358.30(A)) — EMT debe asegurarse dentro de los 3 pies (900 mm) de cada caja, gabinete o cuerpo de conducto, y a intervalos que no excedan 10 pies (3 m)."},{"q":"En North Carolina (NCBEEC), ¿cuál es el límite máximo de valor de un solo proyecto para una licencia de Electrical Contractor clase Limited (L) y cuántas horas de experiencia requiere?","opts":["$50,000 y 2,000 horas","$60,000 y 3,000 horas (mín. 2,000 primarias)","$150,000 y 5,750 horas","Sin límite y 8,000 horas"],"ans":1,"exp":"(NCBEEC 21 NCAC 18B .0201 y .0303) — En North Carolina, Limited (L) cubre proyectos hasta $60,000 (incluyendo materiales provistos por el dueño) y requiere 3,000 horas (mín. 2,000 primarias). Intermediate sube a $150,000 (5,750 h) y Unlimited no tiene límite (9,000 h)."},{"q":"Según el NEC, ¿qué regla aplica cuando el tamaño de un conductor en una tabla de ampacidad NO coincide con un tamaño estándar de breaker en 240.6(A) para circuitos de 800 A o menos?","opts":["Siempre se debe bajar al tamaño inferior","Se permite subir al siguiente tamaño estándar de OCPD (Next Size Up Rule) si cumple 240.4(B)","Se duplica el conductor","Solo aplica a conductores de aluminio"],"ans":1,"exp":"(NEC 240.4(B)) — Para conductores ≤ 800 A que no alimentan circuitos multioutlet de receptáculos, 240.4(B) permite usar el siguiente tamaño estándar superior de OCPD listado en 240.6(A)."}];

  var MODULES = [
    {
      num: 1,
      icon: '🇺🇸',
      title: 'Sistema de Licencias EE. UU. y North Carolina (NCBEEC)',
      subtitle: 'Carrera de Apprentice a Master/Contractor, pesos ICC R17/R16 y clases NCBEEC.',
      sections: [
        {
          heading: '1.1 Ruta Profesional de Licencias en Estados Unidos',
          body: 'En EE. UU. las licencias eléctricas las regulan los estados y municipios (PSI, ICC, Prov, Prometric o juntas estatales). La escalera profesional estándar es:',
          bullets: [
            'Apprentice Electrician: 0–4 años trabajando bajo supervisión de un Journeyman (8,000 horas típicas + 576 horas de aula).',
            'Journeyman Electrician (ICC R17): electricista licenciado autorizado a instalar de forma independiente bajo el NEC.',
            'Master Electrician (ICC R16): dominio avanzado de cálculos, diseño de acometidas, supervisión de proyectos y obtención de permisos.',
            'Electrical Contractor: licencia empresarial que permite firmar contratos, cotizar y operar tu propia compañía eléctrica.'
          ]
        },
        {
          heading: '1.2 Enfoque Práctico: North Carolina (NCBEEC)',
          body: 'North Carolina (NCBEEC — State Board of Examiners of Electrical Contractors) otorga licencias de contratista por monto máximo de proyecto individual:',
          table: {
            headers: ['Clase NCBEEC', 'Límite por Proyecto', 'Experiencia Requerida'],
            rows: [
              ['Limited (L)', 'Hasta $60,000 USD', '3,000 horas (mín. 2 años, al menos 1 año primario)'],
              ['Intermediate (I)', 'Hasta $150,000 USD', '6,000 horas (mín. 4 años, al menos 2.5 años primarios)'],
              ['Unlimited (U)', 'Sin límite de monto', '9,000 horas (mín. 5 años, al menos 4 años primarios)']
            ]
          },
          callout: 'El examen de NCBEEC incluye NEC (Open-Book), Leyes y Reglas de Contratación de North Carolina (NC General Statutes Ch. 87 Art. 4) y Gestión de Negocios.'
        },
        {
          heading: '1.3 Pesos del Examen (ICC R17 Journeyman / R16 Master)',
          body: 'Más del 60% del examen se concentra en 4 grandes bloques del NEC: 1) Wiring & Protection (Art. 210, 220, 240, 250), 2) Wiring Methods & Materials (Art. 300, 310, 314), 3) Equipment for General Use (Art. 404, 408, 430, 450), y 4) General Requirements & Special Occupancies (Art. 110, 500–690). Dominar cálculos y navegación rápida garantiza aprobar por encima del 70%–75%.'
        }
      ],
      quiz: [EXAM[33], EXAM[0], EXAM[21]]
    },
    {
      num: 2,
      icon: '📖',
      title: 'Dominio del Libro NEC (Open-Book) y Estrategia de 3 Pasadas',
      subtitle: 'Mapa de 9 Capítulos (90.3), Método de 4 Pasos, pestañas (Tabs) y manejo del reloj.',
      svgHtml: SVGS.necMap,
      sections: [
        {
          heading: '2.1 La Regla de Oro NEC 90.3 (Estructura del Libro)',
          body: 'El examen de licencia NO evalúa memorizar 900 páginas: evalúa encontrar el artículo exacto en menos de 90 segundos. NEC 90.3 divide el libro así: Capítulos 1–4 aplican de forma general; Capítulos 5–7 modifican o complementan a 1–4; el Capítulo 8 (Comunicaciones) es completamente independiente salvo referencia expresa; y el Capítulo 9 contiene las Tablas de Conduit Fill y Propiedades de Conductores.'
        },
        {
          heading: '2.2 Método de 4 Pasos para Encontrar Cualquier Respuesta',
          bullets: [
            'Paso 1 — Subraya el SUSTANTIVO clave de la pregunta (ej. "EMT support", "motor FLC", "box fill", "swimming pool bonding").',
            'Paso 2 — Si conoces el Capítulo/Artículo por tus pestañas (Tabs), ve directo a la Tabla de Contenidos del capítulo.',
            'Paso 3 — Si no lo ubicas en 10 segundos, abre el Índice (Index) atrás del NEC usando el sustantivo principal.',
            'Paso 4 — Lee siempre las EXCEPCIONES y las NOTAS AL PIE de las tablas — ahí esconde el examinador las trampas.'
          ]
        },
        {
          heading: '2.3 Estrategia de las 3 Pasadas (Gestión del Reloj)',
          body: 'Tienes aproximadamente 2 a 2.5 minutos por pregunta. Nunca te quedes atascado 10 minutos en un cálculo largo:',
          bullets: [
            'Pasada 1 (Rápida): responde de inmediato todas las preguntas teóricas o de búsqueda directa que sabes en <60 segundos.',
            'Pasada 2 (Búsqueda NEC): vuelve a las preguntas marcadas que requieren buscar en tablas del NEC (310.16, 250.66, 250.122, 314.16).',
            'Pasada 3 (Cálculos largos): dedica el tiempo restante a Load Calculations (Art. 220), Motors (Art. 430) y Voltage Drop. Nunca dejes una pregunta en blanco.'
          ]
        }
      ],
      quiz: [EXAM[0], EXAM[27], EXAM[34]]
    },
    {
      num: 3,
      icon: '⚡',
      title: 'Teoría Eléctrica, Ley de Ohm y Sistemas de EE. UU. (60 Hz)',
      subtitle: 'Rueda de Ley de Ohm, potencia monofásica/trifásica (1.732) y voltajes estándar.',
      svgHtml: SVGS.ohm,
      sections: [
        {
          heading: '3.1 Sistemas Eléctricos Estándar en Estados Unidos (60 Hz)',
          table: {
            headers: ['Sistema EE. UU.', 'Voltajes', 'Uso Principal y Factor'],
            rows: [
              ['120/240V 1Ø Split-Phase', '120V L-N · 240V L-L', 'Viviendas unifamiliares (factor 1Ø = 1)'],
              ['208Y/120V 3Ø Wye', '120V L-N · 208V L-L', 'Comercial ligero, oficinas, apartamentos (√3 = 1.732)'],
              ['480Y/277V 3Ø Wye', '277V L-N · 480V L-L', 'Iluminación comercial 277V, motores HVAC y Data Centers (√3 = 1.732)']
            ]
          }
        },
        {
          heading: '3.2 Corriente Trifásica y Regla de Breaker 240.4(B) / 240.6(A)',
          body: 'Para hallar corriente en un circuito trifásico balanceado usa siempre I = VA ÷ (Voltaje × 1.732). Ejemplo resuelto: un circuito de 30 kVA (30,000 VA) a 208V 3Ø lleva I = 30,000 ÷ (208 × 1.732) = 30,000 ÷ 360.26 = 83.3 A. Además recuerda la regla NEC 240.4(B) ("Next Size Up"): para circuitos de 800 A o menos, si la ampacidad del conductor no coincide con un tamaño estándar de breaker en 240.6(A), se permite subir al siguiente tamaño estándar superior (excepto en circuitos con receptáculos múltiples).'
        }
      ],
      quiz: [EXAM[31], EXAM[2], EXAM[34]]
    },
    {
      num: 4,
      icon: '🧮',
      title: 'Los 9 Cálculos Obligatorios del NEC Paso a Paso',
      subtitle: 'Ampacity 310.16, Box Fill 314.16, Conduit Fill, Voltage Drop, Art. 220, 250, 430 y 450.',
      svgHtml: SVGS.grounding,
      sections: [
        {
          heading: '4.1 Cargas Continuas (125%) y Ampacidad (Table 310.16 + Derating)',
          body: 'Una carga continua opera 3 horas o más seguidas (iluminación comercial, cargadores EV Art. 625). NEC 210.20(A) exige dimensionar OCPD y conductor al 125% de la carga continua + 100% de la no continua. Para derating por agrupamiento (310.15(C)(1)): 4–6 conductores portadores de corriente = 80%, 7–9 = 70%. Regla clave de examen: SIEMPRE arranca el derating desde la columna 90°C de THHN (ej. #10 Cu = 40 A × 0.80 = 32 A) y asegúrate de no superar el límite de terminales a 75°C (35 A) ni la regla de pequeños conductores 240.4(D) (#10 máx. 30A breaker).'
        },
        {
          heading: '4.2 Box Fill (Table 314.16(B)) y Conduit Fill (Ch. 9 Table 1)',
          body: 'En Box Fill cuenta unidades del mayor calibre: cada conductor que entra/termina = 1, abrazaderas internas = 1 (total), tierras EGC = 1 (hasta 4 tierras), cada dispositivo/yoke = 2. Multiplica por: #14=2.00, #12=2.25, #10=2.50, #8=3.00 in³. En Conduit Fill (Ch. 9 Table 1): 1 cable = 53%, 2 cables = 31%, 3 o más = 40%. EXCEPCIÓN DE EXAMEN (Note 4): en nipples ≤ 24 pulgadas el llenado sube a 60% y NO aplica derating por agrupamiento.'
        },
        {
          heading: '4.3 Voltage Drop (3% / 5%) y Load Calculations (Art. 220)',
          body: 'Fórmula: VD(1Ø) = (2 × K × I × D) ÷ CM; VD(3Ø) = (1.732 × K × I × D) ÷ CM (K Cobre = 12.9, K Aluminio = 21.2). Recomendación NEC: máx. 3% Branch Circuit y 5% total combinado. En viviendas (Art. 220): Standard Method suma 3 VA/ft² + mínimo 2 circuitos Small-Appliance (1,500 VA c/u) + 1 Laundry (1,500 VA); Optional Method (220.82) suma 100% de los primeros 10 kVA de cargas generales y 40% del excedente + 100% del A/C.'
        },
        {
          heading: '4.4 Grounding (250.66 vs 250.122), Motores (Art. 430) y Transformadores (450.3)',
          bullets: [
            'GEC (Table 250.66): depende del calibre de acometida (2/0 Cu → #4 Cu; tope #6 Cu a Ground Rod; tope #4 Cu a Ufer). EGC (Table 250.122): depende del breaker (100A → #8 Cu). MBJ SOLO en el primer desconectador de servicio.',
            'Motores (Art. 430): usa SIEMPRE Table 430.250 (FLC) para conductores (125% FLC) y Breaker Inverse Time (250% FLC, next size up permitido). Usa el FLA DE PLACA solo para Overloads (125% si SF ≥ 1.15).',
            'Transformadores (Table 450.3(B)): protección solo en primario (≥9 A) permite hasta 125% de la corriente primaria (next size up estándar en 240.6(A)).'
          ]
        }
      ],
      quiz: [EXAM[6], EXAM[12], EXAM[16], EXAM[20], EXAM[30]]
    },
    {
      num: 5,
      icon: '🎯',
      title: 'Banco Maestro de 35 Preguntas y Trampas Frecuentes',
      subtitle: 'Las 5 trampas clásicas de PSI/ICC/NCBEEC en Working Space, GFCI, EMT y Piscinas.',
      sections: [
        {
          heading: '5.1 Las 5 Trampas Clásicas que Más Hacen Fallar en el Examen',
          bullets: [
            'Trampa #1 — Working Space (Table 110.26(A)(1)): 480Y/277V tiene 277V a tierra (rango 151–600V): Condición 1 = 3 ft, Condición 2 (pared concreto enfrente) = 3.5 ft, Condición 3 = 4 ft. Ancho mínimo SIEMPRE 30 pulgadas o el ancho del equipo (el mayor).',
            'Trampa #2 — Altura máxima de Breaker (404.8(A)): 6 ft 7 in (2.0 m) al centro de la palanca en su posición más alta.',
            'Trampa #3 — Motores FLA vs FLC: si usas el FLA de placa para el cable o el breaker, fallas. Cables y breakers SIEMPRE usan FLC de Table 430.250; Overloads usan FLA de placa.',
            'Trampa #4 — Soportes EMT (358.30(A)): dentro de 3 ft de cada caja y cada 10 ft a lo largo del tramo.',
            'Trampa #5 — Piscinas (680.26) y "Within Sight" (Art. 100): Equipotential Bonding mínimo #8 AWG Cobre SÓLIDO; "Within Sight" significa visible y a NO más de 50 ft.'
          ]
        },
        {
          heading: '5.2 Cómo Practicar el Banco Completo de 35 Preguntas',
          body: 'En la pestaña "Examen" de este curso tienes cargadas las 35 preguntas reales completas (Journeyman & Master NEC) con su artículo exacto del NEC y explicación detallada. Además, en "Práctica" puedes entrenar con el Simulador Cronometrado estilo PSI/NCBEEC (2 minutos por pregunta) para construir velocidad real con tu libro NEC.'
        }
      ],
      quiz: [EXAM[21], EXAM[23], EXAM[24], EXAM[29], EXAM[32]]
    },
    {
      num: 6,
      icon: '🗓️',
      title: 'Plan Intensivo de 8 Semanas y Día del Examen',
      subtitle: 'Calendario paso a paso, checklist de documentos y preparación mental para aprobar a la primera.',
      sections: [
        {
          heading: '6.1 Plan Intensivo de Estudio (8 Semanas · 1 Hora Diaria)',
          table: {
            headers: ['Semanas', 'Enfoque Principal', 'Meta Medible'],
            rows: [
              ['Semanas 1–2', 'Pestañas (Tabs), NEC 90.3, Art. 100, 110, 210, 240', 'Ubicar cualquier artículo en < 60 segundos'],
              ['Semanas 3–4', 'Ampacity 310.16, Box Fill 314.16, Conduit Fill Ch. 9, Voltage Drop', 'Resolver 10 ejercicios sin error de tabla'],
              ['Semanas 5–6', 'Grounding Art. 250, Load Calcs Art. 220, Motors 430, Xfmrs 450', 'Dominar los 9 cálculos obligatorios'],
              ['Semanas 7–8', 'Simulacros cronometrados completos (35+ preguntas) y repaso de fallos', 'Sacar ≥ 85% consistente bajo cronómetro']
            ]
          }
        },
        {
          heading: '6.2 Checklist del Día del Examen (PSI / Prometric / NCBEEC)',
          bullets: [
            'Lleva 2 identificaciones oficiales vigentes (Driver License + pasaporte/tarjeta con firma).',
            'Libro NEC edición vigente permitida por tu estado (sin notas sueltas escritas a mano; solo pestañas permanentes permitidas y resaltador).',
            'Calculadora básica no programable aprobada (sin memoria de texto ni teléfono).',
            'Llega 30 minutos antes, aplica la Estrategia de las 3 Pasadas y revisa siempre unidades (AWG vs kcmil, 1Ø vs 3Ø, Cu vs Al).'
          ]
        }
      ],
      quiz: [EXAM[7], EXAM[8], EXAM[9], EXAM[11], EXAM[28]]
    }
  ];

  var GLOSSARY = [
    ['AHJ', 'Authority Having Jurisdiction — Inspector o entidad oficial que aplica el NEC.'],
    ['Ampacity', 'Corriente máxima en amperes que un conductor soporta continuamente sin superar su temperatura nominal (Table 310.16).'],
    ['Bonding (Unión)', 'Conexión permanente de partes metálicas para formar una ruta de baja impedancia que dispare el breaker ante falla.'],
    ['Box Fill (314.16)', 'Cálculo de volumen mínimo en pulgadas cúbicas (in³) para cajas eléctricas según conductores y dispositivos.'],
    ['Continuous Load', 'Carga donde la corriente máxima se espera que continúe por 3 horas o más (requiere factor 125%).'],
    ['Derating', 'Reducción de ampacidad de conductores por temperatura ambiente o por agrupar más de 3 conductores en un conduit.'],
    ['EGC (Table 250.122)', 'Equipment Grounding Conductor — Cable de tierra hacia equipos, dimensionado según el breaker (OCPD).'],
    ['EVSE (Art. 625)', 'Electric Vehicle Supply Equipment — Cargador de vehículo eléctrico (siempre carga continua 125%).'],
    ['FLA vs. FLC', 'FLA = Amperaje de placa del motor (para Overloads); FLC = Tabla NEC 430.250 (para cables y breakers).'],
    ['GEC (Table 250.66)', 'Grounding Electrode Conductor — Conductor de acometida hacia electrodos de tierra (varillas, agua, Ufer).'],
    ['GFCI / AFCI', 'Ground-Fault (protección contra choque a tierra) / Arc-Fault (protección contra arcos de incendio).'],
    ['MBJ (Main Bonding Jumper)', 'Puente que une el Neutro con la barra de tierra y carcasa ÚNICAMENTE en el desconectador principal de servicio.'],
    ['NCBEEC', 'North Carolina State Board of Examiners of Electrical Contractors (Limited $60k / Intermediate $150k / Unlimited).'],
    ['Nipple (Ch. 9 Note 4)', 'Tramo de conduit ≤ 24 pulgadas donde se permite hasta 60% de llenado sin derating por agrupamiento.'],
    ['OCPD', 'Overcurrent Protective Device — Breaker o fusible (tamaños estándar en NEC 240.6(A)).'],
    ['Ufer Ground', 'Electrodo embebido en concreto (20 ft de varilla #4 o cable #4 Cu en la zapata; GEC máx. #4 Cu).'],
    ['Within Sight From', 'Visible y a no más de 50 pies (15 m) de distancia desde el equipo (NEC Art. 100).'],
    ['Working Space (110.26)', 'Espacio libre obligatorio frente a paneles (ancho mín. 30", altura 6.5 ft, profundidad 3 a 4 ft según voltaje).']
  ];

  var SIMULATORS = [
    {
      id: 'sim-nec-calc',
      title: 'Calculadora NEC Interactiva (Box Fill · Voltage Drop · Ampacidad)',
      badge: 'SIMULADOR 1',
      desc: 'Practica los cálculos más preguntados en exámenes Journeyman, Master y NCBEEC.',
      html: '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">'
        + '<button class="sim-tab on" data-t="bf" style="padding:7px 12px;border-radius:8px;border:1.5px solid #0f172a;background:#0f172a;color:#facc15;font-weight:800;font-size:12px;cursor:pointer">Box Fill 314.16</button>'
        + '<button class="sim-tab" data-t="vd" style="padding:7px 12px;border-radius:8px;border:1.5px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;font-size:12px;cursor:pointer">Voltage Drop</button>'
        + '<button class="sim-tab" data-t="amp" style="padding:7px 12px;border-radius:8px;border:1.5px solid #cbd5e1;background:#fff;color:#0f172a;font-weight:700;font-size:12px;cursor:pointer">Ampacidad 310.16</button>'
        + '</div><div id="lic-pane"></div>',
      bind: function (root) {
        var pane = root.querySelector('#lic-pane');
        var tabs = root.querySelectorAll('.sim-tab');
        function setTab(t) {
          tabs.forEach(function (b) {
            var on = b.getAttribute('data-t') === t;
            b.style.background = on ? '#0f172a' : '#fff';
            b.style.color = on ? '#facc15' : '#0f172a';
            b.style.borderColor = on ? '#0f172a' : '#cbd5e1';
          });
          if (t === 'bf') {
            pane.innerHTML = '<div class="sim-grid">'
              + '<label class="sim-lbl">Calibre AWG<select id="bf-awg" class="sim-inp"><option value="2.00">#14 AWG (2.00 in³)</option><option value="2.25" selected>#12 AWG (2.25 in³)</option><option value="2.50">#10 AWG (2.50 in³)</option><option value="3.00">#8 AWG (3.00 in³)</option></select></label>'
              + '<label class="sim-lbl">Conductores que terminan<input id="bf-c" class="sim-inp" type="number" value="4" min="1"></label>'
              + '<label class="sim-lbl">Dispositivos (Yokes = 2× c/u)<input id="bf-y" class="sim-inp" type="number" value="1" min="0"></label>'
              + '<label class="sim-lbl">¿Clamps internos? (+1)<select id="bf-cl" class="sim-inp"><option value="1" selected>Sí (+1)</option><option value="0">No (0)</option></select></label>'
              + '</div><button class="sim-btn" id="bf-go">Calcular Box Fill ▸</button><div class="sim-out" id="bf-out"></div>';
            var go = function () {
              var vol = parseFloat(pane.querySelector('#bf-awg').value);
              var c = parseInt(pane.querySelector('#bf-c').value, 10) || 0;
              var y = parseInt(pane.querySelector('#bf-y').value, 10) || 0;
              var cl = parseInt(pane.querySelector('#bf-cl').value, 10) || 0;
              var egc = 1;
              var units = c + (y * 2) + cl + egc;
              var total = units * vol;
              pane.querySelector('#bf-out').innerHTML = '<strong>Unidades totales:</strong> ' + c + ' cond + ' + (y * 2) + ' yokes + ' + cl + ' clamps + 1 EGC = <strong>' + units + ' unidades</strong><br>'
                + '<strong>Volumen mínimo NEC 314.16(B):</strong> <span style="font-size:1.15em;font-weight:900;color:#0f172a">' + total.toFixed(2) + ' in³</span>';
            };
            pane.querySelector('#bf-go').addEventListener('click', go);
            go();
          } else if (t === 'vd') {
            pane.innerHTML = '<div class="sim-grid">'
              + '<label class="sim-lbl">Sistema<select id="vd-ph" class="sim-inp"><option value="1" selected>Monofásico 1Ø (120V)</option><option value="2">Monofásico 1Ø (240V)</option><option value="3">Trifásico 3Ø (208V)</option><option value="4">Trifásico 3Ø (480V)</option></select></label>'
              + '<label class="sim-lbl">Corriente (Amperes)<input id="vd-i" class="sim-inp" type="number" value="16" min="1"></label>'
              + '<label class="sim-lbl">Distancia 1 sentido (pies)<input id="vd-d" class="sim-inp" type="number" value="100" min="1"></label>'
              + '<label class="sim-lbl">Calibre Cobre (CM)<select id="vd-cm" class="sim-inp"><option value="4110">#14 Cu (4,110 CM)</option><option value="6530" selected>#12 Cu (6,530 CM)</option><option value="10380">#10 Cu (10,380 CM)</option><option value="16510">#8 Cu (16,510 CM)</option><option value="26240">#6 Cu (26,240 CM)</option></select></label>'
              + '</div><button class="sim-btn" id="vd-go">Calcular Voltage Drop ▸</button><div class="sim-out" id="vd-out"></div>';
            var go2 = function () {
              var ph = pane.querySelector('#vd-ph').value;
              var V = ph === '1' ? 120 : ph === '2' ? 240 : ph === '3' ? 208 : 480;
              var mult = (ph === '3' || ph === '4') ? 1.732 : 2;
              var I = parseFloat(pane.querySelector('#vd-i').value) || 0;
              var D = parseFloat(pane.querySelector('#vd-d').value) || 0;
              var CM = parseFloat(pane.querySelector('#vd-cm').value) || 6530;
              var vd = (mult * 12.9 * I * D) / CM;
              var pct = (vd / V) * 100;
              pane.querySelector('#vd-out').innerHTML = '<strong>Caída de voltaje:</strong> ' + vd.toFixed(2) + ' V ('
                + '<span style="font-weight:900;color:' + (pct <= 3 ? '#15803d' : pct <= 5 ? '#b45309' : '#b91c1c') + '">' + pct.toFixed(2) + '%</span>)<br>'
                + (pct <= 3 ? '✅ Cumple recomendación NEC ≤ 3% Branch Circuit.' : pct <= 5 ? '🟡 Supera 3% Branch; sube un calibre AWG.' : '🔴 Supera 5% total; obligatorio subir calibre AWG.');
            };
            pane.querySelector('#vd-go').addEventListener('click', go2);
            go2();
          } else {
            pane.innerHTML = '<div class="sim-grid">'
              + '<label class="sim-lbl">Calibre THHN Cobre (90°C base)<select id="am-w" class="sim-inp"><option value="25,20">#14 Cu (90°C: 25A · 75°C: 20A)</option><option value="30,25">#12 Cu (90°C: 30A · 75°C: 25A)</option><option value="40,35" selected>#10 Cu (90°C: 40A · 75°C: 35A)</option><option value="55,50">#8 Cu (90°C: 55A · 75°C: 50A)</option><option value="75,65">#6 Cu (90°C: 75A · 75°C: 65A)</option></select></label>'
              + '<label class="sim-lbl">Conductores portadores en conduit<select id="am-n" class="sim-inp"><option value="1">1–3 conductores (100%)</option><option value="0.8" selected>4–6 conductores (80%)</option><option value="0.7">7–9 conductores (70%)</option><option value="0.5">10–20 conductores (50%)</option></select></label>'
              + '</div><button class="sim-btn" id="am-go">Calcular Ampacidad Final ▸</button><div class="sim-out" id="am-out"></div>';
            var go3 = function () {
              var parts = pane.querySelector('#am-w').value.split(',').map(Number);
              var f = parseFloat(pane.querySelector('#am-n').value);
              var adj = parts[0] * f;
              var finalA = Math.min(adj, parts[1]);
              pane.querySelector('#am-out').innerHTML = '<strong>Derating desde 90°C:</strong> ' + parts[0] + ' A × ' + Math.round(f * 100) + '% = <strong>' + adj.toFixed(1) + ' A</strong><br>'
                + '<strong>Ampacidad usable final (límite terminal 75°C):</strong> <span style="font-size:1.15em;font-weight:900;color:#0f172a">' + finalA.toFixed(1) + ' A</span>';
            };
            pane.querySelector('#am-go').addEventListener('click', go3);
            go3();
          }
        }
        tabs.forEach(function (b) {
          b.addEventListener('click', function () { setTab(b.getAttribute('data-t')); });
        });
        setTab('bf');
      }
    },
    {
      id: 'sim-psi-timer',
      title: 'Simulador Cronometrado Open-Book (Estilo PSI / NCBEEC)',
      badge: 'SIMULADOR 2',
      desc: 'Entrena velocidad real: 120 segundos por pregunta con el banco oficial de 35 preguntas NEC.',
      html: '<div id="psi-box"></div>',
      bind: function (root) {
        var box = root.querySelector('#psi-box');
        var qi = 0;
        var score = 0;
        var sec = 120;
        var timer = null;
        function stop() { if (timer) { clearInterval(timer); timer = null; } }
        function renderQ() {
          stop();
          sec = 120;
          var item = EXAM[qi];
          var h = '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;font-size:12px;font-weight:800">'
            + '<span style="color:#64748b">PREGUNTA ' + (qi + 1) + ' / ' + EXAM.length + ' · Aciertos: ' + score + '</span>'
            + '<span id="psi-clk" style="background:#0f172a;color:#facc15;padding:3px 9px;border-radius:99px">⏱ 02:00</span></div>'
            + '<div style="font-size:14px;font-weight:700;color:#0f172a;margin-bottom:10px">' + item.q + '</div>'
            + '<div style="display:flex;flex-direction:column;gap:7px">';
          item.opts.forEach(function (o, oi) {
            h += '<button class="psi-opt" data-oi="' + oi + '" style="text-align:left;padding:9px 12px;border:1.5px solid #cbd5e1;border-radius:10px;background:#fff;cursor:pointer;font-size:13px;font-weight:600;color:#0f172a">' + String.fromCharCode(65 + oi) + ') ' + o + '</button>';
          });
          h += '</div><div id="psi-fb" style="margin-top:10px;font-size:13px"></div>';
          box.innerHTML = h;
          var clk = box.querySelector('#psi-clk');
          timer = setInterval(function () {
            if (!document.body.contains(box)) { stop(); return; }
            sec = Math.max(0, sec - 1);
            var mm = String(Math.floor(sec / 60)).padStart(2, '0');
            var ss = String(sec % 60).padStart(2, '0');
            clk.textContent = '⏱ ' + mm + ':' + ss;
            if (sec === 0) stop();
          }, 1000);
          box.querySelectorAll('.psi-opt').forEach(function (b) {
            b.addEventListener('click', function () {
              stop();
              var oi = parseInt(b.getAttribute('data-oi'), 10);
              var good = oi === item.ans;
              if (good) score++;
              box.querySelectorAll('.psi-opt').forEach(function (x) { x.disabled = true; });
              b.style.borderColor = good ? '#16a34a' : '#dc2626';
              b.style.background = good ? '#dcfce7' : '#fee2e2';
              var fb = box.querySelector('#psi-fb');
              fb.innerHTML = '<div style="padding:10px 12px;border-radius:10px;background:' + (good ? '#dcfce7;color:#14532d' : '#fee2e2;color:#7f1d1d') + ';font-weight:600">'
                + (good ? '✅ Correcto — ' : '❌ Respuesta correcta: ' + String.fromCharCode(65 + item.ans) + ' — ') + item.exp + '</div>'
                + '<button class="sim-btn" id="psi-next" style="margin-top:8px">' + (qi < EXAM.length - 1 ? 'Siguiente pregunta ›' : 'Reiniciar simulador ↺') + '</button>';
              fb.querySelector('#psi-next').addEventListener('click', function () {
                if (qi < EXAM.length - 1) qi++; else { qi = 0; score = 0; }
                renderQ();
              });
            });
          });
        }
        renderQ();
      }
    }
  ];

  function mount(host) {
    if (!window.EAE_HUB || !window.EAE_HUB.mountCourse) return;
    window.EAE_HUB.mountCourse(host, {
      id: 'licencia-usa',
      dataFile: 'licencia-usa.json',
      badge: 'BETA · NEC / NFPA 70',
      shortTitle: 'Licencia EE. UU. (NEC)',
      title: 'Licencia de Electricista EE. UU. (NEC)',
      subtitle: 'Preparación Journeyman, Master Electrician & NCBEEC North Carolina con 35 preguntas oficiales NEC.',
      modules: MODULES,
      simulators: (window.EAE_SIMS ? [window.EAE_SIMS.lic.reto, window.EAE_V14 && window.EAE_V14.sims.c6MotorXfmr, window.EAE_SIMS.hours, window.EAE_SIMS.glossary, window.EAE_SIMS.lic.necSearch, window.EAE_SIMS.lic.calcSuite6, window.EAE_SIMS.makeSearchFlash("🃏 Flashcards Artículos NEC", window.EAE_SIMS.lic.NEC_INDEX, "Buscar artículo NEC...")] : []).concat([SIMULATORS[1]]),
      exam: EXAM,
      glossary: GLOSSARY
    });
  }

  window.EAE_COURSE_LICENCIA = { mount: mount, MODULES: MODULES, EXAM: EXAM, GLOSSARY: GLOSSARY };
})();
