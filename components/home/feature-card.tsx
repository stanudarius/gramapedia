import type { LucideIcon } from "lucide-react";

export type Feature = { label: string; title: string; description: string; icon: LucideIcon };

export function FeatureCard({ label, title, description, icon: Icon }: Feature) {
  return (
    <article className="feature-card">
      <div className="feature-card__top">
        <span className="feature-card__icon" aria-hidden="true"><Icon size={20} /></span>
      </div>
      <p className="eyebrow feature-card__label">{label}</p>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="feature-card__line" aria-hidden="true" />
    </article>
  );
}
