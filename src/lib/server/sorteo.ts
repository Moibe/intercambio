// Algoritmo del sorteo: asigna a cada miembro alguien a quien regalar, de modo que
//  - nadie se regale a sí mismo,
//  - se respeten las exclusiones (parejas, etc.),
//  - y, si se puede, nadie repita a quien le tocó en el sorteo anterior.
// Primero se reparte al azar: cada quien, en orden barajado, toma al primero de sus candidatos
// (también barajados) que siga libre. Si alguien se queda sin candidato libre, se le hace lugar
// moviendo a otros en cadena (emparejamiento por caminos de aumento). Así el tiempo no depende de
// la suerte: 200 personas con cualquier combinación de exclusiones salen en milisegundos, y un
// sorteo imposible se detecta igual de rápido.
// OJO: no volver a un "prueba y deshaz" (backtracking). Así era antes, y con 12 personas o más un
// sorteo imposible, o uno apretado como "los niños solo se regalan entre ellos", dejaba el
// servidor ocupado minutos u horas sin atender a nadie más.
// Si con "no repetir" no hay solución, lo intenta sin esa regla y lo reporta en `sinRepetir=false`.

export type Par = { daId: number; recibeId: number };

export type ResultadoSorteo =
	| { ok: true; pares: Par[]; sinRepetir: boolean }
	| { ok: false; motivo: 'pocos' | 'imposible' };

function barajar<T>(arr: T[]): T[] {
	const a = [...arr];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a;
}

function resolver(ids: number[], prohibido: Map<number, Set<number>>): Par[] | null {
	// A quién le puede regalar cada quien, en orden al azar.
	const candidatos = new Map<number, number[]>();
	for (const da of ids) {
		const noPuede = prohibido.get(da);
		candidatos.set(
			da,
			barajar(ids).filter((recibe) => recibe !== da && !noPuede?.has(recibe))
		);
	}
	const quienLeDa = new Map<number, number>(); // recibe → da

	// Le busca a `da` alguien a quien regalarle. Si todos sus candidatos ya tienen quien les dé,
	// intenta que alguno de esos se cambie a otro candidato (y así en cadena). `vistos` evita dar
	// vueltas: a cada persona se le busca lugar una sola vez por intento.
	function acomodar(da: number, vistos: Set<number>): boolean {
		const lista = candidatos.get(da)!;
		const libre = lista.find((recibe) => !quienLeDa.has(recibe));
		if (libre !== undefined) {
			quienLeDa.set(libre, da);
			return true;
		}
		for (const recibe of lista) {
			if (vistos.has(recibe)) continue;
			vistos.add(recibe);
			if (acomodar(quienLeDa.get(recibe)!, vistos)) {
				quienLeDa.set(recibe, da);
				return true;
			}
		}
		return false;
	}

	// El orden en que quedan los pares es este mismo, al azar: no dice nada de quién le tocó a quién.
	const dan = barajar(ids);
	for (const da of dan) if (!acomodar(da, new Set())) return null;

	const aQuien = new Map<number, number>();
	for (const [recibe, da] of quienLeDa) aQuien.set(da, recibe);
	return dan.map((da) => ({ daId: da, recibeId: aQuien.get(da)! }));
}

export function sortear(
	miembroIds: number[],
	exclusiones: Par[], // daId NO puede regalarle a recibeId
	anterior: Par[] // asignaciones del sorteo previo (a evitar)
): ResultadoSorteo {
	if (miembroIds.length < 2) {
		return { ok: false, motivo: 'pocos' };
	}
	const base = new Map<number, Set<number>>();
	for (const id of miembroIds) base.set(id, new Set());
	for (const e of exclusiones) base.get(e.daId)?.add(e.recibeId);

	// 1) Intento estricto: exclusiones + no repetir al del sorteo anterior.
	const estricto = new Map<number, Set<number>>();
	for (const [k, v] of base) estricto.set(k, new Set(v));
	for (const a of anterior) estricto.get(a.daId)?.add(a.recibeId);

	const r1 = resolver(miembroIds, estricto);
	if (r1) return { ok: true, pares: r1, sinRepetir: true };

	// 2) Relajado: solo exclusiones.
	const r2 = resolver(miembroIds, base);
	if (r2) return { ok: true, pares: r2, sinRepetir: anterior.length === 0 };

	return { ok: false, motivo: 'imposible' };
}
