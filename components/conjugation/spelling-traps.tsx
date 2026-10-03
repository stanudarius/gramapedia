import { Sparkles } from "lucide-react";
import type { VerbConjugation } from "@/lib/conjugation/types";

/** Forms of the verb that are often misspelled, with the DOOM3 rule. */
export function SpellingTraps({ notes }: Pick<VerbConjugation, "notes">) {
  if (!notes?.length) return null;
  return (
    <div className="conjugation-doom-box">
      <div className="conjugation-doom-box__header">
        <Sparkles size={18} className="conjugation-doom-box__icon" aria-hidden="true" />
        <h3 className="conjugation-doom-box__title">Capcane DOOM3 și atenționări ortografice</h3>
      </div>
      <div className="conjugation-doom-box__content">
        {notes.map((note) => (
          <div className="conjugation-doom-item" key={note.rule}>
            <div className="conjugation-doom-item__comparison">
              <span className="badge badge--correct">
                <span className="badge__label">Corect:</span>{" "}
                <strong className="badge__value">{note.correct}</strong>
              </span>
              <span className="badge badge--incorrect">
                <span className="badge__label">Greșit frecvent:</span>{" "}
                <del className="badge__value">{note.incorrect}</del>
              </span>
            </div>
            <p className="conjugation-doom-item__desc">{note.explanation}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
