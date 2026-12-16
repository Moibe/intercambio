// Idioma y textos de la página actual, para componentes que no reciben `data`.
// Vienen de +layout.ts. Se usan dentro de $derived o de la plantilla para que sigan los cambios.
import { page } from '$app/state';
import type { Textos } from './es';
import type { Idioma } from './idiomas';

export const textos = (): Textos => page.data.t;
export const idiomaActual = (): Idioma => page.data.idioma;
