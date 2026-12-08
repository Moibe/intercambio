import { createHmac, timingSafeEqual } from 'node:crypto';
import type { Cookies } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';

// Sesión del superadmin (/super). Una sola contraseña, en SUPERADMIN_PASSWORD del .env.
// Sin esa variable el módulo no existe (404). La cookie es una firma derivada de la contraseña:
// si la contraseña cambia, todas las sesiones abiertas se cierran solas.

const COOKIE = 'super';
const UNA_SEMANA = 60 * 60 * 24 * 7;

export const superConfigurado = (): boolean => !!env.SUPERADMIN_PASSWORD;

const firma = (): string =>
	createHmac('sha256', env.SUPERADMIN_PASSWORD!).update('intercambio-superadmin-v1').digest('hex');

// Compara sin filtrar por tiempo cuántos caracteres coinciden.
function iguales(a: string, b: string): boolean {
	const ha = createHmac('sha256', 'comparar').update(a).digest();
	const hb = createHmac('sha256', 'comparar').update(b).digest();
	return timingSafeEqual(ha, hb);
}

export function esSuper(cookies: Cookies): boolean {
	if (!superConfigurado()) return false;
	const c = cookies.get(COOKIE);
	return !!c && iguales(c, firma());
}

export function passwordCorrecto(p: string): boolean {
	return superConfigurado() && iguales(p, env.SUPERADMIN_PASSWORD!);
}

// `secure` debe ser el mismo al poner y al borrar la cookie, o el navegador ignora el borrado.
const opciones = (secure: boolean) => ({
	path: '/',
	httpOnly: true,
	sameSite: 'strict' as const,
	secure
});

export function iniciarSesion(cookies: Cookies, secure: boolean): void {
	cookies.set(COOKIE, firma(), { ...opciones(secure), maxAge: UNA_SEMANA });
}

export function cerrarSesion(cookies: Cookies, secure: boolean): void {
	cookies.delete(COOKIE, opciones(secure));
}
