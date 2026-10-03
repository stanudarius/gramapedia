import type { Metadata } from "next";
import Link from "next/link";
import { DilemmaPreview } from "@/components/dilemma-preview";
import { ArrowLeft } from "lucide-react";
import { LearningHeader } from "@/components/learning-header";
import {
  categoryToSlug,
  getDilemmaCategories,
  getDilemmas,
  getDilemmasByCategory,
} from "@/lib/content";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export function generateMetadata(): Metadata {
  const allDilemmas = getDilemmas();
  const title = "Toate Dilemele Gramaticale — Ghid de Exprimare Corectă";
  const description = `Ghid complet de exprimare corectă în limba română: ${allDilemmas.length} dileme frecvente rezolvate și explicate conform DOOM3. Verifică formele corecte pentru Lexicosemantică, Morfologie, Sintaxă, Ortografie și Punctuație.`;
  const canonicalUrl = `${siteConfig.url}/dileme/`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Gramapedia",
      locale: "ro_RO",
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: "Toate Dilemele Gramaticale — Gramapedia",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteConfig.url}/og-image.png`],
    },
  };
}

export default function DilemmasHubPage() {
  const allDilemmas = getDilemmas();
  const categories = getDilemmaCategories();
  const canonicalUrl = `${siteConfig.url}/dileme/`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": "Toate Dilemele Gramaticale — Gramapedia",
        "description": `Ghid cu ${allDilemmas.length} de dileme gramaticale rezolvate și explicate conform DOOM3.`,
        "hasPart": allDilemmas.map((d) => ({
          "@type": "Question",
          "name": d.questionTitle,
          "url": `${siteConfig.url}/dileme/${d.id}/`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumbs`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Acasă",
            "item": `${siteConfig.url}/`,
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Dileme",
            "item": canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="knowledge-page dilemma-hub">
      <LearningHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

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
          {categories.map((cat) => {
            const count = getDilemmasByCategory(cat).length;
            const slug = categoryToSlug(cat);
            return (
              <Link
                key={cat}
                href={`/dileme/categorie/${slug}/`}
                className="category-filter-chip"
              >
                {cat} ({count})
              </Link>
            );
          })}
        </nav>

        {categories.map((category) => {
          const categoryDilemmas = getDilemmasByCategory(category);
          if (categoryDilemmas.length === 0) return null;

          return (
            <section key={category} className="related-dilemmas-section">
              <h2 className="related-dilemmas-title">{category}</h2>

              <div className="related-dilemmas-grid">
                {categoryDilemmas.map((d) => (
                  <DilemmaPreview key={d.id} dilemma={d} heading="h3" />
                ))}
              </div>
            </section>
          );
        })}

      </div>
    </main>
  );
}
