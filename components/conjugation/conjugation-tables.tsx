import type { ReactNode } from "react";
import type { VerbConjugation } from "@/lib/conjugation/types";
import { getFiniteMoods, getNonFiniteForms, PRONOUNS, type MoodId, type Tense } from "./conjugation-moods";

const PERSON_LABELS = ["1sg", "2sg", "3sg", "1pl", "2pl", "3pl"] as const;

function MoodSection({ id, title, note, children }: { id: MoodId; title: string; note: string; children: ReactNode }) {
  return (
    <section className="conjugation-section" aria-labelledby={`sec-${id}`}>
      <div className="conjugation-section__heading">
        <h3 id={`sec-${id}`}>{title}</h3>
        <span className="conjugation-section__count">{note}</span>
      </div>
      {children}
    </section>
  );
}

function CardHeader({ title, badge }: { title: string; badge?: string }) {
  return (
    <div className="conjugation-card__header">
      <h4 className="conjugation-card__title">{title}</h4>
      {badge ? <span className="conjugation-card__badge">{badge}</span> : null}
    </div>
  );
}

function TenseCard({ title, forms, badge, showPronouns }: Tense & { showPronouns: boolean }) {
  return (
    <div className="conjugation-card">
      <CardHeader title={title} badge={badge} />
      <ul className="conjugation-card__list" aria-label={`Formele timpului ${title}`}>
        {forms.map((form, index) => (
          <li className="conjugation-card__row" key={PERSON_LABELS[index]}>
            <span className="conjugation-card__person">{PERSON_LABELS[index]}</span>
            {showPronouns ? <span className="conjugation-card__pronoun">{PRONOUNS[index]}</span> : null}
            <strong className="conjugation-card__form">{form}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ImperativeCard({ title, badge, forms }: { title: string; badge: string; forms: { s2: string; p2: string } }) {
  return (
    <div className="conjugation-card">
      <CardHeader title={title} badge={badge} />
      <ul className="conjugation-card__list">
        {[["2sg (tu)", forms.s2], ["2pl (voi)", forms.p2]].map(([person, form]) => (
          <li className="conjugation-card__row" key={person}>
            <span className="conjugation-card__person">{person}</span>
            <strong className="conjugation-card__form">{form}!</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

type ConjugationTablesProps = {
  conjugation: VerbConjugation;
  /** The only mood to show; all of them when missing. */
  mood?: MoodId;
  showPronouns: boolean;
};

export function ConjugationTables({ conjugation, mood, showPronouns }: ConjugationTablesProps) {
  const isShown = (id: MoodId) => !mood || mood === id;
  return (
    <div className="conjugation-sections">
      {getFiniteMoods(conjugation).filter(({ id }) => isShown(id)).map(({ id, title, tenses }) => (
        <MoodSection key={id} id={id} title={title} note={`${tenses.length} timpuri`}>
          <div className="conjugation-grid">
            {tenses.map((tense) => <TenseCard key={tense.title} {...tense} showPronouns={showPronouns} />)}
          </div>
        </MoodSection>
      ))}

      {isShown("imperativ") ? (
        <MoodSection id="imperativ" title="Modul Imperativ" note="Comenzi & Îndemnuri">
          <div className="conjugation-grid conjugation-grid--halves">
            <ImperativeCard title="Imperativ Afirmativ" badge="Comandă directă" forms={conjugation.imperativ.afirmativ} />
            <ImperativeCard title="Imperativ Negativ" badge="Interdicție" forms={conjugation.imperativ.negativ} />
          </div>
        </MoodSection>
      ) : null}

      {isShown("nepersonale") ? (
        <MoodSection id="nepersonale" title="Forme Nepersonale" note="Moduri nepredicative">
          <div className="conjugation-nonfinite-grid">
            {getNonFiniteForms(conjugation).map(({ title, form }) => (
              <div className="conjugation-nonfinite-card" key={title}>
                <span className="conjugation-nonfinite-card__label">{title}</span>
                <strong className="conjugation-nonfinite-card__value">{form}</strong>
              </div>
            ))}
          </div>
        </MoodSection>
      ) : null}
    </div>
  );
}
