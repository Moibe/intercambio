import type { Textos } from './i18n/es';

// Formato de la fecha y el presupuesto del intercambio. Hecho a mano (sin Intl) para que el
// servidor y el navegador produzcan exactamente el mismo texto.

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

// "Jueves 24 de diciembre de 2026", "Thursday, December 24, 2026"…
export function formatearFecha(iso: string, t: Textos): string {
  const d = aFecha(iso);
  if (!d) return iso;
  const f = t.fechas;
  return mayuscula(f.larga(f.dias[d.getDay()], d.getDate(), f.meses[d.getMonth()], d.getFullYear()));
}

export const mayuscula = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

// "faltan 14 días", "¡es mañana!", "¡es hoy!"; null si ya pasó.
// Se calcula en el navegador (con la fecha de quien lo ve), nunca en el servidor.
export function cuentaRegresiva(iso: string, hoy: Date, t: Textos): string | null {
  const d = aFecha(iso);
  if (!d) return null;
  const inicioHoy = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const dias = Math.round((d.getTime() - inicioHoy.getTime()) / 86_400_000);
  if (dias < 0) return null;
  if (dias === 0) return t.fechas.hoy;
  if (dias === 1) return t.fechas.manana;
  return t.fechas.faltan(dias);
}

// 1500 → "$1,500" en español, "1.500 €" en alemán. La moneda es la del grupo (no se convierte);
// lo que cambia con el idioma es cómo se escribe.
export function formatearPresupuesto(n: number, moneda: string, t: Textos): string {
  return t.dinero.formato(String(n).replace(/\B(?=(\d{3})+(?!\d))/g, t.dinero.miles), moneda);
}
