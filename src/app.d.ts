// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
import type { Idioma } from '$lib/i18n/idiomas';
import type { Textos } from '$lib/i18n/es';

declare global {
	namespace App {
		// interface Error {}
		interface Locals {
			// true si esta IP probó demasiados links que no existen (hooks.server.ts)
			bloqueado: boolean;
			// true si trae la cookie de sesión del superadmin (/super)
			esSuper: boolean;
			// Idioma de esta visita y sus textos (hooks.server.ts)
			idioma: Idioma;
			t: Textos;
		}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
