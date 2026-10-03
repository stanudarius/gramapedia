import { LearningPageHeader } from "@/components/learning/learning-page-header";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, BookOpen } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ChipLinks } from "@/components/learning/chip-links";
import { LearningHeader } from "@/components/learning/learning-header";
import { ConjugationSearch, ConjugationWorkbench } from "@/components/conjugation/conjugation-workbench";
import { POPULAR_VERBS } from "@/lib/conjugation/popular-verbs";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const path = "/conjugare/";

export const metadata: Metadata = pageMetadata({
  path,
  title: "Conjugarea verbelor în limba română",
  description:
    "Caută un verb sau o formă a lui și vezi conjugarea la indicativ, conjunctiv, condițional și imperativ, cu explicații pentru capcanele de scriere.",
});

export default function ConjugarePage() {
  return (
    <main className="knowledge-page">
      <JsonLd graph={[breadcrumbList({ name: "Conjugare", path })]} />
      <LearningHeader />

      <div className="shell knowledge-shell">
        <LearningPageHeader
          eyebrow="Morfologie & Flexiune Verbală"
          title="Conjugarea verbelor în limba română"
          description="Caută un verb la infinitiv sau după una dintre formele lui. Verbele uzuale sunt verificate după DOOM3; pentru celelalte, formele sunt generate automat și sunt marcate ca atare."
        />

        <Suspense fallback={<ConjugationWorkbench />}>
          <ConjugationSearch />
        </Suspense>

        <section className="conjugation-guide-section" aria-labelledby="guide-heading">
          <div className="knowledge-section-header">
            <h2 id="guide-heading">Cele 4 grupe de conjugare din limba română</h2>
            <Link href="/teorie/MOR-006/" className="knowledge-text-link">
              Teoria verbului <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="conjugation-groups-grid">
            <article className="conjugation-group-card">
              <span className="conjugation-group-card__badge">Grupa I</span>
              <h3>Terminația în „-a”</h3>
              <p>
                Cea mai productivă grupă din limba română. Include verbe moștenite fără sufix
                (<em>a cânta, a pleca</em>) și verbe moderne derivate cu sufixul <strong>-ez</strong>{" "}
                (<em>a lucra, a digitaliza, a parca</em>).
              </p>
            </article>

            <article className="conjugation-group-card">
              <span className="conjugation-group-card__badge">Grupa a II-a</span>
              <h3>Terminația în „-ea”</h3>
              <p>
                Verbe cu accentul pe sufixul <em>-ea</em> la infinitiv. Multe sunt verbe fundamentale
                cu alternanțe vocalice puternice și capcane frecvente la condițional (<em>ar plăcea</em>, nu <em>ar place</em>).
              </p>
            </article>

            <article className="conjugation-group-card">
              <span className="conjugation-group-card__badge">Grupa a III-a</span>
              <h3>Terminația în „-e”</h3>
              <p>
                Verbe cu accentul pe rădăcină (nu pe terminație). Multe verbe de grupa a III-a au participiu
                în <em>-s</em> sau <em>-t</em> (<em>mers, scris, făcut, copt</em>) și forme scurte de imperativ.
              </p>
            </article>

            <article className="conjugation-group-card">
              <span className="conjugation-group-card__badge">Grupa a IV-a</span>
              <h3>Terminația în „-i” și „-î”</h3>
              <p>
                Foarte frecventă în vocabularul activ. Cuprinde verbe în <em>-i</em> cu sufixul <strong>-esc</strong>{" "}
                (<em>a citi, a vorbi</em>) sau fără sufix (<em>a dormi, a fugi</em>), precum și verbe în <em>-î</em>{" "}
                cu sufixul <strong>-ăsc</strong> (<em>a hotărî</em>).
              </p>
            </article>
          </div>
        </section>

        <ChipLinks
          title="Verbe frecvente și capcane la examene"
          label="Verbe frecvente și capcane DOOM3"
          links={POPULAR_VERBS.map(({ slug, verb }) => ({ href: `/conjugare/${slug}/`, label: verb }))}
        />

        <section className="knowledge-callout">
          <BookOpen size={23} aria-hidden="true" />
          <div>
            <h2>Verifică dilemele de ortografie a verbelor</h2>
            <p>
              Multe dintre cele mai frecvente greșeli la examene (Evaluarea Națională, Bacalaureat, admitere)
              țin de formele verbale: <em>așază vs așează</em>, <em>fii vs fi</em>, <em>creez vs creiez</em>.
            </p>
          </div>
          <Link className="knowledge-text-link" href="/dileme/">
            Explorează dilemele rezolvate <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      </div>
    </main>
  );
}
