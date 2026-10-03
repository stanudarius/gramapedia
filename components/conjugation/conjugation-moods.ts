import type { PersonForms, VerbConjugation } from "@/lib/conjugation/types";

export const PRONOUNS = ["eu", "tu", "el / ea", "noi", "voi", "ei / ele"] as const;

export type Tense = { title: string; forms: PersonForms; badge?: string };

export type MoodId = "indicativ" | "conjunctiv" | "conditional" | "imperativ" | "nepersonale";

type FiniteMood = { id: MoodId; title: string; tenses: Tense[] };

/** The moods conjugated for all persons, in the order they are shown and copied. */
export function getFiniteMoods({ indicativ, conjunctiv, conditional }: VerbConjugation): FiniteMood[] {
  return [
    {
      id: "indicativ",
      title: "Modul Indicativ",
      tenses: [
        { title: "Prezent", forms: indicativ.prezent, badge: "Uzual" },
        { title: "Imperfect", forms: indicativ.imperfect },
        { title: "Perfect Compus", forms: indicativ.perfectCompus, badge: "Trecut" },
        { title: "Perfect Simplu", forms: indicativ.perfectSimplu, badge: "Literar" },
        { title: "Mai-mult-ca-perfect", forms: indicativ.maiMultCaPerfect },
        { title: "Viitor Standard (I)", forms: indicativ.viitorStandard, badge: "Viitor" },
        { title: "Viitor Popular", forms: indicativ.viitorPopular, badge: "Colocvial" },
        { title: "Viitor Anterior", forms: indicativ.viitorAnterior },
      ],
    },
    {
      id: "conjunctiv",
      title: "Modul Conjunctiv",
      tenses: [
        { title: "Conjunctiv Prezent", forms: conjunctiv.prezent },
        { title: "Conjunctiv Perfect", forms: conjunctiv.perfect },
      ],
    },
    {
      id: "conditional",
      title: "Modul Condițional-Optativ",
      tenses: [
        { title: "Condițional Prezent", forms: conditional.prezent },
        { title: "Condițional Perfect", forms: conditional.perfect },
      ],
    },
  ];
}

export function getNonFiniteForms({ formeNepersonale }: VerbConjugation) {
  return [
    { title: "Infinitiv Prezent", form: formeNepersonale.infinitivPrezent },
    { title: "Infinitiv Lung", form: formeNepersonale.infinitivLung },
    { title: "Participiu", form: formeNepersonale.participiu },
    { title: "Gerunziu", form: formeNepersonale.gerunziu },
    { title: "Supin", form: formeNepersonale.supin },
  ];
}

/** The whole conjugation as plain text, for the copy button. */
export function conjugationToText(conjugation: VerbConjugation): string {
  const upperCase = (text: string) => text.toLocaleUpperCase("ro");
  const { afirmativ, negativ } = conjugation.imperativ;
  return [
    `GRAMAPEDIA — CONJUGARE: ${upperCase(conjugation.verb)} (Grupa ${conjugation.groupRoman})`,
    "----------------------------------------",
    ...(conjugation.isVerified ? [] : ["Atenție: forme generate automat, neverificate."]),
    "",
    ...getFiniteMoods(conjugation).flatMap(({ id, tenses }) => tenses.flatMap(({ title, forms }) => [
      `${upperCase(id === "indicativ" ? `Indicativ ${title}` : title)}:`,
      ...forms.map((form, index) => `  ${PRONOUNS[index]} ${form}`),
      "",
    ])),
    "IMPERATIV:",
    `  Afirmativ: ${afirmativ.s2} (2sg) / ${afirmativ.p2} (2pl)`,
    `  Negativ: ${negativ.s2} (2sg) / ${negativ.p2} (2pl)`,
    "",
    "FORME NEPERSONALE:",
    ...getNonFiniteForms(conjugation).map(({ title, form }) => `  ${title}: ${form}`),
    "",
    "Generat cu Gramapedia (https://gramapedia.ro/conjugare/)",
  ].join("\n");
}
