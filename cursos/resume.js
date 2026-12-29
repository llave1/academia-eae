/* Mi resume: el alumno toca opciones en español y sale una hoja en ingles, en PDF con letra que se puede copiar.
   Todo se guarda solo en este telefono (una copia por correo). Lo de la academia sale de su avance real. */
window.eaeResume = function (d) {
  var KEY = 'eaeResume1:' + String(d.correo || 'x').toLowerCase();
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var PU = [['Electrical Helper', 'Ayudante de electricista'], ['Electrician Apprentice', 'Aprendiz de electricista'], ['Conduit Installer Helper', 'Ayudante de tubería (conduit)'], ['Low Voltage Helper', 'Ayudante de low voltage']];
  /* trabajos de antes: cada uno con tareas ya traducidas; el alumno marca solo las que si hizo */
  var TR = {
    elec: ['Electrical Helper', 'Ayudante de electricista', [['Installed EMT conduit, boxes and supports', 'Instalé tubo EMT, boxes y soportes'], ['Pulled wire and made up boxes', 'Jalé wire y armé boxes'], ['Installed receptacles, switches and light fixtures', 'Instalé receptacles, switches y luces'], ['Staged materials and kept the work area clean', 'Preparé material y mantuve limpia el área'], ['Worked from ladders and lifts', 'Trabajé en escaleras y lifts'], ['Followed lockout/tagout under supervision', 'Seguí el lockout/tagout con supervisión']]],
    cons: ['Construction Laborer', 'Construcción en general', [['Loaded, moved and organized materials', 'Cargué, moví y organicé material'], ['Used hand and power tools safely', 'Usé herramientas de mano y eléctricas'], ['Assisted electricians, plumbers and carpenters', 'Ayudé a electricistas, plomeros y carpinteros'], ['Performed demolition and site cleanup', 'Hice demolición y limpieza'], ['Measured, cut and prepared materials', 'Medí, corté y preparé material'], ['Worked in heat, cold and at heights', 'Trabajé con calor, frío y en altura']]],
    dry: ['Drywall / Framing Worker', 'Drywall o framing', [['Framed walls with metal or wood studs', 'Armé paredes con studs de metal o madera'], ['Hung and finished drywall', 'Colgué y terminé drywall'], ['Read basic layouts and measurements', 'Leí medidas y trazos básicos'], ['Used screw guns, saws and lasers', 'Usé screw guns, sierras y láser']]],
    paint: ['Painter', 'Pintura', [['Prepared and painted interior and exterior surfaces', 'Preparé y pinté por dentro y por fuera'], ['Worked from ladders and scaffolds', 'Trabajé en escaleras y andamios'], ['Protected finished areas and cleaned up daily', 'Protegí lo terminado y limpié cada día']]],
    land: ['Landscaping Worker', 'Jardinería', [['Operated mowers, trimmers and power equipment', 'Manejé podadoras y máquinas'], ['Dug trenches and installed irrigation lines', 'Hice zanjas e instalé riego'], ['Worked outdoors in all weather', 'Trabajé afuera con todo clima']]],
    ware: ['Warehouse Worker', 'Bodega (warehouse)', [['Loaded and unloaded trucks', 'Cargué y descargué camiones'], ['Picked, packed and counted inventory', 'Preparé pedidos y conté inventario'], ['Operated a pallet jack or forklift', 'Manejé pallet jack o forklift'], ['Met daily production goals', 'Cumplí la meta de cada día']]],
    food: ['Restaurant Worker', 'Restaurante o cocina', [['Worked in a fast-paced team', 'Trabajé en equipo y con prisa'], ['Followed safety and cleaning procedures', 'Seguí reglas de seguridad y limpieza'], ['Prepared orders accurately and on time', 'Preparé pedidos bien y a tiempo'], ['Trained new employees', 'Entrené empleados nuevos']]],
    clean: ['Cleaning Worker', 'Limpieza', [['Cleaned homes, offices or job sites', 'Limpié casas, oficinas u obras'], ['Handled chemicals safely', 'Usé químicos con cuidado'], ['Managed a daily schedule without supervision', 'Cumplí mi horario sin supervisión']]],
    drive: ['Delivery Driver', 'Chofer o entregas', [['Delivered materials on time and safely', 'Entregué a tiempo y con cuidado'], ['Loaded and secured cargo', 'Cargué y aseguré la carga'], ['Kept a clean driving record', 'Mantuve limpio mi récord de manejo']]]
  };
  var HA = [['EMT bending: 90s, offsets and saddles', 'Doblar EMT: 90, offsets y saddles'], ['Conduit and box installation', 'Instalar conduit y boxes'], ['Pulling and terminating wire', 'Jalar y conectar wire'], ['Receptacles and switches', 'Receptacles y switches'], ['Light fixtures', 'Luces'], ['Reading a tape measure in fractions', 'Leer la cinta en fracciones'], ['Using a multimeter', 'Usar el multímetro'], ['Reading electrical drawings', 'Leer planos eléctricos'], ['Strut, trapeze and pipe supports', 'Strut, trapeze y soportes'], ['Lockout/tagout awareness', 'Conozco el lockout/tagout']];
  var HE = [['Hand bender', 'Bender'], ['Channellocks', 'Channellocks'], ['Lineman pliers', 'Alicate (lineman)'], ['Wire strippers', 'Wire strippers'], ['Impact driver and drill', 'Impact y drill'], ['Portable band saw', 'Portable band saw'], ['Knockout set', 'Knockout'], ['Hammer drill', 'Hammer drill'], ['Laser level', 'Laser level'], ['Fish tape', 'Fish tape']];
  var CE = [['OSHA 10 card', 'Tarjeta OSHA 10'], ['OSHA 30 card', 'Tarjeta OSHA 30'], ['First Aid / CPR', 'Primeros auxilios / CPR'], ['Lift operator training', 'Entrenamiento de lift'], ['Forklift training', 'Entrenamiento de forklift'], ['Valid driver license', 'Licencia de manejar vigente']];
  var DI = [['Own basic hand tools', 'Tengo mi herramienta básica'], ['Reliable transportation', 'Tengo cómo llegar al trabajo'], ['Available for overtime and weekends', 'Puedo trabajar overtime y fines de semana'], ['Willing to travel', 'Puedo viajar']];
  var IN = [['', 'Elige'], ['Basic English', 'Básico: entiendo órdenes sencillas'], ['Conversational English', 'Me defiendo: converso en la obra'], ['Fluent English', 'Lo hablo bien']];
  var CU = { elec: ['Basic Electricity', 8], emt: ['EMT Conduit Bending', 5], planos: ['Residential Blueprint Reading', 7] };
  var V = { n: d.nombre || '', t: '', c: '', m: d.correo || '', p: 'Electrical Helper', j: [], ha: [], he: [], ce: [], di: [], i: '' };
  try { var g = JSON.parse(localStorage.getItem(KEY) || 'null'); if (g) for (var k in V) if (g[k] !== undefined) V[k] = g[k]; } catch (e) {}
  var guarda = function () { try { localStorage.setItem(KEY, JSON.stringify(V)); } catch (e) {} };

  function academia() {
    return ['elec', 'emt', 'planos'].map(function (k) { var h = ((d.hechos || {})[k] || []).filter(Boolean).length, f = (d.fin || {})[k]; return f ? CU[k][0] + ' (final exam passed)' : h ? CU[k][0] + ' (in progress: ' + Math.min(h, CU[k][1]) + ' of ' + CU[k][1] + ' modules completed)' : ''; }).filter(Boolean);
  }
  /* la hoja: lista de renglones [tipo, texto]. La usan la vista previa y el PDF, para que digan lo mismo */
  function hoja() {
    var L = [], A = academia(), J = V.j.filter(function (j) { return j.k && TR[j.k]; }), el = J.some(function (j) { return j.k === 'elec'; });
    L.push(['n', V.n.trim() || 'Your Name']); L.push(['p', V.p]); L.push(['d', [V.t, V.c, V.m].map(function (x) { return x.trim(); }).filter(Boolean).join('  |  ')]);
    var s = (el ? 'Electrical helper with hands-on jobsite experience' : J.length ? 'Hard-working ' + ({ cons: 'construction', dry: 'construction', paint: 'construction' }[J[0].k] ? 'construction ' : '') + 'worker starting an electrical career' : 'Entry-level candidate starting an electrical career') + (A.length ? ', training in electrical work with an online academy' : '') + '.' + (V.ha.length ? ' Skills include ' + V.ha.slice(0, 3).map(function (x) { x = x.split(':')[0]; return /^EMT/.test(x) ? x : x.charAt(0).toLowerCase() + x.slice(1); }).join(', ') + '.' : '') + (/Conv|Flu/.test(V.i) ? ' Bilingual: Spanish and English.' : '');
    L.push(['h', 'SUMMARY']); L.push(['t', s]);
    if (V.ha.length) { L.push(['h', 'SKILLS']); V.ha.forEach(function (x) { L.push(['b', x]); }); }
    if (V.he.length) { L.push(['h', 'TOOLS']); L.push(['t', V.he.join(', ')]); }
    if (J.length) { L.push(['h', 'WORK EXPERIENCE']); J.forEach(function (j) { L.push(['j', TR[j.k][0] + (j.e.trim() ? ', ' + j.e.trim() : ''), [j.a, j.b].filter(Boolean).join(' - ')]); if (j.l.trim()) L.push(['s', j.l.trim()]); j.x.forEach(function (x) { L.push(['b', x]); }); }); }
    if (A.length) { L.push(['h', 'TRAINING']); L.push(['j', 'El Aprendiz Eléctrico, online electrical training academy', '']); A.forEach(function (x) { L.push(['b', x]); }); }
    if (V.ce.length) { L.push(['h', 'CARDS AND LICENSES']); V.ce.forEach(function (x) { L.push(['b', x]); }); }
    L.push(['h', 'LANGUAGES']); L.push(['t', 'Spanish (native)' + (V.i ? ', ' + V.i : '')]);
    if (V.di.length) { L.push(['h', 'AVAILABILITY']); V.di.forEach(function (x) { L.push(['b', x]); }); }
    return L;
  }

  /* PDF carta escrito a mano: Helvetica, texto de verdad (las empresas lo pueden leer con su computadora) */
  var X = document.createElement('canvas').getContext('2d');
  function ancho(t, z, b) { X.font = (b ? '700 ' : '400 ') + '100px Helvetica, Arial, sans-serif'; return X.measureText(t).width * z / 100; }
  function parte(t, z, b, w) { var R = [], l = ''; t.split(/\s+/).forEach(function (p) { var q = l ? l + ' ' + p : p; if (l && ancho(q, z, b) > w) { R.push(l); l = p; } else l = q; }); if (l) R.push(l); return R; }
  function pdf() {
    var P = [], s = '', y = 0, IZ = 54, W = 504, nueva = function () { if (s) P.push(s); s = ''; y = 738; };
    var tx = function (t, x, z, b, c) { s += 'BT /F' + (b ? 2 : 1) + ' ' + z + ' Tf ' + (c || '0.12 0.16 0.24') + ' rg ' + x.toFixed(1) + ' ' + y.toFixed(1) + ' Td (' + Array.from(t).map(function (c) { var n = c.charCodeAt(0); return c === '\u2019' ? "'" : /[()\\]/.test(c) ? '\\' + c : n < 32 || n > 255 ? '?' : n > 126 ? '\\' + n.toString(8) : c; }).join('') + ') Tj ET\n'; };
    var cabe = function (h) { if (y - h < 48) nueva(); };
    nueva();
    hoja().forEach(function (r) {
      var k = r[0], t = r[1];
      if (k === 'n') { var z = 26; while (ancho(t, z, 1) > W && z > 14) z--; tx(t, IZ, z, 1, '0.06 0.09 0.16'); y -= 21; }
      else if (k === 'p') { tx(t, IZ, 13, 1, '0.12 0.23 0.54'); y -= 17; }
      else if (k === 'd') { parte(t, 10.5, 0, W).forEach(function (l) { tx(l, IZ, 10.5); y -= 14; }); }
      else if (k === 'h') { cabe(52); y -= 13; tx(t, IZ, 11.5, 1, '0.06 0.09 0.16'); y -= 5; s += '0.98 0.8 0.08 RG 1.6 w ' + IZ + ' ' + y + ' m ' + (IZ + W) + ' ' + y + ' l S\n'; y -= 15; }
      else if (k === 'j') { cabe(34); var f = r[2] || ''; parte(t, 11, 1, W - (f ? 96 : 0)).forEach(function (l, i) { tx(l, IZ, 11, 1); if (!i && f) tx(f, IZ + W - ancho(f, 10.5, 0), 10.5); y -= 14.5; }); }
      else if (k === 's') { tx(t, IZ, 10.5, 0, '0.33 0.38 0.46'); y -= 14.5; }
      else { var b = k === 'b'; parte(t, 10.5, 0, W - (b ? 14 : 0)).forEach(function (l, i) { cabe(14); if (b && !i) tx('\u00b7', IZ + 3, 14, 1); tx(l, IZ + (b ? 14 : 0), 10.5); y -= 14.5; }); }
    });
    P.push(s);
    var O = ['', '<< /Type /Catalog /Pages 2 0 R >>', '', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'], H = [];
    P.forEach(function (c) { O.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + (O.length + 1) + ' 0 R >>'); H.push(O.length - 1 + ' 0 R'); O.push('<< /Length ' + c.length + ' >>\nstream\n' + c + 'endstream'); });
    O[2] = '<< /Type /Pages /Kids [' + H.join(' ') + '] /Count ' + P.length + ' >>';
    var o = '%PDF-1.4\n', I = []; for (var i = 1; i < O.length; i++) { I.push(o.length); o += i + ' 0 obj\n' + O[i] + '\nendobj\n'; }
    var x = o.length; o += 'xref\n0 ' + O.length + '\n0000000000 65535 f \n' + I.map(function (n) { return ('000000000' + n).slice(-10) + ' 00000 n \n'; }).join('') + 'trailer\n<< /Size ' + O.length + ' /Root 1 0 R >>\nstartxref\n' + x + '\n%%EOF';
    return new Blob([o], { type: 'application/pdf' });
  }

  /* pantalla */
  var o = document.createElement('div'); o.className = 'rs cat'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Mi resume en inglés');
  var AN = (new Date()).getFullYear(), anos = function (v, fin) { var r = '<option value="">' + (fin ? 'Hasta' : 'Desde') + '</option>' + (fin ? '<option value="Present"' + (v === 'Present' ? ' selected' : '') + '>Hoy sigo</option>' : ''); for (var a = AN; a > AN - 40; a--) r += '<option' + (String(a) === String(v) ? ' selected' : '') + '>' + a + '</option>'; return r; };
  var chips = function (L, k, i) { var S = i === undefined ? V[k] : V.j[i].x; return '<div class="rs-ch">' + L.map(function (x) { return '<button type="button" data-ch="' + k + '"' + (i === undefined ? '' : ' data-i="' + i + '"') + ' data-x="' + esc(x[0]) + '" aria-pressed="' + (S.indexOf(x[0]) >= 0) + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>'; };
  var campo = function (k, t, tipo, ph, au) { return '<label>' + t + '<input data-k="' + k + '" type="' + tipo + '" autocomplete="' + au + '" maxlength="70" placeholder="' + ph + '" value="' + esc(V[k]) + '"></label>'; };
  var sel = function (k, L) { return '<select data-k="' + k + '">' + L.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (V[k] === x[0] ? ' selected' : '') + '>' + esc(x[1]) + '</option>'; }).join('') + '</select>'; };
  function trabajo(j, i) {
    return '<div class="rs-j"><div class="rs-jh"><b>Trabajo ' + (i + 1) + '</b><button type="button" data-q="' + i + '">Quitar</button></div><label>¿De qué era?<select data-j="k" data-i="' + i + '"><option value="">Elige</option>' + Object.keys(TR).map(function (k) { return '<option value="' + k + '"' + (j.k === k ? ' selected' : '') + '>' + TR[k][1] + '</option>'; }).join('') + '</select></label><label>Nombre de la empresa<input data-j="e" data-i="' + i + '" maxlength="60" value="' + esc(j.e) + '"></label><label>Ciudad y estado o país<input data-j="l" data-i="' + i + '" maxlength="50" placeholder="Charlotte, NC" value="' + esc(j.l) + '"></label><div class="rs-2"><label>Desde<select data-j="a" data-i="' + i + '">' + anos(j.a) + '</select></label><label>Hasta<select data-j="b" data-i="' + i + '">' + anos(j.b, 1) + '</select></label></div>' + (j.k ? '<p class="rs-p">Marca solo lo que sí hiciste</p>' + chips(TR[j.k][2], 'x', i) : '') + '</div>';
  }
  function pinta() {
    var A = academia(), y = o.scrollTop;
    o.innerHTML = '<header class="rs-top"><button type="button" class="rs-x">‹ Volver</button><b>Mi resume</b></header><div class="rs-in"><h1 class="hub-title">Tu resume en inglés</h1><p class="cx-s">Llena esto en español y te sale en inglés, listo para mandar. Pon solo lo que es verdad: en la entrevista te van a preguntar.</p>' +
      '<section><h2>1. Tus datos</h2>' + campo('n', 'Nombre completo', 'text', 'Nombre y apellido', 'name') + campo('t', 'Teléfono', 'tel', '704 555 0100', 'tel') + campo('c', 'Ciudad y estado', 'text', 'Charlotte, NC', 'off') + campo('m', 'Correo', 'email', 'tucorreo@gmail.com', 'email') + '</section>' +
      '<section><h2>2. ¿Qué trabajo buscas?</h2>' + '<label>Puesto' + sel('p', PU) + '</label></section>' +
      '<section><h2>3. Trabajos que has tenido</h2><p class="rs-p">También cuentan los que no eran de electricidad. Empieza por el último.</p>' + V.j.map(trabajo).join('') + (V.j.length < 4 ? '<button type="button" class="rs-mas">+ Agregar un trabajo</button>' : '') + '</section>' +
      '<section><h2>4. Lo que sabes hacer</h2><p class="rs-p">Marca solo lo que puedes hacer en la obra.</p>' + chips(HA, 'ha') + '</section>' +
      '<section><h2>5. Herramientas que sabes usar</h2>' + chips(HE, 'he') + '</section>' +
      '<section><h2>6. Tarjetas y licencias</h2><p class="rs-p">Solo si ya la tienes en la mano.</p>' + chips(CE, 'ce') + (A.length ? '<p class="rs-ok">De la academia se agrega solo: ' + esc(A.join('; ')) + '.</p>' : '') + '</section>' +
      '<section><h2>7. Inglés y disponibilidad</h2><label>Tu inglés' + sel('i', IN) + '</label>' + chips(DI, 'di') + '</section>' +
      '<section><h2>Así queda</h2><div class="rs-hoja" lang="en"></div><p class="rs-p">No lleva foto, edad, estado civil ni estatus migratorio. En Estados Unidos eso no va en el resume.</p></section>' +
      '<p class="rs-p">Tus datos se guardan solo en este teléfono.</p></div><div class="rs-pie"><button type="button" class="rs-pdf">Guardar o mandar PDF</button><p class="rs-e" role="status"></p></div>';
    vista(); o.scrollTop = y;
  }
  function vista() {
    var h = o.querySelector('.rs-hoja'); if (!h) return; var T = { n: 'h3', p: 'h4', h: 'h5', j: 'h6' };
    h.innerHTML = hoja().map(function (r) { var t = T[r[0]] || 'p'; return '<' + t + ' class="r' + r[0] + '">' + esc(r[1]) + (r[2] ? '<span>' + esc(r[2]) + '</span>' : '') + '</' + t + '>'; }).join('');
  }
  function cierra() { o.remove(); document.documentElement.style.overflow = ''; document.removeEventListener('keydown', tecla); if (ANTES && ANTES.focus) ANTES.focus(); }
  function tecla(e) { if (e.key === 'Escape') cierra(); }
  o.addEventListener('input', function (e) { var t = e.target, k = t.getAttribute('data-k'), j = t.getAttribute('data-j'); if (k) V[k] = t.value; else if (j) { var J = V.j[+t.getAttribute('data-i')]; J[j] = t.value; if (j === 'k') { J.x = []; guarda(); pinta(); return; } } guarda(); vista(); });
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('rs-x')) return cierra();
    if (b.hasAttribute('data-ch')) { var i = b.getAttribute('data-i'), S = i === null ? V[b.getAttribute('data-ch')] : V.j[+i].x, x = b.getAttribute('data-x'), p = S.indexOf(x); if (p < 0) S.push(x); else S.splice(p, 1); b.setAttribute('aria-pressed', p < 0); guarda(); vista(); return; }
    if (b.classList.contains('rs-mas')) { V.j.push({ k: '', e: '', l: '', a: '', b: '', x: [] }); guarda(); pinta(); return; }
    if (b.hasAttribute('data-q')) { V.j.splice(+b.getAttribute('data-q'), 1); guarda(); pinta(); return; }
    if (b.classList.contains('rs-pdf')) {
      var st = o.querySelector('.rs-e'), falta = V.n.trim().split(/\s+/).length < 2 ? 'Pon tu nombre y apellido.' : !V.t.trim() ? 'Pon tu teléfono para que te llamen.' : ''; if (falta) { st.textContent = falta; o.querySelector('[data-k="' + (/apellido/.test(falta) ? 'n' : 't') + '"]').focus(); return; }
      var B = pdf(), nf = V.n.trim().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^A-Za-z]+/g, '_') + '_Resume.pdf', F = new File([B], nf, { type: 'application/pdf' }); st.textContent = '';
      if (navigator.canShare && navigator.canShare({ files: [F] })) navigator.share({ files: [F] }).catch(function () {});
      else { var a = document.createElement('a'); a.href = URL.createObjectURL(B); a.download = nf; a.click(); st.textContent = 'Listo. El PDF quedó en tus descargas.'; }
    }
  });
  var ANTES = document.activeElement; window.eaeResume.pdf = pdf; window.eaeResume.cierra = cierra;
  document.addEventListener('keydown', tecla); document.documentElement.style.overflow = 'hidden'; pinta(); document.body.appendChild(o); o.querySelector('.rs-x').focus();
};
