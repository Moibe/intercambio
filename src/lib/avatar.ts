// Avatares de iniciales: cada nombre siempre cae en el mismo color de la paleta del app.
const COLORES = ['#287cfb', '#e7131a', '#601aba', '#138a4f', '#f28c28', '#0aa2c0', '#d6336c'];

export function iniciales(nombre: string): string {
	const partes = nombre.trim().split(/\s+/).filter(Boolean);
	if (partes.length === 0) return '?';
	if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
	return (partes[0][0] + partes[1][0]).toUpperCase();
}

export function colorAvatar(nombre: string): string {
	let h = 0;
	for (const c of nombre) h = (h * 31 + c.charCodeAt(0)) >>> 0;
	return COLORES[h % COLORES.length];
}
