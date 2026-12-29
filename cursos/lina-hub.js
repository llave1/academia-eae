/* Lina IA en el Hub y Cursos 2–6 · El Aprendiz Eléctrico Academy
   Misma interfaz moderna (#0f172a navy + #facc15 gold), voz Salomé en vivo y micrófono iOS Safari blindado. */
(function () {
  'use strict';
  if (window.__EAE_LINA_HUB_LOADED) return;
  window.__EAE_LINA_HUB_LOADED = true;

  var LINA_BASE = 'https://lina-ia.eae-aprendiz.workers.dev';
  var API_BASE = 'https://academia-eae-api.eae-aprendiz.workers.dev';
  var SK = 'eaeBridge2_session';
  var IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  var S = {
    open: false,
    busy: false,
    listening: false,
    talking: false,
    conv: false,
    voiceOn: (function () { try { return localStorage.getItem('eaeLinaVoz') === '1'; } catch (e) { return false; } })(), /* escribes: contesta escrito; le hablas: te habla. El boton la deja siempre con voz */
    stream: null,
    ac: null,
    vad: null,
    audio: null,
    player: null,
    playerOk: false,
    streamAbort: null,
    voiceAbort: null,
    seqTok: 0,
    prevQ: '',
    hist: [], guardado: 0,
    greeted: false
  };

  function getTok() {
    try {
      var s = JSON.parse(localStorage.getItem(SK) || 'null');
      return (s && s.token) ? s.token : '';
    } catch (e) { return ''; }
  }

  function getCtx() {
    var c = window.EAE_LINA_CTX || {};
    var h = (location.hash || '').replace(/^#/, '').toLowerCase();
    var curso = c.curso || (h === 'planos-residenciales' ? 'curso-2'
      : (h === 'planos' || h === 'planos-industriales') ? 'curso-3'
      : h === 'datacenters' ? 'curso-4'
      : h === 'foreman' ? 'curso-5'
      : h === 'licencia-usa' ? 'curso-6' : 'hub');
    return {
      curso: curso,
      loc: c.loc || (curso === 'hub' ? 'Mis cursos' : curso),
      pageTitle: c.pageTitle || '',
      pageText: c.pageText || ''
    };
  }

  function injectStyles() {
    if (document.getElementById('eaeLinaHubCss')) return;
    var st = document.createElement('style');
    st.id = 'eaeLinaHubCss';
    st.textContent = [
      '.elh-hd:has(#elhEnd:not([hidden])) .elh-st{display:none}',
      '#eaeLinaFab{position:fixed;right:14px;bottom:84px;z-index:99980;display:flex;align-items:center;gap:8px;padding:7px 13px 7px 7px;border-radius:999px;background:#0f172a;color:#facc15;border:2px solid #facc15;box-shadow:0 8px 24px rgba(15,23,42,.38);cursor:pointer;font:700 14px/1 system-ui,-apple-system,sans-serif}',
      '#eaeLinaFab img{width:34px;height:34px;border-radius:50%;object-fit:cover;border:2px solid #facc15}',
      '#eaeLinaFab:active{transform:scale(.96)}',
      "#eaeLinaBox{--b:#fff;--t:#0f172a;--m:#475569;--l:#e2e8f0;--c:#f1f5f9;position:fixed;inset:0;z-index:99990;background:rgba(15,23,42,.6);display:flex;align-items:flex-end;justify-content:center}",
      "[data-theme=dark] #eaeLinaBox{--b:#0f172a;--t:#f1f5f9;--m:#b6c2d4;--l:#2c3d5e;--c:#1b2742}",
      "#eaeLinaBox[hidden]{display:none!important}",
      ".elh-card{width:100%;max-width:560px;height:100%;height:100dvh;background:var(--b);color:var(--t);display:flex;flex-direction:column;overflow:hidden;font-family:Montserrat,system-ui,sans-serif}",
      "@media(min-width:640px){#eaeLinaBox{align-items:center;padding:16px}.elh-card{border-radius:22px;height:min(86vh,760px)}}",
      ".elh-hd{display:flex;align-items:center;gap:10px;padding:10px 12px;padding-top:max(10px,env(safe-area-inset-top));border-bottom:1px solid var(--l)}",
      ".elh-hd img{width:48px;height:48px;border-radius:50%;object-fit:cover;object-position:50% 18%;background:#facc15;border:2px solid #facc15;flex:none}",
      ".elh-hd-t{flex:1;min-width:0}.elh-hd-t b{display:block;font-size:18px;font-weight:800;line-height:1.2}",
      ".elh-st{display:inline-flex;align-items:center;gap:7px;font-size:14px;font-weight:600;color:var(--m)}.elh-st::before{content:'';width:9px;height:9px;border-radius:50%;background:#16a34a}#eaeLinaBox.busy .elh-st::before{background:#facc15}#eaeLinaBox.listening .elh-st::before{background:#dc2626}",
      ".elh-wave{display:none;align-items:center;gap:2px;height:12px}.elh-wave i{display:block;width:3px;height:6px;background:#facc15;border-radius:2px;animation:elhW .7s ease-in-out infinite}.elh-wave i:nth-child(2){animation-delay:.15s}.elh-wave i:nth-child(3){animation-delay:.3s}#eaeLinaBox.listening .elh-wave,#eaeLinaBox.talking .elh-wave{display:inline-flex}@keyframes elhW{0%,100%{height:4px}50%{height:12px}}",
      ".elh-card button{font-family:inherit;cursor:pointer}.elh-btn{width:46px;height:46px;flex:none;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:var(--c);color:var(--t)}.elh-btn svg,.elh-mic svg,.elh-sugs svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#elhClose{background:#facc15;color:#0f172a}#elhTel{background:#15803d;color:#fff}",
      ".elh-end{width:auto;padding:0 14px;border-radius:23px;background:#dc2626;color:#fff;font-weight:700;font-size:14px}.elh-btn[hidden]{display:none}",
      ".elh-msgs{flex:1;min-width:0;overflow-x:hidden;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px;-webkit-overflow-scrolling:touch}",
      ".elh-ini{margin:auto 0 0;text-align:center;padding:20px 0 14px}.elh-ini img{width:104px;height:104px;border-radius:50%;object-fit:cover;object-position:50% 12%;background:#facc15}.elh-ini h2{margin:14px 0 2px;font:800 28px/1.2 Montserrat,system-ui,sans-serif;color:var(--t)}.elh-ini p{margin:0;font-size:18px;color:var(--m)}.elh-ini .elh-ia{max-width:32ch;margin:8px auto 0;font-size:14px;line-height:1.4}.elh-m.ai{overflow-wrap:anywhere}.elh-rep{display:block;min-height:44px;margin:4px 0 -8px;padding:0;border:0;background:none;color:var(--m);font-size:14px;font-weight:600;text-decoration:underline}",
      ".elh-sugs{display:grid;gap:9px;margin:0 0 auto}.elh-sugs button{display:flex;align-items:center;gap:14px;min-height:66px;padding:10px 18px;text-align:left;background:var(--b);color:var(--t);border:1px solid var(--l);border-radius:20px}.elh-sugs svg{flex:none;color:#b45309}[data-theme=dark] .elh-sugs svg{color:#facc15}.elh-sugs b{display:block;font-size:15.5px;line-height:1.3}.elh-sugs small{display:block;margin-top:2px;font-size:14px;color:var(--m)}",
      ".elh-m{max-width:88%;padding:12px 15px;border-radius:18px;font-size:16.5px;line-height:1.55;white-space:pre-wrap;word-break:break-word}.elh-m.ai{align-self:flex-start;background:var(--c);color:var(--t);border-bottom-left-radius:6px}.elh-m.me{align-self:flex-end;background:#facc15;color:#0f172a;font-weight:600;border-bottom-right-radius:6px}.elh-m small{display:block;margin-top:6px;font-size:13px;color:var(--m)}",
      ".elh-ft{display:flex;align-items:center;gap:8px;margin:8px 12px calc(10px + env(safe-area-inset-bottom));padding:7px 7px 7px 20px;background:var(--c);border:1px solid #94a3b8;border-radius:40px}.elh-ft:focus-within{border-color:#facc15}",
      ".elh-inp{flex:1;min-width:0;height:52px;padding:0;border:0;background:none;color:var(--t);font:500 17px Montserrat,system-ui,sans-serif;outline:none}.elh-inp::placeholder{color:var(--m);opacity:1}",
      ".elh-mic,.elh-send{width:56px;height:56px;flex:none;display:grid;place-items:center;padding:0;border:0;border-radius:50%;background:#facc15;color:#0f172a}.elh-send svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}.elh-mic.rec{background:#dc2626;color:#fff;box-shadow:0 0 0 7px rgba(220,38,38,.22)}.elh-ft .elh-send{display:none}.elh-ft.tx .elh-send{display:grid}.elh-ft.tx .elh-mic{display:none}",
      "#eaeLinaBox button:focus-visible{outline:3px solid #2563eb;outline-offset:2px}@media (prefers-reduced-motion:reduce){.elh-wave i{animation:none}}"
    ].join('');
    document.head.appendChild(st);
  }

  var IC = {
    mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/></svg>',
    para: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="currentColor"/></svg>',
    voz: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>',
    muda: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>'
  };
  function ui() {
    var box = document.getElementById('eaeLinaBox');
    if (!box) return;
    box.classList.toggle('listening', !!S.listening);
    box.classList.toggle('talking', !!S.talking);
    box.classList.toggle('busy', !!S.busy);
    var st = document.getElementById('elhSt');
    if (st) st.textContent = S.talking ? 'Hablando…' : S.listening ? 'Escuchando…' : S.busy ? 'Pensando…' : 'Lista';
    var end = document.getElementById('elhEnd');
    if (end) end.hidden = !(S.conv || S.listening || S.talking);
    var mic = document.getElementById('elhMic');
    if (mic) {
      mic.classList.toggle('rec', !!S.listening);
      var mi = S.listening ? 'para' : 'mic'; if (mic.dataset.i !== mi) { mic.dataset.i = mi; mic.innerHTML = IC[mi]; }
    }
    var vz = document.getElementById('elhVoz');
    if (vz) { vz.innerHTML = S.voiceOn ? IC.voz : IC.muda; vz.setAttribute('aria-label', S.voiceOn ? 'Quitar la voz' : 'Poner la voz'); }
  }

  function addMsg(who, text, src) {
    var msgs = document.getElementById('elhMsgs');
    if (!msgs) return null;
    msgs.querySelectorAll('.elh-ini,.elh-sugs').forEach(function (e) { e.remove(); });
    var d = document.createElement('div');
    d.className = 'elh-m ' + who;
    d.textContent = text;
    if (src) {
      var sm = document.createElement('small');
      sm.textContent = '📘 ' + src;
      d.appendChild(sm);
    }
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
    return d;
  }

  /* avisa a la oficina que una respuesta esta mal */
  function botonRep(q, a, f, loc) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'elh-rep'; b.textContent = '¿Está mal? Avísale a Jesús';
    b.onclick = function () { b.disabled = true; fetch(LINA_BASE + '/reporte', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getTok() }, body: JSON.stringify({ q: q, a: a, fuente: f || '', loc: loc || '' }) }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw 0; b.textContent = 'Gracias. Jesús la va a revisar.'; }).catch(function () { b.disabled = false; b.textContent = 'No se pudo enviar. Toca otra vez.'; }); };
    return b;
  }

  var SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  function getPlayer() {
    if (!S.player) { S.player = new Audio(); S.player.preload = 'auto'; }
    return S.player;
  }
  function unlockPlayer() {
    if (S.playerOk) return;
    try {
      var a = getPlayer();
      if (S.talking && !a.paused) return;
      a.muted = false; a.src = SILENT_WAV;
      var p = a.play();
      if (p && p.then) p.then(function () { S.playerOk = true; }).catch(function () {});
      else S.playerOk = true;
    } catch (e) {}
  }
  ['touchend', 'click', 'keydown'].forEach(function (ev) {
    document.addEventListener(ev, function () { if (!S.playerOk) unlockPlayer(); }, { capture: true, passive: true });
  });

  function stopVoice() {
    S.seqTok++;
    S.talking = false;
    try { if (S.voiceAbort) { S.voiceAbort.abort(); S.voiceAbort = null; } } catch (e) {}
    try {
      if (S.audio) {
        S.audio._stop = 1;
        S.audio.onended = S.audio.onerror = S.audio.onplay = null;
        S.audio.pause();
        try { S.audio.currentTime = 0; } catch (e2) {}
        S.audio.src = '';
        S.audio = null;
      }
    } catch (e) {}
    try {
      if (S.player) {
        S.player._stop = 1;
        S.player.onended = S.player.onerror = S.player.onplay = null;
        S.player.pause();
        try { S.player.currentTime = 0; } catch (e2) {}
        S.player.src = '';
      }
    } catch (e) {}
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
    ui();
  }

  function killAllOnHide() {
    try { if (S.streamAbort) { S.streamAbort.abort(); S.streamAbort = null; } } catch (e) {}
    try { stopVoice(); } catch (e) {}
    try { if (S.vad) stopMic(true); } catch (e) {}
    try { releaseStream(); } catch (e) {}
    try { resetMic(null, true); } catch (e) {}
  }

  async function fetchSentenceAudio(sentence, tok, signal) {
    try {
      var r = await fetch(LINA_BASE + '/voz/mp3', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ t: sentence }),
        signal: signal
      });
      var ct = (r.headers.get('content-type') || '').toLowerCase();
      if (r.ok && ct.indexOf('audio/') === 0) {
        var blob = await r.blob();
        if (blob && blob.size > 100) return { url: URL.createObjectURL(blob), isBlob: true };
      }
    } catch (e) {
      if (e && e.name === 'AbortError') return null;
    }
    // Respaldo compatible con /voz + /voz/:h/0.mp3
    try {
      var r2 = await fetch(LINA_BASE + '/voz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify({ t: sentence }),
        signal: signal
      });
      var j = await r2.json().catch(function () { return {}; });
      if (j.ok && j.h) return { url: LINA_BASE + '/voz/' + j.h + '/0.mp3', isBlob: false };
    } catch (e) {}
    return null;
  }

  function createVoiceQueue() {
    stopVoice();
    var myTok = ++S.seqTok;
    var ac = new AbortController();
    S.voiceAbort = ac;
    var tok = getTok();
    var queue = [];
    var playing = false;
    var finished = false;
    var doneResolve = null;
    var donePromise = new Promise(function (res) { doneResolve = res; });

    function alive() { return myTok === S.seqTok && (S.voiceOn || S.porVoz) && !document.hidden; }
    function maybeFinish() {
      if (!playing && finished && queue.length === 0) {
        if (myTok === S.seqTok) { S.talking = false; ui(); }
        if (doneResolve) { doneResolve(); doneResolve = null; }
      }
    }
    async function drain() {
      if (playing) return;
      playing = true;
      while (queue.length > 0 && alive()) {
        var item = queue.shift();
        var media = null;
        try { media = await item.promise; } catch (e) {}
        if (!media || !media.url || !alive()) {
          if (media && media.isBlob) { try { URL.revokeObjectURL(media.url); } catch (e) {} }
          if (!alive()) break;
          continue;
        }
        await new Promise(function (resolve) {
          if (!alive()) { resolve(); return; }
          var a = getPlayer();
          a._stop = 0;
          a.onended = a.onerror = a.onplay = null;
          try { a.pause(); } catch (e) {}
          a.src = media.url;
          S.audio = a;
          var done = false;
          function fin() { if (!done) { done = true; resolve(); } }
          a.onplay = function () { if (alive()) { S.talking = true; ui(); } };
          a.onended = fin;
          a.onerror = fin;
          (function chk() { setTimeout(function () { if (done) return; if (!alive() || a._stop) { try { a.pause(); } catch (e) {} fin(); return; } chk(); }, 250); })();
          S.talking = true; ui();
          var p = a.play();
          if (p && p.catch) p.catch(fin);
        });
        if (media.isBlob) { try { URL.revokeObjectURL(media.url); } catch (e) {} }
      }
      playing = false;
      if (queue.length > 0 && alive()) drain();
      else maybeFinish();
    }

    return {
      enqueue: function (sentence) {
        if (!alive() || !tok) return;
        var clean = String(sentence || '').replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
        if (clean.length < 2) return;
        var p = fetchSentenceAudio(clean, tok, ac.signal);
        queue.push({ text: clean, promise: p });
        if (!playing) drain();
      },
      finish: function () {
        finished = true;
        if (!alive()) {
          if (doneResolve) { doneResolve(); doneResolve = null; }
          return donePromise;
        }
        maybeFinish();
        return donePromise;
      },
      cancel: function () {
        queue.length = 0;
        finished = true;
        try { ac.abort(); } catch (e) {}
        if (doneResolve) { doneResolve(); doneResolve = null; }
      }
    };
  }

  function extractReadySentences(buf) {
    var ready = [];
    while (buf) {
      var m = buf.match(/^([\s\S]*?[.!?…]+["”’)]*)(?:\s+|$)/);
      if (m && m[1].trim().length >= 25) {
        ready.push(m[1].trim());
        buf = buf.slice(m[0].length);
        continue;
      }
      if (buf.length >= 120) {
        var cut = -1;
        for (var i = Math.min(buf.length - 1, 140); i >= 45; i--) {
          var ch = buf[i];
          if (ch === ',' || ch === ';' || ch === ':') { cut = i + 1; break; }
        }
        if (cut < 0) cut = buf.lastIndexOf(' ', 120);
        if (cut > 30) {
          ready.push(buf.slice(0, cut).trim());
          buf = buf.slice(cut).trimStart();
          continue;
        }
      }
      break;
    }
    return { ready: ready, rest: buf };
  }

  async function playSalome(text) {
    if (!(S.voiceOn || S.porVoz) || !text) return;
    var vq = createVoiceQueue();
    var parts = String(text).replace(/\s+/g, ' ').trim().match(/[^.!?…]+[.!?…]*["”’)]*\s*/g) || [text];
    var acc = '';
    parts.forEach(function (f) {
      f = f.trim();
      if (!f) return;
      if (acc && (acc.length < 28 || f.length < 28) && acc.length + f.length < 220) acc += ' ' + f;
      else { if (acc) vq.enqueue(acc); acc = f; }
    });
    if (acc) vq.enqueue(acc);
    await vq.finish();
  }

  // ===== Micrófono iOS Safari + Desktop/Android blindado =====
  function unlockAC() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!S.ac || S.ac.state === 'closed') S.ac = new AC();
      if (S.ac.state !== 'running') { var p = S.ac.resume(); if (p && p.catch) p.catch(function () {}); }
      return S.ac;
    } catch (e) { return null; }
  }
  function releaseStream() {
    try { if (S.stream) { S.stream.getTracks().forEach(function (t) { t.stop(); }); S.stream = null; } } catch (e) {}
  }
  function resetMic(st, endConv) {
    if (st) { clearInterval(st.vadIv); clearTimeout(st.maxT); clearTimeout(st.fbT); st.vadIv = st.maxT = st.fbT = null; }
    if (!st || S.vad === st) S.vad = null;
    S.listening = false;
    S.busy = false;
    if (endConv !== false) S.conv = false;
    releaseStream();
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ui();
  }
  function encodeWav(chunks, inRate) {
    var outRate = 16000, len = 0;
    chunks.forEach(function (c) { len += c.length; });
    var all = new Float32Array(len), o = 0;
    chunks.forEach(function (c) { all.set(c, o); o += c.length; });
    var data = all;
    if (inRate && inRate !== outRate) {
      var ratio = inRate / outRate, n = Math.max(1, Math.floor(all.length / ratio));
      data = new Float32Array(n);
      for (var i = 0; i < n; i++) {
        var x = i * ratio, j = Math.floor(x), f = x - j, a = all[j] || 0, b = (j + 1 < all.length) ? all[j + 1] : a;
        data[i] = a + (b - a) * f;
      }
    }
    // Recortar silencio muerto al final (>0.4s tras la última voz real) para subir más rápido en iPhone sin perder palabras
    var lastSig = -1;
    for (var s = data.length - 1; s >= 0; s--) { if (Math.abs(data[s]) > 0.004) { lastSig = s; break; } }
    if (lastSig > 0) {
      var trimmedLen = Math.min(data.length, lastSig + Math.floor(outRate * 0.45));
      if (trimmedLen >= Math.floor(outRate * 0.35) && trimmedLen < data.length) data = data.subarray(0, trimmedLen);
    }
    var n2 = data.length, buf = new ArrayBuffer(44 + n2 * 2), dv = new DataView(buf);
    var ws = function (off, str) { for (var k = 0; k < str.length; k++) dv.setUint8(off + k, str.charCodeAt(k)); };
    ws(0, 'RIFF'); dv.setUint32(4, 36 + n2 * 2, true); ws(8, 'WAVE'); ws(12, 'fmt ');
    dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true);
    dv.setUint32(24, outRate, true); dv.setUint32(28, outRate * 2, true);
    dv.setUint16(32, 2, true); dv.setUint16(34, 16, true); ws(36, 'data'); dv.setUint32(40, n2 * 2, true);
    for (var m = 0; m < n2; m++) {
      var v = Math.max(-1, Math.min(1, data[m]));
      dv.setInt16(44 + m * 2, v < 0 ? v * 0x8000 : v * 0x7fff, true);
    }
    return new Blob([buf], { type: 'audio/wav' });
  }
  function startWav(stream) {
    var ctx = unlockAC();
    if (!ctx || !ctx.createScriptProcessor) throw new Error('AudioContext no disponible');
    var src = ctx.createMediaStreamSource(stream);
    var proc = ctx.createScriptProcessor(4096, 1, 1);
    var mute = ctx.createGain(); mute.gain.value = 0.0001;
    var st = { kind: 'wav', ctx: ctx, src: src, proc: proc, mute: mute, pcm: [], rate: ctx.sampleRate || 48000, cancel: false, done: false, lvl: 0, lvlT: 0 };
    proc.onaudioprocess = function (e) {
      if (st.done || st.cancel) return;
      var d = e.inputBuffer.getChannelData(0);
      st.pcm.push(new Float32Array(d));
      var q = 0; for (var i = 0; i < d.length; i += 2) q += d[i] * d[i];
      st.lvl = Math.sqrt(q / (d.length / 2)); st.lvlT = Date.now();
    };
    src.connect(proc); proc.connect(mute); mute.connect(ctx.destination);
    return st;
  }
  function startMR(stream) {
    if (typeof MediaRecorder === 'undefined') throw new Error('MediaRecorder no disponible');
    var prefs = IS_IOS
      ? ['audio/mp4', 'audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/webm']
      : ['audio/webm;codecs=opus', 'audio/ogg;codecs=opus', 'audio/mp4', 'audio/webm'];
    var mime = prefs.find(function (m) {
      try { return MediaRecorder.isTypeSupported(m); } catch (e) { return false; }
    }) || '';
    var rec;
    try { rec = new MediaRecorder(stream, Object.assign({ audioBitsPerSecond: 24000 }, mime ? { mimeType: mime } : {})); }
    catch (e) {
      try { rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); }
      catch (e2) { rec = new MediaRecorder(stream); }
    }
    var st = { kind: 'mr', rec: rec, mime: mime, chunks: [], cancel: false };
    rec.ondataavailable = function (e) { if (e.data && e.data.size > 0) st.chunks.push(e.data); };
    rec.onerror = function () { resetMic(st, true); addMsg('ai', 'La grabación se cortó. Toca 🎤 para intentarlo otra vez o escribe tu pregunta.'); };
    rec.onstop = function () { afterStop(st, new Blob(st.chunks, { type: mime || rec.mimeType || 'audio/webm' })); };
    try { rec.start(250); } catch (e) { rec.start(); }
    return st;
  }
  function stopMic(cancel) {
    var st = S.vad;
    if (!st) { resetMic(null, true); return; }
    st.cancel = !!cancel;
    clearInterval(st.vadIv); clearTimeout(st.maxT); clearTimeout(st.fbT);
    if (st.kind === 'wav') {
      if (st.done) return;
      st.done = true; S.vad = null;
      try { st.proc.onaudioprocess = null; st.proc.disconnect(); st.src.disconnect(); st.mute.disconnect(); } catch (e) {}
      afterStop(st, st.pcm.length ? encodeWav(st.pcm, st.rate) : new Blob([], { type: 'audio/wav' }));
      return;
    }
    S.vad = null;
    try {
      if (st.rec && st.rec.state !== 'inactive') {
        try { if (typeof st.rec.requestData === 'function') st.rec.requestData(); } catch (e) {}
        st.rec.stop();
        return;
      }
    } catch (e) {}
    afterStop(st, new Blob(st.chunks || [], { type: st.mime || 'audio/webm' }));
  }
  async function afterStop(st, blob) {
    if (st.cancel) { resetMic(st, true); return; }
    if (!blob || blob.size < 400) {
      resetMic(st, true);
      addMsg('ai', 'No se capturó audio (' + (blob ? blob.size : 0) + ' bytes). Toca 🎤, habla y luego toca ⏹️ para enviar, o escribe tu pregunta.');
      return;
    }
    resetMic(st, false);
    S.busy = true; ui();
    try {
      var tok = getTok();
      var h = { 'Content-Type': blob.type || 'audio/wav' };
      if (tok) h.Authorization = 'Bearer ' + tok;
      var r = await fetch(API_BASE + '/api/lina/stt', { method: 'POST', headers: h, body: blob });
      var j = await r.json().catch(function () { return {}; });
      S.busy = false;
      if (!r.ok || !j.ok || !String(j.text || '').trim()) {
        S.conv = false; ui();
        addMsg('ai', r.status === 401 ? 'Tu sesión venció. Vuelve a entrar para hablar conmigo.' : 'No entendí lo que dijiste. Toca 🎤 otra vez o escribe tu pregunta.');
        return;
      }
      ui();
      askLina(String(j.text).trim(), true);
    } catch (e) {
      S.busy = false; S.conv = false; ui();
      addMsg('ai', 'No pude enviar tu voz. Revisa tu conexión y toca 🎤 otra vez.');
    }
  }
  function attachAutoStop(st, stream) {
    if (IS_IOS && st.kind === 'mr') return;
    var ctx = null, src = null, an = null, buf = null;
    if (st.kind !== 'wav') {
      ctx = unlockAC(); if (!ctx) return;
      try { src = ctx.createMediaStreamSource(stream); an = ctx.createAnalyser(); an.fftSize = 1024; src.connect(an); buf = new Uint8Array(an.fftSize); } catch (e) { return; }
    }
    var hasData = function () { return st.kind === 'wav' ? st.pcm.length > 0 : st.chunks.some(function (c) { return c && c.size > 0; }); };
    var t0 = Date.now(), floor = null, spoke = false, lastV = t0, live = 0;
    st.vadIv = setInterval(function () {
      if (S.vad !== st) { clearInterval(st.vadIv); try { src && src.disconnect(); } catch (e) {} return; }
      var el = Date.now() - t0, r = null;
      if (st.kind === 'wav') { if (st.lvlT && Date.now() - st.lvlT <= 1500) r = st.lvl || 0; }
      else if (ctx.state === 'running') {
        an.getByteTimeDomainData(buf);
        var q = 0; for (var i = 0; i < buf.length; i++) { var v = (buf[i] - 128) / 128; q += v * v; }
        r = Math.sqrt(q / buf.length);
      }
      if (r == null) return;
      live++;
      if (floor == null) floor = r; else if (r < floor) floor = floor * 0.7 + r * 0.3; else floor += (r - floor) * (spoke ? 0.004 : 0.02);
      var thr = Math.max(0.012, floor * 2.4 + 0.004);
      if (live < 4) return;
      if (r > thr) { spoke = true; lastV = Date.now(); }
      if (spoke && Date.now() - lastV >= 3000 && el > 1200 && hasData()) {
        clearInterval(st.vadIv); try { src && src.disconnect(); } catch (e) {}
        stopMic(false);
      } else if (!spoke && el >= 10000) {
        clearInterval(st.vadIv); try { src && src.disconnect(); } catch (e) {}
        stopMic(true);
      }
    }, 100);
  }
  async function toggleMic() {
    if (S.vad) { stopMic(false); return; }
    if (!getTok()) { addMsg('ai', 'Inicia sesión en tu cuenta de la academia para hablar conmigo por voz o chat, cariño.'); return; }
    stopVoice();
    try { if (navigator.audioSession) navigator.audioSession.type = 'play-and-record'; } catch (e) {}
    unlockAC();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      addMsg('ai', 'Tu navegador no permite micrófono aquí. Escribe tu pregunta abajo.');
      return;
    }
    /* la primera vez se explica para que es el microfono, antes de que pregunte el telefono */
    try { if (!localStorage.getItem('eaeMicAv')) { localStorage.setItem('eaeMicAv', '1'); addMsg('ai', 'Tu teléfono te va a pedir permiso para el micrófono. Toca «Permitir». Solo te escucho cuando tú tocas el botón.'); } } catch (e) {}
    var p;
    try { p = navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } }); }
    catch (e) { p = Promise.reject(e); }
    p = p.catch(function (e) {
      if (e && (e.name === 'NotAllowedError' || e.name === 'PermissionDeniedError')) throw e;
      return navigator.mediaDevices.getUserMedia({ audio: true });
    });
    S.conv = true;
    try { S.stream = await p; }
    catch (e) {
      resetMic(null, true);
      addMsg('ai', 'No pude abrir el micrófono. Permite el acceso en tu navegador o escribe tu pregunta.');
      return;
    }
    var st = null;
    if (IS_IOS) {
      try { st = startWav(S.stream); } catch (e) { try { st = startMR(S.stream); } catch (e2) {} }
    } else {
      try { st = startMR(S.stream); } catch (e) { try { st = startWav(S.stream); } catch (e2) {} }
    }
    if (!st) { resetMic(null, true); addMsg('ai', 'No pude iniciar la grabación. Escribe tu pregunta abajo.'); return; }
    S.vad = st;
    if (IS_IOS && st.kind === 'wav' && typeof MediaRecorder !== 'undefined') {
      st.fbT = setTimeout(function () {
        if (S.vad === st && !st.done && st.pcm.length === 0 && S.stream) {
          try { st.proc.onaudioprocess = null; st.proc.disconnect(); st.src.disconnect(); st.mute.disconnect(); } catch (e) {}
          clearInterval(st.vadIv); clearTimeout(st.maxT);
          try { var mr = startMR(S.stream); S.vad = mr; mr.maxT = setTimeout(function () { stopMic(false); }, 60000); } catch (e) {}
        }
      }, 700);
    }
    attachAutoStop(st, S.stream);
    S.listening = true;
    st.maxT = setTimeout(function () { stopMic(false); }, 60000);
    ui();
  }

  async function askLina(q, modoVoz) {
    q = String(q || '').trim();
    if (!q || S.busy) return;
    var tok = getTok();
    addMsg('me', q);
    if (!tok) {
      addMsg('ai', 'Inicia sesión en la academia para que pueda responderte con el contenido de tus cursos, cariño.');
      return;
    }
    try { if (S.streamAbort) { S.streamAbort.abort(); S.streamAbort = null; } } catch (e) {}
    stopVoice();
    unlockPlayer();
    S.busy = true; ui();
    var msgEl = addMsg('ai', 'Pensando…');
    var cx = getCtx();
    var extraCtx = [];
    if (cx.pageText) extraCtx.push({ ref: cx.loc + (cx.pageTitle ? ' · ' + cx.pageTitle : ''), texto: cx.pageText.slice(0, 1100) });
    var ac = new AbortController();
    S.streamAbort = ac;
    var tj = window.EAE_TARJETA ? window.EAE_TARJETA(q, S.prevQ, (S.hist[S.hist.length - 1] || {}).content) : null;
    var payload = { q: q, img: tj && !tj.url ? tj.t : '', enlace: tj && tj.url ? tj.t + ' (' + tj.nota + ')' : '', curso: cx.curso, loc: cx.loc, prev: S.prevQ, ctx: extraCtx, hist: S.hist.slice(-8), nombre: (function () { try { return JSON.parse(localStorage.getItem('eaeBridge2_session') || '{}').name || ''; } catch (e) { return ''; } })(), modoVoz: !!modoVoz, modo: modoVoz ? 'voz' : 'texto', stream: true };
    S.porVoz = !!modoVoz; var vq = S.voiceOn || modoVoz ? createVoiceQueue() : null;
    var fullText = '';
    var pending = '';
    var doneData = null;

    try {
      var r = await fetch(LINA_BASE + '/cerebro-stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tok },
        body: JSON.stringify(payload),
        signal: ac.signal
      });
      var ct = (r.headers.get('content-type') || '').toLowerCase();
      if (r.ok && ct.indexOf('text/event-stream') === 0 && r.body && typeof r.body.getReader === 'function') {
        var reader = r.body.getReader();
        var dec = new TextDecoder();
        var sseBuf = '';
        var evName = '';
        var msgsBox = document.getElementById('elhMsgs');
        while (true) {
          var chunk = await reader.read();
          if (chunk.done) break;
          sseBuf += dec.decode(chunk.value, { stream: true });
          var lines = sseBuf.split('\n');
          sseBuf = lines.pop() || '';
          for (var i = 0; i < lines.length; i++) {
            var line = lines[i].replace(/\r$/, '');
            if (line.indexOf('event:') === 0) { evName = line.slice(6).trim(); continue; }
            if (line.indexOf('data:') !== 0) continue;
            var dStr = line.slice(5).trim();
            if (!dStr) continue;
            var d = null;
            try { d = JSON.parse(dStr); } catch (e) { continue; }
            if (evName === 'delta' && d && typeof d.t === 'string') {
              fullText += d.t;
              pending += d.t;
              if (msgEl) msgEl.textContent = fullText;
              if (msgsBox) msgsBox.scrollTop = msgsBox.scrollHeight;
              if (vq) {
                var ex = extractReadySentences(pending);
                pending = ex.rest;
                for (var k = 0; k < ex.ready.length; k++) vq.enqueue(ex.ready[k]);
              }
            } else if (evName === 'done') {
              doneData = d;
            }
          }
        }
      } else {
        doneData = await r.json().catch(function () { return {}; });
        if (doneData && doneData.ok && doneData.text) {
          fullText = doneData.text;
          pending = doneData.text;
          if (msgEl) msgEl.textContent = fullText;
        }
      }
      if (S.streamAbort === ac) S.streamAbort = null;
      S.busy = false;
      if (doneData && doneData.ok && (doneData.text || fullText)) {
        var finalText = String(doneData.text || fullText).trim();
        S.prevQ = q; if (finalText) S.hist.push({ role: 'user', content: q.slice(0, 400) }, { role: 'assistant', content: finalText.slice(0, 420) });
        if (msgEl) {
          msgEl.textContent = finalText;
          if (doneData.fuente) {
            var sm = document.createElement('small');
            sm.textContent = '📘 ' + doneData.fuente;
            msgEl.appendChild(sm);
          }
          if (tj) msgEl.appendChild(window.EAE_TARJETA_EL(tj));
          if (!doneData.charla) msgEl.appendChild(botonRep(q, finalText, doneData.fuente, cx.loc));
        }
        var msgsBox2 = document.getElementById('elhMsgs');
        if (msgsBox2) msgsBox2.scrollTop = msgsBox2.scrollHeight;
        ui();
        if (vq) {
          if (pending.trim()) vq.enqueue(pending.trim());
          await vq.finish();
        }
        S.conv = false; ui();
      } else {
        if (vq) vq.cancel();
        stopVoice();
        S.conv = false; ui();
        var code = doneData && doneData.code;
        var errMsg = code === 'unauthorized' ? 'Tu sesión venció. Vuelve a entrar para hablar conmigo.'
          : code === 'sin_contenido' ? 'Esa pregunta aún no la tengo exacta en el material de los cursos, cariño. Ya se la anoté a Jesús para agregarla.'
          : ((doneData && doneData.error) || 'No pude responder ahora, cariño. Intenta de nuevo en un momento.');
        if (msgEl) msgEl.textContent = errMsg;
      }
    } catch (e) {
      if (S.streamAbort === ac) S.streamAbort = null;
      if (vq) vq.cancel();
      S.busy = false; S.conv = false; ui();
      if (e && e.name === 'AbortError') {
        if (msgEl && !fullText) msgEl.remove();
        return;
      }
      if (msgEl) msgEl.textContent = 'Sin conexión con Lina ahora mismo. Intenta otra vez.';
    }
  }

  /* [titulo, detalle, pregunta, dibujo] */
  function sugChips() {
    var c = getCtx().curso, P = {
      curso: ['¿Con qué curso empiezo?', 'Te digo según lo que ya sabes', '¿Con qué curso empiezo si apenas entro a la obra?', '<path d="M4 5.500C6 4.500 9 4.500 12 6.500c3-2 6-2 8-1v13c-2-1-5-1-8 1-3-2-6-2-8-1zM12 6.500v13"/>'],
      doblez: ['Una medida de doblado', 'Ej.: offset de 6″ a 30°', '¿Cómo hago un offset de 6 pulgadas a 30 grados?', '<path d="M4 20L20 4M7 17l2 2M10 14l1.500 1.500M13 11l2 2M16 8l1.500 1.500"/>'],
      ingles: ['¿Cómo se dice en inglés?', 'Ej.: pásame el nivel', '¿Cómo se dice en inglés: pásame el nivel?', '<path d="M4 5h16v11H9l-5 4zM9 13l2.500-5.500L14 13"/>'],
      sim: ['Un símbolo del plano', 'Ej.: el círculo con dos líneas', '¿Qué significa en el plano un círculo con dos líneas?', '<circle cx="12" cy="12" r="6"/><path d="M10 4v16M14 4v16"/>'],
      gfci: ['¿Dónde va GFCI?', 'Cocina, baño, afuera', '¿Dónde pide el NEC protección GFCI en una casa?', '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M10 8v3M14 8v3M10 15h4"/>']
    };
    return c === 'curso-2' ? [P.sim, P.gfci, P.ingles] : [P.curso, P.doblez, P.ingles];
  }
  function nombre() { try { return String((JSON.parse(localStorage.getItem(SK) || 'null') || {}).name || '').trim().split(/\s+/)[0].slice(0, 20); } catch (e) { return ''; } }

  function mount() {
    if (document.getElementById('linabox') || document.getElementById('eaeLinaFab')) return;
    injectStyles();
    var fab = document.createElement('button');
    fab.id = 'eaeLinaFab';
    fab.type = 'button';
    fab.setAttribute('aria-label', 'Abrir a Lina, tutora eléctrica');
    fab.innerHTML = '<img src="fotos/lina2_cara.webp" alt="Lina"><span>Lina</span>';
    document.body.appendChild(fab);

    var box = document.createElement('div');
    box.id = 'eaeLinaBox';
    box.hidden = true;
    box.innerHTML =
      '<div class="elh-card" role="dialog" aria-modal="true" aria-label="Lina, tu tutora">' +
      '<div class="elh-hd"><img src="fotos/lina2_b_base.webp" alt=""><div class="elh-hd-t"><b>Lina</b><span class="elh-st"><span id="elhSt">Lista</span><span class="elh-wave"><i></i><i></i><i></i></span></span></div>' +
      '<button type="button" class="elh-btn elh-end" id="elhEnd" hidden>Terminar</button>' +
      '<button type="button" class="elh-btn" id="elhTel" aria-label="Llamar a Lina" title="Llamar a Lina"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.500h3.500l1.800 4.700-2.300 1.600a12 12 0 0 0 6.200 6.200l1.600-2.300 4.700 1.800V19a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.700 2 2 0 0 1 5 3.500Z"/></svg></button>' +
      '<button type="button" class="elh-btn" id="elhVoz"></button>' +
      '<button type="button" class="elh-btn" id="elhClose" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<div class="elh-msgs" id="elhMsgs" aria-live="polite"></div>' +
      '<form class="elh-ft" id="elhForm"><input class="elh-inp" id="elhInp" type="text" placeholder="Pregúntale a Lina" aria-label="Tu pregunta" autocomplete="off" maxlength="600">' +
      '<button type="button" class="elh-mic" id="elhMic" aria-label="Hablar con Lina"></button><button type="submit" class="elh-send" aria-label="Enviar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></form></div>';
    document.body.appendChild(box);

    function openLina() {
      S.open = true;
      box.hidden = false;
      fab.hidden = true;
      if (!S.greeted) {
        S.greeted = true;
        var no = nombre(), mb = document.getElementById('elhMsgs'), ini = document.createElement('div');
        ini.className = 'elh-ini';
        ini.innerHTML = '<img src="fotos/lina2_b_base.webp" alt=""><h2></h2><p>¿En qué te ayudo?</p><p class="elh-ia">Soy una tutora con inteligencia artificial y puedo equivocarme. En la obra manda tu foreman.</p>';
        ini.querySelector('h2').textContent = no ? 'Hola, ' + no : 'Hola';
        mb.appendChild(ini);
        var wrap = document.createElement('div');
        wrap.className = 'elh-sugs';
        sugChips().forEach(function (q) {
          var b = document.createElement('button');
          b.type = 'button';
          b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + q[3] + '</svg><span><b>' + q[0] + '</b><small>' + q[1] + '</small></span>';
          b.onclick = function () { askLina(q[2], false); };
          wrap.appendChild(b);
        });
        document.getElementById('elhMsgs').appendChild(wrap);
      }
      ui();
    }
    /* al cerrar deja anotado lo que estudiaron, para seguir la proxima vez */
    function recuerda() { if (S.hist.length - S.guardado < 4) return; S.guardado = S.hist.length; try { fetch(LINA_BASE + '/memoria', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + getTok() }, body: JSON.stringify({ op: 'guarda', hist: S.hist.slice(-16) }) }).catch(function () {}); } catch (e) {} }
    function closeLina() {
      recuerda();
      S.open = false;
      box.hidden = true;
      fab.hidden = false;
      killAllOnHide();
    }

    fab.onclick = openLina;
    document.getElementById('elhClose').onclick = closeLina;
    document.getElementById('elhEnd').onclick = killAllOnHide;
    document.getElementById('elhTel').onclick = function () { killAllOnHide(); if (window.EAE_LLAMADA) { var c = getCtx(); window.EAE_LLAMADA.abrir({ curso: c.curso, loc: c.loc }); } };
    document.addEventListener('visibilitychange', function () { if (document.hidden) killAllOnHide(); });
    window.addEventListener('pagehide', killAllOnHide);
    window.addEventListener('beforeunload', killAllOnHide);
    document.addEventListener('freeze', killAllOnHide);
    document.getElementById('elhVoz').onclick = function () { S.voiceOn = !S.voiceOn; S.porVoz = false; try { localStorage.setItem('eaeLinaVoz', S.voiceOn ? '1' : '0'); } catch (e) {} if (!S.voiceOn) stopVoice(); ui(); };
    document.getElementById('elhMic').onclick = toggleMic;
    document.getElementById('elhForm').onsubmit = function (e) {
      e.preventDefault();
      var inp = document.getElementById('elhInp');
      var q = inp.value.trim();
      if (!q) return;
      inp.value = ''; document.getElementById('elhForm').classList.remove('tx');
      askLina(q, false);
    };
    document.getElementById('elhInp').addEventListener('input', function () { document.getElementById('elhForm').classList.toggle('tx', !!this.value.trim()); });
    box.addEventListener('click', function (e) { if (e.target === box) closeLina(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hidden) closeLina(); });
  }

  window.EAE_LINA_HUB = { mount: mount, setCtx: function (ctx) { window.EAE_LINA_CTX = ctx || {}; } };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
