import type { Reroute } from '@sveltejs/kit';
import { paginaPublica } from '$lib/i18n/idiomas';

// /fr/comment-ca-marche la atiende src/routes/como-funciona: una sola página para los 5 idiomas.
export const reroute: Reroute = ({ url }) => paginaPublica(url.pathname)?.interna;
