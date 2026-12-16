// Genera static/og/<idioma>.png (1200x630): la imagen que sale al pegar un link en WhatsApp, etc.
// Se corre a mano cuando cambian los textos o el dibujo:  node scripts/og.mjs
// Usa Edge o Chrome instalado (variable NAVEGADOR para indicar otro).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const navegador = [
	process.env.NAVEGADOR,
	'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
	'C:/Program Files/Google/Chrome/Application/chrome.exe',
	'/usr/bin/google-chrome'
].find((p) => p && existsSync(p));
if (!navegador) throw new Error('No encontré Edge ni Chrome: indica uno con NAVEGADOR.');

const TEXTOS = {
	es: ['Organiza tu intercambio de regalos', 'Con la familia, en el trabajo o con tus amigos'],
	en: ['Organize your gift exchange', 'With family, at work or with friends'],
	fr: ['Organise ton échange de cadeaux', 'En famille, au travail ou entre amis'],
	pt: ['Organize seu amigo secreto', 'Com a família, no trabalho ou com os amigos'],
	de: ['Organisiere dein Wichteln', 'Mit der Familie, bei der Arbeit oder mit Freunden']
};

// El mismo regalo de la app, sin la parte de Svelte.
const regalo = readFileSync('src/lib/Regalo.svelte', 'utf8')
	.match(/<svg[\s\S]*<\/svg>/)[0]
	.replace(/<svg[\s\S]*?>/, '<svg viewBox="10 14 100 104" width="400" height="416">')
	.replace(/<g class="destellos"[\s\S]*?<\/g>/, '');
const fuente = (f) => pathToFileURL(resolve('node_modules/@fontsource', f)).href;
const COPOS = [[70, 70, 34], [610, 60, 26], [1110, 90, 40], [560, 560, 30], [1090, 540, 28], [60, 520, 24]];

const tmp = mkdtempSync(join(tmpdir(), 'og-'));
mkdirSync('static/og', { recursive: true });
for (const [idioma, [titulo, lema]] of Object.entries(TEXTOS)) {
	const html = `<!doctype html><html lang="${idioma}"><meta charset="utf-8"><style>
@font-face{font-family:P;font-weight:700;src:url(${fuente('poppins/files/poppins-latin-700-normal.woff2')})}
@font-face{font-family:N;font-weight:400;src:url(${fuente('noto-sans/files/noto-sans-latin-400-normal.woff2')})}
*{box-sizing:border-box;margin:0}html,body{width:1200px;height:630px;overflow:hidden;background:#fff}
.o{position:relative;width:1200px;height:630px;display:flex;align-items:center;gap:56px;padding:0 80px 14px;border-bottom:14px solid #fac93d}
.t{flex:1}h1{font:700 68px/1.14 P;color:#414141;letter-spacing:-.02em}p{font:400 31px/1.4 N;color:#707070;margin-top:22px}
b{display:inline-block;margin-top:36px;padding:12px 26px;border-radius:999px;background:#287cfb;color:#fff;font:700 28px/1.3 P}
.c{position:absolute;opacity:.5}</style><div class="o">${COPOS.map(
		([x, y, s]) =>
			`<svg class="c" style="left:${x}px;top:${y}px" width="${s}" height="${s}" viewBox="0 0 24 24" stroke="#4b92fb" stroke-width="1.7" stroke-linecap="round" fill="none"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9.5 3.6L12 6l2.5-2.4M9.5 20.4L12 18l2.5 2.4"/></svg>`
	).join('')}${regalo}<div class="t"><h1>${titulo}</h1><p>${lema}</p><b>intercamb.io</b></div></div></html>`;
	const pagina = join(tmp, idioma + '.html');
	const salida = resolve('static/og', idioma + '.png');
	writeFileSync(pagina, html);
	rmSync(salida, { force: true });
	execFileSync(navegador, [
		'--headless=new', '--disable-gpu', '--hide-scrollbars', '--disable-extensions',
		'--allow-file-access-from-files', '--virtual-time-budget=3000',
		`--user-data-dir=${join(tmp, 'perfil-' + idioma)}`, '--window-size=1200,630',
		`--screenshot=${salida}`, pathToFileURL(pagina).href
	], { stdio: 'ignore' });
	// En Windows, Edge puede regresar antes de terminar de escribir la imagen.
	for (let i = 0; i < 60 && !existsSync(salida); i++) await new Promise((r) => setTimeout(r, 250));
	if (!existsSync(salida)) throw new Error('El navegador no generó ' + salida);
	console.log(salida);
}
try {
	rmSync(tmp, { recursive: true, force: true });
} catch {
	// Windows a veces tarda en soltar el perfil del navegador; es una carpeta temporal.
}
