import { FeatureCard } from "./feature-card";
import { audiences } from "./home-content";
import { SectionHeading } from "./section-heading";

export function AudienceSection() {
  return (
    <section className="audience section-shell" aria-labelledby="audience-title">
      <div className="shell">
        <SectionHeading
          index="06"
          eyebrow="Pentru cine"
          title="Dacă te pasionează limba română sau vrei să faci o carieră din ea, ești în locul potrivit."
          description="Clubul este pentru elevii de gimnaziu și liceu, cu obiective diferite, dar cu aceeași curiozitate."
          titleId="audience-title"
        />
        <div className="feature-grid audience-grid">
          {audiences.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </div>
    </section>
  );
}
