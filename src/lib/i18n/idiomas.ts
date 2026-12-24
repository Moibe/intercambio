// Idiomas de la app, sus direcciones y cómo se escoge uno.
//
// - Páginas públicas (inicio, cómo funciona, privacidad): el idioma va en la dirección (/, /en, /fr,
//   /pt, /de) para que los buscadores las encuentren por separado. Español no lleva prefijo. Son las
//   únicas donde se carga Google (ver $lib/analitica.ts).
// - Links personales (/p, /g): la dirección es la misma para todos; el idioma sale de la cookie,
//   del navegador o del idioma con que se creó el grupo (ver hooks.server.ts).
//
// Para agregar un idioma: su archivo en esta carpeta, una línea en IDIOMAS, CARGADORES y SLUGS,
// sus ejemplos en $lib/server/ejemplos.ts y su imagen con `node scripts/og.mjs`.
import type { Textos } from './es';

export const IDIOMAS = ['es', 'en', 'fr', 'pt', 'de'] as const;
export type Idioma = (typeof IDIOMAS)[number];

export const NOMBRE_IDIOMA: Record<Idioma, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
  pt: 'Português',
  de: 'Deutsch'
};

// Cada idioma se descarga solo cuando hace falta.
const CARGADORES: Record<Idioma, () => Promise<Textos>> = {
  es: () => import('./es').then((m) => m.es),
  en: () => import('./en').then((m) => m.en),
  fr: () => import('./fr').then((m) => m.fr),
  pt: () => import('./pt').then((m) => m.pt),
  de: () => import('./de').then((m) => m.de)
};
export const cargarTextos = (idioma: Idioma): Promise<Textos> => CARGADORES[idioma]();

export const esIdioma = (x: unknown): x is Idioma => (IDIOMAS as readonly unknown[]).includes(x);

// ---------- Direcciones ----------

export type Pagina = 'inicio' | 'como' | 'privacidad';

// Ruta real dentro de src/routes
const INTERNA: Record<Pagina, string> = {
  inicio: '/',
  como: '/como-funciona',
  privacidad: '/privacidad'
};

const SLUGS: Record<Idioma, Record<Pagina, string>> = {
  es: { inicio: '', como: 'como-funciona', privacidad: 'privacidad' },
  en: { inicio: '', como: 'how-it-works', privacidad: 'privacy' },
  fr: { inicio: '', como: 'comment-ca-marche', privacidad: 'confidentialite' },
  pt: { inicio: '', como: 'como-funciona', privacidad: 'privacidade' },
  de: { inicio: '', como: 'so-funktioniert-es', privacidad: 'datenschutz' }
};

export const PAGINAS: Pagina[] = ['inicio', 'como', 'privacidad'];

export function ruta(idioma: Idioma, pagina: Pagina): string {
  const partes = [idioma === 'es' ? '' : idioma, SLUGS[idioma][pagina]].filter(Boolean);
  return '/' + partes.join('/');
}

const PUBLICAS = new Map<string, { idioma: Idioma; pagina: Pagina; interna: string }>();
for (const idioma of IDIOMAS)
  for (const pagina of PAGINAS)
    PUBLICAS.set(ruta(idioma, pagina), { idioma, pagina, interna: INTERNA[pagina] });

// '/fr/comment-ca-marche' → { idioma: 'fr', pagina: 'como', interna: '/como-funciona' }
export const paginaPublica = (pathname: string) =>
  PUBLICAS.get(pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname) ?? null;

// Idioma del prefijo, aunque la página no exista (para que el error salga en ese idioma).
export function idiomaDelPrefijo(pathname: string): Idioma | null {
  const p = pathname.split('/')[1];
  return esIdioma(p) ? p : null;
}

// ---------- Preferencia del navegador ----------

// Primer idioma del encabezado Accept-Language que la app habla, respetando los pesos (q=).
export function idiomaDelNavegador(encabezado: string | null): Idioma | null {
  return preferidos(encabezado).map((p) => p.split('-')[0]).find(esIdioma) ?? null;
}

// ¿Pidió algún idioma concreto, aunque no sea uno de los nuestros? ('*' no cuenta)
export const pidioAlguno = (encabezado: string | null): boolean => preferidos(encabezado).length > 0;

function preferidos(encabezado: string | null): string[] {
  return (encabezado ?? '')
    .split(',')
    .map((parte, i) => {
      const [codigo, ...resto] = parte.trim().toLowerCase().split(';');
      const q = resto.map((r) => /^\s*q=([\d.]+)/.exec(r)).find(Boolean)?.[1];
      return { codigo: codigo.trim(), q: q === undefined ? 1 : Number(q), i };
    })
    .filter((p) => p.codigo && p.codigo !== '*' && p.q > 0)
    .sort((a, b) => b.q - a.q || a.i - b.i)
    .map((p) => p.codigo);
}

// ---------- Moneda ----------

export const MONEDAS = ['$', '€', '£', 'R$', 'S/', 'CHF'] as const;
export type Moneda = (typeof MONEDAS)[number];
export const esMoneda = (x: unknown): x is Moneda => (MONEDAS as readonly unknown[]).includes(x);

// Con cuál empieza un grupo nuevo; el organizador la puede cambiar. Primero se pregunta por la zona
// horaria del aparato (monedaDeZona) y, si no dice nada, por el idioma del navegador (monedaInicial).
//
// La zona es mejor pista que el idioma: en América hay muchísimos navegadores puestos en "español
// (España)" o "English (UK)", y con el idioma solo, un grupo creado en México nacía en euros. La
// zona no sale del aparato: el inicio calcula aquí el símbolo y manda solo eso.

// Países que usan el euro (los 21 de la eurozona, los microestados, Montenegro y los territorios
// franceses de ultramar). Kosovo comparte zona con Serbia, así que no se puede distinguir, y
// Asia/Famagusta es el norte de Chipre, donde se usa la lira.
const ZONAS_EURO = new Set([
  'Europe/Amsterdam', 'Europe/Andorra', 'Europe/Athens', 'Europe/Berlin', 'Europe/Bratislava',
  'Europe/Brussels', 'Europe/Busingen', 'Europe/Dublin', 'Europe/Helsinki', 'Europe/Lisbon',
  'Europe/Ljubljana', 'Europe/Luxembourg', 'Europe/Madrid', 'Europe/Malta', 'Europe/Mariehamn',
  'Europe/Monaco', 'Europe/Nicosia', 'Europe/Paris', 'Europe/Podgorica', 'Europe/Riga',
  'Europe/Rome', 'Europe/San_Marino', 'Europe/Sofia', 'Europe/Tallinn', 'Europe/Vatican',
  'Europe/Vienna', 'Europe/Vilnius', 'Europe/Zagreb',
  'Asia/Nicosia', 'Africa/Ceuta', 'Atlantic/Canary', 'Atlantic/Madeira',
  'Atlantic/Azores', 'America/Cayenne', 'America/Guadeloupe', 'America/Martinique',
  'America/Marigot', 'America/St_Barthelemy', 'America/Miquelon', 'Indian/Reunion', 'Indian/Mayotte'
]);
const ZONAS_LIBRA = new Set([
  'Europe/London', 'Europe/Belfast', 'Europe/Jersey', 'Europe/Guernsey', 'Europe/Isle_of_Man',
  'Europe/Gibraltar'
]);
const ZONAS_FRANCO = new Set(['Europe/Zurich', 'Europe/Vaduz']);
const ZONAS_REAL = new Set([
  'America/Araguaina', 'America/Bahia', 'America/Belem', 'America/Boa_Vista',
  'America/Campo_Grande', 'America/Cuiaba', 'America/Eirunepe', 'America/Fortaleza',
  'America/Maceio', 'America/Manaus', 'America/Noronha', 'America/Porto_Velho', 'America/Recife',
  'America/Rio_Branco', 'America/Santarem', 'America/Sao_Paulo'
]);

// null = la zona no dice nada: viene escondida (UTC), o es de un país cuya moneda no está en la
// lista. En el resto de América se usa "$": es el símbolo de casi todos sus países.
export function monedaDeZona(zona: string | null | undefined): Moneda | null {
  if (!zona) return null;
  if (ZONAS_EURO.has(zona)) return '€';
  if (ZONAS_LIBRA.has(zona)) return '£';
  if (ZONAS_FRANCO.has(zona)) return 'CHF';
  if (ZONAS_REAL.has(zona)) return 'R$';
  if (zona === 'America/Lima') return 'S/';
  if (zona.startsWith('America/') || zona.startsWith('Australia/') || zona === 'Pacific/Auckland') return '$';
  return null;
}

// Por el idioma del navegador: lo que queda cuando la zona no dice nada o el formulario llega sin
// JavaScript.
export function monedaInicial(idioma: Idioma, encabezado: string | null): string {
  const region = preferidos(encabezado)
    .find((p) => p.startsWith(idioma + '-'))
    ?.split('-')[1];
  const porRegion: Record<string, string> = {
    es: '€', pt: '€', fr: '€', de: '€', at: '€', be: '€', ie: '€', lu: '€',
    gb: '£', br: 'R$', pe: 'S/', ch: 'CHF', ca: '$', us: '$', mx: '$'
  };
  const porIdioma: Record<Idioma, string> = { es: '$', en: '$', fr: '€', pt: 'R$', de: '€' };
  return (region && porRegion[region]) || porIdioma[idioma];
}
