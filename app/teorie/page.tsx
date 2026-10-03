import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { LearningHeader } from "@/components/learning/learning-header";
import { JsonLd } from "@/components/json-ld";
import { getDilemmaCategories, getDilemmaCategoryPath } from "@/lib/content/dilemma-categories";
import { getTheoryNodes, getTheoryUnits } from "@/lib/content/theory";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const path = "/teorie/";

export const metadata: Metadata = pageMetadata({
  path,
  title: "Teorie: lecții de gramatică română",
  description:
    "Lecții de gramatica limbii române pe unități: fonetică, ortografie, vocabular, morfologie și sintaxă, cu reguli conform DOOM3, exemple și grile.",
});

export default function TheoryPage() {
  const nodes = new Map(getTheoryNodes().map((node) => [node.id, node]));

  return (
    <main className="knowledge-page">
      <LearningHeader />
      <JsonLd graph={[breadcrumbList({ name: "Teorie", path })]} />
      <div className="knowledge-shell">
        <section className="knowledge-hero">
          <div>
            <p className="knowledge-eyebrow">Programă educațională · DOOM3</p>
            <h1>Teorie și lecții de gramatică română</h1>
            <p className="knowledge-lede">
              Programa este așezată pe unități, sesiuni și lecții: citești explicația detaliată, înțelegi logica limbii române și exersezi direct prin grile și dileme asociate.
            </p>
          </div>
        </section>

        <section className="knowledge-unit-grid" aria-label="Unități de teorie">
          {getTheoryUnits().map((unit) => {
            const sessions = unit.childrenIds.flatMap((id) => nodes.get(id) ?? []);
            return (
              <article className="knowledge-unit-card" key={unit.id}>
                <div className="knowledge-unit-card__index" aria-hidden="true">{unit.id.replace("CUR-", "")}</div>
                <h2>{unit.title}</h2>
                <div className="knowledge-unit-card__sessions">
                  {sessions.map((session) => (
                    <Link className="knowledge-session-link" href={`/teorie/${session.id}/`} key={session.id}>
                      <span>{session.title}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
                <Link className="knowledge-icon-action" href={`/teorie/${unit.id}/`} aria-label={`Deschide ${unit.title}`} title="Deschide unitatea">
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </section>

        <section className="knowledge-related-questions" aria-label="Dileme rezolvate pe categorii">
          <div className="knowledge-section-header">
            <h2>Dileme de exprimare și ortografie pe categorii</h2>
            <Link href="/dileme/" className="knowledge-text-link">
              Toate dilemele <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div className="category-filter-nav">
            {getDilemmaCategories().map(({ name }) => (
              <Link key={name} href={getDilemmaCategoryPath(name)} className="category-filter-chip">
                {name}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
