import { contacto } from '$lib/server/contacto';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals, url }) => {
	// Leer la dirección hace que se vuelva a pedir al navegar a la página de otro idioma.
	void url.pathname;
	return { idioma: locals.idioma, hayPolitica: contacto() !== null };
};
