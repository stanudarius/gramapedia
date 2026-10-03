import type { Metadata } from "next";
import Link from "next/link";
import { DilemmaBrowser } from "@/components/dilemmas/dilemma-browser";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { LearningHeader } from "@/components/learning/learning-header";
import { getDilemmaCategories, getDilemmaCategoryPath } from "@/lib/content/dilemma-categories";
import { getDilemmas, getDilemmasByCategory } from "@/lib/content/dilemmas";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { countLabel, stripDiacritics } from "@/lib/text";

const path = "/dileme/";

export function generateMetadata(): Metadata {
  return pageMetadata({
    path,
    title: "Dileme gramaticale: cum e corect?",
    description: `${countLabel(getDilemmas().length, "dilemă frecventă", "dileme frecvente")} din limba română, rezolvate conform DOOM3: forma corectă, regula explicată și exemple de vocabular, sintaxă, morfologie și ortografie.`,
  });
}

export default function DilemmasHubPage() {
  const allDilemmas = getDilemmas();
  const categories = getDilemmaCategories();

  return (
    <main className="knowledge-page dilemma-hub">
      <LearningHeader />

      <JsonLd graph={[breadcrumbList({ name: "Dileme", path })]} />

      <div className="knowledge-shell">
        <nav className="knowledge-breadcrumbs" aria-label="Fir de navigare">
          <Link href="/"><ArrowLeft size={14} aria-hidden="true" /> Acasă</Link>
          <span>/</span>
          <span>Dileme</span>
        </nav>

        <header className="knowledge-hero knowledge-hero--compact">
          <h1>Dileme gramaticale</h1>
        </header>

        <nav className="category-filter-nav" aria-label="Filtrare categorii">
          <span className="category-filter-chip is-active">Toate ({allDilemmas.length})</span>
          {categories.map(({ name }) => (
            <Link key={name} href={getDilemmaCategoryPath(name)} className="category-filter-chip">
              {name} ({getDilemmasByCategory(name).length})
            </Link>
          ))}
        </nav>

        <DilemmaBrowser
          categories={categories.map(({ name }) => name)}
          dilemmas={allDilemmas.map(({ id, category, seoTitle, prompt, questionTitle, correct, answer, wrong, choices }) => ({
            id, category, seoTitle, prompt, questionTitle, correct, answer,
            searchText: stripDiacritics([seoTitle, prompt, questionTitle, correct, answer, wrong, ...choices].filter(Boolean).join(" ")),
          }))}
        />

      </div>
    </main>
  );
}
