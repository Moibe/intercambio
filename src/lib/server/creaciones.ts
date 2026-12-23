// Freno para que un bot (o un agente) no cree grupos sin fin. Cada IP puede crear POR_HORA grupos
// en una hora y POR_DIA en un día; al llegar al tope se le pide esperar. Van holgados a propósito:
// una oficina entera, o mucha gente con datos móviles, sale a internet por la misma IP.
// Vive en memoria, igual que intentos.ts: un reinicio (deploy) pone la cuenta en ceros.
// nginx solo escucha en IPv4. Si un día escucha en IPv6 hay que contar por prefijo /64, porque ahí
// una sola persona puede cambiar de dirección cuantas veces quiera.

export const POR_HORA = 10;
export const POR_DIA = 30;
// Desde cuántos grupos en un día se le muestra esa IP al superadmin.
export const AVISAR_DESDE = 3;

const HORA = 60 * 60_000;
const DIA = 24 * HORA;

// Cuándo creó cada grupo esa IP en el último día, del más viejo al más nuevo.
const porIp = new Map<string, number[]>();

function delDia(ip: string, ahora: number): number[] {
	return (porIp.get(ip) ?? []).filter((t) => ahora - t < DIA);
}

// Hasta cuándo tiene que esperar para crear otro (0 = puede ya): hasta que salga de la ventana
// el grupo que la tiene llena.
function pausaHasta(tiempos: number[], ahora: number): number {
	const deLaHora = tiempos.filter((t) => ahora - t < HORA);
	return Math.max(
		tiempos.length >= POR_DIA ? tiempos[tiempos.length - POR_DIA] + DIA : 0,
		deLaHora.length >= POR_HORA ? deLaHora[deLaHora.length - POR_HORA] + HORA : 0
	);
}

export function puedeCrear(ip: string, ahora = Date.now()): boolean {
	return pausaHasta(delDia(ip, ahora), ahora) === 0;
}

export function registrarCreacion(ip: string, ahora = Date.now()): void {
	porIp.set(ip, [...delDia(ip, ahora), ahora]);
}

// Para el superadmin: las IPs en pausa y las que llevan varios grupos en el último día.
export function creaciones(ahora = Date.now()) {
	const lista: { ip: string; grupos: number; pausadaHasta: Date | null }[] = [];
	for (const ip of porIp.keys()) {
		const tiempos = delDia(ip, ahora);
		const hasta = pausaHasta(tiempos, ahora);
		if (hasta || tiempos.length >= AVISAR_DESDE) {
			lista.push({ ip, grupos: tiempos.length, pausadaHasta: hasta ? new Date(hasta) : null });
		}
	}
	return lista.sort((a, b) => Number(!!b.pausadaHasta) - Number(!!a.pausadaHasta) || b.grupos - a.grupos);
}

export function liberar(ip: string): void {
	porIp.delete(ip);
}

// Limpieza para que el mapa no crezca sin fin.
setInterval(() => {
	const ahora = Date.now();
	for (const ip of porIp.keys()) if (delDia(ip, ahora).length === 0) porIp.delete(ip);
}, 10 * 60_000).unref();
