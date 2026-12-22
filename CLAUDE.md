# CLAUDE.md — Academia EAE (versión de prueba fuera de Claude)

Este archivo explica cómo está armada la Academia El Aprendiz Eléctrico para que cualquier asistente (Claude Code, etc.) entienda el proyecto antes de cambiar algo.

## Dónde está publicada

- **Sitio en vivo (el enlace que se comparte):** https://academia.elaprendizelectrico.com/
- **Dirección anterior:** https://llave1.github.io/academia-eae/ (GitHub Pages la redirige con 301 al dominio propio).
- **Repositorio:** https://github.com/llave1/academia-eae
- **Rama:** `main`. GitHub Pages publica automáticamente lo que se sube a `main` (carpeta raíz).
- **Producción anterior (NO TOCAR):** https://llave1.github.io/academia/ (repo `llave1/academia`, portada y redirección de WhatsApp).
- **Verificador de certificados:** https://verify.elaprendizelectrico.com/ (repo aparte llave1/verify). La dirección anterior https://llave1.github.io/verify/ redirige con 301 conservando el '#...' del QR, así que los certificados ya emitidos siguen verificándose.

## Mapa de archivos

| Archivo / carpeta | Qué es |
|---|---|
| `index.html` | Página pública: solo bienvenida, registro y entrada. El curso lo entrega el servidor tras comprobar la sesión (ver «Curso protegido»). |
| `claude-bridge.js` | Adaptador que reemplaza las funciones que antes daba Claude (`window.claude.use(...)`). Se carga **antes** del script principal de `index.html`. |
| `audio/` | Voces en mp3 (lecciones, repasos `rs/`, bienvenida, Lina) y `audio/alejandro.json` (audio en base64). |
| `fotos/` | Imágenes de herramientas, materiales, portada, logo y Lina. |
| `fuentes/` | Tipografías del certificado (.woff). |
| `icono-180.png`, `icono-192.png`, `icono-512.png` | Íconos de la app para la pantalla de inicio. |
| `README.txt` | Notas originales del paquete exportado desde Claude. |
| `LEEME-PRUEBA.txt` | Resumen corto de la versión de prueba. |
| `.nojekyll` | Evita que GitHub Pages procese los archivos con Jekyll. |
| `admin/` | (Incluye la pantalla «Lina»: lo que aprendió, sin respuesta, voz pendiente y fallos comunes.) Página de administración aparte (20-12-2026): https://academia.elaprendizelectrico.com/admin/ — entra con el PIN de instructor; Resumen, Alumnos (buscador, filtros, ficha, contraseña temporal, quitar/devolver acceso, WhatsApp), Mensajes (`msjal`/`msjin`), Avisos y clase en vivo (`acceso/lista`), Ajustes. Instalable como «EAE Admin» (`admin/manifest.json`, íconos `admin/icono-admin-*.png`). Sesión en `localStorage` `eaeAdmin1`. Usa `GET /api/instructor/mailcount` (correos enviados hoy) y `POST /api/instructor/student-update` (corregir nombre, teléfono o correo; también actualiza `progress` y `acceso/lista`). Gráficas de registros y módulos, mensaje a varios alumnos (`msjin`), certificado en la ficha. Avisos push propios: `/push/sub` con `app:'admin'`; el servidor cambia la URL a `/admin/#mensajes` o `/admin/#alumnos`, y `sw.js` abre la ventana de admin. |
| `manifest.json` | Hace la app instalable (nombre "Academia EAE", ícono ⚡, pantalla completa). |
| `sw.js` | Service Worker: modo sin señal. HTML/JS primero desde internet (siempre la versión nueva); fotos y audios se guardan al usarlos. Si cambias su lógica, sube la versión `V`. |
| `portada.jpg` | Imagen 1200×630 de la vista previa al compartir el enlace (etiquetas `og:` del `<head>`). |

**Esta es ahora la única versión que se edita** (desde el 18-12-2026); la app dentro de Claude ya no se actualiza.
Orden al entrar un alumno nuevo: registro → "Instala la academia" (una vez, `instSheet`) → video de bienvenida → plan → módulos (afirmación una vez por módulo).

El código del Worker de Cloudflare **no** está en este repositorio público.


## Curso protegido (20-12-2026) — LEER ANTES DE EDITAR

- **`index.html` de este repositorio ya NO contiene el curso.** Es solo la página pública: bienvenida, registro y entrada (con `claude-bridge.js`) y un cargador.
- **El curso completo** (todo lo que antes era `index.html`) vive en la carpeta privada `C:\Users\famil\capcut-cli\cloudflare\academia-eae-api\app.html` y va empaquetado dentro del Worker. Se entrega con `GET /api/app` **solo con sesión válida** (alumno activo o instructor); sin sesión responde 401. Lleva `ETag` (el teléfono reutiliza su copia si no cambió).
- **Para cambiar el curso:** editar `app.html` en la carpeta privada → `npx wrangler deploy` en esa carpeta. No se sube a GitHub. Para probar en local, copiar `app.html` como `index.html` del servidor de pruebas.
- El cargador guarda el curso en el teléfono (Cache Storage `eae-curso`) para el modo sin señal; al cerrar sesión o si el servidor responde 401 (alumno desactivado o eliminado) se borra la copia y vuelve la bienvenida.
- Al terminar la entrada, `claude-bridge.js` recarga la página (`window.EAE_SHELL`) para que el cargador pida el curso.
- **Nunca** vuelvas a poner el contenido del curso en este repositorio público. Fotos, audios y `admin/` siguen públicos (no tienen datos de alumnos).
- Las versiones anteriores del curso siguen en el historial de git de este repositorio; borrarlas es una decisión aparte de Jesús.

## Cómo funciona `claude-bridge.js`

La app llama a `window.claude.use('user' | 'db' | 'sample' | 'tts' | 'dictation' | 'mcp' | 'downloads')`. El adaptador define `window.claude` y responde así:

- **`user` (acceso):**
  - **Registro (20-12-2026):** pantalla de bienvenida → «Soy nuevo»: nombre, correo, teléfono y cómo nos conociste → `POST /api/auth/start` envía un código de 6 dígitos al correo (Resend, desde hola@elaprendizelectrico.com; el correo trae un botón que abre `#vcode-NNNNNN`) → `POST /api/auth/verify` → crear contraseña → `POST /api/auth/password` (casilla «Mantener la sesión abierta», marcada por defecto; sesión de 365 días).
  - **Ya tengo cuenta:** correo + contraseña → `POST /api/auth/login` (si es temporal, obliga a crear una nueva). «¿Olvidaste tu contraseña?»: correo + últimos 4 del teléfono → `POST /api/auth/forgot` → código por correo → contraseña nueva. Cuentas antiguas: correo + código de 6 dígitos → `POST /api/login`, que pide crear contraseña. El acceso de instructor ya no se muestra: se entra con `/#instructor`.
  - **Soy el instructor:** la primera vez crea su PIN privado (4 a 6 números) con `POST /api/instructor/setup`; después entra con `POST /api/instructor/login`. El PIN se guarda como hash en la base D1, así que sirve desde cualquier dispositivo.
  - La sesión (token firmado) se guarda en `localStorage` (`eaeBridge2_session`). El alumno queda con `isOwner() = false`; el instructor con `isOwner() = true`, y solo él ve la Oficina.
  - Al registrarse o entrar, el nombre y el correo se guardan en `localStorage` (`eaeAcademy1`) para que la app no los vuelva a pedir.
- **`db` (base de datos en la nube):** implementa `DB.doc(ruta).get/set/onSnapshot` y `DB.collection(nombre).onSnapshot` contra `/api/db/*` del Worker, que lee y escribe en D1. Hay una copia local (`eaeBridge2_cache_<usuario>`) para que la pantalla cargue al instante, y se consulta al servidor cada ~12 segundos para ver cambios de otros dispositivos. Colecciones: `progress`, `solicitudes`, `practicas`, `certs`, `msjal`, `msjin`, `notas`, `agenda`, `envios`; documentos `acceso/lista` y `acceso/llaves`.
- **Oficina:** el adaptador agrega en la ficha de cada alumno su teléfono, quién lo recomendó y un botón **Desactivar / Reactivar acceso** (`POST /api/instructor/student-active`).
- **`sample` (Lina):** llama al servidor `lina-ia` (nunca a OpenRouter). Si Lina pide la herramienta `buscar_en_curso`, la búsqueda se hace en el navegador y se le devuelve el resultado. Si no hay conexión, Lina responde con un fragmento del curso.
- **`tts` y `dictation`:** devuelven `null`, y la app usa la voz (`speechSynthesis`) y el micrófono (`SpeechRecognition` / `webkitSpeechRecognition`, `es-US`) del navegador.
- **`downloads`:** descarga directa del navegador (Blob + `<a download>`) para el certificado JPG/PDF y el CSV de la Oficina.
- **`mcp` (correos):** los correos automáticos están desactivados; se avisa por WhatsApp.

## Servidor (Cloudflare, plan gratis)

- **Worker:** `academia-eae-api` → https://academia-eae-api.eae-aprendiz.workers.dev
- **Base de datos D1:** `academia-eae-db`
- **CORS:** acepta peticiones desde https://academia.elaprendizelectrico.com, https://verify.elaprendizelectrico.com y https://llave1.github.io (lista ALLOWED_ORIGINS en el código del Worker).
- **Secretos del Worker** (guardados como *secrets* en Cloudflare, nunca en este repo): `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `SESSION_SECRET`.

### Endpoints

| Método y ruta | Para qué sirve |
|---|---|
| `GET /api/health` | Comprobar que el Worker responde. |
| `POST /api/register` | Registro de alumno nuevo. Devuelve el código de 6 dígitos y la sesión. Avisa a Jesús por Telegram. |
| `POST /api/login` | Entrada de alumno con correo + código. |
| `POST /api/auth/start`, `/api/auth/resend`, `/api/auth/verify`, `/api/auth/password`, `/api/auth/login`, `/api/auth/forgot` | Registro con código por correo y contraseña (PBKDF2). Secreto del servidor: `RESEND_API_KEY` (solo el nombre; el valor está en Cloudflare). |
| `POST /api/instructor/temp-password` | Solo instructor: crea una contraseña temporal (botón «🔑 Crear contraseña temporal» en la ficha del alumno de la Oficina). |
| `GET /api/instructor/status` | Dice si el PIN de instructor ya fue creado. |
| `POST /api/instructor/setup` | Crea el PIN de instructor (solo si no existe). |
| `POST /api/instructor/login` | Entrada del instructor con su PIN (máximo 5 intentos). |
| `GET /api/instructor/students` | Lista de alumnos con teléfono, recomendación y estado activo (solo instructor). |
| `POST /api/instructor/student-active` | Desactiva o reactiva el acceso de un alumno (solo instructor). |
| `POST /api/instructor/student-code` | Genera un código nuevo de 6 dígitos para un alumno (solo instructor). El código se guarda como hash; el nuevo se muestra una vez en la ficha del alumno para copiarlo o enviarlo por WhatsApp. |
| `GET / PUT / DELETE /api/db/doc?path=col/id` | Leer, guardar o borrar un documento. |
| `GET /api/db/col?name=col` | Leer una colección completa. |
| `GET /api/me` | Datos de la sesión actual. |
| `POST /api/lina` | Apagada (410). Desde el 22-12-2026 Lina responde desde el servidor `lina-ia` (Workers AI, plan gratis; carpeta `lina-ia/`). |

Las rutas `/api/db/*`, `/api/instructor/students`, `/api/instructor/student-active`, `/api/instructor/student-code`, `/api/me` y `/api/lina` necesitan `Authorization: Bearer <token>`. Un alumno solo puede leer y escribir sus propios documentos y leer `acceso/lista`.

### Tablas de D1

- `docs (col, id, data, updated_at)`: todos los documentos de la academia (avance, solicitudes, mensajes, prácticas, certificados, lista de acceso).
- `students (email, uid, name, phone, referrer, pin_hash, active, created_at, last_login)`: alumnos registrados y el hash de su código.
- `config (key, value)`: hash del PIN de instructor y contadores de intentos.

## Reglas estrictas

1. **NUNCA** pongas secretos, llaves de API, tokens ni llaves privadas en este repositorio público. Los secretos van solo como *secrets* del Worker en Cloudflare.
2. **NUNCA** borres ni rompas `claude-bridge.js`, y mantenlo cargado antes del script principal de `index.html`. Sin él, la academia vuelve a depender de Claude y nadie puede entrar.
3. **NUNCA** toques el repositorio `llave1/academia` ni el enlace https://llave1.github.io/academia/.
4. Todo debe seguir costando **$0 al mes**: GitHub Pages, Cloudflare Workers Free, D1 Free, Workers AI (cuota gratis, con techo propio) y Telegram Bot API. No actives planes pagados.
5. **Los certificados se mantienen SOLO en inglés.**
6. El verificador de certificados ahora es https://verify.elaprendizelectrico.com/ (antes https://llave1.github.io/verify/, que redirige). No lo cambies a otra dirección. Si cambia la llave de firma del instructor, hay que agregar su parte pública a keys.json de ese verificador. Si cambia la llave de firma del instructor, hay que agregar su parte pública a `keys.json` de ese verificador.
7. Todo texto visible para los alumnos va en español; los nombres de materiales eléctricos se quedan en inglés.

## Cambios del 18-12-2026 (GB-191)

- Menú inferior: se quitó «Continuar». Alumno: Inicio · Práctica · Mi avance · Sala. Instructor: los mismos + Oficina. El botón grande de continuar sigue en Inicio (`#hgo`).
- Práctica: botón «Repasar mis fallos» con el número de fallos pendientes (`#rfbtn`, vista `#v-repaso`, lista `P.err`).
- Sala de reuniones: tercera pestaña «📌 Avisos» (`#clav`). Los avisos se guardan en `acceso/lista.avisos` (mismo patrón que la práctica en vivo `vivo`). El instructor publica y borra; los alumnos ven los más nuevos primero. Vistos en `localStorage` `eae_avisos_visto`.
- Oficina: 4 pestañas (Registros · Alumnos · Prácticas · Administración), 4 indicadores, filtros rápidos de alumnos y «Generar nuevo código» en la ficha.
- Módulos 1–3: índice rápido arriba; Módulo 1 y 2 con «Resumen de bolsillo»; Módulo 2 con Vivo–Muerto–Vivo y checklist de EPP; Módulo 3 con «Quemar una pulgada» y mitades rápidas. Módulo 4: filtros por uso arriba de `#tools` (el juego «Órdenes del foreman» ya existía).
- Fotos: `fotos/tablero-eae.webp` y `fotos/portada-eae2.webp` (los JPG viejos se conservan por si un teléfono tiene guardada la versión anterior). El CSS nuevo va dentro del `<style>` del `<head>`; no usar el `</style>` que está dentro del SVG del certificado.

## Cambios del 18-12-2026 (GB-192)

- **Oficina · pestaña «🎓 Certificados»** (5 pestañas: Registros · Alumnos · Prácticas · Certificados · Administración). Incluye «Crear y validar certificado» (nombre, fecha, horas prácticas, formato, nota interna): genera código `EAE-XXXX-XXXX`, firma ECDSA P-256 con `signKey()` y el mismo payload `vArr` (`GHV + '#' + vd + '.' + sig`), registra la llave con `regKey` y guarda en `acceso/certs_manuales` (`{list:[...]}`). Debajo, el «Archivo de todos los certificados emitidos» (alumnos + manuales) con buscador y botones Descargar PNG, Copiar enlace, WhatsApp, Abrir verificación QR y Eliminar (solo manuales, con confirmación). El verificador rápido por código se movió de Prácticas a esta pestaña.
- **Ficha del alumno** (perfil desde `#tgrid` y fichas de `#team`): estado del certificado (obtenido con código y fecha, o «Todavía no lo obtiene»), «Tiempo en terminar» (desde `startedAt` hasta la aprobación de la práctica) y botones para recuperar/reenviar el certificado. Las tarjetas de alumnos con certificado llevan la etiqueta «🎓 Certificado».
- **Módulo 6 (Videoteca):** al tocar un video se abre un reproductor embebido de YouTube (nocookie, 16:9) dentro de la tarjeta, con «Abrir en YouTube ↗» y «Cerrar video»; palomita «✓ Visto» y contador «Has visto X de 15 videos» (usa `P.vw`); índice rápido de los 10 bloques (salta a la lección correcta) y «Tabla de bolsillo de doblado». Se muestran solo en las lecciones que tienen videos.
- **Módulo 7 (Simulador), lección «Lo que pide el NEC al doblar EMT»:** mini-taller interactivo de errores reales (Dog-leg, Tubo aplastado, Pasado de ángulo) con SVG comparativo, pregunta de 1 toque y consejo de Lina; y contador «Regla de los 360° del NEC» con barra verde/amarilla/roja.
- **Examen final:** mensaje de aprobado nuevo (coordinar la práctica con el instructor), desglose por área, fallos guardados en `P.err` con botón «🔁 Repasar mis fallos», y 4 preguntas nuevas (Vivo–Muerto–Vivo, quemar una pulgada, NEC 358.26 360°, dog-leg).
- **Práctica presencial:** en todos los textos se aclara que es **solamente en Charlotte, Carolina del Norte**; la virtual en vivo es desde cualquier lugar.
- Nota técnica: el script principal está dentro de un bloque `{ ... }`; el código nuevo debe ir antes de esa llave de cierre para ver `$`, `OWNER`, etc.

## Dominio propio (GB-193, 18-12-2026)

- **Dominio:** elaprendizelectrico.com (registrado en Cloudflare, cuenta de Jesús).
- **DNS en Cloudflare:**
  - CNAME academia -> llave1.github.io, **solo DNS** (nube gris), para que GitHub Pages emita el certificado HTTPS.
  - CNAME verify -> llave1.github.io, **solo DNS** (nube gris).
  - A @ -> 192.0.2.1, CNAME www, academiaeae y academia-eae -> elaprendizelectrico.com, todos **proxied** (nube naranja).
  - Regla de redirección (Single Redirect): elaprendizelectrico.com, www, academiaeae y academia-eae -> 301 -> https://academia.elaprendizelectrico.com/.
- **GitHub Pages:** el archivo CNAME en la raíz de llave1/academia-eae dice academia.elaprendizelectrico.com; el de llave1/verify dice verify.elaprendizelectrico.com. HTTPS forzado activado en ambos.
- **Correo (Cloudflare Email Routing, gratis):** hola@ y cursos@ de elaprendizelectrico.com reenvían al Gmail de Jesús.
- **Rutas:** todos los recursos de la academia son relativos (fotos/..., audio/..., manifest.json con start_url "./"), así que funcionan igual en la raíz del dominio propio.
- **Enlaces actualizados en index.html:** og:url, og:image, twitter:image, canonical, APPURL, enlaces de WhatsApp de aprobación y código, base del QR GHV y el texto impreso del certificado «Verify at verify.elaprendizelectrico.com» (sigue en inglés).
- **Nota:** el almacenamiento local del navegador (localStorage, IndexedDB con la llave de firma del instructor) es por dominio. Al pasar al dominio nuevo, las sesiones guardadas en la dirección anterior no se ven allí.
