import { error, fail, redirect } from '@sveltejs/kit';
import { and, count, desc, eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { asignaciones, deseos, exclusiones, grupos, miembros, sorteos } from '$lib/server/db/schema';
import { normalizarToken, nuevoToken } from '$lib/server/tokens';
import { marcarActividad } from '$lib/server/actividad';
import { sortear } from '$lib/server/sorteo';
import { fechaValida } from '$lib/detalles';
import {
	MAX_NOMBRE_GRUPO,
	MAX_NOMBRE_PERSONA,
	MAX_NOMBRE_SORTEO,
	MAX_PARTICIPANTES,
	MAX_SORTEOS,
	recortar
} from '$lib/limites';
import { esMoneda } from '$lib/i18n/idiomas';
import type { Actions, PageServerLoad } from './$types';

function cargarGrupo(adminToken: string, locals: App.Locals) {
	if (locals.bloqueado) error(429, locals.t.error.bloqueado);
	const g = db
		.select()
		.from(grupos)
		.where(eq(grupos.adminToken, normalizarToken(adminToken)))
		.get();
	if (!g) error(404, locals.t.error.adminNoExiste);
	if (!locals.esSuper) marcarActividad(g.id);
	return g;
}

// Sorteos del grupo, del más reciente al más viejo.
function ultimosSorteos(grupoId: number, cuantos: number) {
	return db
		.select()
		.from(sorteos)
		.where(eq(sorteos.grupoId, grupoId))
		.orderBy(desc(sorteos.id))
		.limit(cuantos)
		.all();
}

// Lo que necesita sortear(): participantes, exclusiones y las asignaciones del sorteo
// contra el que no se debe repetir (si hay).
function datosParaSortear(grupoId: number, evitarSorteoId: number | undefined) {
	const ids = db
		.select({ id: miembros.id })
		.from(miembros)
		.where(eq(miembros.grupoId, grupoId))
		.all()
		.map((m) => m.id);
	const excl = db
		.select()
		.from(exclusiones)
		.where(eq(exclusiones.grupoId, grupoId))
		.all()
		.map((e) => ({ daId: e.miembroId, recibeId: e.excluidoId }));
	const evitar = evitarSorteoId
		? db
				.select({ daId: asignaciones.daId, recibeId: asignaciones.recibeId })
				.from(asignaciones)
				.where(eq(asignaciones.sorteoId, evitarSorteoId))
				.all()
		: [];
	return [ids, excl, evitar] as const;
}

export const load: PageServerLoad =({ params, url, locals }) => {
	const grupo = cargarGrupo(params.admin, locals);
	// Si lo escribieron a mano ("Sol Abrazo Canela"), deja la dirección limpia.
	if (params.admin !== grupo.adminToken) redirect(308, `/g/${grupo.adminToken}`);
	const lista = db.select().from(miembros).where(eq(miembros.grupoId, grupo.id)).all();
	const excl = db.select().from(exclusiones).where(eq(exclusiones.grupoId, grupo.id)).all();
	const historial = db
		.select()
		.from(sorteos)
		.where(eq(sorteos.grupoId, grupo.id))
		.orderBy(desc(sorteos.id))
		.all();
	const asig = historial.length
		? db
				.select()
				.from(asignaciones)
				.where(eq(asignaciones.sorteoId, historial[0].id))
				.all()
		: [];

	return {
		grupo,
		miembros: lista,
		exclusiones: excl,
		sorteos: historial,
		// Solo del sorteo más reciente, y solo quién ya abrió su resultado (no a quién le tocó:
		// el organizador también participa y no debe poder espiar).
		vistos: asig.map((a) => ({ daId: a.daId, visto: a.visto })),
		// Solo cuántos deseos anotó cada quien, no cuáles.
		deseos: db
			.select({ miembroId: deseos.miembroId, n: count() })
			.from(deseos)
			.innerJoin(miembros, eq(miembros.id, deseos.miembroId))
			.where(eq(miembros.grupoId, grupo.id))
			.groupBy(deseos.miembroId)
			.all(),
		origen: url.origin
	};
};

export const actions: Actions = {
	// Cambia el nombre del grupo. Lo ven también los participantes en su link.
	renombrar: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const nombre = recortar((await request.formData()).get('nombre'), MAX_NOMBRE_GRUPO);
		if (!nombre) return fail(400, { errorNombre: locals.t.servidor.faltaGrupo });
		db.update(grupos).set({ nombre }).where(eq(grupos.id, grupo.id)).run();
		return { ok: true };
	},

	agregar: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const nombre = recortar((await request.formData()).get('nombre'), MAX_NOMBRE_PERSONA);
		// enParticipantes: el aviso sale junto al formulario de agregar, no arriba de la página.
		if (!nombre) return fail(400, { error: locals.t.servidor.faltaNombre, enParticipantes: true });
		const ya = db.select({ n: count() }).from(miembros).where(eq(miembros.grupoId, grupo.id)).get();
		if ((ya?.n ?? 0) >= MAX_PARTICIPANTES) {
			return fail(400, {
				error: locals.t.servidor.muchosParticipantes(MAX_PARTICIPANTES),
				enParticipantes: true
			});
		}
		db.insert(miembros).values({ grupoId: grupo.id, nombre, token: nuevoToken(grupo.idioma) }).run();
		return { ok: true };
	},

	// Corrige el nombre de un participante. Su link personal y lo que le tocó en el sorteo siguen
	// igual: solo cambia cómo se llama.
	renombrarMiembro: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const form = await request.formData();
		const id = Number(form.get('id'));
		const nombre = recortar(form.get('nombre'), MAX_NOMBRE_PERSONA);
		if (!nombre) return fail(400, { errorPersona: locals.t.servidor.faltaNombre });
		const { changes } = db
			.update(miembros)
			.set({ nombre })
			.where(and(eq(miembros.id, id), eq(miembros.grupoId, grupo.id)))
			.run();
		// Sin cambios: esa persona no es de este grupo, o ya la quitaron desde otra pestaña.
		if (!changes) return fail(400, { errorPersona: locals.t.servidor.miembroInvalido });
		return { ok: true };
	},

	quitar: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const id = Number((await request.formData()).get('id'));
		db.delete(miembros).where(and(eq(miembros.id, id), eq(miembros.grupoId, grupo.id))).run();
		return { ok: true };
	},

	regenerar: async ({ params, request, locals }) => {
		// Nuevo link personal (si alguien lo compartió por error).
		const grupo = cargarGrupo(params.admin, locals);
		const id = Number((await request.formData()).get('id'));
		db.update(miembros)
			.set({ token: nuevoToken(grupo.idioma) })
			.where(and(eq(miembros.id, id), eq(miembros.grupoId, grupo.id)))
			.run();
		return { ok: true };
	},

	excluir: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const form = await request.formData();
		const a = Number(form.get('a'));
		const b = Number(form.get('b'));
		const mutua = form.get('mutua') === 'on';
		if (!a || !b || a === b) return fail(400, { error: locals.t.servidor.dosDistintas });
		const ids = db
			.select({ id: miembros.id })
			.from(miembros)
			.where(eq(miembros.grupoId, grupo.id))
			.all()
			.map((m) => m.id);
		if (!ids.includes(a) || !ids.includes(b)) return fail(400, { error: locals.t.servidor.miembroInvalido });

		const filas = [{ grupoId: grupo.id, miembroId: a, excluidoId: b }];
		if (mutua) filas.push({ grupoId: grupo.id, miembroId: b, excluidoId: a });
		db.insert(exclusiones).values(filas).onConflictDoNothing().run();
		return { ok: true };
	},

	quitarExclusion: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const id = Number((await request.formData()).get('id'));
		db.delete(exclusiones)
			.where(and(eq(exclusiones.id, id), eq(exclusiones.grupoId, grupo.id)))
			.run();
		return { ok: true };
	},

	// Otro intercambio (el del próximo año): el vigente queda en el historial y el nuevo evita
	// repetirlo.
	sortear: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const nombre = recortar((await request.formData()).get('nombre'), MAX_NOMBRE_SORTEO);
		if (!nombre) return fail(400, { error: locals.t.servidor.faltaSorteo(new Date().getFullYear()), enSorteo: true });
		const ya = db.select({ n: count() }).from(sorteos).where(eq(sorteos.grupoId, grupo.id)).get();
		if ((ya?.n ?? 0) >= MAX_SORTEOS) {
			return fail(400, { error: locals.t.servidor.muchosSorteos(MAX_SORTEOS), enSorteo: true });
		}

		const [vigente] = ultimosSorteos(grupo.id, 1);
		const r = sortear(...datosParaSortear(grupo.id, vigente?.id));
		if (!r.ok) return fail(400, { error: locals.t.servidor[r.motivo], enSorteo: true });

		db.transaction((tx) => {
			const s = tx
				.insert(sorteos)
				.values({ grupoId: grupo.id, nombre, sinRepetir: r.sinRepetir })
				.returning()
				.get();
			tx.insert(asignaciones)
				.values(r.pares.map((p) => ({ sorteoId: s.id, daId: p.daId, recibeId: p.recibeId })))
				.run();
			tx.update(grupos).set({ proximoSorteo: null }).where(eq(grupos.id, grupo.id)).run();
		});
		return { ok: true, sorteado: true, sinRepetir: r.sinRepetir };
	},

	// Rehacer el MISMO intercambio (cambió la lista o una exclusión): reemplaza el sorteo vigente
	// y sigue evitando repetir el intercambio anterior a él, no el que se está rehaciendo.
	rehacer: async ({ params, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const [vigente, anteriorAlVigente] = ultimosSorteos(grupo.id, 2);
		if (!vigente) return fail(400, { error: locals.t.servidor.nadaQueRehacer, enSorteo: true });

		const r = sortear(...datosParaSortear(grupo.id, anteriorAlVigente?.id));
		if (!r.ok) return fail(400, { error: locals.t.servidor[r.motivo], enSorteo: true });

		db.transaction((tx) => {
			tx.delete(sorteos).where(eq(sorteos.id, vigente.id)).run(); // en cascada: sus asignaciones
			const s = tx
				.insert(sorteos)
				.values({ grupoId: grupo.id, nombre: vigente.nombre, sinRepetir: r.sinRepetir })
				.returning()
				.get();
			tx.insert(asignaciones)
				.values(r.pares.map((p) => ({ sorteoId: s.id, daId: p.daId, recibeId: p.recibeId })))
				.run();
		});
		return { ok: true, sorteado: true, sinRepetir: r.sinRepetir };
	},

	guardarNombre: async ({ params, request, locals }) => {
		// Guarda el nombre del siguiente sorteo sin sortear todavía.
		const grupo = cargarGrupo(params.admin, locals);
		const nombre = recortar((await request.formData()).get('nombre'), MAX_NOMBRE_SORTEO);
		// errorSorteo: el aviso sale junto al campo del nombre, no en los avisos generales.
		if (!nombre) return fail(400, { errorSorteo: locals.t.servidor.faltaNombreSorteo });
		db.update(grupos).set({ proximoSorteo: nombre }).where(eq(grupos.id, grupo.id)).run();
		return { ok: true, nombreGuardado: true };
	},

	// Fecha y presupuesto del intercambio. Los dos son opcionales: vacío = quitarlo.
	guardarDetalles: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const form = await request.formData();
		const fechaTxt = String(form.get('fecha') ?? '').trim();
		// "$1,500" o "1500.00" → 1500 (se ignoran los centavos)
		const presupuestoTxt = String(form.get('presupuesto') ?? '').trim().replace(/[.,]\d{1,2}$/, '');
		const digitos = presupuestoTxt.replace(/[^\d]/g, '');
		const moneda = form.get('moneda');

		if (fechaTxt && !fechaValida(fechaTxt)) {
			return fail(400, { errorDetalles: locals.t.servidor.fechaInvalida });
		}
		if (presupuestoTxt && (!digitos || /[^\d$€£RSCHF/,.'\s]/.test(presupuestoTxt))) {
			return fail(400, { errorDetalles: locals.t.servidor.presupuestoNumeros });
		}
		const presupuesto = digitos ? Number(digitos) : null;
		if (presupuesto !== null && (presupuesto < 1 || presupuesto > 10_000_000)) {
			return fail(400, { errorDetalles: locals.t.servidor.presupuestoRaro });
		}

		db.update(grupos)
			.set({
				fecha: fechaTxt || null,
				presupuesto,
				moneda: esMoneda(moneda) ? moneda : grupo.moneda
			})
			.where(eq(grupos.id, grupo.id))
			.run();
		return { ok: true, detallesGuardados: true };
	},

	borrarSorteo: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const id = Number((await request.formData()).get('id'));
		db.delete(sorteos).where(and(eq(sorteos.id, id), eq(sorteos.grupoId, grupo.id))).run();
		return { ok: true };
	}
};
