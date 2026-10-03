import { FeatureCard } from "./feature-card";
import { reasons } from "./home-content";

export function ReasonsSection() {
  return (
    <section className="why section-shell" aria-labelledby="why-title">
      <div className="shell why__grid">
        <div className="why__lead">
          <p className="eyebrow">03 / De ce contează</p>
          <h2 id="why-title">Când știi să folosești cuvântul, ai mai multă claritate.</h2>
          <p>
            Gramatica ne ajută să citim cu atenție, să argumentăm mai bine și să spunem exact ceea ce vrem să spunem. Este o formă de claritate care rămâne cu tine în orice domeniu.
          </p>
        </div>
        <div className="feature-grid reason-grid">
          {reasons.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
        </div>
      </div>
    </section>
  );
}
