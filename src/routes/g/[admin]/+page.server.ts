import { error, fail, redirect } from '@sveltejs/kit';
import { and, count, desc, eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { asignaciones, deseos, exclusiones, grupos, miembros, sorteos } from '$lib/server/db/schema';
import { normalizarToken, nuevoToken } from '$lib/server/tokens';
import { marcarActividad } from '$lib/server/actividad';
import { sortear } from '$lib/server/sorteo';
import { fechaValida } from '$lib/detalles';
import type { Actions, PageServerLoad } from './$types';

function cargarGrupo(adminToken: string, locals: App.Locals) {
	if (locals.bloqueado) error(429, 'Hubo demasiados intentos con links que no existen desde tu conexión. Espera una hora y vuelve a abrir tu link.');
	const g = db
		.select()
		.from(grupos)
		.where(eq(grupos.adminToken, normalizarToken(adminToken)))
		.get();
	if (!g) error(404, 'Ese link de organizador no existe.');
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
	agregar: async ({ params, request, locals }) => {
		const grupo = cargarGrupo(params.admin, locals);
		const nombre = String((await request.formData()).get('nombre') ?? '').trim();
		if (!nombre) return fail(400, { error: 'Escribe un nombre.' });
		db.insert(miembros).values({ grupoId: grupo.id, nombre, token: nuevoToken() }).run();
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
			.set({ token: nuevoToken() })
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
		if (!a || !b || a === b) return fail(400, { error: 'Elige dos personas distintas.' });
		const ids = db
			.select({ id: miembros.id })
			.from(miembros)
			.where(eq(miembros.grupoId, grupo.id))
			.all()
			.map((m) => m.id);
		if (!ids.includes(a) || !ids.includes(b)) return fail(400, { error: 'Miembro inválido.' });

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
		const nombre = String((await request.formData()).get('nombre') ?? '').trim();
		if (!nombre) return fail(400, { error: 'Ponle nombre al sorteo (ej. Navidad 2026).', enSorteo: true });

		const [vigente] = ultimosSorteos(grupo.id, 1);
		const r = sortear(...datosParaSortear(grupo.id, vigente?.id));
		if (!r.ok) return fail(400, { error: r.motivo, enSorteo: true });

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
		if (!vigente) return fail(400, { error: 'Todavía no hay un sorteo que rehacer.', enSorteo: true });

		const r = sortear(...datosParaSortear(grupo.id, anteriorAlVigente?.id));
		if (!r.ok) return fail(400, { error: r.motivo, enSorteo: true });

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
		const nombre = String((await request.formData()).get('nombre') ?? '').trim();
		if (!nombre) return fail(400, { error: 'Escribe el nombre del sorteo.' });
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

		if (fechaTxt && !fechaValida(fechaTxt)) {
			return fail(400, { errorDetalles: 'Esa fecha no es válida.' });
		}
		if (presupuestoTxt && (!digitos || /[^\d$,.\s]/.test(presupuestoTxt))) {
			return fail(400, { errorDetalles: 'Escribe el presupuesto solo con números, por ejemplo 500.' });
		}
		const presupuesto = digitos ? Number(digitos) : null;
		if (presupuesto !== null && (presupuesto < 1 || presupuesto > 10_000_000)) {
			return fail(400, { errorDetalles: 'Ese presupuesto no parece correcto.' });
		}

		db.update(grupos)
			.set({ fecha: fechaTxt || null, presupuesto })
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
