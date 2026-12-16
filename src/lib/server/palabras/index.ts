import type { Idioma } from '$lib/i18n/idiomas';
import { PALABRAS as de } from './de';
import { PALABRAS as en } from './en';
import { PALABRAS as es } from './es';
import { PALABRAS as fr } from './fr';
import { PALABRAS as pt } from './pt';

// Una lista por idioma, todas con las reglas que explica es.ts. Que ninguna baje de unas 380
// palabras: con tres por link, de eso depende que no se puedan adivinar.
export const PALABRAS: Record<Idioma, readonly string[]> = { es, en, fr, pt, de };
