import { stripDiacritics } from '../text';
import { determineGroup } from './normalize';
import type { PersonForms, PrincipalParts, VerbConjugation, VerbForms } from './types';

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV'] as const;

const PERFECT_AUXILIARIES: PersonForms = ['am', 'ai', 'a', 'am', 'ați', 'au'];
const FUTURE_AUXILIARIES: PersonForms = ['voi', 'vei', 'va', 'vom', 'veți', 'vor'];
const CONDITIONAL_AUXILIARIES: PersonForms = ['aș', 'ai', 'ar', 'am', 'ați', 'ar'];

/** Ce se afișează în locul unei forme care nu există. */
export const NO_FORM = '—';

const endsInVowel = (stem: string) => /[aăâeiîou]$/.test(stem);

const mapForms = (forms: PersonForms, change: (form: string, index: number) => string) =>
  forms.map(change) as PersonForms;

/** addEndings('cânt', 'am ai a am ați au') → cântam, cântai, cânta... */
const addEndings = (stem: string, endings: string) =>
  endings.split(' ').map((ending) => stem + ending) as PersonForms;

const withAuxiliaries = (auxiliaries: PersonForms, form: string) =>
  mapForms(auxiliaries, (auxiliary) => `${auxiliary} ${form}`);

/* ---------- De la formele de bază la toate formele simple ---------- */

/** Formele care se construiesc diferit de la o grupă la alta. */
interface GroupForms extends Pick<VerbForms, 'imperfect' | 'perfectSimple' | 'pluperfect' | 'participle' | 'gerund' | 'longInfinitive'> {
  plural: [string, string];
  present3p: string;
}

type PerfectForms = Pick<VerbForms, 'perfectSimple' | 'pluperfect'>;

/** Perfectul cu temă în vocală: cânta-i, citi-i, văzu-i. */
function vowelPerfect(theme: string, thirdSingular: string): PerfectForms {
  return {
    perfectSimple: [`${theme}i`, `${theme}și`, thirdSingular, `${theme}răm`, `${theme}răți`, `${theme}ră`],
    pluperfect: addEndings(theme, 'sem seși se serăm serăți seră'),
  };
}

/** Perfectul cu temă în consoană: mers-ei, scos-ei. La 3sg și la plural tema poate fi alta: scoase. */
function consonantPerfect(stem: string, stem3: string): PerfectForms {
  return {
    perfectSimple: [`${stem}ei`, `${stem}eși`, `${stem3}e`, `${stem3}erăm`, `${stem3}erăți`, `${stem3}eră`],
    pluperfect: addEndings(stem, 'esem eseși ese eserăm eserăți eseră'),
  };
}

function firstGroupForms({ infinitive, present }: PrincipalParts): GroupForms {
  const stem = infinitive.slice(0, -1);
  const endsInI = stem.endsWith('i');
  const isSoft = /(?:ch|gh)e$/.test(stem);

  let perfect3 = `${stem}ă`;
  let gerund = `${stem}ând`;
  if (endsInI) {
    perfect3 = `${stem}e`;
    // studia → studiind, dar tăia → tăind
    const base = stem.slice(0, -1);
    gerund = endsInVowel(base) ? `${base}ind` : `${stem}ind`;
  } else if (isSoft) {
    // veghea → veghe, veghind
    perfect3 = stem;
    gerund = `${stem.slice(0, -1)}ind`;
  }

  return {
    plural: [`${perfect3}m`, `${stem}ați`],
    present3p: present[2],
    imperfect: addEndings(stem, 'am ai a am ați au'),
    ...vowelPerfect(infinitive, perfect3),
    participle: `${infinitive}t`,
    gerund,
    longInfinitive: endsInI || isSoft ? `${perfect3}re` : `${infinitive}re`,
  };
}

function secondAndThirdGroupForms(parts: PrincipalParts): GroupForms {
  const stem = parts.infinitive.replace(/ea?$/, '');
  // crede → crezut, crezând; trimite → trimițând
  const softStem = stem.replace(/d$/, 'z').replace(/t$/, 'ț');
  const participle = parts.participle ?? `${softStem}ut`;

  return {
    plural: [`${stem}em`, `${stem}eți`],
    present3p: parts.present[0],
    imperfect: addEndings(parts.imperfectStem ?? stem, 'eam eai ea eam eați eau'),
    ...secondAndThirdGroupPerfect(parts, participle),
    participle,
    gerund: parts.gerund ?? `${softStem}ând`,
    longInfinitive: `${stem}ere`,
  };
}

function secondAndThirdGroupPerfect({ perfectStem, perfectStem3 }: PrincipalParts, participle: string): PerfectForms {
  if (participle.endsWith('ut') && !perfectStem) {
    const theme = participle.slice(0, -1);
    return vowelPerfect(theme, theme);
  }
  const stem = perfectStem ?? participle;
  // scosei, dar scoase
  return consonantPerfect(stem, perfectStem3 ?? stem.replace(/o(?=[^aăâeiîou]+$)/, 'oa'));
}

function fourthGroupForms({ infinitive, present, participle }: PrincipalParts): GroupForms {
  const stem = infinitive.slice(0, -1);
  const endsInHardI = infinitive.endsWith('î');
  // În interiorul cuvântului, „î” devine „â”: coborî → coborâm, coborât.
  const theme = endsInHardI ? `${stem}â` : infinitive;

  let imperfectEndings = 'eam eai ea eam eați eau';
  if (endsInHardI) imperfectEndings = 'am ai a am ați au';
  else if (endsInVowel(stem)) imperfectEndings = 'iam iai ia iam iați iau';

  return {
    plural: [`${theme}m`, `${theme}ți`],
    // ei oferă, ei coboară, ei trebuie (ca la 3sg), dar ei dorm, ei citesc (ca la 1sg)
    present3p: /(?:ă|uie)$/.test(present[2]) ? present[2] : present[0],
    imperfect: addEndings(stem, imperfectEndings),
    ...vowelPerfect(theme, infinitive),
    participle: participle ?? `${theme}t`,
    gerund: endsInHardI ? `${stem}ând` : `${stem}ind`,
    longInfinitive: `${theme}re`,
  };
}

/** Deduce toate formele simple din formele de bază. */
export function expandParts(parts: PrincipalParts): VerbForms {
  const { infinitive, present, subjunctive3 } = parts;
  const [first, second, third] = present;
  const group = determineGroup(infinitive);
  const buildGroupForms = { 1: firstGroupForms, 2: secondAndThirdGroupForms, 3: secondAndThirdGroupForms, 4: fourthGroupForms }[group];
  const { plural, present3p, ...groupForms } = buildGroupForms(parts);

  return {
    infinitive,
    group,
    present: [first, second, third, ...plural, parts.present3p ?? present3p],
    subjunctive: [first, second, subjunctive3, ...plural, subjunctive3],
    imperative: { s2: parts.imperative2s ?? third, p2: plural[1] },
    ...groupForms,
  };
}

/** Formele de bază ale verbelor cu sufix: -ez la grupa I, -esc / -ăsc la grupa a IV-a. */
export function suffixedParts(infinitive: string): PrincipalParts {
  const stem = infinitive.slice(0, -1);

  if (determineGroup(infinitive) === 1) {
    if (stem.endsWith('i')) {
      return { infinitive, present: [`${stem}ez`, `${stem}ezi`, `${stem}ază`], subjunctive3: `${stem}eze` };
    }
    // „h” păstrează sunetul: parca → parchez; la veghea, „e” este deja în sufix: veghez
    const base = stem.replace(/([cg])$/, '$1h').replace(/([cg]h)e$/, '$1');
    return { infinitive, present: [`${base}ez`, `${base}ezi`, `${base}ează`], subjunctive3: `${base}eze` };
  }

  if (infinitive.endsWith('î')) {
    return { infinitive, present: [`${stem}ăsc`, `${stem}ăști`, `${stem}ăște`], subjunctive3: `${stem}ască` };
  }
  if (endsInVowel(stem)) {
    return { infinitive, present: [`${infinitive}esc`, `${infinitive}ești`, `${infinitive}ește`], subjunctive3: `${infinitive}ască` };
  }
  return { infinitive, present: [`${stem}esc`, `${stem}ești`, `${stem}ește`], subjunctive3: `${stem}ească` };
}

/** Formele unui verb derivat: des- + face → desfac, desfăcut. */
export function prefixForms(prefix: string, base: VerbForms): VerbForms {
  const add = (form: string) => prefix + form;
  return {
    infinitive: add(base.infinitive),
    group: base.group,
    present: mapForms(base.present, add),
    imperfect: mapForms(base.imperfect, add),
    perfectSimple: mapForms(base.perfectSimple, add),
    pluperfect: mapForms(base.pluperfect, add),
    subjunctive: mapForms(base.subjunctive, add),
    imperative: { s2: add(base.imperative.s2), p2: add(base.imperative.p2) },
    participle: add(base.participle),
    gerund: add(base.gerund),
    longInfinitive: add(base.longInfinitive),
  };
}

/* ---------- De la formele simple la conjugarea completă ---------- */

/** Adaugă timpurile compuse. Verbul e socotit neregulat și verificat; cine apelează poate schimba asta. */
export function buildFromForms(forms: VerbForms): VerbConjugation {
  const { infinitive, group, participle, imperative } = forms;
  const verb = `a ${infinitive}`;
  const subjunctive = mapForms(forms.subjunctive, (form) => `să ${form}`);

  return {
    verb,
    infinitive,
    slug: stripDiacritics(infinitive),
    group,
    groupRoman: ROMAN_NUMERALS[group - 1],
    isIrregular: true,
    isVerified: true,
    indicativ: {
      prezent: forms.present,
      imperfect: forms.imperfect,
      perfectCompus: withAuxiliaries(PERFECT_AUXILIARIES, participle),
      perfectSimplu: forms.perfectSimple,
      maiMultCaPerfect: forms.pluperfect,
      viitorStandard: withAuxiliaries(FUTURE_AUXILIARIES, infinitive),
      viitorPopular: mapForms(subjunctive, (form) => `o ${form}`),
      viitorAnterior: withAuxiliaries(FUTURE_AUXILIARIES, `fi ${participle}`),
    },
    conjunctiv: {
      prezent: subjunctive,
      perfect: mapForms(subjunctive, () => `să fi ${participle}`),
    },
    conditional: {
      prezent: withAuxiliaries(CONDITIONAL_AUXILIARIES, infinitive),
      perfect: withAuxiliaries(CONDITIONAL_AUXILIARIES, `fi ${participle}`),
    },
    imperativ: {
      afirmativ: imperative,
      negativ: { s2: `nu ${infinitive}`, p2: `nu ${imperative.p2}` },
    },
    formeNepersonale: {
      infinitivPrezent: verb,
      infinitivLung: forms.longInfinitive,
      participiu: participle,
      gerunziu: forms.gerund,
      supin: `de ${participle}`,
    },
  };
}

function maskFirstAndSecondPerson<Tenses extends object>(tenses: Tenses): Tenses {
  const mask = (forms: PersonForms) => mapForms(forms, (form, index) => (index % 3 === 2 ? form : NO_FORM));
  return Object.fromEntries(Object.entries(tenses).map(([tense, forms]) => [tense, mask(forms)])) as Tenses;
}

/** Verbe ca „a ploua” nu au persoanele I și a II-a și nici imperativ. */
function keepThirdPerson(verb: VerbConjugation): VerbConjugation {
  const noImperative = { s2: NO_FORM, p2: NO_FORM };
  return {
    ...verb,
    indicativ: maskFirstAndSecondPerson(verb.indicativ),
    conjunctiv: maskFirstAndSecondPerson(verb.conjunctiv),
    conditional: maskFirstAndSecondPerson(verb.conditional),
    imperativ: { afirmativ: noImperative, negativ: noImperative },
  };
}

export function buildFromParts(parts: PrincipalParts): VerbConjugation {
  const root = parts.infinitive.replace(/(?:ea|[aeiî])$/, '');
  const hasAlternation = parts.present.some((form) => !form.startsWith(root));
  const verb = { ...buildFromForms(expandParts(parts)), isIrregular: hasAlternation };
  return parts.thirdPersonOnly ? keepThirdPerson(verb) : verb;
}
