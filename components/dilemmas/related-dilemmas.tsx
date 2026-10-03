import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DilemmaPreview, type DilemmaSummary } from "./dilemma-preview";

type RelatedDilemmasProps = {
  title: string;
  /** Name of the section for screen readers. */
  label?: string;
  dilemmas: DilemmaSummary[];
  hasAllLink?: boolean;
};

export function RelatedDilemmas({ title, label, dilemmas, hasAllLink = false }: RelatedDilemmasProps) {
  if (dilemmas.length === 0) return null;
  return (
    <section className="knowledge-related-questions" aria-label={label}>
      <div className="knowledge-section-header">
        <h2>{title}</h2>
        {hasAllLink ? (
          <Link href="/dileme/" className="knowledge-text-link">
            Toate dilemele <ArrowRight size={14} aria-hidden="true" />
          </Link>
        ) : null}
      </div>
      <div className="related-dilemmas-grid related-dilemmas-grid--detail">
        {dilemmas.map((dilemma) => <DilemmaPreview key={dilemma.id} dilemma={dilemma} heading="h3" />)}
      </div>
    </section>
  );
}
