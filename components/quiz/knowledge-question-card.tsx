import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { QuestionSummary } from "@/lib/content/types";

type KnowledgeQuestionCardProps = {
  question: QuestionSummary;
  showCategory?: boolean;
  headingLevel?: "h2" | "h3";
};

export function KnowledgeQuestionCard({ question, showCategory = true, headingLevel: Heading = "h3" }: KnowledgeQuestionCardProps) {
  const cleanPrompt = question.prompt.replace(/\n+/g, " ").trim();

  return (
    <article className="knowledge-question-card">
      <Link
        className="knowledge-question-card__overlay-link"
        href={`/grile/${question.id}/`}
      >
        <span className="sr-only">{`Grila #${question.number}: ${cleanPrompt || question.categoryLabel}`}</span>
      </Link>
      <div className="knowledge-question-card__topline">
        {showCategory && <span className="knowledge-question-card__category">{question.categoryLabel}</span>}
        <span className="knowledge-question-card__number">#{question.number}</span>
      </div>
      <Heading>{cleanPrompt || `Întrebarea ${question.number}`}</Heading>
      <span className="knowledge-icon-action" aria-hidden="true">
        <ArrowUpRight size={17} aria-hidden="true" />
      </span>
    </article>
  );
}
