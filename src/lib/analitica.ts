// Google Analytics y Google Ads, los dos a través de Tag Manager. Solo en las páginas públicas: en
// los links personales y en el panel la dirección es la llave y el título lleva nombres, y Google
// recibe las dos cosas de cada página donde está (ver +layout.svelte). Más en el README.
import {
  COOKIE,
  comoTexto,
  leerEleccion,
  permisosDeGoogle,
  segundosRestantes,
  type Eleccion,
  type Permisos
} from '$lib/consentimiento';

// Contenedor de Tag Manager (cuenta Intercambio). Vacío: no se carga nada de Google ni sale el aviso de cookies.
export const GTM_ID: string = 'GTM-T8D653RV';
// En cualquier otro lado (local, pruebas) el aviso funciona pero Google no se carga.
const DOMINIO = 'intercamb.io';

declare global {
  interface Window {
    dataLayer?: unknown[];
    google_tag_manager?: Record<string, unknown>;
  }
}

const enviar = (x: unknown) => (window.dataLayer ??= []).push(x);

// Las órdenes de permisos solo se reconocen si llega el objeto `arguments`, no un arreglo.
function gtag(..._orden: unknown[]) {
  enviar(arguments);
}

let cargado = false;
export const googleCargado = (): boolean => cargado;

export function cargarGoogle(permisos: Permisos): void {
  if (cargado || !GTM_ID || location.hostname !== DOMINIO) return;
  if (!permisos.analitica && !permisos.publicidad) return;
  cargado = true;
  // Este orden importa: los permisos tienen que estar puestos cuando arranca Tag Manager.
  gtag('consent', 'default', permisosDeGoogle({ analitica: false, publicidad: false }));
  gtag('consent', 'update', permisosDeGoogle(permisos));
  // Sin permiso de publicidad, que tampoco mande el código del anuncio por el que se llegó (gclid).
  gtag('set', 'ads_data_redaction', true);
  enviar({ 'gtm.start': Date.now(), event: 'gtm.js' });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.append(s);
}

// Manda un evento y espera a que salga, porque casi siempre después se cambia de página. Nunca más
// de un segundo, y nada si Google no cargó (sin permiso, bloqueador de anuncios, local).
export function medir(event: string): Promise<void> {
  return new Promise((listo) => {
    if (!window.google_tag_manager?.[GTM_ID]) return listo();
    setTimeout(listo, 1000);
    enviar({ event, eventCallback: listo, eventTimeout: 1000 });
  });
}

// ---------- La elección del aviso ----------

const cookies = (): [string, string][] =>
  document.cookie
    .split('; ')
    .filter(Boolean)
    .map((c) => [c.split('=')[0], c.slice(c.indexOf('=') + 1)]);

export const eleccionGuardada = (): Eleccion | null =>
  leerEleccion(cookies().find(([nombre]) => nombre === COOKIE)?.[1]);

export function guardarEleccion(permisos: Permisos): void {
  const seguro = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${COOKIE}=${comoTexto(permisos)}; Path=/; Max-Age=${segundosRestantes()}; SameSite=Lax${seguro}`;
}

// Quita lo que Google dejó guardado de lo que no tiene permiso.
export function borrarDeGoogle(permisos: Permisos): void {
  if (cargado) gtag('consent', 'update', permisosDeGoogle(permisos));
  for (const [nombre] of cookies()) {
    const sobra =
      (!permisos.analitica && /^_ga(_|$)/.test(nombre)) ||
      (!permisos.publicidad && /^_(gcl|gac)_/.test(nombre));
    if (!sobra) continue;
    // Google las pone en el dominio completo (.intercamb.io), pero según el caso también sin él.
    for (const dominio of ['', `; Domain=${location.hostname}`])
      document.cookie = `${nombre}=; Path=/; Max-Age=0${dominio}`;
  }
  if (!permisos.publicidad) {
    try {
      localStorage.removeItem('_gcl_ls');
    } catch {
      // El navegador no deja guardar nada: tampoco hay qué borrar.
    }
  }
}
