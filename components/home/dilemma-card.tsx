import Link from "next/link";
import { ArrowRight, Bookmark, Check } from "lucide-react";
import { KnowledgeProse } from "@/components/learning/knowledge-content";
import { trackDilemmaClick } from "@/lib/analytics";
import type { GrammarCase } from "@/lib/content/types";

type DilemmaCardProps = {
  item: GrammarCase;
  isActive: boolean;
  isSaved: boolean;
  onToggleSaved: () => void;
};

export function DilemmaCard({ item, isActive, isSaved, onToggleSaved }: DilemmaCardProps) {
  const example = item.examples[0];
  // Only the visible card is in the tab order; arrow keys move between cards.
  const tabIndex = isActive ? undefined : -1;

  return (
    <article
      className={`grammar-card dilemma-panel${isSaved ? " is-saved" : ""}`}
    >
      <div className="dilemma-panel__question">
        <span className="eyebrow eyebrow--coral">{item.category}</span>
        <h3>{item.prompt}</h3>
        <div className="dilemma-panel__controls">
          <button
            type="button"
            tabIndex={tabIndex}
            className="dilemma-panel__action dilemma-panel__bookmark"
            aria-label="Salvează dilema"
            aria-pressed={isSaved}
            title={isSaved ? "Scoate dilema din salvate" : "Salvează dilema"}
            onClick={onToggleSaved}
          >
            <Bookmark size={18} aria-hidden="true" fill={isSaved ? "currentColor" : "none"} />
          </button>
          <Link
            href={`/dileme/${item.id}/`}
            tabIndex={tabIndex}
            className="dilemma-panel__action dilemma-panel__open"
            onClick={() => trackDilemmaClick(item.id, item.category, "lab_card_arrow")}
            title="Vezi pagina dedicată regulii"
            aria-label={`Vezi pagina dedicată regulii pentru ${item.prompt}`}
          >
            <ArrowRight size={22} strokeWidth={1.5} />
          </Link>
        </div>
      </div>

      <div className="dilemma-panel__answer">
        <div className="answer-label">
          <Check size={16} aria-hidden="true" />
          <span>Răspuns și explicație</span>
        </div>
        <p className="answer-title">{item.answer}</p>
        <KnowledgeProse content={item.cardSummary ?? item.rule} />
        {example && (
          <div className="example-list">
            <p><span aria-hidden="true">/</span> {example}</p>
          </div>
        )}
      </div>
    </article>
  );
}
