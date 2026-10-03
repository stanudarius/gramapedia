import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import type { TheoryNode } from "@/lib/content/types";

export function TheoryCallout({ node }: { node: TheoryNode }) {
  return (
    <Link className="theory-callout-card" href={`/teorie/${node.id}/`}>
      <div className="theory-callout-card__main">
        <div className="theory-callout-card__icon">
          <BookOpen size={20} aria-hidden="true" />
        </div>
        <div className="theory-callout-card__content">
          <span className="theory-callout-card__eyebrow">Lecție de teorie asociată</span>
          <strong className="theory-callout-card__title">{node.title}</strong>
        </div>
      </div>
      <div className="theory-callout-card__action">
        <span>Citește teoria</span>
        <ArrowRight size={16} aria-hidden="true" />
      </div>
    </Link>
  );
}
