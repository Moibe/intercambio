import type { RequestEvent } from '@sveltejs/kit';

// Freno para quien intenta adivinar links (/p/... y /g/...) probando combinaciones de palabras.
// Cada link que no existe cuenta como fallo de esa IP; al llegar a MAX_FALLOS dentro de VENTANA,
// la IP queda bloqueada CASTIGO y no abre NINGÚN link, ni los buenos: si no, podría seguir
// probando hasta atinarle. Vive en memoria: con un solo proceso de pm2 basta, y un reinicio
// (deploy) solo limpia los contadores.

const MAX_FALLOS = 10;
const VENTANA = 15 * 60_000;
const CASTIGO = 60 * 60_000;

type Registro = { fallos: number[]; hasta: number };
const porIp = new Map<string, Registro>();

// nginx manda X-Real-IP con la IP real del visitante y la sobrescribe si el cliente la trae;
// la app solo escucha en 127.0.0.1, así que nadie llega sin pasar por nginx. En local no hay
// nginx y se usa la dirección de la conexión.
export function ipDe(event: RequestEvent): string {
	return event.request.headers.get('x-real-ip') ?? event.getClientAddress();
}

export function estaBloqueada(ip: string, ahora = Date.now()): boolean {
	const r = porIp.get(ip);
	return !!r && r.hasta > ahora;
}

export function registrarFallo(ip: string, ahora = Date.now()): void {
	const r = porIp.get(ip) ?? { fallos: [], hasta: 0 };
	r.fallos = r.fallos.filter((t) => ahora - t < VENTANA);
	r.fallos.push(ahora);
	if (r.fallos.length >= MAX_FALLOS) {
		r.hasta = ahora + CASTIGO;
		r.fallos = [];
	}
	porIp.set(ip, r);
}

// Para el superadmin: IPs bloqueadas ahora o con fallos recientes.
export function bloqueos(ahora = Date.now()) {
	const lista: { ip: string; bloqueadaHasta: Date | null; fallos: number }[] = [];
	for (const [ip, r] of porIp) {
		const fallos = r.fallos.filter((t) => ahora - t < VENTANA).length;
		const bloqueada = r.hasta > ahora;
		if (bloqueada || fallos > 0) {
			lista.push({ ip, bloqueadaHasta: bloqueada ? new Date(r.hasta) : null, fallos });
		}
	}
	return lista.sort((a, b) => Number(!!b.bloqueadaHasta) - Number(!!a.bloqueadaHasta) || b.fallos - a.fallos);
}

export function desbloquear(ip: string): void {
	porIp.delete(ip);
}

// Limpieza para que el mapa no crezca sin fin.
setInterval(() => {
	const ahora = Date.now();
	for (const [ip, r] of porIp) {
		if (r.hasta <= ahora && r.fallos.every((t) => ahora - t >= VENTANA)) porIp.delete(ip);
	}
}, 10 * 60_000).unref();
