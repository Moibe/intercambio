// Links de la lista de deseos.

// amazon.com, amazon.com.mx, amazon.es, amazon.co.uk… y sus links cortos.
const AMAZON = /(^|\.)amazon\.(com|[a-z]{2}|com\.[a-z]{2}|co\.[a-z]{2})$/;
const AMAZON_CORTO = /^(a\.co|amzn\.to|amzn\.eu|amzn\.asia)$/;
// Código del producto (ASIN) en las distintas formas de link de Amazon.
const ASIN = /\/(?:dp|gp\/product|gp\/aw\/d|exec\/obidos\/ASIN|o\/ASIN)\/([A-Z0-9]{10})(?=[/?#]|$)/i;

function host(url: string): string | null {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch {
    return null;
  }
}

export function esAmazon(url: string): boolean {
  const h = host(url);
  return !!h && (AMAZON.test(h) || AMAZON_CORTO.test(h));
}

// Un link de producto de Amazon queda como https://www.amazon.com.mx/dp/B0CYK2THCQ: sin el
// nombre largo ni los datos de rastreo y de sesión de quien lo copió. Cualquier otro link
// se queda igual.
export function limpiarEnlace(url: string): string {
  const h = host(url);
  if (!h || !AMAZON.test(h)) return url;
  const m = ASIN.exec(new URL(url).pathname);
  return m ? `https://${h}/dp/${m[1].toUpperCase()}` : url;
}
