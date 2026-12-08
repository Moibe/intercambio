// Qué cae por el fondo según la época del año. Los rangos son de día y mes (inclusive) y
// se evalúan con la fecha local de quien abre la página.

export type Temporada = 'nieve' | 'corazones' | 'flores' | 'muertos';

export const TEMPORADAS: Temporada[] = ['nieve', 'corazones', 'flores', 'muertos'];

// [desde, hasta] como MMDD. Si desde > hasta, el rango cruza el año nuevo.
const RANGOS: { temporada: Temporada; desde: number; hasta: number }[] = [
  { temporada: 'corazones', desde: 201, hasta: 215 }, // amor y amistad: 1–15 feb
  { temporada: 'flores', desde: 315, hasta: 430 }, // primavera y Pascua: 15 mar – 30 abr (Pascua cae a más tardar el 25 abr)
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
