// Lina IA: servidor pequeño de Cloudflare (plan gratis) que contesta con Workers AI.
// Necesita 2 bindings: "AI" (Workers AI) y "API" (Service binding -> academia-eae-api).
// No tiene llaves ni secretos.
import { DurableObject } from 'cloudflare:workers';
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
    if (req.method !== 'POST') return out({ ok: true, service: 'lina-ia', ai: !!env.AI, api: !!(env.API || env.Api || env.api), com: !!env.COM });

    // 1) Solo alumnos con sesión válida de la academia
    const auth = req.headers.get('Authorization') || '';
    if (!/^Bearer\s+\S+/.test(auth)) return out({ ok: false, code: 'unauthorized', error: 'Tu sesión venció. Vuelve a entrar.' }, 401);
    try {
      const init = { headers: { Authorization: auth, Origin: ORIGENES[0] } };
      const svc = env.API || env.Api || env.api;
      const r = svc ? await svc.fetch(ACADEMIA + "/api/me", init) : await fetch(ACADEMIA + "/api/me", init);
      if (r.status === 401 || r.status === 403) return out({ ok: false, code: 'unauthorized', error: 'Tu sesión venció. Vuelve a entrar.' }, 401);
      if (!r.ok) return out({ ok: false, code: 'auth_error', error: 'No pude comprobar la sesión (' + r.status + ')' }, 502);
      if (new URL(req.url).pathname === '/com') {
        if (!env.COM) return out({ ok: false, code: 'no_com', error: 'La comunidad todavía no está lista.' }, 503);
        const me = await r.json().catch(() => ({}));
        const u = me.user || me.session || me;
        const email = String(u.email || me.email || '').toLowerCase();
        let uid = String(u.uid || me.uid || u.id || '');
        if (!uid && email) { const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(email)); uid = 'u' + [...new Uint8Array(h)].slice(0, 10).map(x => x.toString(16).padStart(2, '0')).join(''); }
        if (!uid) return out({ ok: false, code: 'unauthorized', error: 'No pude identificarte.' }, 401);
        const role = String(u.role || me.role || (u.isOwner || me.isOwner ? 'instructor' : 'student'));
        const name = String(u.name || me.name || '').trim().split(/\s+/)[0].slice(0, 30);
        let body = {}; try { body = await req.json(); } catch (e) {}
        const stub = env.COM.get(env.COM.idFromName('main'));
        const res = await stub.fetch('https://com/', { method: 'POST', body: JSON.stringify({ uid, role, name, body }) });
        return new Response(res.body, { status: res.status, headers: { ...cors, 'Content-Type': 'application/json' } });
      }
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


/* ================= Comunidad: perfiles, amigos, mensajes privados, preguntas al grupo =================
   Durable Object con SQLite (plan gratis). Nunca guarda teléfono ni correo. */
export class Comunidad extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS perfil(uid TEXT PRIMARY KEY, nombre TEXT, apodo TEXT, frase TEXT, meta TEXT, ciudad TEXT, av TEXT, ins TEXT, lv TEXT, visible INTEGER DEFAULT 1, vetado INTEGER DEFAULT 0, rol TEXT, visto INTEGER, creado INTEGER);
      CREATE TABLE IF NOT EXISTS amigo(a TEXT, b TEXT, estado TEXT, ts INTEGER, PRIMARY KEY(a,b));
      CREATE TABLE IF NOT EXISTS msg(id INTEGER PRIMARY KEY AUTOINCREMENT, de TEXT, para TEXT, texto TEXT, ts INTEGER, leido INTEGER DEFAULT 0);
      CREATE INDEX IF NOT EXISTS msg_par ON msg(para, leido);
      CREATE TABLE IF NOT EXISTS preg(id INTEGER PRIMARY KEY AUTOINCREMENT, uid TEXT, texto TEXT, ts INTEGER);
      CREATE TABLE IF NOT EXISTS resp(id INTEGER PRIMARY KEY AUTOINCREMENT, pid INTEGER, uid TEXT, texto TEXT, ts INTEGER);
      CREATE TABLE IF NOT EXISTS bloq(uid TEXT, otro TEXT, PRIMARY KEY(uid,otro));
      CREATE TABLE IF NOT EXISTS rep(id INTEGER PRIMARY KEY AUTOINCREMENT, de TEXT, contra TEXT, motivo TEXT, ref TEXT, ts INTEGER, hecho INTEGER DEFAULT 0);`);
    try { this.sql.exec('ALTER TABLE perfil ADD COLUMN civil TEXT'); } catch (e) {}
    this.rate = new Map();
  }
  q(sql, ...a) { return this.sql.exec(sql, ...a).toArray(); }
  one(sql, ...a) { return this.q(sql, ...a)[0] || null; }
  pub(p) { if (!p) return null; let ins = []; try { ins = JSON.parse(p.ins || '[]'); } catch (e) {}
    if (p.rol === 'instructor') return { uid: p.uid, nombre: 'Instructor', real: 'Instructor', frase: '', meta: 'Instructor de la Academia EAE', ciudad: '', av: 'fotos/instructor-avatar.jpg', ins: [], lv: 'oro', rol: 'instructor', visto: p.visto || 0 };
    return { uid: p.uid, nombre: p.apodo || p.nombre || 'Compañero', real: p.nombre || '', frase: p.frase || '', meta: p.meta || '', ciudad: p.ciudad || '', civil: p.civil || '', av: p.av || '', ins, lv: p.lv || 'bronce', rol: p.rol === 'instructor' ? 'instructor' : 'alumno', visto: p.visto || 0 }; }
  bloqueado(a, b) { return !!this.one('SELECT 1 FROM bloq WHERE (uid=? AND otro=?) OR (uid=? AND otro=?)', a, b, b, a); }
  txt(t, n) { return String(t == null ? '' : t).replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, n); }
  async fetch(req) {
    const J = (d, s) => new Response(JSON.stringify(d), { status: s || 200, headers: { 'Content-Type': 'application/json' } });
    const { uid, role, name, body } = await req.json();
    const b = body || {}, op = String(b.op || ''), now = Date.now(), inst = role === 'instructor';
    let me = this.one('SELECT * FROM perfil WHERE uid=?', uid);
    if (!me && inst) { this.sql.exec("INSERT INTO perfil(uid,nombre,visible,rol,visto,creado) VALUES(?,'Instructor',1,'instructor',?,?)", uid, now, now); me = this.one('SELECT * FROM perfil WHERE uid=?', uid); }
    if (me) this.sql.exec('UPDATE perfil SET visto=?, nombre=COALESCE(NULLIF(?,\'\'),nombre), rol=? WHERE uid=?', now, name, inst ? 'instructor' : 'alumno', uid);
    if (me && me.vetado && !inst) return J({ ok: false, code: 'vetado', error: 'Tu acceso a la Comunidad está pausado. Escríbele a Jesús.' }, 403);
    const escribir = ['enviar', 'pregunta', 'responder'].includes(op);
    if (escribir) { const r = (this.rate.get(uid) || []).filter(t => now - t < 60000); if (r.length >= 20) return J({ ok: false, error: 'Vas muy rápido. Espera un minuto.' }, 429); r.push(now); this.rate.set(uid, r); }
    if (escribir && (!me || !me.visible) && !inst) return J({ ok: false, error: 'Primero únete a la Comunidad.' }, 400);
    switch (op) {
      case 'yo': {
        const nl = this.one('SELECT COUNT(*) n FROM msg WHERE para=? AND leido=0 AND de NOT IN (SELECT otro FROM bloq WHERE uid=?)', uid, uid).n;
        const sol = this.one("SELECT COUNT(*) n FROM amigo WHERE b=? AND estado='pendiente'", uid).n;
        const rp = inst ? this.one('SELECT COUNT(*) n FROM rep WHERE hecho=0').n : 0;
        return J({ ok: true, yo: me ? { ...this.pub(me), visible: !!me.visible } : null, noLeidos: nl, solicitudes: sol, reportes: rp, inst });
      }
      case 'perfil': {
        const av = this.txt(b.av, 24000), ok = /^data:image\/(svg\+xml|jpeg|png|webp)[;,]/.test(av) ? av : '';
        const ins = JSON.stringify((Array.isArray(b.ins) ? b.ins : []).slice(0, 12).map(x => this.txt(x, 8)));
        const lv = ['bronce', 'plata', 'oro'].includes(b.lv) ? b.lv : 'bronce';
        this.sql.exec(`INSERT INTO perfil(uid,nombre,apodo,frase,meta,ciudad,av,ins,lv,visible,rol,visto,creado) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)
          ON CONFLICT(uid) DO UPDATE SET nombre=excluded.nombre, apodo=excluded.apodo, frase=excluded.frase, meta=excluded.meta, ciudad=excluded.ciudad, av=excluded.av, ins=excluded.ins, lv=excluded.lv, visible=excluded.visible, rol=excluded.rol, visto=excluded.visto`,
          uid, name, (!inst && /instruct|profe(sor)?\b|jes[uú]s/i.test(String(b.apodo || ''))) ? '' : this.txt(b.apodo, 24), this.txt(b.frase, 60), this.txt(b.meta, 40), this.txt(b.ciudad, 40), ok, ins, lv, b.visible === false ? 0 : 1, inst ? 'instructor' : 'alumno', now, now);
        this.sql.exec('UPDATE perfil SET civil=? WHERE uid=?', ['soltero', 'casado', 'relacion'].includes(b.civil) ? b.civil : '', uid);
        return J({ ok: true });
      }
      case 'directorio': {
        const rows = this.q('SELECT * FROM perfil WHERE visible=1 AND vetado=0 AND uid<>? AND uid NOT IN (SELECT otro FROM bloq WHERE uid=?) AND uid NOT IN (SELECT uid FROM bloq WHERE otro=?) ORDER BY visto DESC LIMIT 400', uid, uid, uid);
        const am = {}; this.q('SELECT * FROM amigo WHERE a=? OR b=?', uid, uid).forEach(r => { const o = r.a === uid ? r.b : r.a; am[o] = r.estado === 'amigos' ? 'amigos' : (r.a === uid ? 'enviada' : 'recibida'); });
        return J({ ok: true, lista: rows.map(p => ({ ...this.pub(p), amistad: am[p.uid] || '' })) });
      }
      case 'amigo': {
        const to = this.txt(b.to, 80); if (!to || to === uid) return J({ ok: false }, 400);
        if (b.accion === 'quitar') { this.sql.exec('DELETE FROM amigo WHERE (a=? AND b=?) OR (a=? AND b=?)', uid, to, to, uid); return J({ ok: true }); }
        if (this.bloqueado(uid, to)) return J({ ok: false, error: 'No disponible.' }, 403);
        const inv = this.one('SELECT * FROM amigo WHERE a=? AND b=?', to, uid);
        if (inv) { this.sql.exec("UPDATE amigo SET estado='amigos', ts=? WHERE a=? AND b=?", now, to, uid); return J({ ok: true, estado: 'amigos' }); }
        this.sql.exec("INSERT OR IGNORE INTO amigo(a,b,estado,ts) VALUES(?,?,'pendiente',?)", uid, to, now);
        return J({ ok: true, estado: 'enviada' });
      }
      case 'chats': {
        const rows = this.q(`SELECT CASE WHEN de=? THEN para ELSE de END o, MAX(id) mid, SUM(CASE WHEN para=? AND leido=0 THEN 1 ELSE 0 END) nl FROM msg WHERE de=? OR para=? GROUP BY o ORDER BY mid DESC LIMIT 60`, uid, uid, uid, uid);
        const lista = rows.filter(r => !this.bloqueado(uid, r.o)).map(r => { const m = this.one('SELECT texto,ts,de FROM msg WHERE id=?', r.mid); return { con: this.pub(this.one('SELECT * FROM perfil WHERE uid=?', r.o)) || { uid: r.o, nombre: 'Compañero' }, ultimo: m.texto, mio: m.de === uid, ts: m.ts, nl: r.nl }; });
        return J({ ok: true, lista });
      }
      case 'msgs': {
        const con = this.txt(b.con, 80);
        const rows = this.q('SELECT id,de,texto,ts FROM msg WHERE ((de=? AND para=?) OR (de=? AND para=?)) AND id>? ORDER BY id DESC LIMIT 100', uid, con, con, uid, b.desde | 0).reverse();
        this.sql.exec('UPDATE msg SET leido=1 WHERE para=? AND de=? AND leido=0', uid, con);
        return J({ ok: true, con: this.pub(this.one('SELECT * FROM perfil WHERE uid=?', con)), lista: rows.map(r => ({ id: r.id, mio: r.de === uid, texto: r.texto, ts: r.ts })), bloq: this.bloqueado(uid, con) });
      }
      case 'enviar': {
        const para = this.txt(b.para, 80), t = this.txt(b.texto, 1000);
        if (!para || !t || para === uid) return J({ ok: false }, 400);
        const p = this.one('SELECT * FROM perfil WHERE uid=?', para);
        if (!p || (!p.visible && !inst) || this.bloqueado(uid, para)) return J({ ok: false, error: 'No puedes escribirle a esta persona.' }, 403);
        this.sql.exec('INSERT INTO msg(de,para,texto,ts) VALUES(?,?,?,?)', uid, para, t, now);
        return J({ ok: true });
      }
      case 'preguntas': {
        const rows = this.q('SELECT p.*, (SELECT COUNT(*) FROM resp r WHERE r.pid=p.id) nr FROM preg p ORDER BY id DESC LIMIT 60').filter(r => !this.bloqueado(uid, r.uid));
        return J({ ok: true, lista: rows.map(r => ({ id: r.id, texto: r.texto, ts: r.ts, nr: r.nr, mio: r.uid === uid, de: this.pub(this.one('SELECT * FROM perfil WHERE uid=?', r.uid)) })) });
      }
      case 'pregunta': { const t = this.txt(b.texto, 600); if (!t) return J({ ok: false }, 400); this.sql.exec('INSERT INTO preg(uid,texto,ts) VALUES(?,?,?)', uid, t, now); return J({ ok: true }); }
      case 'respuestas': {
        const pid = b.pid | 0, pr = this.one('SELECT * FROM preg WHERE id=?', pid); if (!pr) return J({ ok: false, error: 'Esa pregunta ya no existe.' }, 404);
        const rows = this.q('SELECT * FROM resp WHERE pid=? ORDER BY id LIMIT 200', pid).filter(r => !this.bloqueado(uid, r.uid));
        return J({ ok: true, p: { id: pr.id, texto: pr.texto, ts: pr.ts, mio: pr.uid === uid, de: this.pub(this.one('SELECT * FROM perfil WHERE uid=?', pr.uid)) }, lista: rows.map(r => ({ id: r.id, texto: r.texto, ts: r.ts, mio: r.uid === uid, de: this.pub(this.one('SELECT * FROM perfil WHERE uid=?', r.uid)) })) });
      }
      case 'responder': { const pid = b.pid | 0, t = this.txt(b.texto, 800); if (!t || !this.one('SELECT 1 FROM preg WHERE id=?', pid)) return J({ ok: false }, 400); this.sql.exec('INSERT INTO resp(pid,uid,texto,ts) VALUES(?,?,?,?)', pid, uid, t, now); return J({ ok: true }); }
      case 'bloquear': { const o = this.txt(b.uid, 80); if (!o || o === uid) return J({ ok: false }, 400);
        if (b.on === false) this.sql.exec('DELETE FROM bloq WHERE uid=? AND otro=?', uid, o); else { this.sql.exec('INSERT OR IGNORE INTO bloq(uid,otro) VALUES(?,?)', uid, o); this.sql.exec('DELETE FROM amigo WHERE (a=? AND b=?) OR (a=? AND b=?)', uid, o, o, uid); }
        return J({ ok: true }); }
      case 'reportar': { const o = this.txt(b.uid, 80); this.sql.exec('INSERT INTO rep(de,contra,motivo,ref,ts) VALUES(?,?,?,?,?)', uid, o, this.txt(b.motivo, 300), this.txt(b.ref, 300), now); return J({ ok: true }); }
      case 'borrar': { const id = b.id | 0;
        if (b.tipo === 'preg') { const r = this.one('SELECT uid FROM preg WHERE id=?', id); if (!r || (r.uid !== uid && !inst)) return J({ ok: false }, 403); this.sql.exec('DELETE FROM resp WHERE pid=?', id); this.sql.exec('DELETE FROM preg WHERE id=?', id); }
        else if (b.tipo === 'resp') { const r = this.one('SELECT uid FROM resp WHERE id=?', id); if (!r || (r.uid !== uid && !inst)) return J({ ok: false }, 403); this.sql.exec('DELETE FROM resp WHERE id=?', id); }
        else if (b.tipo === 'msg') { const r = this.one('SELECT de FROM msg WHERE id=?', id); if (!r || (r.de !== uid && !inst)) return J({ ok: false }, 403); this.sql.exec('DELETE FROM msg WHERE id=?', id); }
        return J({ ok: true }); }
      case 'reportes': { if (!inst) return J({ ok: false }, 403);
        return J({ ok: true, lista: this.q('SELECT * FROM rep ORDER BY hecho, id DESC LIMIT 100').map(r => ({ ...r, deP: this.pub(this.one('SELECT * FROM perfil WHERE uid=?', r.de)), contraP: this.pub(this.one('SELECT * FROM perfil WHERE uid=?', r.contra)), vetado: !!(this.one('SELECT vetado FROM perfil WHERE uid=?', r.contra) || {}).vetado })) }); }
      case 'resolver': { if (!inst) return J({ ok: false }, 403); this.sql.exec('UPDATE rep SET hecho=1 WHERE id=?', b.id | 0); return J({ ok: true }); }
      case 'vetar': { if (!inst) return J({ ok: false }, 403); this.sql.exec('UPDATE perfil SET vetado=? WHERE uid=?', b.on === false ? 0 : 1, this.txt(b.uid, 80)); return J({ ok: true }); }
    }
    return J({ ok: false, error: 'Operación desconocida' }, 400);
  }
}
