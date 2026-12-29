/* Permiso para usar a Lina (29-12-2026). Regla de Apple 5.1.2(i): antes de mandar datos a una inteligencia artificial de otra empresa hay que decir a quién y pedir permiso.
   Vigila todo lo que sale hacia Lina, en el panel y en los cursos. Sin permiso no sale nada. Se puede quitar en Mi cuenta. */
(function () {
  'use strict';
  if (window.EAE_IA) return;
  var K = 'eaeIA', en = false, abierto = null, de = window.fetch;
  try { en = localStorage.getItem('eae_lang') === 'en'; } catch (e) {}
  function hay() { try { return !!localStorage.getItem(K); } catch (e) { return false; } }
  var X = en ? {
    t: 'Before you talk to Lina', a: 'Lina is an artificial intelligence tutor, not a person. To answer you, we send your question, your voice or photo if you use them, and your course progress to:',
    l: ['Claude, by Anthropic', 'Cloudflare, which also turns your voice into text', 'Microsoft, which only gets the text of the answer to create her voice'],
    n: 'We never send your password, email or phone number. Do not type private information.', p: 'Read the privacy policy', s: 'I agree', no: 'Not now', q: 'Remove my permission', c: 'Close', ok: 'You already gave permission. You can remove it whenever you want: the lessons work the same without Lina.',
    r: 'No problem. Without your permission nothing is sent. The lessons work the same, and you can talk to an advisor on WhatsApp.'
  } : {
    t: 'Antes de hablar con Lina', a: 'Lina es una tutora de inteligencia artificial, no una persona. Para contestarte, tu pregunta, tu voz o tu foto si las usas, y tu avance del curso se envían a:',
    l: ['Claude, de la empresa Anthropic', 'Cloudflare, que también pasa tu voz a texto', 'Microsoft, que solo recibe el texto de la respuesta para crear la voz'],
    n: 'Nunca mandamos tu contraseña, tu correo ni tu teléfono. No escribas datos privados.', p: 'Leer la política de privacidad', s: 'Acepto', no: 'Ahora no', q: 'Quitar mi permiso', c: 'Cerrar', ok: 'Ya diste tu permiso. Lo puedes quitar cuando quieras: las lecciones funcionan igual sin Lina.',
    r: 'No hay problema. Sin tu permiso no se envía nada. Las lecciones funcionan igual, y puedes hablar con un asesor por WhatsApp.'
  };
  function css() {
    if (document.getElementById('eaeIAcss')) return; var s = document.createElement('style'); s.id = 'eaeIAcss';
    s.textContent = '#eaeIAd{border:0;border-radius:18px;padding:20px 18px;width:min(430px,calc(100vw - 28px));max-height:88vh;overflow:auto;box-sizing:border-box;background:#fff;color:#0f172a;font:16px/1.5 Montserrat,system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.5)}#eaeIAd::backdrop{background:rgba(2,6,23,.7)}' +
      '#eaeIAd h2{font:400 26px/1.1 Anton,Impact,sans-serif;margin:0 0 10px;color:#0f172a}#eaeIAd p{margin:0 0 10px;color:#334155}#eaeIAd ul{margin:0 0 12px;padding:0;list-style:none;display:grid;gap:8px}#eaeIAd li{border:1px solid #cbd5e1;border-radius:12px;padding:10px 12px;font-weight:700;color:#0f172a}' +
      '#eaeIAd a{color:#1d4ed8;font-weight:700}#eaeIAd button{width:100%;min-height:50px;margin-top:10px;border-radius:12px;border:2px solid #cbd5e1;background:#fff;color:#0f172a;font:800 16px Montserrat,system-ui,sans-serif;cursor:pointer}#eaeIAd button.si{background:#facc15;border-color:#facc15}#eaeIAd button:focus-visible{outline:3px solid #3b82f6;outline-offset:2px}';
    document.head.appendChild(s);
  }
  function pide() {
    if (abierto) return abierto; css(); var ya = hay();
    abierto = new Promise(function (fin) {
      var d = document.createElement('dialog'); d.id = 'eaeIAd'; d.setAttribute('data-noidi', ''); d.setAttribute('aria-labelledby', 'eaeIAt');
      d.innerHTML = '<h2 id="eaeIAt">' + X.t + '</h2><p>' + X.a + '</p><ul>' + X.l.map(function (z) { return '<li>' + z + '</li>'; }).join('') + '</ul><p>' + X.n + '</p>' + (ya ? '<p><b>' + X.ok + '</b></p>' : '') +
        '<p><a href="https://elaprendizelectrico.com/privacy.html?lang=' + (en ? 'en' : 'es') + '" target="_blank" rel="noopener">' + X.p + '</a></p>' +
        (ya ? '<button type="button" data-r="quita">' + X.q + '</button><button type="button" data-r="si" class="si">' + X.c + '</button>' : '<button type="button" data-r="si" class="si">' + X.s + '</button><button type="button" data-r="no">' + X.no + '</button>');
      var acaba = function (r) { try { if (r === 'si') { if (!ya) localStorage.setItem(K, String(Date.now())); } else if (r === 'quita') localStorage.removeItem(K); } catch (e) {} try { d.close(); } catch (e) {} d.remove(); abierto = null; fin(hay()); };
      d.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) acaba(b.dataset.r); });
      d.addEventListener('cancel', function (e) { e.preventDefault(); acaba(ya ? 'si' : 'no'); });
      document.body.appendChild(d); if (d.showModal) d.showModal(); else d.setAttribute('open', '');
    });
    return abierto;
  }
  function vacia(tipo) {
    if (tipo === 'sse') return new Response('event: done\ndata: ' + JSON.stringify({ ok: true, charla: true, fuente: '', text: X.r }) + '\n\n', { status: 200, headers: { 'Content-Type': 'text/event-stream' } });
    return new Response(JSON.stringify(tipo === 'txt' ? { ok: true, charla: true, fuente: '', text: X.r } : { ok: false, code: 'sin_permiso', error: X.r }), { status: 200, headers: { 'Content-Type': 'application/json' } });
  }
  window.fetch = function (u, o) {
    var s = typeof u === 'string' ? u : u && u.url || '', yo = this, ar = arguments;
    var m = /^https:\/\/lina-ia\.[^/]+(\/[^?]*)/.exec(s), ruta = m ? m[1] : /\/api\/lina\/stt/.test(s) ? '/stt' : '';
    if (!ruta || hay() || /^\/(com|reporte|voz)\b/.test(ruta)) return de.apply(window, ar);
    var b = o && typeof o.body === 'string' ? o.body : ''; if (/"lista"\s*:\s*1/.test(b)) return de.apply(window, ar);
    if (ruta === '/memoria') return Promise.resolve(vacia('no')); // de fondo: no pregunta, simplemente no manda
    return pide().then(function (si) { return si ? de.apply(window, ar) : vacia(ruta === '/cerebro-stream' || /"stream"\s*:\s*true/.test(b) ? 'sse' : /^\/(cerebro)?$/.test(ruta) ? 'txt' : 'no'); });
  };
  window.EAE_IA = { hay: hay, pide: pide };
})();
