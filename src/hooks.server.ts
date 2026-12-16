import { redirect, type Handle } from '@sveltejs/kit';
import { cargarTextos, esIdioma, paginaPublica, ruta } from '$lib/i18n/idiomas';
import { elegirIdioma, guardarIdioma, idiomaPreferido } from '$lib/server/idioma';
import { estaBloqueada, ipDe, registrarFallo } from '$lib/server/intentos';
import { esSuper } from '$lib/server/super';

// 1) ¿Es el superadmin? (cookie firmada, ver $lib/server/super.ts)
// 2) Cuenta los links que no existen y marca a la IP bloqueada (ver $lib/server/intentos.ts).
//    El bloqueo lo aplican las páginas de /p y /g con error 429, para que se vea la página de error.
// 3) Los links personales y /super no deben salir en buscadores. Va en encabezado y no en
//    robots.txt: ese archivo es público (anunciaría /super) y bloquear ahí impide leer el noindex.
// 4) Decide el idioma de la visita y carga sus textos en locals.t.
export const handle: Handle = async ({ event, resolve }) => {
	const { url, request, isDataRequest } = event;
	const publica = paginaPublica(url.pathname);

	if (request.method === 'GET' || request.method === 'HEAD') {
		// El selector de idioma manda a ?idioma=fr: se guarda y se limpia la dirección.
		const pedido = url.searchParams.get('idioma');
		if (esIdioma(pedido) && !isDataRequest) {
			guardarIdioma(event, pedido);
			const destino = new URL(url);
			destino.searchParams.delete('idioma');
			if (publica) destino.pathname = ruta(pedido, publica.pagina);
			redirect(303, destino.href);
		}
		// El español no lleva prefijo.
		if (/^\/es(\/|$)/.test(url.pathname)) {
			const destino = new URL(url);
			destino.pathname = url.pathname.slice(3) || '/';
			redirect(308, destino.href);
		}
		// En el inicio sin prefijo, a cada quien a su idioma. Los buscadores no mandan preferencia,
		// así que ellos sí ven la página en español.
		if (url.pathname === '/') {
			const preferido = idiomaPreferido(event);
			if (preferido && preferido !== 'es') redirect(302, ruta(preferido, 'inicio') + url.search);
		}
	}

	event.locals.idioma = elegirIdioma(event);
	event.locals.t = await cargarTextos(event.locals.idioma);

	const res = await atender({
		event,
		resolve: (e) =>
			resolve(e, {
				transformPageChunk: ({ html }) => html.replace('%idioma%', event.locals.idioma)
			})
	});
	if (url.pathname === '/') res.headers.append('Vary', 'Accept-Language, Cookie');
	if (/^\/(p|g|super)(\/|$)/.test(url.pathname)) {
		res.headers.set('X-Robots-Tag', 'noindex, nofollow');
	}
	return res;
};

const atender: Handle = async ({ event, resolve }) => {
	event.locals.esSuper = esSuper(event.cookies);
	event.locals.bloqueado = false;
	if (!/^\/(p|g)\//.test(event.url.pathname)) return resolve(event);

	const ip = ipDe(event);
	event.locals.bloqueado = estaBloqueada(ip);
	const res = await resolve(event);
	if (res.status === 404 && !event.locals.bloqueado) registrarFallo(ip);
	return res;
};
