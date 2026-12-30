/* Puente entre la academia y el iPhone. Solo trabaja dentro de la app; en la pagina web no se carga.
   La academia (pantallas, fotos, letras) va DENTRO de la app. El curso protegido y los audios vienen del servidor, y los audios se pueden guardar en el telefono. */
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Browser } from '@capacitor/browser';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Share } from '@capacitor/share';
import { SplashScreen } from '@capacitor/splash-screen';
import { StatusBar, Style } from '@capacitor/status-bar';

const WEB = 'https://academia.elaprendizelectrico.com/', nada = () => {};
if (Capacitor.isNativePlatform() && !window.EAE_NATIVO) {
  document.documentElement.classList.add('eae-app');

  /* ---------- 1. audios: del telefono si estan guardados; si no, de internet ---------- */
  const IK = 'eaeNatAudios'; let I = {}; try { I = JSON.parse(localStorage.getItem(IK)) || {}; } catch (e) {}
  const guardaI = () => { try { localStorage.setItem(IK, JSON.stringify(I)); } catch (e) {} };
  let base = ''; const lista = Filesystem.getUri({ directory: Directory.Data, path: 'eae' }).then(r => { base = Capacitor.convertFileSrc(r.uri); }).catch(nada);
  /* devuelve la direccion buena de un archivo de la academia, o null si no hay que tocarla */
  const corto = u => { u = String(u || ''); if (u.startsWith(location.origin + '/')) u = u.slice(location.origin.length + 1); return u.replace(/^\.?\//, ''); };
  const nombre = c => c.split('?')[0].replace(/\//g, '__');
  const sitio = u => { const c = corto(u); if (!/^audio\//.test(c)) return null; const n = nombre(c); return I[n] && base ? base + '/' + n : WEB + c; };
  const D = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, 'src');
  Object.defineProperty(HTMLMediaElement.prototype, 'src', { configurable: true, enumerable: true, get() { return D.get.call(this); }, set(v) { D.set.call(this, sitio(v) || v); } });
  const SA = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (k, v) { if (k === 'src' && (this instanceof HTMLMediaElement || this instanceof HTMLSourceElement)) v = sitio(v) || v; return SA.call(this, k, v); };
  const AU = window.Audio; window.Audio = function (u) { const a = new AU(); if (u !== undefined) a.src = u; return a; }; window.Audio.prototype = AU.prototype;
  const F = window.fetch.bind(window);
  window.fetch = (u, o) => { const s = typeof u === 'string' ? sitio(u) : null; return F(s || u, o); };
  /* lo que llega escrito en la pagina (video, audio, fotos nuevas que esta version de la app no trae, y videos de YouTube) */
  const revisa = n => {
    if (n.nodeType !== 1) return;
    for (const e of [n, ...n.querySelectorAll('audio[src],video[src],source[src],video[poster],iframe[src]')]) {
      if (e instanceof HTMLMediaElement || e instanceof HTMLSourceElement) { const s = sitio(e.getAttribute('src')); if (s) { SA.call(e, 'src', s); if (e.parentElement instanceof HTMLMediaElement) e.parentElement.load(); } }
      if (e.tagName === 'IFRAME') { const m = /youtube(?:-nocookie)?\.com\/embed\/([\w-]{6,20})(\?[^#]*)?/.exec(e.src || ''); if (m) SA.call(e, 'src', WEB + 'video.html?v=' + m[1] + '&' + (m[2] || '').slice(1)); }
    }
  };
  new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) revisa(n); }).observe(document, { childList: true, subtree: true });
  addEventListener('error', e => { const t = e.target; if (!t || t === window || t._web || !/^(IMG|SCRIPT)$/.test(t.tagName)) return; const c = corto(t.src); if (t.tagName === 'IMG' && /^(fotos|assets|cursos|admin)\//.test(c)) { t._web = 1; t.src = WEB + c; } }, true);

  /* ---------- 2. guardar modulos sin internet ---------- */
  const existe = async u => { const c = corto(u); return !/^audio\//.test(c) || !!I[nombre(c)]; };
  const baja = async u => {
    const c = corto(u); if (!/^audio\//.test(c)) return 0; const n = nombre(c); if (I[n]) return I[n];
    const r = await F(WEB + c); if (!r.ok) throw new Error('http ' + r.status); const b = await r.blob();
    const d = await new Promise((s, j) => { const l = new FileReader(); l.onload = () => s(String(l.result).split(',')[1]); l.onerror = j; l.readAsDataURL(b); });
    await Filesystem.writeFile({ directory: Directory.Data, path: 'eae/' + n, data: d, recursive: true }); I[n] = b.size; guardaI(); return b.size;
  };
  const quita = async u => { const n = nombre(corto(u)); if (!I[n]) return; await Filesystem.deleteFile({ directory: Directory.Data, path: 'eae/' + n }).catch(nada); delete I[n]; guardaI(); };

  /* ---------- 3. la copia del curso, si el iPhone no trae «caches» ---------- */
  if (!window.caches) {
    const db = () => new Promise((s, j) => { const r = indexedDB.open('eae-caches', 1); r.onupgradeneeded = () => r.result.createObjectStore('c'); r.onsuccess = () => s(r.result); r.onerror = () => j(r.error); });
    const op = async (m, f) => { const d = await db(); return new Promise((s, j) => { const t = d.transaction('c', m), q = f(t.objectStore('c')); t.oncomplete = () => { s(q && q.result); d.close(); }; t.onerror = () => j(t.error); }); };
    const ab = n => ({ match: async u => { const x = await op('readonly', o => o.get(n + '|' + u)); return x ? new Response(x.b, { headers: x.h }) : undefined; }, put: async (u, r) => { const x = { b: await r.blob(), h: [...r.headers] }; await op('readwrite', o => o.put(x, n + '|' + u)); }, delete: async u => { await op('readwrite', o => o.delete(n + '|' + u)); return true; } });
    window.caches = { open: async n => ab(n), delete: async n => { await op('readwrite', o => o.delete(IDBKeyRange.bound(n + '|', n + '|\uffff'))); return true; }, match: async () => undefined, keys: async () => [] };
  }

  /* ---------- 4. recordatorios de estudio del iPhone: salen aunque la app este cerrada y sin internet ---------- */
  let per = 'default'; const lee = r => { per = r.display === 'granted' ? 'granted' : r.display === 'denied' ? 'denied' : 'default'; return per; };
  LocalNotifications.checkPermissions().then(lee).catch(nada);
  window.Notification = Object.assign(function () {}, { requestPermission: async cb => { const r = await LocalNotifications.requestPermissions().then(lee).catch(() => 'denied'); if (cb) cb(r); ult = ''; plan(); return r; } });
  Object.defineProperty(window.Notification, 'permission', { get: () => per });
  let ult = null;
  async function plan() {
    let p = null; try { p = (JSON.parse(localStorage.getItem('eaeAcademy1')) || {}).plan; } catch (e) {}
    const k = p && p.nt && per === 'granted' ? JSON.stringify([p.days, p.hr, p.mpd]) : 'no'; if (k === ult) return; ult = k;
    try {
      const v = await LocalNotifications.getPending(), m = v.notifications.filter(n => n.id >= 7000 && n.id < 7010); if (m.length) await LocalNotifications.cancel({ notifications: m.map(n => ({ id: n.id })) });
      if (k === 'no') return; const [h, mi] = String(p.hr || '19:00').split(':').map(Number);
      await LocalNotifications.schedule({ notifications: (p.days || []).map(d => ({ id: 7000 + d, title: 'Es tu hora de estudiar ⚡', body: 'Hoy te tocan ' + (p.mpd || 20) + ' minutos. Sigue donde te quedaste.', schedule: { on: { weekday: d + 1, hour: h, minute: mi }, allowWhileIdle: true } })) });
    } catch (e) { ult = null; }
  }
  setInterval(plan, 5000); setTimeout(plan, 1500);

  /* ---------- 5. detalles de una app de verdad ---------- */
  try { Object.defineProperty(navigator, 'standalone', { configurable: true, get: () => true }); } catch (e) {} // no pide «agregar a la pantalla de inicio»
  StatusBar.setStyle({ style: Style.Dark }).catch(nada);
  const lista1 = setInterval(() => { if (document.querySelector('#eaeGate .eg,#eaeGate .pt,.cat,.view.on')) { clearInterval(lista1); SplashScreen.hide({ fadeOutDuration: 250 }).catch(nada); } }, 80); setTimeout(() => SplashScreen.hide().catch(nada), 6000);
  addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.pri,.cx-go,.lsgo,.pgn'); if (b) Haptics.impact({ style: ImpactStyle.Light }).catch(nada);
    const a = e.target.closest && e.target.closest('a[href^="https://elaprendizelectrico.com/"],a[href^="https://verify.elaprendizelectrico.com/"]'); if (a) { e.preventDefault(); Browser.open({ url: a.href, toolbarColor: '#0f172a' }).catch(nada); }
  }, true);
  new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches('.fb.ok')) Haptics.notification({ type: NotificationType.Success }).catch(nada); else if (n.matches('.fb.no')) Haptics.notification({ type: NotificationType.Warning }).catch(nada); } }).observe(document, { childList: true, subtree: true });
  /* mandar o guardar un archivo (certificado, resume, tarjeta) con la hoja de compartir del iPhone */
  const manda = async (blob, n) => { const d = await new Promise(s => { const l = new FileReader(); l.onload = () => s(String(l.result).split(',')[1]); l.readAsDataURL(blob); }); const w = await Filesystem.writeFile({ directory: Directory.Cache, path: n, data: d }); await Share.share({ files: [w.uri] }); };
  navigator.canShare = () => true; navigator.share = async o => { if (o && o.files && o.files[0]) return manda(o.files[0], o.files[0].name || 'academia'); return Share.share({ title: o.title, text: o.text, url: o.url }); };
  const CL = HTMLAnchorElement.prototype.click; const des = a => { if (!a.hasAttribute('download') || !/^(blob|data):/.test(a.href)) return false; const n = a.getAttribute('download') || 'academia'; F(a.href).then(r => r.blob()).then(b => manda(b, n)).catch(nada); return true; };
  HTMLAnchorElement.prototype.click = function () { if (!des(this)) CL.call(this); };
  addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[download]'); if (a && des(a)) e.preventDefault(); }, true);
  App.addListener('resume', () => { plan(); dispatchEvent(new Event('focus')); }).catch(nada);
  const st = document.createElement('style'); st.textContent = '[data-push],#eaeInstPaso{display:none!important}.eae-app{-webkit-touch-callout:none}'; document.head.appendChild(st);
  window.EAE_NATIVO = { existe, baja, quita, plan, lista, version: 1 };
}
