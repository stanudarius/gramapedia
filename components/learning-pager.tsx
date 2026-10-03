import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type PageLink = { href: string; label: string };

export function LearningPager({ label, previous, next }: { label: string; previous?: PageLink; next?: PageLink }) {
  if (!previous && !next) return null;
  return (
    <nav className="learning-pager" aria-label={label}>
      {previous && <Link className="knowledge-text-link" href={previous.href} rel="prev"><ArrowLeft size={15} aria-hidden="true" /> {previous.label}</Link>}
      {next && <Link className="knowledge-text-link" href={next.href} rel="next">{next.label} <ArrowRight size={15} aria-hidden="true" /></Link>}
    </nav>
  );
}
