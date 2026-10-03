import type { ReactNode } from "react";

export function LearningPageHeader({ eyebrow, title, description, children }: {
  eyebrow: ReactNode;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="knowledge-hero knowledge-hero--stacked">
      <span className="eyebrow eyebrow--coral">{eyebrow}</span>
      <h1 className="knowledge-hero__title">{title}</h1>
      <p className="knowledge-hero__description">{description}</p>
      {children}
    </header>
  );
}
