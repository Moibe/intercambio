import { env } from '$env/dynamic/private';

// Quién responde por el sitio, para la política de privacidad. Va en el .env porque el repo es
// público. Sin PRIVACY_CONTACT_EMAIL la política no existe (404, sin link en el pie ni en el mapa
// del sitio): promete atender a quien escriba, y sin correo no habría a dónde.

export function contacto(): { correo: string; responsable: string | null } | null {
	const correo = env.PRIVACY_CONTACT_EMAIL?.trim() ?? '';
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) return null;
	return { correo, responsable: env.PRIVACY_OPERATOR_NAME?.trim() || null };
}
