/* Biblioteca de Planos Vectoriales CAD Ultra-Nítidos (100% EE. UU. · NEC / NEMA / NFPA 79) */
window.EAE_BLUEPRINTS_SVG = {
  resFloorPlan: {
    title: 'Plano CAD E1.1 · Vivienda Residencial EE. UU. (120/240V · Escala 1/4" = 1′-0")',
    caption: 'Plano vectorial CAD residencial: Sala, Cocina (2×20A GFCI), Baño (20A GFCI), Dormitorio (AFCI + S3), Estufa 50A 240V, Home Runs y Title Block.',
    svg: '<svg viewBox="0 0 820 520" xmlns="http://www.w3.org/2000/svg" font-family="Montserrat,Arial,sans-serif">' +
      '<rect width="820" height="520" fill="#ffffff"/>' +
      '<defs><pattern id="g1" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 L 0 0 0 20" fill="none" stroke="#e2e8f0" stroke-width="0.7"/></pattern></defs>' +
      '<rect x="14" y="14" width="792" height="492" fill="url(#g1)" stroke="#0f172a" stroke-width="3"/>' +
      '<rect x="20" y="20" width="780" height="480" fill="none" stroke="#0f172a" stroke-width="1"/>' +
      /* Walls */
      '<rect x="44" y="44" width="540" height="390" fill="#ffffff" fill-opacity="0.75" stroke="#0f172a" stroke-width="5"/>' +
      '<line x1="314" y1="44" x2="314" y2="434" stroke="#0f172a" stroke-width="4"/>' +
      '<line x1="44" y1="240" x2="584" y2="240" stroke="#0f172a" stroke-width="4"/>' +
      /* Room Labels */
      '<text x="179" y="72" font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle">KITCHEN (2×20A SABC)</text>' +
      '<text x="449" y="72" font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle">BATHROOM (20A GFCI)</text>' +
      '<text x="179" y="268" font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle">LIVING ROOM (AFCI · 6′/12′)</text>' +
      '<text x="449" y="268" font-size="13" font-weight="800" fill="#0f172a" text-anchor="middle">MASTER BEDROOM (AFCI)</text>' +
      /* Kitchen Counter + GFCI + Range 240V */
      '<rect x="48" y="88" width="230" height="36" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>' +
      '<circle cx="92" cy="106" r="8" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><line x1="88" y1="98" x2="88" y2="114" stroke="#1d4ed8" stroke-width="1.5"/><line x1="96" y1="98" x2="96" y2="114" stroke="#1d4ed8" stroke-width="1.5"/>' +
      '<text x="92" y="138" font-size="10" font-weight="800" fill="#1d4ed8" text-anchor="middle">GFCI #1 (20A)</text>' +
      '<circle cx="176" cy="106" r="8" fill="#fff" stroke="#1d4ed8" stroke-width="2"/><line x1="172" y1="98" x2="172" y2="114" stroke="#1d4ed8" stroke-width="1.5"/><line x1="180" y1="98" x2="180" y2="114" stroke="#1d4ed8" stroke-width="1.5"/>' +
      '<text x="176" y="138" font-size="10" font-weight="800" fill="#1d4ed8" text-anchor="middle">GFCI #2 (20A)</text>' +
      '<rect x="234" y="92" width="34" height="28" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>' +
      '<text x="251" y="110" font-size="9" font-weight="800" fill="#b91c1c" text-anchor="middle">240V</text>' +
      '<text x="251" y="138" font-size="9.5" font-weight="800" fill="#b91c1c" text-anchor="middle">RANGE 50A #6/3</text>' +
      /* Recessed Cans + S3 Switch Legs */
      '<circle cx="120" cy="180" r="11" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/><circle cx="235" cy="180" r="11" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>' +
      '<path d="M 65 224 Q 95 190 120 180 Q 178 165 235 180 Q 275 195 298 222" fill="none" stroke="#ca8a04" stroke-width="1.8" stroke-dasharray="5,4"/>' +
      '<text x="64" y="232" font-size="12" font-weight="900" fill="#0f172a">S3</text><text x="294" y="232" font-size="12" font-weight="900" fill="#0f172a">S3</text>' +
      /* Bath GFCI + Exhaust Fan */
      '<circle cx="380" cy="116" r="8" fill="#fff" stroke="#15803d" stroke-width="2"/><text x="380" y="138" font-size="10" font-weight="800" fill="#15803d" text-anchor="middle">GFCI 20A (36" lav.)</text>' +
      '<rect x="465" y="128" width="46" height="32" rx="4" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/><text x="488" y="148" font-size="9.5" font-weight="800" fill="#0369a1" text-anchor="middle">FAN</text>' +
      /* Living Room Outlets 6'/12' + Half-Hot */
      '<circle cx="80" cy="422" r="8" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="80" y="406" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">≤6′ puerta</text>' +
      '<circle cx="195" cy="422" r="8" fill="#fff" stroke="#0f172a" stroke-width="2"/><text x="195" y="406" font-size="9.5" font-weight="700" fill="#0f172a" text-anchor="middle">≤12′ máx</text>' +
      '<circle cx="288" cy="340" r="9" fill="#0f172a" stroke="#0f172a" stroke-width="2"/><path d="M 288 331 A 9 9 0 0 0 288 349 Z" fill="#fff"/>' +
      '<text x="255" y="344" font-size="9.5" font-weight="800" fill="#0f172a" text-anchor="end">Half-Hot</text>' +
      /* Bedroom Smoke Alarm + Ceiling Fan + Main Panel */
      '<circle cx="445" cy="338" r="14" fill="#fef3c7" stroke="#b45309" stroke-width="2"/><text x="445" y="342" font-size="10" font-weight="800" fill="#b45309" text-anchor="middle">CF</text>' +
      '<circle cx="520" cy="296" r="11" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/><text x="520" y="300" font-size="9" font-weight="800" fill="#dc2626" text-anchor="middle">SD</text>' +
      '<text x="520" y="320" font-size="9" font-weight="700" fill="#dc2626" text-anchor="middle">14/3 Interc.</text>' +
      '<rect x="556" y="352" width="24" height="62" fill="#0f172a" stroke="#facc15" stroke-width="2"/><text x="546" y="388" font-size="10" font-weight="800" fill="#0f172a" text-anchor="end">PANEL 200A</text>' +
      /* Home Run Arrows */
      '<path d="M 288 340 Q 410 385 552 385" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="6,3"/>' +
      '<polygon points="552,385 542,380 542,390" fill="#1d4ed8"/>' +
      '<text x="425" y="400" font-size="10" font-weight="800" fill="#1d4ed8">HR CKT #1,3 (12/2 NM-B)</text>' +
      /* Right Column: Legend + Title Block */
      '<rect x="600" y="44" width="188" height="236" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>' +
      '<rect x="600" y="44" width="188" height="26" fill="#0f172a"/><text x="694" y="61" font-size="11" font-weight="800" fill="#facc15" text-anchor="middle">NEC LEGEND (EE. UU.)</text>' +
      '<text x="612" y="90" font-size="10.5" fill="#0f172a">○= Duplex TR 120V (18" AFF)</text>' +
      '<text x="612" y="110" font-size="10.5" fill="#1d4ed8" font-weight="700">GFCI = Falla Tierra (4-6 mA)</text>' +
      '<text x="612" y="130" font-size="10.5" fill="#0f172a">S / S3 = Single / 3-Way (48")</text>' +
      '<text x="612" y="150" font-size="10.5" fill="#b91c1c" font-weight="700">240V = NEMA 14-50 / 14-30</text>' +
      '<text x="612" y="170" font-size="10.5" fill="#dc2626">SD = Smoke 120V (14/3)</text>' +
      '<text x="612" y="190" font-size="10.5" fill="#0f172a">HR = Home Run al Panel</text>' +
      '<text x="612" y="212" font-size="10" fill="#475569">Código: NEC (NFPA 70)</text>' +
      '<text x="612" y="230" font-size="10" fill="#475569">Servicio: 120/240V · 60 Hz</text>' +
      '<text x="612" y="248" font-size="10" fill="#475569">Cable: NM-B Romex AWG</text>' +
      /* Title Block */
      '<rect x="600" y="294" width="188" height="190" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="694" y="320" font-size="12" font-weight="800" fill="#facc15" text-anchor="middle">TITLE BLOCK · IFC</text>' +
      '<line x1="600" y1="332" x2="788" y2="332" stroke="#334155"/>' +
      '<text x="612" y="354" font-size="10.5" fill="#e2e8f0">PROYECTO: RESIDENCE USA</text>' +
      '<text x="612" y="374" font-size="10.5" fill="#e2e8f0">ESCALA: 1/4" = 1′-0"</text>' +
      '<text x="612" y="394" font-size="10.5" fill="#4ade80" font-weight="700">REV: 02 · ISSUED FOR CONST.</text>' +
      '<text x="612" y="414" font-size="10.5" fill="#cbd5e1">NORTE: ▲ (UP)</text>' +
      '<line x1="600" y1="432" x2="788" y2="432" stroke="#334155"/>' +
      '<text x="694" y="466" font-size="22" font-weight="900" fill="#facc15" text-anchor="middle">E1.1</text>' +
      '</svg>'
  },

  resServiceRiser: {
    title: 'Plano CAD E5.1 · Acometida Residencial 200A 120/240V y Puesta a Tierra (NEC Art. 250)',
    caption: 'Diagrama unifilar de servicio 200A Split-Phase: Weatherhead, Meter Base, 200A Main Panel, Main Bonding Jumper (MBJ), 2× Ground Rods (≥6 ft) y Ufer.',
    svg: '<svg viewBox="0 0 820 420" xmlns="http://www.w3.org/2000/svg" font-family="Montserrat,Arial,sans-serif">' +
      '<rect width="820" height="420" fill="#0f172a"/>' +
      '<rect x="14" y="14" width="792" height="392" fill="none" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="410" y="44" font-size="16" font-weight="800" fill="#facc15" text-anchor="middle">RESIDENTIAL 200A 120/240V SERVICE RISER &amp; GROUNDING (NEC ART. 230 / 250)</text>' +
      /* Utility -> Meter -> Main -> Subpanel */
      '<rect x="34" y="80" width="145" height="95" rx="10" fill="#1e293b" stroke="#facc15" stroke-width="2"/>' +
      '<text x="106" y="108" font-size="12" font-weight="800" fill="#facc15" text-anchor="middle">UTILITY DROP</text>' +
      '<text x="106" y="128" font-size="10.5" fill="#e2e8f0" text-anchor="middle">120/240V · 1Ø · 60 Hz</text>' +
      '<text x="106" y="148" font-size="10" fill="#94a3b8" text-anchor="middle">2" RMC Mast · Weatherhead</text>' +
      '<line x1="179" y1="128" x2="225" y2="128" stroke="#facc15" stroke-width="3"/>' +
      '<rect x="225" y="80" width="145" height="95" rx="10" fill="#132242" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="297" y="108" font-size="12" font-weight="800" fill="#38bdf8" text-anchor="middle">METER BASE 200A</text>' +
      '<text x="297" y="128" font-size="10.5" fill="#e2e8f0" text-anchor="middle">Exterior · 48"–66" AFF</text>' +
      '<text x="297" y="148" font-size="10" fill="#94a3b8" text-anchor="middle">4/0 AL o 2/0 CU (310.12)</text>' +
      '<line x1="370" y1="128" x2="418" y2="128" stroke="#facc15" stroke-width="3"/>' +
      '<rect x="418" y="68" width="185" height="122" rx="10" fill="#132242" stroke="#4ade80" stroke-width="2.5"/>' +
      '<text x="510" y="96" font-size="13" font-weight="800" fill="#4ade80" text-anchor="middle">MAIN PANEL 200A</text>' +
      '<text x="510" y="116" font-size="10.5" fill="#fff" text-anchor="middle">First Means of Disconnect</text>' +
      '<text x="510" y="136" font-size="10.5" fill="#fde047" font-weight="700" text-anchor="middle">★ MBJ: Neutro + Tierra UNIDOS</text>' +
      '<text x="510" y="156" font-size="10" fill="#cbd5e1" text-anchor="middle">Clearance: 36"×30" (110.26)</text>' +
      '<text x="510" y="174" font-size="10" fill="#94a3b8" text-anchor="middle">SPD Tipo 1/2 (NEC 230.67)</text>' +
      '<line x1="603" y1="128" x2="646" y2="128" stroke="#fb923c" stroke-width="3"/>' +
      '<rect x="646" y="80" width="140" height="95" rx="10" fill="#1e293b" stroke="#fb923c" stroke-width="2"/>' +
      '<text x="716" y="108" font-size="12" font-weight="800" fill="#fb923c" text-anchor="middle">SUBPANEL 100A</text>' +
      '<text x="716" y="128" font-size="10" fill="#fed7aa" text-anchor="middle">4 Hilos (L1, L2, N, G)</text>' +
      '<text x="716" y="148" font-size="10" fill="#f87171" font-weight="800" text-anchor="middle">N y G SEPARADOS</text>' +
      /* Grounding Electrode System */
      '<line x1="510" y1="190" x2="510" y2="255" stroke="#4ade80" stroke-width="3" stroke-dasharray="6,3"/>' +
      '<rect x="60" y="255" width="700" height="125" rx="12" fill="#052e16" stroke="#4ade80" stroke-width="2"/>' +
      '<text x="410" y="282" font-size="13" font-weight="800" fill="#4ade80" text-anchor="middle">GROUNDING ELECTRODE SYSTEM — NEC ART. 250.50 &amp; TABLE 250.66</text>' +
      '<rect x="90" y="298" width="190" height="64" rx="8" fill="#14532d" stroke="#86efac"/><text x="185" y="324" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">2× GROUND RODS (8 ft)</text><text x="185" y="344" font-size="10" fill="#bbf7d0" text-anchor="middle">Separación ≥ 6 ft · #6 CU</text>' +
      '<rect x="315" y="298" width="190" height="64" rx="8" fill="#14532d" stroke="#86efac"/><text x="410" y="324" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">UFER GROUND (250.52)</text><text x="410" y="344" font-size="10" fill="#bbf7d0" text-anchor="middle">20 ft Rebar #4 en zapata · #4 CU</text>' +
      '<rect x="540" y="298" width="190" height="64" rx="8" fill="#14532d" stroke="#86efac"/><text x="635" y="324" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">WATER &amp; GAS BOND</text><text x="635" y="344" font-size="10" fill="#bbf7d0" text-anchor="middle">Dentro de 5 ft entrada · #4 CU</text>' +
      '</svg>'
  },

  commE001Legend: {
    title: 'Plano CAD E0.01 · Leyenda Oficial NEC/NEMA, Prefijos CSI y Title Block Comercial',
    caption: 'Hoja maestra E0.01 en estándar US National CAD Standard: símbolos eléctricos, prefijos de disciplina, nube de revisión (Delta) y Title Block.',
    svg: '<svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" font-family="Montserrat,Arial,sans-serif">' +
      '<rect width="820" height="460" fill="#ffffff"/>' +
      '<rect x="14" y="14" width="792" height="432" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>' +
      '<rect x="14" y="14" width="792" height="40" fill="#0f172a"/>' +
      '<text x="410" y="40" font-size="15" font-weight="800" fill="#facc15" text-anchor="middle">SHEET E0.01 · ELECTRICAL SYMBOLS, ABBREVIATIONS &amp; TITLE BLOCK (USA)</text>' +
      /* Left: Symbols */
      '<rect x="30" y="70" width="370" height="360" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
      '<rect x="30" y="70" width="370" height="28" fill="#1e293b"/><text x="215" y="89" font-size="11.5" font-weight="800" fill="#fff" text-anchor="middle">SÍMBOLOS COMERCIALES (ANSI / NEC)</text>' +
      '<text x="46" y="122" font-size="11.5" font-weight="700" fill="#0f172a">○=  Duplex Receptacle 20A 120V (18" AFF)</text>' +
      '<text x="46" y="150" font-size="11.5" font-weight="700" fill="#1d4ed8">○= GFI  GFCI Receptacle (NEC 210.8)</text>' +
      '<text x="46" y="178" font-size="11.5" font-weight="700" fill="#ea580c">▲ IG  Isolated Ground (Naranja · Tierra Aislada)</text>' +
      '<text x="46" y="206" font-size="11.5" font-weight="700" fill="#0f172a">○= WP  Weatherproof Exterior (WR + In-Use Cover)</text>' +
      '<text x="46" y="234" font-size="11.5" font-weight="700" fill="#0f172a">[D]  Disconnect Switch NEMA 1 / 3R (Fused/Non-Fused)</text>' +
      '<text x="46" y="262" font-size="11.5" font-weight="700" fill="#15803d">■ EM  Emergency Fixture 277V (NEC Art. 700)</text>' +
      '<text x="46" y="290" font-size="11.5" font-weight="700" fill="#7c3aed">(OS)  Occupancy / Vacancy Sensor (IECC / ASHRAE)</text>' +
      '<text x="46" y="318" font-size="11.5" font-weight="700" fill="#b91c1c">[F]  Fire Alarm Horn/Strobe (NAC · NFPA 72)</text>' +
      '<text x="46" y="346" font-size="11.5" font-weight="700" fill="#0f172a">▽  Data Drop (2× Cat6A a IDF · TIA-568)</text>' +
      '<text x="46" y="376" font-size="11" fill="#475569">Abreviaturas: AFF · VIF · NTS · UNO · MCB · MLO · AIC</text>' +
      '<text x="46" y="400" font-size="11" fill="#475569">Tick Marks en Home Run: Rayita larga = Neutro · Corta = Hot</text>' +
      /* Right Top: Sheet Index + Revision Cloud */
      '<rect x="418" y="70" width="372" height="190" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
      '<rect x="418" y="70" width="372" height="28" fill="#1e293b"/><text x="604" y="89" font-size="11.5" font-weight="800" fill="#fff" text-anchor="middle">ESTRUCTURA CSI / NCS &amp; REVISION CLOUD</text>' +
      '<text x="434" y="120" font-size="11" font-weight="700" fill="#0f172a">E0.xx — Legend, Abbreviations &amp; General Notes</text>' +
      '<text x="434" y="142" font-size="11" font-weight="700" fill="#0f172a">E1.xx — Lighting Plan (277V / 0-10V / EM)</text>' +
      '<text x="434" y="164" font-size="11" font-weight="700" fill="#0f172a">E2.xx — Power Plan (120/208V &amp; 480V)</text>' +
      '<text x="434" y="186" font-size="11" font-weight="700" fill="#0f172a">E5.xx — One-Line &amp; Riser Diagrams</text>' +
      '<text x="434" y="208" font-size="11" font-weight="700" fill="#0f172a">E6.xx — Panel Schedules &amp; Fixture Schedules</text>' +
      '<rect x="434" y="220" width="336" height="28" rx="14" fill="#fef2f2" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,3"/>' +
      '<text x="602" y="238" font-size="10.5" font-weight="800" fill="#dc2626" text-anchor="middle">△ REV 3 (Addendum 2) · Nube de Revisión Oficial</text>' +
      /* Right Bottom: Title Block */
      '<rect x="418" y="276" width="372" height="154" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="436" y="302" font-size="12" font-weight="800" fill="#facc15">TITLE BLOCK — VERIFICACIÓN OBLIGATORIA</text>' +
      '<text x="436" y="326" font-size="11" fill="#e2e8f0">1. Status: ISSUED FOR CONSTRUCTION (IFC)</text>' +
      '<text x="436" y="348" font-size="11" fill="#e2e8f0">2. Scale: 1/8" = 1′-0" (Comercial) | 1/4" = 1′-0" (Cuartos)</text>' +
      '<text x="436" y="370" font-size="11" fill="#4ade80" font-weight="700">3. Last Revision: REV 03 · 12/2026 (Procore Current)</text>' +
      '<text x="436" y="394" font-size="11" fill="#cbd5e1">4. Seal: Licensed PE (Professional Engineer) · USA</text>' +
      '<text x="748" y="416" font-size="22" font-weight="900" fill="#facc15" text-anchor="end">E0.01</text>' +
      '</svg>'
  },

  commE201Power: {
    title: 'Plano CAD E2.01 · Power Plan Comercial (120/208V & 480V · Home Runs & Conduit Callouts)',
    caption: 'Power Plan comercial EE. UU.: Circuitos LP1-1,3,5 (MWBC con tick marks), 3#10 + 1#10G en 3/4" EMT, equipo HVAC 480V 3Ø con Disconnect NEMA 3R y Panel LP1.',
    svg: '<svg viewBox="0 0 820 460" xmlns="http://www.w3.org/2000/svg" font-family="Montserrat,Arial,sans-serif">' +
      '<rect width="820" height="460" fill="#ffffff"/>' +
      '<rect x="14" y="14" width="792" height="432" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>' +
      '<rect x="14" y="14" width="792" height="38" fill="#0f172a"/><text x="410" y="39" font-size="14.5" font-weight="800" fill="#facc15" text-anchor="middle">SHEET E2.01 · COMMERCIAL POWER PLAN (120/208V &amp; 277/480V · NEC)</text>' +
      /* Floor areas */
      '<rect x="34" y="70" width="490" height="356" fill="#fff" stroke="#0f172a" stroke-width="4"/>' +
      '<line x1="290" y1="70" x2="290" y2="426" stroke="#0f172a" stroke-width="3"/>' +
      '<line x1="34" y1="260" x2="524" y2="260" stroke="#0f172a" stroke-width="3"/>' +
      '<text x="162" y="96" font-size="12.5" font-weight="800" fill="#0f172a" text-anchor="middle">OPEN OFFICE (120/208V)</text>' +
      '<text x="407" y="96" font-size="12.5" font-weight="800" fill="#0f172a" text-anchor="middle">ELECTRICAL ROOM</text>' +
      '<text x="162" y="286" font-size="12.5" font-weight="800" fill="#0f172a" text-anchor="middle">BREAKROOM / GFCI</text>' +
      '<text x="407" y="286" font-size="12.5" font-weight="800" fill="#0f172a" text-anchor="middle">MECHANICAL / RTU 480V</text>' +
      /* Office Outlets + MWBC Home Run */
      '<circle cx="76" cy="145" r="9" fill="#fff" stroke="#1d4ed8" stroke-width="2.5"/><text x="76" y="170" font-size="10" font-weight="700" fill="#1d4ed8" text-anchor="middle">LP1-1</text>' +
      '<circle cx="156" cy="145" r="9" fill="#fff" stroke="#dc2626" stroke-width="2.5"/><text x="156" y="170" font-size="10" font-weight="700" fill="#dc2626" text-anchor="middle">LP1-3</text>' +
      '<circle cx="236" cy="145" r="9" fill="#fff" stroke="#2563eb" stroke-width="2.5"/><text x="236" y="170" font-size="10" font-weight="700" fill="#2563eb" text-anchor="middle">LP1-5</text>' +
      '<path d="M 76 145 L 236 145 Q 305 145 348 165" fill="none" stroke="#0f172a" stroke-width="2.2"/>' +
      '<polygon points="348,165 336,158 339,170" fill="#0f172a"/>' +
      /* Tick Marks */
      '<line x1="262" y1="138" x2="262" y2="152" stroke="#0f172a" stroke-width="2"/><line x1="268" y1="138" x2="268" y2="152" stroke="#0f172a" stroke-width="2"/><line x1="274" y1="138" x2="274" y2="152" stroke="#0f172a" stroke-width="2"/><line x1="280" y1="134" x2="280" y2="156" stroke="#1d4ed8" stroke-width="2"/>' +
      '<text x="165" y="206" font-size="10.5" font-weight="800" fill="#0f172a" text-anchor="middle">HR: LP1-1,3,5 (MWBC · Handle-Tie 210.4)</text>' +
      '<text x="165" y="224" font-size="10" fill="#475569" text-anchor="middle">3#12, 1#12N, 1#12G in 3/4" EMT</text>' +
      /* Panel LP1 + Panel HP1 */
      '<rect x="355" y="128" width="136" height="44" rx="6" fill="#0f172a" stroke="#facc15" stroke-width="2"/><text x="423" y="148" font-size="11" font-weight="800" fill="#facc15" text-anchor="middle">PANEL LP1</text><text x="423" y="163" font-size="9.5" fill="#cbd5e1" text-anchor="middle">120/208V · 225A MLO</text>' +
      '<rect x="355" y="192" width="136" height="44" rx="6" fill="#7c2d12" stroke="#fb923c" stroke-width="2"/><text x="423" y="212" font-size="11" font-weight="800" fill="#fde047" text-anchor="middle">PANEL HP1</text><text x="423" y="227" font-size="9.5" fill="#fed7aa" text-anchor="middle">277/480V · 400A MCB</text>' +
      /* Mechanical RTU 480V */
      '<rect x="326" y="314" width="60" height="44" rx="5" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/><text x="356" y="340" font-size="10.5" font-weight="800" fill="#b91c1c" text-anchor="middle">DISC</text>' +
      '<line x1="386" y1="336" x2="424" y2="336" stroke="#b91c1c" stroke-width="3"/>' +
      '<rect x="424" y="308" width="84" height="58" rx="6" fill="#1e293b" stroke="#facc15" stroke-width="2"/><text x="466" y="334" font-size="11" font-weight="800" fill="#facc15" text-anchor="middle">RTU-1</text><text x="466" y="352" font-size="9.5" fill="#e2e8f0" text-anchor="middle">480V 3Ø · 60A</text>' +
      '<text x="408" y="392" font-size="10" font-weight="800" fill="#b91c1c" text-anchor="middle">HP1-2,4,6 · 3#6, 1#10G, 1" EMT</text>' +
      '<text x="408" y="408" font-size="9.5" fill="#475569" text-anchor="middle">NEMA 3R Fused Disconnect + GFCI Service Outlet</text>' +
      /* Right Side Key Notes */
      '<rect x="542" y="70" width="248" height="356" fill="#0f172a" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="666" y="98" font-size="12" font-weight="800" fill="#facc15" text-anchor="middle">KEYED NOTES (E2.01)</text>' +
      '<text x="556" y="128" font-size="10.5" fill="#e2e8f0">1. Colores 120/208V:</text>' +
      '<text x="568" y="146" font-size="10.5" fill="#93c5fd" font-weight="700">Black (A) · Red (B) · Blue (C)</text>' +
      '<text x="568" y="164" font-size="10.5" fill="#cbd5e1">White (N) · Green (G)</text>' +
      '<text x="556" y="196" font-size="10.5" fill="#e2e8f0">2. Colores 277/480V:</text>' +
      '<text x="568" y="214" font-size="10.5" fill="#fdba74" font-weight="700">Brown (A) · Orange (B) · Yellow (C)</text>' +
      '<text x="568" y="232" font-size="10.5" fill="#cbd5e1">Gray (N) · Green (G)</text>' +
      '<text x="556" y="264" font-size="10.5" fill="#fde047" font-weight="700">3. Regla MWBC (NEC 210.4):</text>' +
      '<text x="568" y="282" font-size="10" fill="#cbd5e1">Circuitos con neutro compartido</text>' +
      '<text x="568" y="298" font-size="10" fill="#cbd5e1">exigen breaker multipolar o</text>' +
      '<text x="568" y="314" font-size="10" fill="#cbd5e1">Handle-Tie certificado.</text>' +
      '<text x="556" y="346" font-size="10.5" fill="#4ade80" font-weight="700">4. HVAC Service Outlet:</text>' +
      '<text x="568" y="364" font-size="10" fill="#cbd5e1">NEC 210.63 exige toma 120V</text>' +
      '<text x="568" y="380" font-size="10" fill="#cbd5e1">GFCI a ≤25 ft de todo RTU.</text>' +
      '<text x="774" y="414" font-size="20" font-weight="900" fill="#facc15" text-anchor="end">E2.01</text>' +
      '</svg>'
  },

  commE501OneLine: {
    title: 'Plano CAD E5.01 & E6.01 · One-Line Riser Diagram y Panel Schedule Comercial EE. UU.',
    caption: 'Diagrama unifilar 480Y/277V → Transformador 75 kVA 480Δ-208Y/120V → Panel LP1 (225A, 22 kAIC) con colores de fase y balanceo A/B/C.',
    svg: '<svg viewBox="0 0 820 420" xmlns="http://www.w3.org/2000/svg" font-family="Montserrat,Arial,sans-serif">' +
      '<rect width="820" height="420" fill="#0f172a"/>' +
      '<rect x="14" y="14" width="792" height="392" fill="none" stroke="#facc15" stroke-width="2"/>' +
      '<text x="410" y="44" font-size="15" font-weight="800" fill="#facc15" text-anchor="middle">SHEET E5.01 · COMMERCIAL ONE-LINE DIAGRAM (480Y/277V → 208Y/120V)</text>' +
      '<rect x="34" y="76" width="150" height="90" rx="10" fill="#1e293b" stroke="#facc15" stroke-width="2"/><text x="109" y="106" font-size="12" font-weight="800" fill="#facc15" text-anchor="middle">MSB · 1200A</text><text x="109" y="126" font-size="10.5" fill="#fff" text-anchor="middle">480Y/277V · 3Ø 4W</text><text x="109" y="146" font-size="10" fill="#fca5a5" font-weight="700" text-anchor="middle">65 kAIC Rating</text>' +
      '<line x1="184" y1="121" x2="245" y2="121" stroke="#fb923c" stroke-width="3"/>' +
      '<text x="214" y="112" font-size="9.5" fill="#fdba74" text-anchor="middle">125A 3P</text>' +
      '<rect x="245" y="76" width="165" height="90" rx="10" fill="#132242" stroke="#38bdf8" stroke-width="2"/><text x="327" y="104" font-size="12" font-weight="800" fill="#38bdf8" text-anchor="middle">XFMR T1 · 75 kVA</text><text x="327" y="124" font-size="10.5" fill="#fff" text-anchor="middle">480V Δ → 208Y/120V</text><text x="327" y="144" font-size="9.5" fill="#86efac" text-anchor="middle">Separately Derived (250.30)</text>' +
      '<line x1="410" y1="121" x2="476" y2="121" stroke="#38bdf8" stroke-width="3"/>' +
      '<text x="443" y="112" font-size="9.5" fill="#7dd3fc" text-anchor="middle">4#4/0 CU</text>' +
      '<rect x="476" y="76" width="165" height="90" rx="10" fill="#14532d" stroke="#4ade80" stroke-width="2"/><text x="558" y="104" font-size="12" font-weight="800" fill="#4ade80" text-anchor="middle">PANEL LP1 · 225A</text><text x="558" y="124" font-size="10.5" fill="#fff" text-anchor="middle">208Y/120V · MCB</text><text x="558" y="144" font-size="10" fill="#bbf7d0" text-anchor="middle">22 kAIC · 42 Spaces</text>' +
      '<rect x="665" y="76" width="122" height="90" rx="10" fill="#1e293b" stroke="#c084fc" stroke-width="2"/><text x="726" y="104" font-size="11.5" font-weight="800" fill="#d8b4fe" text-anchor="middle">PANEL HL1</text><text x="726" y="124" font-size="10" fill="#fff" text-anchor="middle">277V Lighting</text><text x="726" y="144" font-size="9.5" fill="#cbd5e1" text-anchor="middle">0-10V + EM</text>' +
      /* Panel Schedule Summary Table */
      '<rect x="34" y="196" width="752" height="186" rx="10" fill="#132242" stroke="#334155" stroke-width="1.5"/>' +
      '<text x="410" y="222" font-size="12.5" font-weight="800" fill="#facc15" text-anchor="middle">E6.01 · PANEL SCHEDULE LP1 (208Y/120V · 3Ø 4W · 225A MCB · 22 kAIC)</text>' +
      '<text x="54" y="250" font-size="11" font-weight="800" fill="#93c5fd">CKT #1 (Fase A · Black): Receptacles North — 20A 1P — 1,800 VA — #12 CU, 3/4" EMT</text>' +
      '<text x="54" y="276" font-size="11" font-weight="800" fill="#fca5a5">CKT #3 (Fase B · Red):   Receptacles South — 20A 1P — 1,800 VA — #12 CU, 3/4" EMT</text>' +
      '<text x="54" y="302" font-size="11" font-weight="800" fill="#60a5fa">CKT #5 (Fase C · Blue):  IDF Rack / Network — 20A 1P — 1,600 VA — #12 CU (IG Orange)</text>' +
      '<text x="54" y="330" font-size="11" font-weight="800" fill="#fde047">CKT #2,4,6 (3-Pole):     Kitchen Hood Fan — 30A 3P — 7,200 VA — 3#10, 1#10G, 3/4" EMT</text>' +
      '<text x="54" y="362" font-size="10.5" fill="#4ade80" font-weight="700">Balanceo: Fase A = 4.2 kVA · Fase B = 4.2 kVA · Fase C = 4.0 kVA (Desbalance &lt;5% ✅ · Regla 80% OK)</text>' +
      '</svg>'
  },

  indNema480Ladder: {
    title: 'Plano CAD Industrial 480V NEMA · NFPA 79 / UL 508A (PowerFlex VFD + PLC MicroLogix 1100)',
    caption: 'Esquema industrial vectorial EE. UU.: 480V 3Ø Main + MSP → PowerFlex VFD, CPT 480/120V AC, Fuente 24V DC, Ladder Rungs 101–104 con E-Stop NC, OL1 y PLC MicroLogix I:0/x · O:0/x.',
    svg: '<svg viewBox="0 0 820 490" xmlns="http://www.w3.org/2000/svg" font-family="Montserrat,Arial,sans-serif">' +
      '<rect width="820" height="490" fill="#ffffff"/>' +
      '<rect x="14" y="14" width="792" height="462" fill="#f8fafc" stroke="#0f172a" stroke-width="3"/>' +
      '<rect x="14" y="14" width="792" height="38" fill="#0f172a"/><text x="410" y="39" font-size="14" font-weight="800" fill="#facc15" text-anchor="middle">INDUSTRIAL CONTROL SCHEMATIC · 480V 3Ø NEMA / NFPA 79 / UL 508A</text>' +
      /* Top Half: 480V Power + VFD */
      '<rect x="30" y="66" width="760" height="145" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
      '<text x="44" y="88" font-size="11.5" font-weight="800" fill="#b91c1c">SECCIÓN A · FUERZA 480V 3Ø (L1 BROWN · L2 ORANGE · L3 YELLOW)</text>' +
      '<line x1="44" y1="112" x2="770" y2="112" stroke="#78350f" stroke-width="2.5"/>' +
      '<line x1="44" y1="126" x2="770" y2="126" stroke="#ea580c" stroke-width="2.5"/>' +
      '<line x1="44" y1="140" x2="770" y2="140" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<rect x="64" y="102" width="118" height="48" rx="6" fill="#0f172a"/><text x="123" y="124" font-size="10.5" font-weight="800" fill="#facc15" text-anchor="middle">30A 3P MCB</text><text x="123" y="140" font-size="9.5" fill="#cbd5e1" text-anchor="middle">25 kAIC Main</text>' +
      '<rect x="220" y="102" width="110" height="48" rx="6" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/><text x="275" y="124" font-size="10.5" font-weight="800" fill="#b91c1c" text-anchor="middle">MSP-01</text><text x="275" y="140" font-size="9.5" fill="#7f1d1d" text-anchor="middle">Motor Prot.</text>' +
      '<rect x="370" y="96" width="188" height="64" rx="8" fill="#132242" stroke="#38bdf8" stroke-width="2"/><text x="464" y="120" font-size="11.5" font-weight="800" fill="#38bdf8" text-anchor="middle">Allen-Bradley PowerFlex</text><text x="464" y="138" font-size="9.5" fill="#e2e8f0" text-anchor="middle">480V IN (R/S/T) → U/V/W Motor</text><text x="464" y="152" font-size="9" fill="#fde047" text-anchor="middle">P036=2 (2-Wire) · P038=4 (0-10V)</text>' +
      '<circle cx="670" cy="126" r="28" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/><text x="670" y="124" font-size="12" font-weight="900" fill="#15803d" text-anchor="middle">M1</text><text x="670" y="138" font-size="9" font-weight="700" fill="#14532d" text-anchor="middle">480V 3Ø</text>' +
      '<text x="410" y="196" font-size="10" font-weight="700" fill="#475569" text-anchor="middle">CPT 1000VA (480V → 120V AC Control) + Fuente 24V DC (24V+ / 0V COM para PLC MicroLogix 1100)</text>' +
      /* Bottom Half: NEMA Ladder Diagram */
      '<rect x="30" y="224" width="760" height="236" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>' +
      '<text x="44" y="246" font-size="11.5" font-weight="800" fill="#0f172a">SECCIÓN B · LADDER DIAGRAM NEMA (120V AC · NUMERACIÓN POR RUNG)</text>' +
      /* Rails L1 and L2 */
      '<line x1="90" y1="262" x2="90" y2="444" stroke="#dc2626" stroke-width="3"/><text x="90" y="258" font-size="11" font-weight="800" fill="#dc2626" text-anchor="middle">L1 (120V)</text>' +
      '<line x1="710" y1="262" x2="710" y2="444" stroke="#2563eb" stroke-width="3"/><text x="710" y="258" font-size="11" font-weight="800" fill="#2563eb" text-anchor="middle">L2 (NEUT)</text>' +
      /* Rung 101: E-Stop NC -> Stop NC -> Start NO -> CR1 Coil */
      '<text x="58" y="300" font-size="11" font-weight="800" fill="#0f172a">101</text>' +
      '<line x1="90" y1="296" x2="155" y2="296" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="155" y="284" width="72" height="24" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/><text x="191" y="300" font-size="9.5" font-weight="800" fill="#b91c1c" text-anchor="middle">E-STOP NC</text>' +
      '<line x1="227" y1="296" x2="265" y2="296" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="265" y="284" width="66" height="24" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="1.5"/><text x="298" y="300" font-size="9.5" font-weight="800" fill="#92400e" text-anchor="middle">STOP NC</text>' +
      '<line x1="331" y1="296" x2="375" y2="296" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="375" y="284" width="72" height="24" rx="4" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/><text x="411" y="300" font-size="9.5" font-weight="800" fill="#166534" text-anchor="middle">START NO</text>' +
      '<line x1="447" y1="296" x2="515" y2="296" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="515" y="284" width="64" height="24" rx="4" fill="#e0f2fe" stroke="#0369a1" stroke-width="1.5"/><text x="547" y="300" font-size="9.5" font-weight="800" fill="#0369a1" text-anchor="middle">OL1 NC</text>' +
      '<line x1="579" y1="296" x2="624" y2="296" stroke="#0f172a" stroke-width="2"/>' +
      '<circle cx="648" cy="296" r="18" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/><text x="648" y="300" font-size="10" font-weight="900" fill="#0f172a" text-anchor="middle">CR1</text>' +
      '<line x1="666" y1="296" x2="710" y2="296" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="750" y="300" font-size="9.5" font-weight="700" fill="#475569" text-anchor="middle">(102,103)</text>' +
      /* Rung 102: Seal-in CR1 NO */
      '<text x="58" y="346" font-size="11" font-weight="800" fill="#0f172a">102</text>' +
      '<path d="M 353 296 L 353 342 L 375 342" fill="none" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="375" y="330" width="72" height="24" rx="4" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.5"/><text x="411" y="346" font-size="9.5" font-weight="800" fill="#0f172a" text-anchor="middle">CR1 NO</text>' +
      '<path d="M 447 342 L 470 342 L 470 296" fill="none" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="575" y="346" font-size="10" fill="#475569">← Sello eléctrico (3-Wire Seal-In)</text>' +
      /* Rung 103: PLC MicroLogix I:0/0 & O:0/0 -> VFD RUN */
      '<text x="58" y="400" font-size="11" font-weight="800" fill="#0f172a">103</text>' +
      '<line x1="90" y1="396" x2="180" y2="396" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="180" y="380" width="175" height="32" rx="6" fill="#132242" stroke="#38bdf8" stroke-width="2"/><text x="267" y="400" font-size="10" font-weight="800" fill="#38bdf8" text-anchor="middle">PLC MicroLogix O:0/0</text>' +
      '<line x1="355" y1="396" x2="470" y2="396" stroke="#0f172a" stroke-width="2"/>' +
      '<rect x="470" y="380" width="180" height="32" rx="6" fill="#14532d" stroke="#4ade80" stroke-width="2"/><text x="560" y="400" font-size="10" font-weight="800" fill="#4ade80" text-anchor="middle">VFD Term 02 (START/RUN)</text>' +
      '<line x1="650" y1="396" x2="710" y2="396" stroke="#0f172a" stroke-width="2"/>' +
      '<text x="410" y="446" font-size="10" font-weight="700" fill="#0f172a" text-anchor="middle">Referencia cruzada NEMA: los números (102,103) a la derecha de CR1 indican en qué peldaños están sus contactos auxiliares.</text>' +
      '</svg>'
  },

  commFA1Telecom: {
    title: 'Plano CAD FA-001 & T1.01 · Fire Alarm Riser (NFPA 72) y Telecom MDF/IDF (TIA-568)',
    caption: 'Diagrama vectorial de sistemas especiales EE. UU.: FACP con lazo SLC (humo/pull), lazo NAC (Horn/Strobes + EOL) y distribución de datos MDF → IDF por fibra OS2/OM4 y Cat6A en J-Hooks.',
    svg: '<svg viewBox="0 0 820 390" xmlns="http://www.w3.org/2000/svg" font-family="Montserrat,Arial,sans-serif">' +
      '<rect width="820" height="390" fill="#0f172a"/>' +
      '<rect x="14" y="14" width="792" height="362" fill="none" stroke="#ef4444" stroke-width="2"/>' +
      '<text x="410" y="44" font-size="14.5" font-weight="800" fill="#facc15" text-anchor="middle">FA-001 FIRE ALARM RISER (NFPA 72) &amp; T1.01 TELECOM (TIA-568 / 942)</text>' +
      /* Fire Alarm Box */
      '<rect x="34" y="70" width="365" height="284" rx="10" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>' +
      '<text x="216" y="96" font-size="12.5" font-weight="800" fill="#fca5a5" text-anchor="middle">FIRE ALARM · NFPA 72 (FPLR / FPLP Rojo)</text>' +
      '<rect x="136" y="112" width="160" height="54" rx="8" fill="#7f1d1d" stroke="#f87171" stroke-width="2"/><text x="216" y="136" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">FACP (Panel)</text><text x="216" y="154" font-size="9.5" fill="#fecaca" text-anchor="middle">120V Dedicado + Baterías 24h</text>' +
      '<line x1="170" y1="166" x2="115" y2="215" stroke="#facc15" stroke-width="2.5"/>' +
      '<line x1="260" y1="166" x2="315" y2="215" stroke="#ef4444" stroke-width="2.5"/>' +
      '<rect x="52" y="215" width="142" height="118" rx="8" fill="#0f172a" stroke="#facc15"/><text x="123" y="238" font-size="11" font-weight="800" fill="#facc15" text-anchor="middle">SLC LOOP</text><text x="123" y="258" font-size="9.5" fill="#e2e8f0" text-anchor="middle">Detectores Humo</text><text x="123" y="276" font-size="9.5" fill="#e2e8f0" text-anchor="middle">Pull Stations (48")</text><text x="123" y="294" font-size="9.5" fill="#e2e8f0" text-anchor="middle">Duct Detectors</text><text x="123" y="316" font-size="9" fill="#94a3b8" text-anchor="middle">16/2 FPLP Shielded</text>' +
      '<rect x="220" y="215" width="162" height="118" rx="8" fill="#0f172a" stroke="#f87171"/><text x="301" y="238" font-size="11" font-weight="800" fill="#fca5a5" text-anchor="middle">NAC CIRCUIT</text><text x="301" y="258" font-size="9.5" fill="#e2e8f0" text-anchor="middle">Horn / Strobes (80"–96")</text><text x="301" y="276" font-size="9.5" fill="#e2e8f0" text-anchor="middle">24V DC Supervisado</text><text x="301" y="296" font-size="9.5" fill="#4ade80" font-weight="700" text-anchor="middle">EOL Resistor al final</text><text x="301" y="316" font-size="9" fill="#94a3b8" text-anchor="middle">14/2 FPLR · Cero T-Taps</text>' +
      /* Telecom Box */
      '<rect x="421" y="70" width="365" height="284" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>' +
      '<text x="603" y="96" font-size="12.5" font-weight="800" fill="#7dd3fc" text-anchor="middle">TELECOM / LOW VOLTAGE · TIA-568</text>' +
      '<rect x="520" y="112" width="166" height="54" rx="8" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2"/><text x="603" y="136" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">MDF (Principal)</text><text x="603" y="154" font-size="9.5" fill="#bae6fd" text-anchor="middle">Entrada ISP + TMGB Tierra</text>' +
      '<line x1="603" y1="166" x2="603" y2="210" stroke="#facc15" stroke-width="3"/><text x="666" y="192" font-size="9.5" fill="#fde047" font-weight="700">Fibra OS2 / OM4</text>' +
      '<rect x="455" y="210" width="296" height="58" rx="8" fill="#132242" stroke="#38bdf8"/><text x="603" y="234" font-size="11.5" font-weight="800" fill="#38bdf8" text-anchor="middle">IDF (Cuarto por Piso · Rack 19")</text><text x="603" y="254" font-size="9.5" fill="#cbd5e1" text-anchor="middle">Patch Panels + Switch PoE + TGB #6 CU</text>' +
      '<text x="603" y="294" font-size="10.5" fill="#e2e8f0" text-anchor="middle">Cableado Horizontal: Cat6A máx. 295 ft (90 m)</text>' +
      '<text x="603" y="316" font-size="10.5" fill="#4ade80" font-weight="700" text-anchor="middle">Soportes: J-Hooks cada 4–5 ft o Cable Tray</text>' +
      '<text x="603" y="338" font-size="10" fill="#94a3b8" text-anchor="middle">Separación paralela ≥ 12" de balastros/potencia</text>' +
      '</svg>'
  }
};
