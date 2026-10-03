import { CalendarDays, Check, Mail } from "lucide-react";
import { siteConfig } from "@/lib/seo/site-config";

export function EnrollmentSection() {
  return (
    <section className="enrollment section-shell" id="inscrieri" aria-labelledby="enrollment-title">
      <div className="shell enrollment__inner">
        <div className="enrollment__seal" aria-hidden="true">
          <span>începe</span>
          <strong>cu o<br />întrebare</strong>
          <span>club de gramatică</span>
        </div>
        <div className="enrollment__copy">
          <p className="eyebrow eyebrow--coral">Înscrieri · anul școlar 2026–2027</p>
          <h2 id="enrollment-title">Ai o dilemă de gramatică? Hai să o desfacem împreună.</h2>
          <p>Formularul de înscriere pentru anul școlar 2026–2027 va fi publicat în curând. Urmărește-ne sau scrie-ne pentru noutăți.</p>
          <div className="enrollment__actions">
            <a className="button button--coral" href={`mailto:${siteConfig.email}`}>
              Scrie-ne un e-mail <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="enrollment__meta">
          <div><CalendarDays size={17} aria-hidden="true" /><span>întâlniri săptămânale</span></div>
          <div><Check size={17} aria-hidden="true" /><span>înscrieri la început de an</span></div>
        </div>
      </div>
    </section>
  );
}
