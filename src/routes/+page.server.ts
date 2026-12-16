import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { grupos, miembros } from '$lib/server/db/schema';
import { nuevoToken } from '$lib/server/tokens';
import { ejemploAlAzar } from '$lib/server/ejemplos';
import { guardarIdioma } from '$lib/server/idioma';
import { monedaInicial } from '$lib/i18n/idiomas';
import type { Actions, PageServerLoad } from './$types';

// Una combinación distinta de placeholders en cada visita.
export const load: PageServerLoad = ({ locals }) => ({ ejemplo: ejemploAlAzar(locals.idioma) });

export const actions: Actions = {
	crear: async (event) => {
		const { request, locals } = event;
		const { idioma, t } = locals;
		const form = await request.formData();
		const nombre = String(form.get('nombre') ?? '').trim();
		const organizador = String(form.get('organizador') ?? '').trim();
		if (!nombre) return fail(400, { error: t.servidor.faltaGrupo, nombre, organizador });
		if (!organizador) return fail(400, { error: t.servidor.faltaTuNombre, nombre, organizador });

		const adminToken = nuevoToken(idioma);
		const moneda = monedaInicial(idioma, request.headers.get('accept-language'));
		const g = db.insert(grupos).values({ nombre, adminToken, idioma, moneda }).returning().get();
		db.insert(miembros).values({ grupoId: g.id, nombre: organizador, token: nuevoToken(idioma) }).run();

		// El panel no lleva el idioma en la dirección: que siga en el que venía.
		guardarIdioma(event, idioma);
		redirect(303, `/g/${adminToken}`);
	}
};
