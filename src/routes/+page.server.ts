import { fail, redirect } from '@sveltejs/kit';
import { db } from '$lib/server/db';
import { grupos, miembros } from '$lib/server/db/schema';
import { nuevoToken } from '$lib/server/tokens';
import { ejemploAlAzar } from '$lib/server/ejemplos';
import { guardarIdioma } from '$lib/server/idioma';
import { ipDe } from '$lib/server/intentos';
import { puedeCrear, registrarCreacion } from '$lib/server/creaciones';
import { MAX_NOMBRE_GRUPO, MAX_NOMBRE_PERSONA, recortar } from '$lib/limites';
import { esMoneda, monedaInicial } from '$lib/i18n/idiomas';
import type { Actions, PageServerLoad } from './$types';

// Una combinación distinta de placeholders en cada visita.
export const load: PageServerLoad = ({ locals }) => ({ ejemplo: ejemploAlAzar(locals.idioma) });

export const actions: Actions = {
	crear: async (event) => {
		const { request, locals } = event;
		const { idioma, t } = locals;
		const form = await request.formData();
		const nombre = recortar(form.get('nombre'), MAX_NOMBRE_GRUPO);
		const organizador = recortar(form.get('organizador'), MAX_NOMBRE_PERSONA);
		if (!nombre) return fail(400, { error: t.servidor.faltaGrupo, nombre, organizador });
		if (!organizador) return fail(400, { error: t.servidor.faltaTuNombre, nombre, organizador });

		// Tope de grupos por conexión (ver $lib/server/creaciones.ts). Solo cuentan los que sí se crean.
		const ip = ipDe(event);
		if (!puedeCrear(ip)) return fail(429, { error: t.servidor.muchosGrupos, nombre, organizador });

		const adminToken = nuevoToken(idioma);
		// La moneda inicial la propone el navegador según su zona horaria (ver monedaDeZona); si no
		// llega, o llega algo que no es una de las nuestras, se deduce del idioma del navegador.
		const propuesta = form.get('moneda');
		const moneda = esMoneda(propuesta)
			? propuesta
			: monedaInicial(idioma, request.headers.get('accept-language'));
		const g = db.insert(grupos).values({ nombre, adminToken, idioma, moneda }).returning().get();
		db.insert(miembros).values({ grupoId: g.id, nombre: organizador, token: nuevoToken(idioma) }).run();
		registrarCreacion(ip);

		// El panel no lleva el idioma en la dirección: que siga en el que venía.
		guardarIdioma(event, idioma);
		redirect(303, `/g/${adminToken}`);
	}
};
