import type { Metadata } from "next";
import Link from "next/link";
import { DilemmaPreview } from "@/components/dilemma-preview";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Check, X } from "lucide-react";
import { KnowledgeProse } from "@/components/knowledge-content";
import { LearningPager } from "@/components/learning-pager";
import { LearningHeader } from "@/components/learning-header";
import {
  categoryToSlug,
  getDilemma,
  getDilemmas,
  getRelatedDilemmas,
  getTheoryNodeIdForDilemma,
} from "@/lib/content";
import { getTheoryNode } from "@/lib/knowledge";
import { siteConfig } from "@/lib/site-config";

function describeRule(ruleText: string) {
  const rule = ruleText.replace(/\s+/g, " ").trim();
  const firstSentence = rule.match(/^.+?[.!?](?:\s|$)/u)?.[0].trim();
  const excerpt = firstSentence && firstSentence.length >= 25 ? firstSentence : rule;
  return excerpt.length <= 160
    ? excerpt
    : excerpt.slice(0, 159).replace(/\s+\S*$/, "").trimEnd() + "…";
}

export function generateStaticParams() {
  return getDilemmas().map((dilemma) => ({ slug: dilemma.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const dilemma = getDilemma(slug);

  if (!dilemma) {
    return {
      title: "Dilemă — Gramapedia",
    };
  }

  const description = dilemma.seoDescription || describeRule(dilemma.rule);
  const canonicalUrl = `${siteConfig.url}/dileme/${slug}/`;

  let titleString = dilemma.seoTitle;
  if (!titleString) {
    const cleanTitle = dilemma.questionTitle
      .replace(/(\?)\s*Care este (?:forma|regula) corectă\??$/i, "$1")
      .replace(/\s*\|\s*Gramapedia.*$/i, "")
      .replace(/\s*—\s*Gramapedia.*$/i, "")
      .trim();
    titleString = `${cleanTitle} | Gramapedia`;
  }
  const metaTitle = { absolute: titleString };
  const shareTitle = titleString;

  return {
    title: metaTitle,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: shareTitle,
      description,
      url: canonicalUrl,
      siteName: "Gramapedia",
      locale: "ro_RO",
      type: "article",
      images: [
        {
          url: `${siteConfig.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: shareTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [`${siteConfig.url}/og-image.png`],
    },
  };
}

export default async function DilemmaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const dilemma = getDilemma(slug);

  if (!dilemma) notFound();

  const allDilemmas = getDilemmas();
  const currentIndex = allDilemmas.findIndex((item) => item.id === dilemma.id);
  const nextDilemma = currentIndex >= 0 && currentIndex < allDilemmas.length - 1 ? allDilemmas[currentIndex + 1] : null;
  const prevDilemma = currentIndex > 0 ? allDilemmas[currentIndex - 1] : null;
  const pagerIds = [prevDilemma, nextDilemma].flatMap((item) => item ? [item.id] : []);
  const relatedDilemmas = getRelatedDilemmas(dilemma, 4, pagerIds);
  const categorySlug = categoryToSlug(dilemma.category);
  const canonicalUrl = `${siteConfig.url}/dileme/${slug}/`;
  const categoryUrl = `${siteConfig.url}/dileme/categorie/${categorySlug}/`;

  const theoryNodeId = getTheoryNodeIdForDilemma(dilemma);
  const theoryNode = theoryNodeId ? getTheoryNode(theoryNodeId) : null;

  const datePublished = dilemma.datePublished || "2024-01-01T00:00:00Z";
  const authorEntity = dilemma.reviewedBy
    ? {
        "@type": "Person",
        "name": dilemma.reviewedBy,
        "url": `${siteConfig.url}/`,
        "worksFor": {
          "@type": "EducationalOrganization",
          "@id": `${siteConfig.url}/#organization`,
          "name": "Gramapedia",
          "url": `${siteConfig.url}/`,
        },
      }
    : {
        "@type": "EducationalOrganization",
        "@id": `${siteConfig.url}/#organization`,
        "name": "Gramapedia",
        "url": `${siteConfig.url}/`,
      };

  const description = dilemma.seoDescription || describeRule(dilemma.rule);

  // JSON-LD Structured Data: Article + BreadcrumbList
  const jsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${canonicalUrl}#article`,
        "url": canonicalUrl,
        "headline": dilemma.seoTitle || dilemma.questionTitle,
        "description": description,
        "inLanguage": "ro",
        "datePublished": datePublished,
        "dateModified": dilemma.reviewedAt || datePublished,
        "author": authorEntity,
        "publisher": {
          "@type": "EducationalOrganization",
          "@id": `${siteConfig.url}/#organization`,
          "name": "Gramapedia",
          "url": `${siteConfig.url}/`,
          "logo": {
            "@type": "ImageObject",
            "url": `${siteConfig.url}/gramapedia-logo.jpg`,
          },
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl,
        },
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
            "item": `${siteConfig.url}/dileme/`,
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": dilemma.category,
            "item": categoryUrl,
          },
          {
            "@type": "ListItem",
            "position": 4,
            "name": dilemma.correct,
            "item": canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <main className="knowledge-page dilemma-page">
      <LearningHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData).replace(/</g, "\\u003c") }}
      />

      <div className="knowledge-shell knowledge-shell--detail">
        <nav className="knowledge-breadcrumbs" aria-label="Fir de navigare">
          <Link href="/dileme/"><ArrowLeft size={14} aria-hidden="true" /> Dileme</Link>
          <span>/</span>
          <Link href={`/dileme/categorie/${categorySlug}/`}>{dilemma.category}</Link>
        </nav>

        <section className="knowledge-detail-header">
          <div>
            <h1>{dilemma.questionTitle || dilemma.prompt}</h1>
          </div>
        </section>

        <section className="knowledge-reading">
          <div className="knowledge-content">
            <div className="knowledge-prose">
              <div className="dilemma-verdict">
                <div className="dilemma-verdict-card dilemma-verdict-card--correct">
                  <span className="dilemma-verdict-card__icon" aria-hidden="true">
                    <Check size={18} />
                  </span>
                  <div className="dilemma-verdict-card__content">
                    <strong className="dilemma-verdict-card__title">{dilemma.correct}</strong>
                    <span className="dilemma-verdict-card__label">Forma corectă recomandată</span>
                  </div>
                </div>

                {dilemma.wrong ? (
                  <div className="dilemma-verdict-card dilemma-verdict-card--wrong">
                    <span className="dilemma-verdict-card__icon" aria-hidden="true">
                      <X size={18} />
                    </span>
                    <div className="dilemma-verdict-card__content">
                      <span className="dilemma-verdict-card__title">{dilemma.wrong}</span>
                      <span className="dilemma-verdict-card__label">Formă greșită (de evitat)</span>
                    </div>
                  </div>
                ) : null}
              </div>

              <h2>Regula explicată</h2>
              <KnowledgeProse content={dilemma.rule} />

              {dilemma.examples.length > 0 ? (
                <>
                  <h2>Exemple în context</h2>
                  <ul>
                    {dilemma.examples.map((example) => (
                      <li key={example}>{example}</li>
                    ))}
                  </ul>
                </>
              ) : null}

            </div>
          </div>
        </section>

        {theoryNode ? (
          <Link className="theory-callout-card" href={`/teorie/${theoryNode.id}/`}>
            <div className="theory-callout-card__main">
              <div className="theory-callout-card__icon">
                <BookOpen size={20} aria-hidden="true" />
              </div>
              <div className="theory-callout-card__content">
                <span className="theory-callout-card__eyebrow">Lecție de teorie asociată</span>
                <strong className="theory-callout-card__title">{theoryNode.title}</strong>
              </div>
            </div>
            <div className="theory-callout-card__action">
              <span>Citește teoria</span>
              <ArrowRight size={16} aria-hidden="true" />
            </div>
          </Link>
        ) : null}

        {relatedDilemmas.length > 0 ? (
          <section className="knowledge-related-questions">
            <div className="knowledge-section-header">
              <h2>Dileme corelate</h2>
            </div>
            <div className="related-dilemmas-grid related-dilemmas-grid--detail">
              {relatedDilemmas.map((item) => (
                <DilemmaPreview key={item.id} dilemma={item} heading="h3" />
              ))}
            </div>
          </section>
        ) : null}

        <LearningPager
          label="Navigare între dileme"
          previous={prevDilemma ? { href: `/dileme/${prevDilemma.id}/`, label: "Dilema anterioară" } : undefined}
          next={nextDilemma ? { href: `/dileme/${nextDilemma.id}/`, label: "Următoarea dilemă" } : undefined}
        />
      </div>
    </main>
  );
}
