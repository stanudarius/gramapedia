import { stripDiacritics } from '../text';
import { COMPOUND_ROOTS, FULL_PARADIGMS, IRREGULAR_VERBS, MITE_ROOT } from './irregular-verbs';
import { cleanVerbInput, determineGroup } from './normalize';
import { buildFromForms, buildFromParts, expandParts, NO_FORM, prefixForms, suffixedParts } from './paradigm';
import { ALTERNATING_VERBS, DERIVED_VERBS, ESC_VERBS, EZ_VERBS } from './regular-verbs';
import type { PrincipalParts, VerbConjugation, VerbForms } from './types';
import { DOOM_NOTES, HOMONYM_NOTES } from './verb-notes';

/* ---------- Citirea listelor de verbe ---------- */

const splitWords = (list: string) => list.trim().split(/\s+/);

/** Un rând din tabel; coloanele sunt explicate în regular-verbs.ts. */
function parseRow(row: string): PrincipalParts {
  const [infinitive, first, second, third, subjunctive3, ...extra] = splitWords(row);
  const options = new Map(extra.map((option): [string, string] => {
    const [name, value = ''] = option.split('=');
    return [name, value];
  }));

  return {
    infinitive,
    present: [first, second, third],
    subjunctive3,
    present3p: options.get('p6'),
    imperfectStem: options.get('imp'),
    perfectStem: options.get('ps'),
    perfectStem3: options.get('ps3'),
    imperative2s: options.has('i2') ? second : options.get('imv'),
    participle: options.get('part'),
    gerund: options.get('ger'),
    thirdPersonOnly: options.has('3p'),
  };
}

const parseTable = (table: string) => table.trim().split('\n').map(parseRow);

const irregularParts = parseTable(IRREGULAR_VERBS);
const regularParts = [
  ...parseTable(ALTERNATING_VERBS),
  ...splitWords(EZ_VERBS).map(suffixedParts),
  ...splitWords(ESC_VERBS).map(suffixedParts),
];

const FULL_FORMS = new Map(FULL_PARADIGMS.map((forms) => [forms.infinitive, forms]));
const PARTS = new Map([...irregularParts, ...regularParts].map((parts) => [parts.infinitive, parts]));

const IRREGULAR_INFINITIVES = new Set([...FULL_FORMS.keys(), ...irregularParts.map((parts) => parts.infinitive)]);

/** Toate verbele cu forme verificate. Ordinea contează: o formă comună duce la primul verb care o are. */
const VERIFIED_INFINITIVES = new Set([...FULL_FORMS.keys(), ...PARTS.keys(), ...splitWords(DERIVED_VERBS)]);

/* ---------- Construirea unui verb ---------- */

function rootForms(infinitive: string): VerbForms {
  const forms = FULL_FORMS.get(infinitive);
  if (forms) return forms;
  const parts = PARTS.get(infinitive);
  if (!parts) throw new Error(`Rădăcina „${infinitive}” lipsește din irregular-verbs.ts`);
  return expandParts(parts);
}

const COMPOUND_FORMS = [expandParts(parseRow(MITE_ROOT)), ...splitWords(COMPOUND_ROOTS).map(rootForms)];

/** Verb derivat de la o rădăcină cunoscută: desface, conduce, transmite. */
function buildCompound(infinitive: string): VerbConjugation | null {
  const plain = stripDiacritics(infinitive);
  const root = COMPOUND_FORMS.find((forms) => {
    const plainRoot = stripDiacritics(forms.infinitive);
    return plain.length > plainRoot.length && plain.endsWith(plainRoot);
  });
  if (!root) return null;
  const prefix = infinitive.slice(0, -root.infinitive.length);
  return buildFromForms(prefixForms(prefix, root));
}

function buildListed(infinitive: string): VerbConjugation | null {
  const forms = FULL_FORMS.get(infinitive);
  if (forms) return buildFromForms(forms);
  const parts = PARTS.get(infinitive);
  return parts ? buildFromParts(parts) : null;
}

function buildVerified(infinitive: string): VerbConjugation | null {
  const verb = buildListed(infinitive) ?? buildCompound(infinitive);
  return verb && {
    ...verb,
    isIrregular: verb.isIrregular || IRREGULAR_INFINITIVES.has(infinitive),
    notes: DOOM_NOTES[infinitive],
    homonymNote: HOMONYM_NOTES[infinitive],
  };
}

/* ---------- De la o formă oarecare la infinitiv ---------- */

/** Forme greșite sau ambigue, scrise fără diacritice, și verbul la care trimit. */
const REDIRECTED_FORMS: Record<string, string> = {
  aibe: 'avea',
  vroiam: 'vrea',
  vroiai: 'vrea',
  vroia: 'vrea',
  vroiati: 'vrea',
  vroiau: 'vrea',
  aseaza: 'așeza',
  creem: 'crea',
  precede: 'preceda',
  procede: 'proceda',
  succede: 'succeda',
  // Celălalt sens al lui „a acorda”, explicat în HOMONYM_NOTES.
  acordez: 'acorda',
  acordezi: 'acorda',
  acordeaza: 'acorda',
  acordeze: 'acorda',
};

interface VerbIndex {
  forms: Map<string, string>;
  /** Aceleași forme și infinitivele, scrise fără diacritice. */
  plainForms: Map<string, string>;
  plainInfinitives: Map<string, string>;
}

/** Formele simple ale verbului, fără „să” și fără locurile goale. */
function searchableForms({ indicativ, conjunctiv, imperativ, formeNepersonale }: VerbConjugation): string[] {
  return [
    ...indicativ.prezent,
    ...indicativ.imperfect,
    ...indicativ.perfectSimplu,
    ...indicativ.maiMultCaPerfect,
    ...conjunctiv.prezent.map((form) => form.replace(/^să\s+/, '')),
    imperativ.afirmativ.s2,
    imperativ.afirmativ.p2,
    formeNepersonale.participiu,
    formeNepersonale.gerunziu,
    formeNepersonale.infinitivLung,
  ].filter((form) => form !== NO_FORM);
}

function buildVerbIndex(): VerbIndex {
  // Scrise fără diacritice, „pari” și „arat” sunt mai des formele lui „a părea” și „a arăta”.
  const index: VerbIndex = {
    forms: new Map([['arat', 'arăta']]),
    plainForms: new Map(Object.entries(REDIRECTED_FORMS)),
    plainInfinitives: new Map([['pari', 'părea']]),
  };
  const addIfNew = (map: Map<string, string>, key: string, infinitive: string) => {
    if (!map.has(key)) map.set(key, infinitive);
  };

  for (const infinitive of VERIFIED_INFINITIVES) {
    addIfNew(index.plainInfinitives, stripDiacritics(infinitive), infinitive);
    const verb = buildVerified(infinitive);
    for (const form of verb ? searchableForms(verb) : []) {
      addIfNew(index.forms, form, infinitive);
      addIfNew(index.plainForms, stripDiacritics(form), infinitive);
    }
  }
  return index;
}

let cachedIndex: VerbIndex | undefined;

function findVerifiedInfinitive(cleaned: string): string | undefined {
  if (VERIFIED_INFINITIVES.has(cleaned)) return cleaned;

  cachedIndex ??= buildVerbIndex();
  const { forms, plainForms, plainInfinitives } = cachedIndex;
  const plain = stripDiacritics(cleaned);
  const infinitive = plainInfinitives.get(plain);
  // Fără diacritice, „canta” e mai întâi infinitivul „cânta”; cu diacritice, „cântă” e mai întâi o formă.
  return plain === cleaned
    ? infinitive ?? forms.get(cleaned) ?? plainForms.get(plain)
    : forms.get(cleaned) ?? plainForms.get(plain) ?? infinitive;
}

/** Terminații din care se poate ghici infinitivul; se aplică prima potrivire. */
const GUESSED_ENDINGS: [RegExp, string][] = [
  [/ase(?:r[ăa][țt]i|r[ăa]m|r[ăa]|[șs]i|m)?$/, 'a'],
  [/ise(?:r[ăa][țt]i|r[ăa]m|r[ăa]|[șs]i|m)?$/, 'i'],
  [/(?:ează|eaza|ezi|ez)$/, 'a'],
  [/(?:esc|ește|este|ești|esti)$/, 'i'],
  [/ați$/, 'a'],
  [/ând$/, 'a'],
  [/ind$/, 'i'],
  [/ât$/, 'î'],
  [/at$/, 'a'],
  [/it$/, 'i'],
];

/**
 * Infinitivul probabil al unui verb din afara listelor. Se ghicesc numai clasele la care se adaugă
 * verbe noi (-a cu -ez, -i / -î cu -esc); pentru orice altceva rezultatul este null.
 */
function guessInfinitive(cleaned: string): string | null {
  const [pattern, ending] = GUESSED_ENDINGS.find(([candidate]) => candidate.test(cleaned)) ?? [/$/, ''];
  const guess = cleaned.replace(pattern, ending);
  const isProductive = /[aiî]$/.test(guess) && determineGroup(guess) !== 2;
  const hasVowelInStem = /[aăâeiîou]/.test(guess.slice(0, -1));
  return isProductive && hasVowelInStem && guess.length >= 4 ? guess : null;
}

/* ---------- Ce folosesc paginile ---------- */

/**
 * Caută un verb după infinitiv sau după orice formă. Întoarce null dacă textul nu pare verb;
 * `isVerified` este false când formele sunt doar generate după regulă.
 */
export function findVerb(input: string): VerbConjugation | null {
  if (!/\p{L}/u.test(input)) return null;
  const cleaned = cleanVerbInput(input);
  if (/\s/.test(cleaned)) return null;

  const verified = findVerifiedInfinitive(cleaned);
  if (verified) return buildVerified(verified);

  const guess = guessInfinitive(cleaned);
  const generated = buildCompound(cleaned) ?? (guess && buildFromParts(suffixedParts(guess)));
  return generated ? { ...generated, isVerified: false } : null;
}

/** Ca findVerb, dar pentru verbe despre care știm că există: aruncă o eroare în loc să întoarcă null. */
export function conjugate(verbOrForm: string): VerbConjugation {
  const verb = findVerb(verbOrForm);
  if (!verb) throw new Error(`Verb necunoscut: ${verbOrForm}`);
  return verb;
}
