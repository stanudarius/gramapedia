import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { KnowledgeQuestion } from "@/lib/knowledge";

type KnowledgeQuestionCardProps = {
  question: KnowledgeQuestion;
  showCategory?: boolean;
};

export function KnowledgeQuestionCard({ question, showCategory = true }: KnowledgeQuestionCardProps) {
  const cleanPrompt = question.prompt.replace(/\n+/g, " ").trim();

  return (
    <article className="knowledge-question-card">
      <Link
        className="knowledge-question-card__overlay-link"
        href={`/grile/${question.id}/`}
        aria-label={`Deschide întrebarea ${question.number}`}
      >
        <span className="sr-only">{`Grila #${question.number}: ${cleanPrompt || question.categoryLabel}`}</span>
      </Link>
      <div className="knowledge-question-card__topline">
        {showCategory && <span className="knowledge-question-card__category">{question.categoryLabel}</span>}
        <span className="knowledge-question-card__number">#{question.number}</span>
      </div>
      <h3>{cleanPrompt || `Întrebarea ${question.number}`}</h3>
      <span className="knowledge-icon-action" aria-hidden="true">
        <ArrowUpRight size={17} aria-hidden="true" />
      </span>
    </article>
  );
}
