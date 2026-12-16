import { error } from '@sveltejs/kit';
import { contacto } from '$lib/server/contacto';
import { POLITICA } from '$lib/server/privacidad';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ locals }) => {
	const datos = contacto();
	if (!datos) error(404, 'Not Found');
	return { politica: POLITICA[locals.idioma], contacto: datos };
};
