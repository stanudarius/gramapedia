import { articleMetadata } from "@/lib/page-metadata";
import { LearningPageHeader } from "@/components/learning-page-header";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { LearningHeader } from "@/components/learning-header";
import { ConjugationWorkbench } from "@/components/conjugation/conjugation-workbench";
import { conjugate } from "@/lib/conjugation/engine";
import { POPULAR_VERBS, POPULAR_VERBS_BY_SLUG } from "@/lib/conjugation/popular-verbs";
import { siteConfig } from "@/lib/site-config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return POPULAR_VERBS.map((v) => ({
    slug: v.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const popularItem = POPULAR_VERBS_BY_SLUG.get(slug);

  if (!popularItem) {
    return {
      title: { absolute: "Conjugare Verbe | Gramapedia" },
    };
  }

  const data = conjugate(popularItem.verb);

  const title = `Conjugarea verbului ${data.verb} | Gramapedia`;
  const description = `${data.verb} la toate modurile și timpurile. Prezent: ${data.indicativ.prezent.slice(0, 3).join(", ")}. Vezi conjugarea completă și regulile de scriere.`;
  const canonicalUrl = `${siteConfig.url}/conjugare/${slug}/`;

  return articleMetadata({ title, description, canonicalUrl, imageAlt: `Conjugarea verbului ${data.verb} — Gramapedia` });
}

export default async function VerbConjugationPage({ params }: PageProps) {
  const { slug } = await params;
  const popularItem = POPULAR_VERBS_BY_SLUG.get(slug);

  if (!popularItem) {
    notFound();
  }

  const conjugation = conjugate(popularItem.verb);

  const canonicalUrl = `${siteConfig.url}/conjugare/${slug}/`;

  // Related verbs from same group
  const sameGroupVerbs = POPULAR_VERBS.filter(
    (v) => v.slug !== slug
  ).slice(0, 12);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": `${canonicalUrl}#term`,
        name: conjugation.verb,
        description: `Conjugarea completă a verbului ${conjugation.verb} conform DOOM3.`,
        inDefinedTermSet: `${siteConfig.url}/conjugare/`,
        url: canonicalUrl,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Acasă",
            item: `${siteConfig.url}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Conjugare",
            item: `${siteConfig.url}/conjugare/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: conjugation.verb,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="knowledge-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <LearningHeader />

      <div className="shell knowledge-shell">
        {/* Back Link */}
        <div className="conjugation-page-top">
          <Link href="/conjugare/" className="conjugation-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Toate verbele</span>
          </Link>
        </div>

        {/* Hero header */}
        <LearningPageHeader
          eyebrow={
            <>
              Morfologie & Flexiune • Grupa {conjugation.groupRoman} ({conjugation.isIrregular ? "Neregulat" : "Regulat"})
            </>
          }
          title={
            <>
              Conjugarea verbului {conjugation.verb}
            </>
          }
          description={
            <>
              Tabelul complet de conjugare pentru verbul {conjugation.verb} la toate timpurile și modurile
              (indicativ, conjunctiv, condițional, imperativ și forme nepersonale) conform normelor DOOM3.
            </>
          }
        >
          <p className="conjugation-hero__subtitle">
            <strong>Indicativ prezent</strong>{" "}
            {conjugation.indicativ.prezent.map((form, index) =>
              `${["eu", "tu", "el / ea", "noi", "voi", "ei / ele"][index]} ${form}`
            ).join(", ")}.
          </p>
        </LearningPageHeader>

        {/* Modul interactiv de conjugare a verbului */}
        <ConjugationWorkbench initialVerb={conjugation.verb} />

        {/* Related Verbs Section */}
        <section className="knowledge-related-questions" aria-label="Alte verbe căutate frecvent">
          <div className="knowledge-section-header">
            <h2>Alte verbe căutate frecvent</h2>
          </div>
          <div className="category-filter-nav">
            {sameGroupVerbs.map((v) => (
              <Link key={v.slug} href={`/conjugare/${v.slug}/`} className="category-filter-chip">
                {v.verb}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
