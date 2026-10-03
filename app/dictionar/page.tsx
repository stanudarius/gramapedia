import { LearningPageHeader } from "@/components/learning/learning-page-header";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Layers } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ChipLinks } from "@/components/learning/chip-links";
import { LearningHeader } from "@/components/learning/learning-header";
import { DictionaryNoscript } from "@/components/dictionary/dictionary-noscript";
import { DictionaryWorkbench } from "@/components/dictionary/dictionary-workbench";
import { POPULAR_DICTIONARY_WORDS } from "@/lib/dictionary/popular-words";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const path = "/dictionar/";

export const metadata: Metadata = pageMetadata({
  path,
  title: "Dicționar explicativ și ortografic român (DEX și DOOM)",
  description:
    "Caută definiția oricărui cuvânt din limba română: sensuri și etimologie din DEX, norme ortografice din DOOM3, exemple și capcane frecvente.",
});

export default function DictionarPage() {
  return (
    <main className="knowledge-page">
      <JsonLd graph={[breadcrumbList({ name: "Dicționar", path })]} />
      <LearningHeader />

      <div className="shell knowledge-shell">
        <LearningPageHeader
          eyebrow="Lexicologie & Semantică"
          title="Dicționar explicativ și ortografic"
          description="Caută sensul și scrierea unui cuvânt. Definițiile vin din cel mai recent DEX, iar normele ortografice din DOOM3."
        />

        <DictionaryNoscript />
        <Suspense fallback={<div className="dictionary-workbench dictionary-workbench--loading" />}>
          <DictionaryWorkbench initialWord="paradigmă" />
        </Suspense>

        <ChipLinks
          title="Cuvinte frecvente în programa școlară"
          label="Cuvinte frecvente în programa școlară"
          links={POPULAR_DICTIONARY_WORDS.map(({ slug, word }) => ({ href: `/dictionar/${slug}/`, label: word }))}
        />

        <section className="conjugation-guide-section" aria-labelledby="dict-guide-heading">
          <div className="knowledge-section-header">
            <h2 id="dict-guide-heading">Ghid: Cum interpretăm o intrare lexicografică</h2>
            <Link href="/teorie/LEX-001/" className="knowledge-text-link">
              Teoria vocabularului <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>

          <div className="conjugation-groups-grid">
            <article className="conjugation-group-card">
              <span className="conjugation-group-card__badge">Fonetică & Accent</span>
              <h3>Accentul tonic</h3>
              <p>
                În DEX și DOOM, litera accentuată este marcată vizual (adesea subliniată sau îngroșată).
                Poziția accentului tonic este esențială: o schimbare de accent poate schimba complet sensul
                (<em>copíi</em> vs <em>cópii</em>, <em>véselă</em> vs <em>vesélă</em>) sau poate constitui o
                abatere ortoepică frecventă la examene.
              </p>
            </article>

            <article className="conjugation-group-card">
              <span className="conjugation-group-card__badge">Morfologie</span>
              <h3>Abrevierile gramaticale</h3>
              <p>
                Imediat după cuvântul-titlu apar abrevierile părții de vorbire: <strong>s. f.</strong>{" "}
                (substantiv feminin), <strong>s. n.</strong> (neutru), <strong>adj.</strong> (adjectiv),{" "}
                <strong>vb. tranz.</strong> (verb tranzitiv). La verbe, indicarea tranzitivității arată dacă
                acțiunea cere un complement direct.
              </p>
            </article>

            <article className="conjugation-group-card">
              <span className="conjugation-group-card__badge">Semantică</span>
              <h3>Simbolurile „◊” și „♦”</h3>
              <p>
                Rombul plin (<strong>♦</strong>) marchează o ramificație secundară sau o nuanță particulară
                de sens. Rombul gol (<strong>◊</strong>) introduce expresii, locuțiuni și contexte idiomatice
                specifice în care apare cuvântul (ex: <em>a da cărțile pe față</em>).
              </p>
            </article>

            <article className="conjugation-group-card">
              <span className="conjugation-group-card__badge">Istoric</span>
              <h3>Etimologia la finalul intrării</h3>
              <p>
                După linia de pauză (—) de la finalul definiției găsim originea cuvântului: moștenit din
                latină (<em>lat.</em>), împrumut neologic din franceză (<em>fr.</em>), germană (<em>germ.</em>)
                sau format pe teren românesc prin derivare și compunere.
              </p>
            </article>
          </div>
        </section>

        <section className="dictionary-comparison-section">
          <div className="dictionary-comparison-card">
            <div className="dictionary-comparison-card__icon">
              <Layers size={24} aria-hidden="true" />
            </div>
            <div className="dictionary-comparison-card__body">
              <h3>DEX vs DOOM: Care este diferența pentru un elev sau student?</h3>
              <p>
                <strong>DEX (Dicționarul Explicativ)</strong> este un dicționar <em>descriptiv</em>: explică
                sensurile cuvintelor, figurile de stil, evoluția semantică și oferă exemple din literatura română.
              </p>
              <p>
                <strong>DOOM (Dicționarul Ortografic, Ortoepic și Morfologic)</strong> este un dicționar{" "}
                <em>normativ</em>: el are forță de lege în școli, universități și la examene oficiale.
                DOOM3 stabilește forma corectă scrisă, despărțirea în silabe, accentul și pluralul omologat
                de Institutul de Lingvistică „Iorgu Iordan – Al. Rosetti”.
              </p>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
