import type { Idioma } from '$lib/i18n/idiomas';
import { de } from './de';
import { en } from './en';
import { es, type Politica } from './es';
import { fr } from './fr';
import { pt } from './pt';

// Aparte de los demás textos porque es larga y solo hace falta en su página.
export const POLITICA: Record<Idioma, Politica> = { es, en, fr, pt, de };
