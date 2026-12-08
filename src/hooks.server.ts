import type { Handle } from '@sveltejs/kit';
import { estaBloqueada, ipDe, registrarFallo } from '$lib/server/intentos';
import { esSuper } from '$lib/server/super';

// 1) ¿Es el superadmin? (cookie firmada, ver $lib/server/super.ts)
// 2) Cuenta los links que no existen y marca a la IP bloqueada (ver $lib/server/intentos.ts).
//    El bloqueo lo aplican las páginas de /p y /g con error 429, para que se vea la página de error.
export const handle: Handle = async ({ event, resolve }) => {
	event.locals.esSuper = esSuper(event.cookies);
	event.locals.bloqueado = false;
	if (!/^\/(p|g)\//.test(event.url.pathname)) return resolve(event);

	const ip = ipDe(event);
	event.locals.bloqueado = estaBloqueada(ip);
	const res = await resolve(event);
	if (res.status === 404 && !event.locals.bloqueado) registrarFallo(ip);
	return res;
};
