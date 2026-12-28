/* LLAMADA CON LINA (28-12-2026): manos libres. Se toca el telefono una vez y se conversa: ella espera a que termines, piensa, contesta y vuelve a escuchar.
   Una sola pieza para Mis cursos y para adentro de los cursos. Usa el mismo oido, cerebro y voz del chat. El microfono solo vive mientras dura la llamada. */
(function () {
  if (window.EAE_LLAMADA) return;
  var LINA = 'https://lina-ia.eae-aprendiz.workers.dev', API = 'https://academia-eae-api.eae-aprendiz.workers.dev', C = null;
  var CALLA = 1100, MAXIMO = 15 * 60e3, OCIO = 75e3;
  function tok() { try { return (JSON.parse(localStorage.getItem('eaeBridge2_session') || 'null') || {}).token || ''; } catch (e) { return ''; } }
  function css() {
    if (document.getElementById('eaeLlCss')) return; var s = document.createElement('style'); s.id = 'eaeLlCss';
    s.textContent = '#eaeLl{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:12px;box-sizing:border-box;padding:max(28px,env(safe-area-inset-top)) 20px max(28px,env(safe-area-inset-bottom));background:radial-gradient(120% 70% at 50% 30%,#1d3f86,#0f172a 72%);color:#fff;font-family:Montserrat,system-ui,sans-serif;text-align:center;-webkit-user-select:none;user-select:none}' +
      '#eaeLl *{box-sizing:border-box}#eaeLl h2{font:400 34px/1.1 Anton,sans-serif;margin:0;color:#fff}#eaeLl .t{font-size:16px;font-weight:600;color:#cbd5e1;margin:6px 0 0;font-variant-numeric:tabular-nums}' +
      '#eaeLl .f{position:relative;width:min(58vw,232px);aspect-ratio:1;border:0;padding:0;background:none;border-radius:50%;cursor:pointer;flex:none}#eaeLl .i{position:absolute;inset:0;border-radius:50%;border:5px solid #facc15;background:#fde68a;overflow:hidden}#eaeLl .i img{position:absolute;left:0;top:0;width:100%;height:auto;display:block}#eaeLl .i .bo{opacity:0}' +
      '#eaeLl .f:before{content:"";position:absolute;inset:0;border-radius:50%;background:#facc15;opacity:.28;transform:scale(calc(1 + var(--v,0)*.45));transition:transform .09s linear}#eaeLl[data-e=oye] .f:before{background:#4ade80}#eaeLl[data-e=piensa] .f:before{animation:eaeLlp 1.1s ease-in-out infinite}@keyframes eaeLlp{50%{transform:scale(1.13)}}' +
      '#eaeLl .e{font-size:20px;font-weight:800;margin:0}#eaeLl .s{min-height:78px;max-width:34ch;margin:8px auto 0;font-size:17px;line-height:1.45;color:#e2e8f0;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4}' +
      '#eaeLl .b{display:flex;gap:min(56px,12vw);justify-content:center}#eaeLl .b div{display:grid;gap:8px;justify-items:center;font-size:18px;font-weight:700;color:#f1f5f9}#eaeLl .b button{width:100px;height:100px;border-radius:50%;border:0;display:grid;place-items:center;background:#334155;cursor:pointer}#eaeLl .b button[aria-pressed=true]{background:#f8fafc}#eaeLl .b button[aria-pressed=true] svg{stroke:#0f172a}#eaeLl .b .c{background:#dc2626}#eaeLl .b .c svg{width:62px;height:62px}#eaeLl .b svg{width:46px;height:46px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#eaeLl button:focus-visible{outline:3px solid #facc15;outline-offset:4px}' +
      '@media (max-height:620px){#eaeLl .f{width:132px}#eaeLl .s{min-height:50px;-webkit-line-clamp:2}#eaeLl .b button{width:76px;height:76px}}@media (prefers-reduced-motion:reduce){#eaeLl .f:before{animation:none!important;transition:none}}';
    document.head.appendChild(s);
  }
  function wav(P, tasa) {
    var n = 0, i, o = 0; P.forEach(function (c) { n += c.length; }); var a = new Float32Array(n); P.forEach(function (c) { a.set(c, o); o += c.length; });
    var k = tasa / 16000, m = Math.max(1, Math.floor(n / k)), b = new ArrayBuffer(44 + m * 2), d = new DataView(b), w = function (p, t) { for (var j = 0; j < t.length; j++) d.setUint8(p + j, t.charCodeAt(j)); };
    w(0, 'RIFF'); d.setUint32(4, 36 + m * 2, true); w(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, 1, true); d.setUint32(24, 16000, true); d.setUint32(28, 32000, true); d.setUint16(32, 2, true); d.setUint16(34, 16, true); w(36, 'data'); d.setUint32(40, m * 2, true);
    for (i = 0; i < m; i++) { var x = i * k, j = Math.floor(x), f = x - j, v = Math.max(-1, Math.min(1, (a[j] || 0) * (1 - f) + (a[j + 1] || 0) * f)); d.setInt16(44 + i * 2, v * 32767, true); }
    return new Blob([b], { type: 'audio/wav' });
  }
  function est(c, e, t) { if (C !== c) return; c.e = e; c.el.dataset.e = e; c.el.querySelector('.e').textContent = t || { conecta: 'Llamando…', oye: 'Te escucho', piensa: 'Un momento…', habla: 'Lina', mudo: 'Micrófono apagado' }[e]; if (e !== 'habla' && e !== 'oye') c.el.style.setProperty('--v', 0); }
  function sub(c, t) { if (C === c) c.el.querySelector('.s').textContent = t || ''; }
  function oye(c) { if (C !== c) return; c.pcm = []; c.previo = []; c.hablo = 0; c.t0 = Date.now(); est(c, c.mudo ? 'mudo' : 'oye'); }
  /* cada pedacito de sonido: decide si la persona esta hablando y cuando termino */
  function trozo(c, d) {
    if (C !== c || c.e !== 'oye' || c.mudo) return; var q = 0, i, t = Date.now(); for (i = 0; i < d.length; i += 2) q += d[i] * d[i]; var r = Math.sqrt(q / (d.length / 2)), ms = d.length / c.ac.sampleRate * 1000;
    if (c.piso == null) c.piso = Math.min(r, .02); else if (r < c.piso) c.piso = c.piso * .7 + r * .3; else c.piso += (r - c.piso) * (c.hablo ? .002 : .02);
    var voz = r > Math.max(.012, c.piso * 2.6 + .004); c.el.style.setProperty('--v', Math.min(1, r * 9).toFixed(2));
    if (!c.hablo) { c.previo.push(new Float32Array(d)); while (c.previo.length * ms > 450) c.previo.shift(); if (voz) { c.seg = (c.seg || 0) + ms; if (c.seg > 130) { c.hablo = t; c.ult = t; c.pcm = c.previo.slice(); } } else c.seg = 0; if (!c.hablo && t - c.t0 > OCIO) return cuelga('Colgué porque no te escuchaba. Llámame cuando quieras.'); return; }
    c.pcm.push(new Float32Array(d)); if (voz) c.ult = t; if (t - c.ult > CALLA || t - c.hablo > 45e3) manda(c);
  }
  async function manda(c) {
    var b = wav(c.pcm, c.ac.sampleRate); c.pcm = []; c.seg = 0; est(c, 'piensa'); var vuelta = ++c.v;
    try {
      var r = await fetch(API + '/api/lina/stt', { method: 'POST', headers: { 'Content-Type': 'audio/wav', Authorization: 'Bearer ' + tok() }, body: b, signal: c.corta.signal }), j = await r.json().catch(function () { return {}; });
      if (C !== c || c.v !== vuelta) return; if (r.status === 401) return cuelga('Tu sesión venció. Entra otra vez para llamar a Lina.'); if (r.status === 429) return cuelga(j.error || 'Por hoy ya usamos toda la voz. Escríbeme en el chat.');
      var q = String(j.text || '').trim(); if (q.replace(/[^a-záéíóúñ0-9]/gi, '').length < 2) return oye(c);
      if (/^(ya\s+)?(adi[oó]s|cuelga|colgar|chao|bye|hasta luego)[\s.!,]*(lina)?[\s.!]*$/i.test(q)) return cuelga('');
      sub(c, '“' + q + '”'); await piensa(c, q, vuelta);
    } catch (e) { if (C === c && c.v === vuelta && (!e || e.name !== 'AbortError')) { sub(c, 'Se cortó la conexión. Dímelo otra vez.'); oye(c); } }
  }
  async function piensa(c, q, vuelta) {
    var cola = habla(c, vuelta), txt = '', pend = '', fin = null, r = await fetch(LINA + '/cerebro-stream', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok() }, signal: c.corta.signal, body: JSON.stringify({ q: q, curso: c.o.curso || 'hub', loc: c.o.loc || 'Llamada', prev: c.prev || '', ctx: [], hist: c.hist.slice(-8), modoVoz: true, modo: 'voz', stream: true }) });
    var saca = function (todo) { for (;;) { var m = /^([\s\S]*?[.!?…]+["”’)]*)(?:\s+|$)/.exec(pend); if (m && m[1].trim().length >= (cola.n ? 25 : 12)) { cola.di(m[1].trim()); pend = pend.slice(m[0].length); continue; } if (pend.length > 150) { var i = pend.lastIndexOf(',', 140); if (i < 40) i = pend.lastIndexOf(' ', 130); cola.di(pend.slice(0, i + 1).trim()); pend = pend.slice(i + 1).trimStart(); continue; } break; } if (todo && pend.trim()) { cola.di(pend.trim()); pend = ''; } };
    if (r.ok && /event-stream/.test(r.headers.get('content-type') || '') && r.body) {
      var R = r.body.getReader(), D = new TextDecoder(), buf = '', ev = '';
      for (;;) { var k = await R.read(); if (C !== c || c.v !== vuelta) { try { R.cancel(); } catch (e) {} return; } if (k.done) break; buf += D.decode(k.value, { stream: true }); var L = buf.split('\n'); buf = L.pop() || '';
        for (var i = 0; i < L.length; i++) { var l = L[i].replace(/\r$/, ''); if (!l.indexOf('event:')) { ev = l.slice(6).trim(); continue; } if (l.indexOf('data:')) continue; var d = null; try { d = JSON.parse(l.slice(5)); } catch (e) { continue; } if (ev === 'delta' && d && typeof d.t === 'string') { txt += d.t; pend += d.t; saca(); } else if (ev === 'done') fin = d; } }
    } else fin = await r.json().catch(function () { return {}; });
    if (C !== c || c.v !== vuelta) return;
    if (fin && fin.ok && !txt && fin.text) { txt = String(fin.text); pend = txt; }
    if (!txt) { var m = fin && fin.code === 'unauthorized' ? 'Tu sesión venció. Entra otra vez.' : fin && fin.code === 'limite' ? fin.error : fin && fin.code === 'sin_contenido' ? 'Eso todavía no lo tengo, cariño. Ya se lo anoté a Jesús. ¿Qué más quieres saber?' : 'No te pude contestar ahora, cariño. Pregúntame otra vez.'; txt = m; pend = m; }
    saca(true); c.prev = q; c.hist.push({ role: 'user', content: q.slice(0, 400) }, { role: 'assistant', content: txt.slice(0, 420) }); await cola.fin(); if (C === c && c.v === vuelta) oye(c);
  }
  /* voz: las frases se piden de una vez y suenan en orden, por el mismo canal de audio que ya abrio el toque */
  function habla(c, vuelta) {
    var cad = Promise.resolve(), o = { n: 0, di: function (t) { t = t.replace(/https?:\/\/\S+/g, '').replace(/[*_#`]/g, '').replace(/\[[^\]]{1,14}\]/g, '').replace(/\s+/g, ' ').trim(); if (t.length < 2) return; o.n++;
      var p = fetch(LINA + '/voz/mp3', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok() }, body: JSON.stringify({ t: t }), signal: c.corta.signal }).then(function (r) { return r.ok && /audio/.test(r.headers.get('content-type') || '') ? r.arrayBuffer() : null; }).then(function (b) { return b && new Promise(function (s) { c.ac.decodeAudioData(b, s, function () { s(null); }); }); }).catch(function () { return null; });
      cad = cad.then(function () { return p; }).then(function (b) { if (C !== c || c.v !== vuelta) return; est(c, 'habla'); sub(c, t); return b ? suena(c, b, vuelta) : new Promise(function (s) { setTimeout(s, Math.min(6000, 900 + t.length * 45)); }); }); }, fin: function () { return cad; } }; return o;
  }
  function suena(c, b, vuelta) { return new Promise(function (s) { var x = c.ac.createBufferSource(), an = c.ac.createAnalyser(), u = new Uint8Array(256), ya = 0, f = function () { if (ya) return; ya = 1; clearInterval(iv); clearTimeout(tp); boca(c, ''); s(); }; an.fftSize = 256; x.buffer = b; x.connect(an); an.connect(c.ac.destination); x.onended = f; c.son = x; var tp = setTimeout(f, b.duration * 1000 + 1500), iv = setInterval(function () { if (C !== c || c.v !== vuelta) { try { x.stop(); } catch (e) {} return f(); } an.getByteTimeDomainData(u); var m = 0; for (var i = 0; i < 256; i++) m = Math.max(m, Math.abs(u[i] - 128)); c.el.style.setProperty('--v', (m / 128).toFixed(2)); boca(c, m > 34 ? 'a' : m > 9 ? 'm' : ''); }, 80); x.start(); }); }
  function boca(c, b) { c.el.querySelectorAll('.bo').forEach(function (e) { e.style.opacity = e.dataset.b === b ? 1 : 0; }); }
  function calla(c) { if (C !== c || c.e !== 'habla' && c.e !== 'piensa') return; c.v++; c.corta.abort(); c.corta = new AbortController(); try { c.son && c.son.stop(); } catch (e) {} sub(c, ''); oye(c); }
  function cuelga(aviso) {
    var c = C; if (!c) return; C = null; c.v++; clearInterval(c.rel); try { c.corta.abort(); } catch (e) {} try { c.son && c.son.stop(); } catch (e) {} try { c.proc && (c.proc.onaudioprocess = null, c.proc.disconnect()); } catch (e) {} try { c.st && c.st.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {} try { c.ac.close(); } catch (e) {} try { c.luz && c.luz.release(); } catch (e) {} try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    document.removeEventListener('visibilitychange', c.oculto); document.documentElement.style.overflow = c.ov; if (aviso) { c.el.dataset.e = 'fin'; c.el.querySelector('.e').textContent = 'Llamada terminada'; c.el.querySelector('.s').textContent = aviso; c.el.querySelector('.b').innerHTML = '<div><button type="button" class="c" aria-label="Cerrar"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>Cerrar</div>'; c.el.querySelector('.c').onclick = function () { c.el.remove(); }; } else c.el.remove(); if (c.foco && c.foco.focus) c.foco.focus();
  }
  async function abrir(o) {
    if (C) return; css(); var AC = window.AudioContext || window.webkitAudioContext, el = document.createElement('div'); el.id = 'eaeLl'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Llamada con Lina');
    el.innerHTML = '<div><h2>Lina</h2><p class="t">00:00</p></div><button type="button" class="f" aria-label="Interrumpir a Lina"><span class="i"><img src="fotos/lina2_b_base.webp" alt=""><img class="bo" data-b="m" src="fotos/lina2_b_m.webp" alt=""><img class="bo" data-b="a" src="fotos/lina2_b_a.webp" alt=""></span></button><div><p class="e" aria-live="polite"></p><p class="s"></p></div><div class="b"><div><button type="button" class="m" aria-pressed="false" aria-label="Apagar mi micrófono"><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M4 4l16 16"/></svg></button>Silenciar</div><div><button type="button" class="c" aria-label="Colgar"><svg viewBox="2 4 20 20"><path d="M3 14.500c5-5 13-5 18 0l-2.500 3-3.800-1.600v-2.700a12 12 0 0 0-5.400 0v2.700L5.500 17.500z" fill="#fff"/></svg></button>Colgar</div></div>';
    document.querySelectorAll('#eaeLl').forEach(function (e) { e.remove(); }); (document.querySelector('dialog[open]') || document.body).appendChild(el);
    var c = C = { el: el, o: o || {}, e: '', v: 0, hist: [], corta: new AbortController(), foco: document.activeElement, ov: document.documentElement.style.overflow, mudo: false, ini: Date.now() }; document.documentElement.style.overflow = 'hidden'; est(c, 'conecta');
    el.querySelector('.c').onclick = function () { cuelga(''); }; el.querySelector('.f').onclick = function () { calla(c); }; el.querySelector('.m').onclick = function () { c.mudo = !c.mudo; this.setAttribute('aria-pressed', c.mudo ? 'true' : 'false'); if (c.e === 'oye' || c.e === 'mudo') oye(c); };
    c.oculto = function () { if (document.hidden) cuelga('La llamada se cortó al salir de la pantalla.'); }; document.addEventListener('visibilitychange', c.oculto); el.querySelector('.c').focus({ preventScroll: true });
    if (!tok()) return cuelga('Entra a tu cuenta para llamar a Lina.'); if (!AC || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return cuelga('Este navegador no deja usar el micrófono. Abre la academia en Safari o Chrome.');
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch (e) {} c.ac = new AC(); try { c.ac.resume(); } catch (e) {}
    try { c.st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); } catch (e) { return C === c && cuelga('Para llamarme, permite el micrófono cuando el teléfono te lo pregunte.'); }
    if (C !== c) { c.st.getTracks().forEach(function (t) { t.stop(); }); return; }
    try { await c.ac.resume(); } catch (e) {} var src = c.ac.createMediaStreamSource(c.st), g = c.ac.createGain(); g.gain.value = 0; c.proc = c.ac.createScriptProcessor(2048, 1, 1); c.proc.onaudioprocess = function (e) { trozo(c, e.inputBuffer.getChannelData(0)); }; src.connect(c.proc); c.proc.connect(g); g.connect(c.ac.destination);
    try { if (navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { if (C === c) c.luz = l; else l.release(); }).catch(function () {}); } catch (e) {}
    c.ini = Date.now(); c.rel = setInterval(function () { var s = Math.floor((Date.now() - c.ini) / 1000); el.querySelector('.t').textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); if (s * 1000 > MAXIMO) cuelga('Ya llevamos 15 minutos. Llámame otra vez cuando quieras.'); }, 500);
    var v = ++c.v, h = habla(c, v); h.di('Dime, cariño, te escucho.'); await h.fin(); if (C === c && c.v === v) { sub(c, 'Habla normal. Si quieres interrumpirme, toca mi foto.'); oye(c); }
  }
  window.EAE_LLAMADA = { abrir: abrir, colgar: function () { cuelga(''); }, estado: function () { return C && C.e; } };
})();
