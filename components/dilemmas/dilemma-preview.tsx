import Link from "next/link";
import { Check } from "lucide-react";
import type { GrammarCase } from "@/lib/content/types";

export type DilemmaSummary = Pick<GrammarCase, "id" | "category" | "seoTitle" | "prompt" | "questionTitle" | "correct" | "answer">;

export function DilemmaPreview({ dilemma, heading: Heading }: { dilemma: DilemmaSummary; heading: "h2" | "h3" }) {
  const title = dilemma.seoTitle || dilemma.prompt || dilemma.questionTitle;
  const answer = dilemma.correct || dilemma.answer;
  return (
    <Link href={`/dileme/${dilemma.id}/`} className="related-dilemma-card">
      <span className="related-dilemma-card__category">{dilemma.category}</span>
      <Heading className="related-dilemma-card__title">{title}</Heading>
      {answer && answer !== title && (
        <div className="related-dilemma-card__answer">
          <Check size={14} aria-hidden="true" />
          <span><span className="sr-only">Forma corectă: </span>{answer}</span>
        </div>
      )}
    </Link>
  );
}
