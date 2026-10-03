import { stripDiacritics } from '../text';
import type { ConjugationGroup } from './types';

const DEFAULT_VERB = 'fi';

/** Auxiliare, pronume și particule scrise înaintea verbului: „nu citi”, „am citit”, „s-a dus”. */
const LEADING_PARTICLES =
  /^(?:(?:m|te|s|ne|v|l|le|i|mi|ți|ti|ni|vi)-(?:am|ai|a|ați|ati|au|aș|as|ar)|a|să|sa|nu|o|am|ai|ați|ati|au|voi|vei|va|vom|veți|veti|vor|aș|as|ar|fi|mă|ma|te|se|ne|vă|își|isi|îmi|imi|îți|iti)\s+(?=\S)/;

/** „a-și aminti”, „a-ți aminti”. */
const REFLEXIVE_INFINITIVE = /^a\s*-\s*(?:și|si|mi|ți|ti)\s+/;

/** Reduce textul scris de utilizator la verbul propriu-zis. Fără nicio literă, rezultatul este „fi”. */
export function cleanVerbInput(raw: string): string {
  let cleaned = raw
    .normalize('NFC')
    .toLowerCase()
    // Unele tastaturi scriu ş și ţ cu sedilă în loc de virgulă.
    .replaceAll('ş', 'ș')
    .replaceAll('ţ', 'ț')
    .replace(/[^a-zăâîșț\s-]/g, ' ')
    .trim()
    .replace(REFLEXIVE_INFINITIVE, '');

  while (LEADING_PARTICLES.test(cleaned)) cleaned = cleaned.replace(LEADING_PARTICLES, '');

  return !cleaned || cleaned === 'a' ? DEFAULT_VERB : cleaned;
}

/** Grupa de conjugare, după terminația infinitivului. */
export function determineGroup(infinitive: string): ConjugationGroup {
  const plain = stripDiacritics(infinitive);
  // „crea”, „agrea”, „împerechea”, „veghea” se termină în -ea, dar sunt de grupa I.
  if (plain.endsWith('ea') && !/(?:cr|gr|ch|gh)ea$/.test(plain)) return 2;
  if (plain.endsWith('i')) return 4;
  if (plain.endsWith('e')) return 3;
  return 1;
}
