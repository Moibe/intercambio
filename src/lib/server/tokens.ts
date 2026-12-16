import { randomInt } from 'node:crypto';
import { eq } from 'drizzle-orm';
import { db } from '$lib/server/db';
import { grupos, miembros } from '$lib/server/db/schema';
import { PALABRAS } from '$lib/server/palabras';
import { esIdioma } from '$lib/i18n/idiomas';

// Links fáciles de recordar: tres palabras distintas separadas por guiones (sol-abrazo-canela),
// en el idioma con que se creó el grupo (sunny-otter-cookie).
// Los links viejos (10–14 letras y números al azar) siguen funcionando: se buscan tal cual.

function tresPalabras(lista: readonly string[]): string {
	const elegidas: string[] = [];
	while (elegidas.length < 3) {
		const p = lista[randomInt(lista.length)];
		if (!elegidas.includes(p)) elegidas.push(p);
	}
	return elegidas.join('-');
}

function enUso(token: string): boolean {
	return (
		!!db.select({ id: miembros.id }).from(miembros).where(eq(miembros.token, token)).get() ||
		!!db.select({ id: grupos.id }).from(grupos).where(eq(grupos.adminToken, token)).get()
	);
}

// Único entre los links de participantes Y de organizadores, para que una misma combinación
// nunca signifique dos cosas.
export function nuevoToken(idioma: string): string {
	const lista = PALABRAS[esIdioma(idioma) ? idioma : 'es'];
	for (let i = 0; i < 50; i++) {
		const t = tresPalabras(lista);
		if (!enUso(t)) return t;
	}
	throw new Error('No se encontró una combinación libre de palabras.');
}

// Para quien escribe el link a mano: "Sol Abrazo Canela", "sol_abrazo_canela" o con acentos
// llegan igual a "sol-abrazo-canela". No cambia los links viejos (ya son minúsculas y números).
export function normalizarToken(t: string): string {
	return t
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}
