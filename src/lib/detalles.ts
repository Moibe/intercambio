// Formato de la fecha y el presupuesto del intercambio. Hecho a mano (sin Intl) para que el
// servidor y el navegador produzcan exactamente el mismo texto.

export const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'
];

// 'AAAA-MM-DD' → Date a medianoche local (sin corrimientos por zona horaria).
function aFecha(iso: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  // Rechaza fechas que no existen (31 de febrero, etc.)
  return d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]) ? d : null;
}

export function fechaValida(iso: string): boolean {
  const d = aFecha(iso);
  return !!d && d.getFullYear() >= 2000 && d.getFullYear() <= 2100;
}

// "Jueves 24 de diciembre de 2026"
export function formatearFecha(iso: string): string {
  const d = aFecha(iso);
  if (!d) return iso;
  const dia = DIAS[d.getDay()];
  return `${dia[0].toUpperCase()}${dia.slice(1)} ${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`;
}

// "faltan 14 días", "¡es mañana!", "¡es hoy!"; null si ya pasó.
// Se calcula en el navegador (con la fecha de quien lo ve), nunca en el servidor.
export function cuentaRegresiva(iso: string, hoy: Date): string | null {
  const d = aFecha(iso);
  if (!d) return null;
  const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const dias = Math.round((d.getTime() - inicioHoy.getTime()) / 86_400_000);
  if (dias < 0) return null;
  if (dias === 0) return '¡es hoy!';
  if (dias === 1) return '¡es mañana!';
  return `faltan ${dias} días`;
}

// 1500 → "$1,500"
export function formatearPresupuesto(n: number): string {
  return '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}
