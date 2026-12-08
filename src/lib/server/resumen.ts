import { db } from '$lib/server/db';
import { asignaciones, exclusiones, grupos, miembros, sorteos } from '$lib/server/db/schema';

// Vista de todos los grupos para el superadmin. Por privacidad NO incluye quién le regala a
// quién: solo conteos, fechas y cuántos ya vieron su resultado.

export const DIAS_ABANDONO = 30;
const DIA = 24 * 60 * 60_000;

export type Estado = 'abandonado' | 'sin-sortear' | 'en-curso' | 'completo';

export type ResumenGrupo = {
	id: number;
	nombre: string;
	adminToken: string;
	creado: Date;
	actividad: Date;
	participantes: number;
	exclusiones: number;
	sorteos: number;
	ultimoSorteo: { nombre: string; creado: Date; vistos: number; total: number } | null;
	estado: Estado;
};

const masReciente = (...fechas: (Date | null | undefined)[]): Date =>
	new Date(Math.max(...fechas.filter((f): f is Date => !!f).map((f) => f.getTime())));

export function resumenGrupos(ahora = new Date()): ResumenGrupo[] {
	// Todo en memoria: con cientos o miles de grupos sigue siendo instantáneo en SQLite.
	const gs = db.select().from(grupos).all();
	const ms = db.select({ grupoId: miembros.grupoId, creado: miembros.creado }).from(miembros).all();
	const ex = db.select({ grupoId: exclusiones.grupoId }).from(exclusiones).all();
	const ss = db.select().from(sorteos).all();
	const as = db
		.select({ sorteoId: asignaciones.sorteoId, visto: asignaciones.visto })
		.from(asignaciones)
		.all();

	const porGrupo = <T extends { grupoId: number }>(filas: T[]) => {
		const m = new Map<number, T[]>();
		for (const f of filas) m.set(f.grupoId, [...(m.get(f.grupoId) ?? []), f]);
		return m;
	};
	const msG = porGrupo(ms);
	const exG = porGrupo(ex);
	const ssG = porGrupo(ss);
	const asS = new Map<number, { visto: Date | null }[]>();
	for (const a of as) asS.set(a.sorteoId, [...(asS.get(a.sorteoId) ?? []), a]);

	return gs
		.map((g) => {
			const suyos = (ssG.get(g.id) ?? []).sort((a, b) => b.id - a.id);
			const ultimo = suyos[0];
			const asigUltimo = ultimo ? (asS.get(ultimo.id) ?? []) : [];
			const vistos = asigUltimo.filter((a) => a.visto).length;
			const actividad = masReciente(
				g.creado,
				g.actividad,
				...(msG.get(g.id) ?? []).map((m) => m.creado),
				...suyos.map((s) => s.creado),
				...suyos.flatMap((s) => (asS.get(s.id) ?? []).map((a) => a.visto))
			);

			// Un grupo que ya sorteó nunca es "abandonado": guarda el historial para no repetir.
			let estado: Estado;
			if (!ultimo) {
				estado = ahora.getTime() - actividad.getTime() > DIAS_ABANDONO * DIA ? 'abandonado' : 'sin-sortear';
			} else {
				estado = vistos >= asigUltimo.length ? 'completo' : 'en-curso';
			}

			return {
				id: g.id,
				nombre: g.nombre,
				adminToken: g.adminToken,
				creado: g.creado,
				actividad,
				participantes: (msG.get(g.id) ?? []).length,
				exclusiones: (exG.get(g.id) ?? []).length,
				sorteos: suyos.length,
				ultimoSorteo: ultimo
					? { nombre: ultimo.nombre, creado: ultimo.creado, vistos, total: asigUltimo.length }
					: null,
				estado
			};
		})
		.sort((a, b) => b.actividad.getTime() - a.actividad.getTime());
}
