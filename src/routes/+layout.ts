import { cargarTextos } from '$lib/i18n/idiomas';
import type { LayoutLoad } from './$types';

// Los textos llevan funciones (plurales, nombres), que no pueden viajar desde el servidor: aquí
// se cargan de los dos lados, y el navegador solo descarga los del idioma que usa.
export const load: LayoutLoad = async ({ data }) => ({
	idioma: data.idioma,
	// ¿Existe la política de privacidad? (ver $lib/server/contacto.ts)
	hayPolitica: data.hayPolitica,
	t: await cargarTextos(data.idioma)
});
