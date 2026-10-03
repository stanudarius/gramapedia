import type { Metadata } from "next";
import Link from "next/link";
import { RelatedDilemmas } from "@/components/dilemmas/related-dilemmas";
import { JsonLd } from "@/components/json-ld";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, X } from "lucide-react";
import { KnowledgeProse } from "@/components/learning/knowledge-content";
import { LearningPager } from "@/components/learning/learning-pager";
import { LearningHeader } from "@/components/learning/learning-header";
import { TheoryCallout } from "@/components/learning/theory-callout";
import { getDilemmaCategoryPath } from "@/lib/content/dilemma-categories";
import { getTheoryNodeIdForDilemma } from "@/lib/content/dilemma-lessons";
import { getDilemma, getDilemmas, getRelatedDilemmas } from "@/lib/content/dilemmas";
import { getTheoryNode } from "@/lib/content/theory";
import type { GrammarCase } from "@/lib/content/types";
import { article, breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { stripMarkdown } from "@/lib/text";

type PageProps = { params: Promise<{ slug: string }> };

/** First sentence of the rule, or its beginning when that sentence says too little. */
function describeRule(ruleText: string) {
  const rule = stripMarkdown(ruleText).replace(/\s+/g, " ").trim();
  const firstSentence = rule.match(/^.+?[.!?](?:\s|$)/u)?.[0].trim();
  return firstSentence && firstSentence.length >= 25 ? firstSentence : rule;
}

export function generateStaticParams() {
  return getDilemmas().map((dilemma) => ({ slug: dilemma.id }));
}

const getTitle = ({ seoTitle, questionTitle }: GrammarCase) =>
  seoTitle || questionTitle.replace(/(\?)\s*Care este (?:forma|regula) corectă\??$/i, "$1");

const getDescription = (dilemma: GrammarCase) => dilemma.seoDescription || describeRule(dilemma.rule);

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const dilemma = getDilemma((await params).slug);
  if (!dilemma) notFound();

  return pageMetadata({
    path: `/dileme/${dilemma.id}/`,
    title: getTitle(dilemma),
    description: getDescription(dilemma),
    type: "article",
  });
}

export default async function DilemmaPage({ params }: PageProps) {
  const dilemma = getDilemma((await params).slug);
  if (!dilemma) notFound();

  const allDilemmas = getDilemmas();
  const index = allDilemmas.indexOf(dilemma);
  const previous = index > 0 ? allDilemmas[index - 1] : undefined;
  const next: GrammarCase | undefined = allDilemmas[index + 1];
  const categoryPath = getDilemmaCategoryPath(dilemma.category);
  const theoryNode = getTheoryNode(getTheoryNodeIdForDilemma(dilemma));

  return (
    <main className="knowledge-page dilemma-page">
      <LearningHeader />

      <JsonLd
        graph={[
          article({
            path: `/dileme/${dilemma.id}/`,
            headline: dilemma.questionTitle,
            description: getDescription(dilemma),
            datePublished: dilemma.datePublished,
            dateModified: dilemma.reviewedAt,
            reviewer: dilemma.reviewedBy,
          }),
          breadcrumbList(
            { name: "Dileme", path: "/dileme/" },
            { name: dilemma.category, path: categoryPath },
            { name: dilemma.correct, path: `/dileme/${dilemma.id}/` },
          ),
        ]}
      />

      <div className="knowledge-shell knowledge-shell--detail">
        <nav className="knowledge-breadcrumbs" aria-label="Fir de navigare">
          <Link href="/dileme/"><ArrowLeft size={14} aria-hidden="true" /> Dileme</Link>
          <span>/</span>
          <Link href={categoryPath}>{dilemma.category}</Link>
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
                    <span className="dilemma-verdict-card__label">{dilemma.isStylePreference ? "Forma recomandată în exprimarea îngrijită" : "Forma corectă recomandată"}</span>
                  </div>
                </div>

                {dilemma.wrong ? (
                  <div className="dilemma-verdict-card dilemma-verdict-card--wrong">
                    <span className="dilemma-verdict-card__icon" aria-hidden="true">
                      <X size={18} />
                    </span>
                    <div className="dilemma-verdict-card__content">
                      <span className="dilemma-verdict-card__title">{dilemma.wrong}</span>
                      <span className="dilemma-verdict-card__label">{dilemma.isStylePreference ? "Formă admisă, mai puțin îngrijită" : "Formă greșită (de evitat)"}</span>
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

        {theoryNode ? <TheoryCallout node={theoryNode} /> : null}

        <RelatedDilemmas
          title="Dileme corelate"
          dilemmas={getRelatedDilemmas(dilemma, 4, [previous, next].flatMap((item) => item?.id ?? []))}
        />

        <LearningPager
          label="Navigare între dileme"
          previous={previous && { href: `/dileme/${previous.id}/`, label: "Dilema anterioară" }}
          next={next && { href: `/dileme/${next.id}/`, label: "Următoarea dilemă" }}
        />
      </div>
    </main>
  );
}
