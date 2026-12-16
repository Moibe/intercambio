import { IDIOMAS, PAGINAS, ruta } from '$lib/i18n/idiomas';
import { contacto } from '$lib/server/contacto';
import type { RequestHandler } from './$types';

// Solo las páginas públicas, cada una con sus versiones en los demás idiomas. Nunca /p, /g ni /super.
export const GET: RequestHandler = ({ url }) => {
	const paginas = PAGINAS.filter((p) => p !== 'privacidad' || contacto());
	const entradas = paginas.flatMap((pagina) => {
		const versiones = [
			...IDIOMAS.map((i) => ({ hreflang: i as string, href: url.origin + ruta(i, pagina) })),
			{ hreflang: 'x-default', href: url.origin + ruta('es', pagina) }
		]
			.map((v) => `<xhtml:link rel="alternate" hreflang="${v.hreflang}" href="${v.href}"/>`)
			.join('');
		return IDIOMAS.map((i) => `<url><loc>${url.origin}${ruta(i, pagina)}</loc>${versiones}</url>`);
	});
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entradas.join('\n')}
</urlset>
`;
	return new Response(xml, {
		headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'max-age=3600' }
	});
};
