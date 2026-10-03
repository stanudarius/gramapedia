import { FeatureCard } from "./feature-card";
import { learningSteps } from "./home-content";
import { SectionHeading } from "./section-heading";

export function ProcessSection() {
  return (
    <section className="process section-shell section-shell--lavender" id="cum-lucram" aria-labelledby="process-title">
      <div className="shell">
        <SectionHeading
          index="02"
          eyebrow="Cum lucrăm"
          title="De la dilemă la regulă."
          description="Întâlnirile combină explicația, jocul și analiza ca să poți folosi ce ai înțeles, nu doar să recunoști definiția."
          titleId="process-title"
        />
        <div className="feature-grid process-grid">
          {learningSteps.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </div>
    </section>
  );
}
