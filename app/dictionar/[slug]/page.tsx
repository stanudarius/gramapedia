import { articleMetadata } from "@/lib/page-metadata";
import { LearningPageHeader } from "@/components/learning-page-header";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { LearningHeader } from "@/components/learning-header";
import { DictionaryWorkbench } from "@/components/dictionary/dictionary-workbench";
import { POPULAR_DICTIONARY_WORDS, POPULAR_WORDS_BY_SLUG } from "@/lib/dictionary/popular-words";
import { siteConfig } from "@/lib/site-config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return POPULAR_DICTIONARY_WORDS.map((w) => ({
    slug: w.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = POPULAR_WORDS_BY_SLUG.get(slug);

  if (!item) {
    return {
      title: { absolute: "Definiție Dicționar | Gramapedia" },
    };
  }

  const title = `Definiția cuvântului «${item.word}» — DEX & DOOM3 | Gramapedia`;
  const description = `Ce înseamnă «${item.word}»? ${item.hint}. Consultă definiția explicativă din cel mai recent DEX și normele ortografice din cel mai recent DOOM3.`;
  const canonicalUrl = `${siteConfig.url}/dictionar/${slug}/`;

  return articleMetadata({ title, description, canonicalUrl, imageAlt: `Definiția cuvântului ${item.word} — Gramapedia` });
}

export default async function DictionaryWordPage({ params }: PageProps) {
  const { slug } = await params;
  const item = POPULAR_WORDS_BY_SLUG.get(slug);

  if (!item) {
    notFound();
  }

  const canonicalUrl = `${siteConfig.url}/dictionar/${slug}/`;
  const relatedWords = POPULAR_DICTIONARY_WORDS.filter((w) => w.slug !== slug).slice(0, 10);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": `${canonicalUrl}#term`,
        name: item.word,
        description: item.hint,
        inDefinedTermSet: `${siteConfig.url}/dictionar/`,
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
            name: "Dicționar",
            item: `${siteConfig.url}/dictionar/`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: item.word,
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
        <div className="conjugation-detail-header">
          <Link href="/dictionar/" className="conjugation-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Toate cuvintele din dicționar</span>
          </Link>
        </div>

        <LearningPageHeader
          eyebrow="Dicționar Român (DEX & DOOM)"
          title={
            <>
              Ce înseamnă «{item.word}»?
            </>
          }
          description={
            <>
              {item.hint}. Consultă mai jos definiția completă din cel mai recent DEX și
              normele ortografice din cel mai recent DOOM3.
            </>
          }
        />

        <Suspense fallback={<div className="dictionary-skeleton" />}>
          <DictionaryWorkbench initialWord={item.word} navigateOnSearch={true} />
        </Suspense>

        <section className="knowledge-related-questions" aria-label="Alte cuvinte recomandate">
          <div className="knowledge-section-header">
            <h2>Alte cuvinte frecvente în programa școlară</h2>
          </div>
          <div className="category-filter-nav">
            {relatedWords.map((w) => (
              <Link key={w.slug} href={`/dictionar/${w.slug}/`} className="category-filter-chip">
                {w.word}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
