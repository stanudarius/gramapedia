import { FlaskConical } from "lucide-react";
import { getDilemmaCategoryPath } from "@/lib/content/dilemma-categories";
import { getDilemmas } from "@/lib/content/dilemmas";
import { DilemmaLab } from "./dilemma-lab";
import { SectionHeading } from "./section-heading";

export function DilemmaSection() {
  const dilemmas = getDilemmas();
  const categoryLinks = Array.from(new Set(dilemmas.map(({ category }) => category)), (label) => ({
    label,
    href: getDilemmaCategoryPath(label),
  }));

  return (
    <section className="dilemma section-shell section-shell--ink" id="dilema" aria-labelledby="dilemma-title">
      <div className="shell">
        <div className="dilemma__intro">
          <SectionHeading
            index="04"
            eyebrow="De la dilemă la regulă"
            title="Întrebarea este începutul, nu problema."
            description="Un mic laborator pentru genul de situații pe care le desfacem împreună la club."
            titleId="dilemma-title"
          />
          <div className="dilemma__side-note">
            <FlaskConical size={20} aria-hidden="true" />
            <span>alege un caz<br />și urmărește firul</span>
          </div>
        </div>
        <DilemmaLab grammarCases={dilemmas} categoryLinks={categoryLinks} />
      </div>
    </section>
  );
}
