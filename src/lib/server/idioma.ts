import type { RequestEvent } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { grupos, miembros } from '$lib/server/db/schema';
import { normalizarToken } from '$lib/server/tokens';
import {
	esIdioma,
	idiomaDelNavegador,
	idiomaDelPrefijo,
	paginaPublica,
	pidioAlguno,
	type Idioma
} from '$lib/i18n/idiomas';

const COOKIE = 'idioma';

export function guardarIdioma(event: RequestEvent, idioma: Idioma): void {
	event.cookies.set(COOKIE, idioma, {
		path: '/',
		maxAge: 60 * 60 * 24 * 365,
		httpOnly: true,
		sameSite: 'lax',
		secure: event.url.protocol === 'https:'
	});
}

// Lo que la persona ya escogió o, si no, lo que pide su navegador. Si pide solo idiomas que no
// tenemos (japonés, italiano…), inglés. null = no dijo nada.
export function idiomaPreferido(event: RequestEvent): Idioma | null {
	const guardado = event.cookies.get(COOKIE);
	if (esIdioma(guardado)) return guardado;
	const encabezado = event.request.headers.get('accept-language');
	return idiomaDelNavegador(encabezado) ?? (pidioAlguno(encabezado) ? 'en' : null);
}

export function elegirIdioma(event: RequestEvent): Idioma {
	const ruta = event.url.pathname;
	// El superadmin solo lo usa el dueño de la app.
	if (/^\/super(\/|$)/.test(ruta)) return 'es';
	const publica = paginaPublica(ruta);
	if (publica) return publica.idioma;
	return idiomaDelPrefijo(ruta) ?? idiomaPreferido(event) ?? idiomaDelGrupo(ruta) ?? 'es';
}

function idiomaDelGrupo(ruta: string): Idioma | null {
	const [, tipo, token] = ruta.split('/');
	if (!token || (tipo !== 'p' && tipo !== 'g')) return null;
	let limpio: string;
	try {
		limpio = normalizarToken(decodeURIComponent(token));
	} catch {
		return null;
	}
	const g =
		tipo === 'g'
			? db.select({ idioma: grupos.idioma }).from(grupos).where(eq(grupos.adminToken, limpio)).get()
			: db
					.select({ idioma: grupos.idioma })
					.from(miembros)
					.innerJoin(grupos, eq(grupos.id, miembros.grupoId))
					.where(eq(miembros.token, limpio))
					.get();
	return g && esIdioma(g.idioma) ? g.idioma : null;
}
