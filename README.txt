ACADEMIA EAE (El Aprendiz Eléctrico): código completo
Versión: la misma que está hoy en Claude (1797589613-be55, 18-12-2026). 507 archivos.

CÓMO ESTÁ HECHA
- Es UNA sola página: index.html. Tiene todo el HTML, el CSS y el JavaScript: los 9 módulos,
  los simuladores, el examen, el certificado, Lina, la Oficina, los repasos, la práctica libre, etc.
- Carpetas:
  audio/   voces mp3 (bienvenida, lecciones, repasos "rs/", Lina) y audio/alejandro.json (audio en base64)
  fotos/   imágenes de herramientas, materiales, portada y logo
  fuentes/ tipografías del certificado (.woff)
- Para publicarla basta con subir todas las carpetas tal cual a un servidor estático (GitHub Pages sirve).
  Se puede abrir en local con cualquier servidor (por ejemplo: python -m http.server).

LIBRERÍAS
- NO usa React, Tailwind ni ningún framework. Es JavaScript puro (vanilla) y CSS propio.
- No necesita compilación (ni npm, ni build).
- Recursos externos (CDN):
  - qrcode-generator 1.4.4 (cdnjs): el código QR del certificado
  - Google Fonts: Anton y Montserrat
- APIs del navegador: Web Crypto (firma ECDSA P-256 del certificado), IndexedDB (guarda la llave de
  firma del instructor), localStorage, speechSynthesis y SpeechRecognition (voz y micrófono de reserva),
  canvas (genera el certificado en JPG y PDF).

LO QUE DEPENDE HOY DE CLAUDE (window.claude.use(...)): hay que reemplazarlo en la web propia
Busca en index.html "window.claude.use(" para encontrar cada punto.

1. 'user': quién es el usuario.
   - user.id(): identifica a cada alumno (UID).
   - user.isOwner(): decide si eres el instructor y ve la Oficina.
   - user.profiles(ids): nombres de los alumnos en la Oficina.
   Reemplazo: un inicio de sesión propio (por ejemplo Firebase Auth con Google o con correo), y una
   lista de correos de instructor para "isOwner". Sin esto cualquiera podría entrar a la Oficina:
   la protección real tiene que estar en el servidor o en las reglas de la base de datos.

2. 'db': base de datos compartida, con forma tipo Firestore: doc().get/set/onSnapshot y collection().onSnapshot.
   Colecciones: progress, solicitudes, practicas, certs, msjal, msjin, notas, agenda, envios.
   Documentos: acceso/lista (correos permitidos), acceso/llaves (llave PÚBLICA de firma).
   Reemplazo directo: Firebase Firestore (casi la misma forma de llamar), o Supabase.
   Hay que poner reglas: cada alumno lee y escribe solo lo suyo y el instructor lee todo.
   Los datos actuales de alumnos están en Claude y NO vienen en este zip: hay que exportarlos aparte.

3. 'sample': la IA de Lina (respuestas del chat, con herramientas: tools).
   El texto del prompt de Lina está en index.html: busca "Eres Lina".
   Reemplazo: una función de servidor (Cloudflare Worker, Vercel o Firebase Functions) que llame a la
   API de Claude de Anthropic con tu clave. La clave NUNCA va en index.html, solo en el servidor.

4. 'tts' y 'dictation': la voz de Lina y el micrófono dentro de Claude.
   Ya hay reserva con speechSynthesis y SpeechRecognition del navegador. En tu web propia el micrófono
   funciona con HTTPS (GitHub Pages lo tiene). SpeechRecognition funciona en Chrome y Safari; en Firefox no.

5. 'mcp' (Gmail): envío automático de correos desde tu Gmail.
   Se usa para el certificado, el aviso "te falta poco" y "tienes un mensaje de tu instructor".
   Reemplazo: un servicio de correo desde el servidor (Resend, SendGrid, EmailJS o Gmail API con OAuth).

6. 'downloads': descarga del certificado (JPG o PDF) y de la lista en CSV.
   Reemplazo: descarga normal del navegador (un enlace <a download> con URL.createObjectURL(blob)).

Si window.claude no existe, la app no se rompe: guarda el avance solo en el teléfono (localStorage),
no ve la Oficina y Lina usa respuestas de reserva. Para tener alumnos, Oficina y Lina con IA en tu web,
hay que reemplazar los puntos 1, 2 y 3.

CERTIFICADOS Y VERIFICADOR
- El QR apunta a https://llave1.github.io/verify/ (repositorio aparte, ya publicado).
- La llave PRIVADA de firma no está en ningún archivo: vive solo en el navegador del instructor
  (IndexedDB "eae-firma") y no se puede exportar. En la web propia, el navegador del instructor
  creará una llave nueva. Su parte pública hay que añadirla a keys.json del verificador.

SEGURIDAD
- Este zip no tiene contraseñas, llaves privadas ni claves de API.
- Los correos que aparecen (juan@gmail.com, correo@ejemplo.com) son solo ejemplos de los formularios.
