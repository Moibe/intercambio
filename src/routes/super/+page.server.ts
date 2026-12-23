import { error, fail } from '@sveltejs/kit';
import { inArray, eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { grupos } from '$lib/server/db/schema';
import { bloqueos, desbloquear, estaBloqueada, ipDe, registrarFallo } from '$lib/server/intentos';
import { AVISAR_DESDE, POR_DIA, POR_HORA, creaciones, liberar } from '$lib/server/creaciones';
import { DIAS_ABANDONO, resumenGrupos } from '$lib/server/resumen';
import { cerrarSesion, iniciarSesion, passwordCorrecto, superConfigurado } from '$lib/server/super';
import type { Actions, PageServerLoad } from './$types';

// Superadmin: ve todos los grupos, depura los abandonados y libera IPs bloqueadas o en pausa.
// Sin SUPERADMIN_PASSWORD en el .env esta página no existe.

function soloSuper(locals: App.Locals) {
	if (!superConfigurado()) error(404, 'Not Found');
	if (!locals.esSuper) error(403, 'Tu sesión de superadmin expiró. Vuelve a entrar.');
}

export const load: PageServerLoad = ({ locals }) => {
	if (!superConfigurado()) error(404, 'Not Found');
	if (!locals.esSuper) return { autenticado: false as const };

	const lista = resumenGrupos();
	return {
		autenticado: true as const,
		grupos: lista,
		totales: {
			grupos: lista.length,
			participantes: lista.reduce((n, g) => n + g.participantes, 0),
			sorteos: lista.reduce((n, g) => n + g.sorteos, 0),
			vistos: lista.reduce((n, g) => n + (g.ultimoSorteo?.vistos ?? 0), 0),
			porVer: lista.reduce((n, g) => n + (g.ultimoSorteo ? g.ultimoSorteo.total - g.ultimoSorteo.vistos : 0), 0),
			deseos: lista.reduce((n, g) => n + g.deseos, 0),
			preguntas: lista.reduce((n, g) => n + g.preguntas, 0),
			respondidas: lista.reduce((n, g) => n + g.respondidas, 0),
			nuevosSemana: lista.filter((g) => Date.now() - g.creado.getTime() < 7 * 24 * 60 * 60_000).length
		},
		bloqueos: bloqueos(),
		creaciones: creaciones(),
		topes: { porHora: POR_HORA, porDia: POR_DIA, avisarDesde: AVISAR_DESDE },
		diasAbandono: DIAS_ABANDONO
	};
};

export const actions: Actions = {
	entrar: async (event) => {
		if (!superConfigurado()) error(404, 'Not Found');
		const ip = ipDe(event);
		if (estaBloqueada(ip)) {
			return fail(429, { error: 'Demasiados intentos fallidos desde tu conexión. Espera una hora.' });
		}
		const password = String((await event.request.formData()).get('password') ?? '');
		if (!passwordCorrecto(password)) {
			registrarFallo(ip);
			return fail(400, { error: 'Contraseña incorrecta.' });
		}
		iniciarSesion(event.cookies, event.url.protocol === 'https:');
		return { ok: true };
	},

	salir: async ({ cookies, url }) => {
		cerrarSesion(cookies, url.protocol === 'https:');
		return { ok: true };
	},

	borrar: async ({ request, locals }) => {
		soloSuper(locals);
		const id = Number((await request.formData()).get('id'));
		// En cascada: participantes, exclusiones, sorteos y asignaciones.
		db.delete(grupos).where(eq(grupos.id, id)).run();
		return { ok: true, borrados: 1 };
	},

	borrarAbandonados: async ({ locals }) => {
		soloSuper(locals);
		// Se recalcula aquí, no se confía en la lista que tenía abierta la página.
		const ids = resumenGrupos()
			.filter((g) => g.estado === 'abandonado')
			.map((g) => g.id);
		if (ids.length) db.delete(grupos).where(inArray(grupos.id, ids)).run();
		return { ok: true, borrados: ids.length };
	},

	desbloquear: async ({ request, locals }) => {
		soloSuper(locals);
		desbloquear(String((await request.formData()).get('ip') ?? ''));
		return { ok: true };
	},

	// Pone en ceros la cuenta de grupos creados de esa IP (ver $lib/server/creaciones.ts).
	liberar: async ({ request, locals }) => {
		soloSuper(locals);
		liberar(String((await request.formData()).get('ip') ?? ''));
		return { ok: true };
	}
};
