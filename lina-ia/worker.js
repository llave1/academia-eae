// Lina IA: servidor pequeño de Cloudflare (plan gratis) que contesta con Workers AI.
// Necesita 2 bindings: "AI" (Workers AI) y "API" (Service binding -> academia-eae-api).
// No tiene llaves ni secretos.
const ORIGENES = ['https://academia.elaprendizelectrico.com', 'https://llave1.github.io', 'http://127.0.0.1:8770', 'http://127.0.0.1:8771'];
const MODELOS = ['@cf/meta/llama-3.3-70b-instruct-fp8-fast', '@cf/meta/llama-3.1-8b-instruct-fast'];
const ACADEMIA = 'https://academia-eae-api.eae-aprendiz.workers.dev';

export default {
  async fetch(req, env) {
    const o = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ORIGENES.includes(o) ? o : ORIGENES[0],
      'Access-Control-Allow-Headers': 'Authorization,Content-Type',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin'
    };
    const out = (d, s) => new Response(JSON.stringify(d), { status: s || 200, headers: { ...cors, 'Content-Type': 'application/json' } });
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (req.method !== 'POST') return out({ ok: true, service: 'lina-ia', ai: !!env.AI, api: !!(env.API || env.Api || env.api) });

    // 1) Solo alumnos con sesión válida de la academia
    const auth = req.headers.get('Authorization') || '';
    if (!/^Bearer\s+\S+/.test(auth)) return out({ ok: false, code: 'unauthorized', error: 'Tu sesión venció. Vuelve a entrar.' }, 401);
    try {
      const init = { headers: { Authorization: auth, Origin: ORIGENES[0] } };
      const svc = env.API || env.Api || env.api;
      const r = svc ? await svc.fetch(ACADEMIA + "/api/me", init) : await fetch(ACADEMIA + "/api/me", init);
      if (r.status === 401 || r.status === 403) return out({ ok: false, code: 'unauthorized', error: 'Tu sesión venció. Vuelve a entrar.' }, 401);
      if (!r.ok) return out({ ok: false, code: 'auth_error', error: 'No pude comprobar la sesión (' + r.status + ')' }, 502);
    } catch (e) { return out({ ok: false, code: 'auth_error', error: String(e && e.message || e) }, 502); }

    if (!env.AI) return out({ ok: false, code: 'no_ai', error: 'Falta el binding AI' }, 503);

    // Voz de Lina: convierte el texto en audio MP3 (MeloTTS en español)
    if (new URL(req.url).pathname === '/tts') {
      let t = ''; try { t = String((await req.json()).text || ''); } catch (e) {}
      t = t.replace(/https?:\S+/g, '').replace(/[*#_]/g, '').trim().slice(0, 1200);
      if (!t) return out({ ok: false, code: 'bad_request' }, 400);
      try {
        const r = await env.AI.run('@cf/deepgram/aura-2-es', { text: t, speaker: 'celeste', encoding: 'mp3' });
        if (r && typeof r.getReader === 'function') return new Response(r, { headers: { ...cors, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } });
        const b64 = r && (r.audio || r.result && r.result.audio);
        if (!b64) return out({ ok: false, code: 'tts_empty' }, 502);
        const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
        return new Response(bin, { headers: { ...cors, 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } });
      } catch (e) { return out({ ok: false, code: 'rate_limited', error: String(e && e.message || e).slice(0, 200) }, 429); }
    }
    let b; try { b = await req.json(); } catch (e) { return out({ ok: false, code: 'bad_request' }, 400); }

    // 2) Mensajes al formato de Workers AI
    const msgs = (Array.isArray(b.messages) ? b.messages : []).slice(-16);
    const conResultado = msgs.some(m => m && m.role === 'tool');
    const messages = msgs.map(m => {
      if (m.role === 'tool') return { role: 'user', content: 'Resultado de la herramienta ' + (m.name || 'buscar_en_curso') + ' (úsalo para responder la pregunta anterior):\n' + String(m.content || '').slice(0, 6000) };
      if (m.role === 'assistant' && m.tool_calls && m.tool_calls.length) return { role: 'assistant', content: m.content || ('Voy a buscar en el curso: ' + m.tool_calls.map(c => typeof c.arguments === 'string' ? c.arguments : JSON.stringify(c.arguments || {})).join(' ')) };
      return { role: m.role === 'assistant' ? 'assistant' : m.role === 'system' ? 'system' : 'user', content: String(m.content == null ? '' : m.content).slice(0, 12000) };
    });
    messages.unshift({ role: 'system', content: 'Eres Lina, tutora de electricistas aprendices. La pregunta casi siempre viene de un dictado por voz y trae palabras mal escritas por cómo suenan. NUNCA digas que una palabra no existe ni que no la encontraste: busca el término eléctrico o de seguridad que suena parecido y responde sobre ese. Ejemplos: ocha/oxa/o sha = OSHA; ENT/eme te/MT = EMT; IPP/EPE = EPP; NEX/neck = NEC; breiker/brequer = breaker; romes = Romex; béndel = bender; ofset = offset; sádel = saddle; estab = stub; condúit = conduit; ge efe ce i = GFCI; lo to = LOTO. Si de verdad hay dos opciones posibles, empieza con «Creo que preguntas por X» y responde sobre X. Responde siempre en español sencillo, con mucho cariño y calidez, como una amiga y mentora que anima al alumno.' });
    const tools = conResultado ? [] : (Array.isArray(b.tools) ? b.tools : []).map(t => ({
      type: 'function',
      function: { name: t.name, description: t.description || '', parameters: t.inputSchema || { type: 'object', properties: {} } }
    }));

    // 3) Preguntar a la IA (modelo grande; si falla, el pequeño)
    let ultimo = '';
    for (let i = 0; i < MODELOS.length; i++) {
      try {
        const input = { messages, max_tokens: 500, temperature: 0.4 };
        if (tools.length && i === 0) input.tools = tools;
        const r = await env.AI.run(MODELOS[i], input);
        const calls = (r && Array.isArray(r.tool_calls) ? r.tool_calls : []).filter(c => c && c.name).map((c, k) => ({
          id: c.id || ('call_' + Date.now() + '_' + k), name: c.name,
          arguments: typeof c.arguments === 'string' ? c.arguments : JSON.stringify(c.arguments || {})
        }));
        let text = r && r.response != null ? r.response : '';
        if (typeof text !== 'string') text = JSON.stringify(text);
        text = text.trim();
        if (calls.length) return out({ ok: true, text, tool_calls: calls, model: MODELOS[i] });
        if (text) return out({ ok: true, text, model: MODELOS[i] });
        ultimo = 'respuesta vacía';
      } catch (e) { ultimo = String(e && e.message || e); }
    }
    return out({ ok: false, code: 'rate_limited', error: 'Workers AI no respondió: ' + ultimo.slice(0, 200) }, 429);
  }
};
