// Qué cae por el fondo según la época del año. Los rangos son de día y mes (inclusive) y
// se evalúan con la fecha local de quien abre la página.

export type Temporada =
  | 'nieve'
  | 'anio-nuevo'
  | 'corazones'
  | 'flores'
  | 'madres'
  | 'verano'
  | 'muertos';

export const TEMPORADAS: Temporada[] = [
  'nieve',
  'anio-nuevo',
  'corazones',
  'flores',
  'madres',
  'verano',
  'muertos'
];

// [desde, hasta] como MMDD. Si desde > hasta, el rango cruza el año nuevo.
// Gana el primero que coincida: por eso año nuevo va antes que la nieve.
// Fechas pensadas para que sirvan en varios países, no solo en México.
const RANGOS: { temporada: Temporada; desde: number; hasta: number }[] = [
  { temporada: 'anio-nuevo', desde: 1231, hasta: 101 }, // año nuevo: 31 dic – 1 ene
  { temporada: 'corazones', desde: 201, hasta: 215 }, // amor y amistad: 1–15 feb
  { temporada: 'flores', desde: 315, hasta: 430 }, // primavera y Pascua: 15 mar – 30 abr (Pascua cae a más tardar el 25 abr)
  { temporada: 'madres', desde: 501, hasta: 514 }, // día de las madres: 10 may en México y el 2.º domingo de mayo (8–14) en muchos otros países
  { temporada: 'verano', desde: 601, hasta: 831 }, // verano: jun – ago
  { temporada: 'muertos', desde: 1015, hasta: 1103 }, // Halloween y Día de Muertos: 15 oct – 3 nov
  { temporada: 'nieve', desde: 1104, hasta: 131 } // temporada de intercambios, Navidad y Reyes: 4 nov – 31 ene
];

export function temporadaPara(fecha: Date): Temporada | null {
  const mmdd = (fecha.getMonth() + 1) * 100 + fecha.getDate();
  for (const r of RANGOS) {
    const dentro =
      r.desde <= r.hasta ? mmdd >= r.desde && mmdd <= r.hasta : mmdd >= r.desde || mmdd <= r.hasta;
    if (dentro) return r.temporada;
  }
  return null;
}

// Para ver una temporada fuera de su fecha: ?temporada=corazones (o "ninguna").
export function temporadaForzada(valor: string | null): Temporada | null | undefined {
  if (valor === null) return undefined;
  if (valor === 'ninguna') return null;
  return (TEMPORADAS as string[]).includes(valor) ? (valor as Temporada) : undefined;
}
