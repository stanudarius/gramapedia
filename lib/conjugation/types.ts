/** Formele pentru [1sg, 2sg, 3sg, 1pl, 2pl, 3pl]. */
export type PersonForms = [string, string, string, string, string, string];

export type ConjugationGroup = 1 | 2 | 3 | 4;

/** Imperativul: persoana a II-a singular și plural. */
interface ImperativeForms {
  s2: string;
  p2: string;
}

/**
 * Formele de bază din care se deduce toată flexiunea unui verb.
 * În liste, ele se scriu pe un singur rând (vezi legenda din regular-verbs.ts).
 */
export interface PrincipalParts {
  infinitive: string;
  /** Prezentul la 1sg, 2sg, 3sg. */
  present: [string, string, string];
  /** Conjunctivul la persoana a III-a, fără „să”. */
  subjunctive3: string;
  present3p?: string;
  imperfectStem?: string;
  perfectStem?: string;
  perfectStem3?: string;
  imperative2s?: string;
  participle?: string;
  gerund?: string;
  thirdPersonOnly?: boolean;
}

/** Toate formele simple ale unui verb; timpurile compuse se construiesc din ele. */
export interface VerbForms {
  infinitive: string;
  group: ConjugationGroup;
  present: PersonForms;
  imperfect: PersonForms;
  perfectSimple: PersonForms;
  pluperfect: PersonForms;
  /** Conjunctivul prezent, fără „să”. */
  subjunctive: PersonForms;
  imperative: ImperativeForms;
  participle: string;
  gerund: string;
  longInfinitive: string;
}

export interface DoomNote {
  rule: string;
  correct: string;
  incorrect: string;
  explanation: string;
}

interface IndicativeTenses {
  prezent: PersonForms;
  imperfect: PersonForms;
  perfectCompus: PersonForms;
  perfectSimplu: PersonForms;
  maiMultCaPerfect: PersonForms;
  viitorStandard: PersonForms;
  viitorPopular: PersonForms;
  viitorAnterior: PersonForms;
}

interface SubjunctiveTenses {
  prezent: PersonForms;
  perfect: PersonForms;
}

interface ConditionalTenses {
  prezent: PersonForms;
  perfect: PersonForms;
}

interface ImperativeMood {
  afirmativ: ImperativeForms;
  negativ: ImperativeForms;
}

interface NonFiniteForms {
  infinitivPrezent: string;
  infinitivLung: string;
  participiu: string;
  gerunziu: string;
  supin: string;
}

/** Conjugarea completă, așa cum o afișează pagina. */
export interface VerbConjugation {
  verb: string;
  infinitive: string;
  slug: string;
  group: ConjugationGroup;
  groupRoman: 'I' | 'II' | 'III' | 'IV';
  isIrregular: boolean;
  /** false când formele sunt doar generate după regulă, fără verificare */
  isVerified: boolean;
  notes?: DoomNote[];
  /** Explicație pentru verbele cu două sensuri conjugate diferit */
  homonymNote?: string;
  indicativ: IndicativeTenses;
  conjunctiv: SubjunctiveTenses;
  conditional: ConditionalTenses;
  imperativ: ImperativeMood;
  formeNepersonale: NonFiniteForms;
}
