import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { RelatedDilemmas } from "@/components/dilemmas/related-dilemmas";
import { JsonLd } from "@/components/json-ld";
import { LearningHeader } from "@/components/learning/learning-header";
import { KnowledgeContent } from "@/components/learning/knowledge-content";
import { KnowledgeQuestionCard } from "@/components/quiz/knowledge-question-card";
import { QuizSeriesScope } from "@/components/quiz/quiz-series-scope";
import { getDilemmasForTheoryNode } from "@/lib/content/dilemma-lessons";
import { getPracticeQuestions, getQuizCollectionPath } from "@/lib/content/quiz-collections";
import { getReadableTheoryBody, getTheoryExcerpt, getTheoryNode, getTheoryNodes, getTheoryPages } from "@/lib/content/theory";
import type { TheoryNode } from "@/lib/content/types";
import { article, breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { toSentenceCase, truncate } from "@/lib/text";

type PageProps = { params: Promise<{ nodeId: string }> };

export function generateStaticParams() {
  return getTheoryPages().map((node) => ({ nodeId: node.id }));
}

/** „5. SINTAXĂ” → „Sintaxă: lecții și grile”; a lesson gets „reguli și exemple” when there is room. */
function getTitle(node: TheoryNode) {
  const name = toSentenceCase(node.title.replace(/^\d+\. /, ""));
  if (name.length > 35) return truncate(name, 65);
  return `${name}: ${node.id.startsWith("CUR-") ? "lecții și grile" : "reguli și exemple"}`;
}

function getDescription(node: TheoryNode) {
  const excerpt = getTheoryExcerpt(node);
  return excerpt.length >= 40 ? excerpt : `${getTitle(node)}. Lecții de gramatică română conform DOOM3, cu explicații și grile de antrenament.`;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const node = getTheoryNode((await params).nodeId);
  if (!node) notFound();

  return pageMetadata({
    path: `/teorie/${node.id}/`,
    title: getTitle(node),
    description: getDescription(node),
    type: "article",
  });
}

export default async function TheoryNodePage({ params }: PageProps) {
  const node = getTheoryNode((await params).nodeId);
  if (!node) notFound();

  const nodes = new Map(getTheoryNodes().map((item) => [item.id, item]));
  const parent = node.parentId && node.parentId !== "GRA-ROOT" ? nodes.get(node.parentId) : null;
  const children = node.childrenIds.flatMap((id) => nodes.get(id) ?? []);
  const sourceNodes = node.sourceIds.flatMap((id) => nodes.get(id) ?? []);
  const relatedQuestions = getPracticeQuestions(node);
  const readableBody = getReadableTheoryBody(node);

  return (
    <main className="knowledge-page">
      <LearningHeader />
      <JsonLd
        graph={[
          article({ path: `/teorie/${node.id}/`, headline: node.title, description: getDescription(node) }),
          breadcrumbList({ name: "Teorie", path: "/teorie/" }, { name: node.title, path: `/teorie/${node.id}/` }),
        ]}
      />
      <div className="knowledge-shell knowledge-shell--detail">
        <div className="knowledge-breadcrumbs">
          <Link href="/teorie/"><ArrowLeft size={14} aria-hidden="true" /> Teorie</Link>
          {parent ? <><span>/</span><Link href={`/teorie/${parent.id}/`}>{parent.title}</Link></> : null}
        </div>
        <section className="knowledge-detail-header">
          <div>
            <h1>{node.title}</h1>
          </div>
        </section>

        {children.length > 0 ? (
          <section className="knowledge-children" aria-label="Conținutul nodului">
            <div className="knowledge-child-grid">
              {children.map((child) => (
                <Link className="knowledge-child-card" href={`/teorie/${child.id}/`} key={child.id}>
                  <div className="knowledge-child-card__body">
                    <span className="knowledge-child-card__type">{child.type}</span>
                    <strong>{child.title}</strong>
                  </div>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        ) : null}

        {readableBody ? (
          <section className="knowledge-reading">
            <KnowledgeContent content={readableBody} />
          </section>
        ) : null}

        {sourceNodes.length > 0 ? (
          <section className="knowledge-sources">
            {sourceNodes.map((source) => (
              <Link className="knowledge-source-card knowledge-source-card--link" href={`/teorie/${source.id}/`} key={source.id}>
                <div className="knowledge-source-card__heading">
                  <h3>{source.title}</h3>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </div>
                <p>{getTheoryExcerpt(source)}</p>
              </Link>
            ))}
          </section>
        ) : null}

        <RelatedDilemmas
          title="Dileme gramaticale asociate"
          label="Dileme rezolvate pe această temă"
          dilemmas={getDilemmasForTheoryNode(node.id, 3)}
          hasAllLink
        />

        {relatedQuestions.length > 0 ? (
          <section className="knowledge-related-questions" aria-label="Grile de antrenament asociate">
            <div className="knowledge-section-header">
              <h2>Grile asociate</h2>
              <Link className="knowledge-text-link" href={getQuizCollectionPath(node.id)}>
                Toate grilele temei <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <QuizSeriesScope
              className="knowledge-question-grid"
              series={{ href: `/teorie/${node.id}/`, label: node.title, ids: relatedQuestions.map((question) => question.id) }}
            >
              {relatedQuestions.map((question) => <KnowledgeQuestionCard key={question.id} question={question} />)}
            </QuizSeriesScope>
          </section>
        ) : null}

      </div>
    </main>
  );
}
