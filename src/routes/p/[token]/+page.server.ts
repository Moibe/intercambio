import { error, fail, redirect } from '@sveltejs/kit';
import { and, asc, desc, eq, isNull } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { asignaciones, deseos, grupos, miembros, sorteos } from '$lib/server/db/schema';
import { normalizarToken } from '$lib/server/tokens';
import { marcarActividad } from '$lib/server/actividad';
import { limpiarEnlace } from '$lib/enlaces';
import type { Actions, PageServerLoad } from './$types';

const MAX_DESEOS = 20;

const deseosDe = (miembroId: number) =>
	db
		.select({ id: deseos.id, texto: deseos.texto, url: deseos.url })
		.from(deseos)
		.where(eq(deseos.miembroId, miembroId))
		.orderBy(asc(deseos.id))
		.all()
		// También limpia los links que se guardaron antes de que existiera la limpieza.
		.map((d) => ({ ...d, url: d.url ? limpiarEnlace(d.url) : null }));

function cargar(token: string, locals: App.Locals) {
	if (locals.bloqueado) error(429, 'Hubo demasiados intentos con links que no existen desde tu conexión. Espera una hora y vuelve a abrir tu link.');
	const yo = db.select().from(miembros).where(eq(miembros.token, normalizarToken(token))).get();
	if (!yo) error(404, 'Ese link no existe o ya fue reemplazado. Pídele uno nuevo al organizador.');
	const grupo = db.select().from(grupos).where(eq(grupos.id, yo.grupoId)).get()!;
	if (!locals.esSuper) marcarActividad(grupo.id);
	const sorteo = db
		.select()
		.from(sorteos)
		.where(eq(sorteos.grupoId, grupo.id))
		.orderBy(desc(sorteos.id))
		.get();
	return { yo, grupo, sorteo };
}

export const load: PageServerLoad = ({ params, locals }) => {
	const { yo, grupo, sorteo } = cargar(params.token, locals);
	// Si lo escribieron a mano ("Sol Abrazo Canela"), deja la dirección limpia.
	if (params.token !== yo.token) redirect(308, `/p/${yo.token}`);
	const companeros = db
		.select({ nombre: miembros.nombre })
		.from(miembros)
		.where(eq(miembros.grupoId, grupo.id))
		.all()
		.map((m) => m.nombre);

	let asignacion: { recibe: string; visto: Date | null } | null = null;
	// Deseos de quien me tocó: solo viajan al navegador cuando ya destapé mi resultado.
	let deseosDeQuienMeToco: ReturnType<typeof deseosDe> = [];
	if (sorteo) {
		const a = db
			.select({ recibeId: asignaciones.recibeId, visto: asignaciones.visto })
			.from(asignaciones)
			.where(and(eq(asignaciones.sorteoId, sorteo.id), eq(asignaciones.daId, yo.id)))
			.get();
		if (a) {
			const r = db.select({ nombre: miembros.nombre }).from(miembros).where(eq(miembros.id, a.recibeId)).get();
			asignacion = { recibe: r?.nombre ?? '?', visto: a.visto };
			if (a.visto) deseosDeQuienMeToco = deseosDe(a.recibeId);
		}
	}

	return {
		yo: { nombre: yo.nombre },
		grupo: { nombre: grupo.nombre, fecha: grupo.fecha, presupuesto: grupo.presupuesto },
		sorteo: sorteo ? { nombre: sorteo.nombre } : null,
		companeros,
		asignacion,
		misDeseos: deseosDe(yo.id),
		deseosDeQuienMeToco,
		maxDeseos: MAX_DESEOS
	};
};

export const actions: Actions = {
	// Marca que ya abrió su resultado (para que el organizador sepa quién falta).
	ver: async ({ params, locals }) => {
		const { yo, sorteo } = cargar(params.token, locals);
		if (!sorteo) return { ok: false };
		db.update(asignaciones)
			.set({ visto: new Date() })
			.where(
				and(eq(asignaciones.sorteoId, sorteo.id), eq(asignaciones.daId, yo.id), isNull(asignaciones.visto))
			)
			.run();
		return { ok: true };
	},

	agregarDeseo: async ({ params, request, locals }) => {
		const { yo } = cargar(params.token, locals);
		const form = await request.formData();
		const texto = String(form.get('texto') ?? '').trim().slice(0, 200);
		let url: string | null = String(form.get('url') ?? '').trim().slice(0, 500) || null;
		if (!texto) return fail(400, { errorDeseo: 'Escribe qué te gustaría.' });
		if (url) {
			// "tienda.com/cosa" también vale; solo se aceptan links http(s).
			if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
			try {
				const u = new URL(url);
				if (!['http:', 'https:'].includes(u.protocol) || !u.hostname.includes('.')) throw 0;
			} catch {
				return fail(400, { errorDeseo: 'Ese link no parece válido. Revísalo o déjalo vacío.' });
			}
			url = limpiarEnlace(url);
		}
		if (deseosDe(yo.id).length >= MAX_DESEOS) {
			return fail(400, {
				errorDeseo: `Tu lista ya tiene ${MAX_DESEOS} deseos. Quita alguno para agregar otro.`
			});
		}
		db.insert(deseos).values({ miembroId: yo.id, texto, url }).run();
		return { ok: true };
	},

	quitarDeseo: async ({ params, request, locals }) => {
		const { yo } = cargar(params.token, locals);
		const id = Number((await request.formData()).get('id'));
		db.delete(deseos).where(and(eq(deseos.id, id), eq(deseos.miembroId, yo.id))).run();
		return { ok: true };
	}
};
