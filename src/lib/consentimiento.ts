// Reglas del aviso de cookies: a quién se le pregunta, cómo se recuerda lo que eligió y qué permisos
// significa eso para Google. Sin nada del navegador, porque también las usa hooks.server.ts.
// Quien carga Google es analitica.ts; el aviso es Cookies.svelte.

export type Permisos = { analitica: boolean; publicidad: boolean };
export type Eleccion = Permisos & { fecha: number };

export const COOKIE = 'consentimiento';

// Si cambia para qué se usan las cookies, sube la versión: lo elegido antes deja de contar y se
// vuelve a preguntar.
const VERSION = 1;
const DIA = 24 * 60 * 60;
const VIGENCIA = 180 * DIA;

const ahora = () => Math.floor(Date.now() / 1000);

// Se guarda como "1.1.0.1797400000": versión, analítica, publicidad y cuándo se eligió (segundos).
export const comoTexto = (p: Permisos, fecha = ahora()): string =>
  [VERSION, Number(p.analitica), Number(p.publicidad), fecha].join('.');

// null = no ha elegido, o ya pasó el plazo, o el valor no es nuestro.
export function leerEleccion(valor: string | undefined): Eleccion | null {
  const m = /^(\d+)\.([01])\.([01])\.(\d{10})$/.exec(valor ?? '');
  if (!m || Number(m[1]) !== VERSION) return null;
  const fecha = Number(m[4]);
  // Un día de margen, por si el reloj de quien eligió va adelantado.
  if (segundosRestantes(fecha) <= 0 || fecha > ahora() + DIA) return null;
  return { analitica: m[2] === '1', publicidad: m[3] === '1', fecha };
}

export const segundosRestantes = (fecha = ahora()): number => fecha + VIGENCIA - ahora();

// En la Unión Europea, el Reino Unido y Suiza hay que pedir permiso antes de usar cookies de
// medición. Se sabe por la zona horaria del aparato, así no hace falta averiguar nada con la IP.
// Son todas las de Europe/ (aunque alguna sobre) y estos territorios con otro prefijo.
const CON_PERMISO_FUERA_DE_EUROPE = new Set([
  'Asia/Nicosia',
  'Asia/Famagusta',
  'Atlantic/Canary',
  'Atlantic/Madeira',
  'Atlantic/Azores',
  'Atlantic/Reykjavik',
  'Africa/Ceuta',
  'Arctic/Longyearbyen',
  'America/Cayenne',
  'America/Guadeloupe',
  'America/Martinique',
  'America/Marigot',
  'Indian/Reunion',
  'Indian/Mayotte'
]);

export function hayQuePreguntar(zona: string | undefined): boolean {
  // UTC, vacía o rara (hay navegadores que la esconden): no se sabe, así que se pregunta.
  if (!zona?.includes('/') || zona.startsWith('Etc/')) return true;
  return zona.startsWith('Europe/') || CON_PERMISO_FUERA_DE_EUROPE.has(zona);
}

// Permisos con los nombres de Google (Consent Mode v2).
export function permisosDeGoogle({ analitica, publicidad }: Permisos) {
  const p = (si: boolean) => (si ? 'granted' : 'denied');
  return {
    analytics_storage: p(analitica),
    ad_storage: p(publicidad),
    ad_user_data: p(publicidad),
    ad_personalization: p(publicidad),
    personalization_storage: p(publicidad),
    functionality_storage: 'granted',
    security_storage: 'granted'
  };
}
