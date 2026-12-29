// Arma la carpeta www con la academia publica + el puente del iPhone.   node arma.mjs   (despues: npx cap sync ios, en la Mac de la nube)
import fs from 'fs'; import path from 'path'; import { execFileSync } from 'child_process'; import { createRequire } from 'module'; import { fileURLToPath } from 'url';
const R = path.dirname(fileURLToPath(import.meta.url)), O = path.resolve(process.env.ACADEMIA || path.join(R, '..')), W = path.join(R, 'www');
const { buildSync } = createRequire(import.meta.url)('esbuild');
fs.rmSync(W, { recursive: true, force: true }); fs.mkdirSync(W);
const SI = /^(index\.html|claude-bridge\.js|manifest\.json|icono-\d+\.png|cursos\/|fotos\/|fuentes\/|assets\/|admin\/insignia)/;
const L = execFileSync('git', ['ls-files', '-z'], { cwd: O }).toString().split('\0').filter(f => SI.test(f)); let kb = 0;
for (const f of L) { const d = path.join(W, f); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(path.join(O, f), d); kb += fs.statSync(d).size; }
buildSync({ entryPoints: [path.join(R, 'src/nativo.js')], bundle: true, minify: true, format: 'iife', target: 'safari16', outfile: path.join(W, 'nativo.js') });
if (process.env.PRUEBA) fs.copyFileSync(path.join(R, 'prueba/prueba.js'), path.join(W, 'prueba.js'));
let h = fs.readFileSync(path.join(W, 'index.html'), 'utf8');
h = h.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '').replace(/<link rel="(canonical|alternate)"[^>]*>/g, '').replace(/<meta (property="og:|name="twitter:|name="google-site)[^>]*>/g, '');
if (!/<head[^>]*>/.test(h)) throw new Error('index sin head'); h = h.replace(/<head[^>]*>/, m => m + '\n<script src="nativo.js"></script>' + (process.env.PRUEBA ? '<script src="prueba.js"></script>' : ''));
fs.writeFileSync(path.join(W, 'index.html'), h); console.log(L.length + ' archivos', (kb / 1048576).toFixed(1) + ' MB');
