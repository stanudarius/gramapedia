import { SectionHeading } from "./section-heading";

export function AboutSection() {
  return (
    <section className="intro section-shell" id="despre" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeading
          index="01"
          eyebrow="Despre noi"
          title="Degeaba ești bun într-un domeniu, dacă nu știi gramatică, căci nu te ia nimeni în serios."
          description="Gramapedia este clubul de gramatică al Colegiului Național „Gheorghe Lazăr” — un spațiu pentru curiozitate, exercițiu și întrebări bune."
          titleId="about-title"
        />
        <div className="intro__content">
          <p className="display-quote">Elevii nu învață doar reguli gramaticale, dar le și aplică prin jocuri, activități interactive și analize de materiale reale din mediul înconjurător.</p>
          <div className="intro__details">
            <p>
              Ne-am propus să facem din gramatică un exercițiu de gândire, nu o colecție de excepții. De aceea, la Gramapedia trecem mereu de la regulă la context și înapoi.
            </p>
            <a className="text-link text-link--dark" href="#cum-lucram">
              Vezi formatul întâlnirilor
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
