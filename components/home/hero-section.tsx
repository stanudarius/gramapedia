import { Check } from "lucide-react";
import { Highlighter } from "./effects/highlighter";
import { TextAnimate } from "./effects/text-animate";

export function HeroSection() {
  return (
    <section className="hero section-shell" id="top" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__copy reveal-up">
          <p className="eyebrow eyebrow--coral">Club de gramatică · din 2022</p>
          <h1 id="hero-title">
            <TextAnimate className="hero__title-line">
              Limbă.
            </TextAnimate>
            <TextAnimate className="hero__title-line hero__title-line--accent" delay={0.08}>
              Logică.
            </TextAnimate>
            <TextAnimate className="hero__title-line" delay={0.16}>
              Claritate.
            </TextAnimate>
          </h1>
          <p className="hero__lede">
            Cunoștințele de gramatică a limbii materne reprezintă o parte din cultura generală a fiecăruia. Gramatica ne învață să gândim clar, să ne ordonăm ideile într-o manieră coerentă, pentru că aceasta este o expresie a gândirii logice.
          </p>
          <div className="hero__actions">
            <a className="button button--coral" href="#despre">
              Descoperă clubul
            </a>
            <a className="text-link" href="#cum-lucram">
              Vezi cum lucrăm
            </a>
          </div>
        </div>

        <div className="hero-lab reveal-up reveal-up--delay" aria-label="Un traseu vizual de la dilemă la regulă">
          <div className="hero-lab__orbit hero-lab__orbit--one" aria-hidden="true" />
          <div className="hero-lab__orbit hero-lab__orbit--two" aria-hidden="true" />
          <div className="hero-lab__card hero-lab__card--question">
            <span className="hero-lab__card-label">dilemă</span>
            <strong>„o artificie”<br />sau „un artificiu”?</strong>
            <span className="hero-lab__card-mark">?</span>
          </div>
          <div className="hero-lab__connector" aria-hidden="true" />
          <div className="hero-lab__card hero-lab__card--analysis">
            <span className="hero-lab__card-label">analiză</span>
            <div className="analysis-lines" aria-hidden="true"><i /><i /><i /></div>
            <span className="hero-lab__card-mark">→</span>
          </div>
          <div className="hero-lab__card hero-lab__card--rule">
            <span className="hero-lab__card-label">regulă</span>
            <strong><Highlighter action="underline" color="#e4de78" strokeWidth={2} padding={1}>un artificiu</Highlighter></strong>
            <span className="hero-lab__card-caption">forma corectă</span>
            <span className="hero-lab__card-check" aria-hidden="true"><Check size={17} /></span>
          </div>
        </div>
      </div>
    </section>
  );
}
