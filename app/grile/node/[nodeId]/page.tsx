import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { notFound } from "next/navigation";
import { LearningHeader } from "@/components/learning/learning-header";
import { GrileBrowser } from "@/components/quiz/grile-browser";
import { JsonLd } from "@/components/json-ld";
import { getQuestionsForNode, getQuizCollection, getQuizCollectionNodes } from "@/lib/content/quiz-collections";
import { toQuestionSummary } from "@/lib/content/questions";
import { getTheoryNode } from "@/lib/content/theory";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { countLabel } from "@/lib/text";

type PageProps = { params: Promise<{ nodeId: string }> };

export function generateStaticParams() {
  return getQuizCollectionNodes().map((node) => ({ nodeId: node.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const node = getTheoryNode((await params).nodeId);
  if (!node) notFound();

  const collection = getQuizCollection(node);
  const count = countLabel(getQuestionsForNode(node.id).length, "grilă", "grile");
  return pageMetadata({
    path: `/grile/node/${node.id}/`,
    title: `${collection.title} — ${count}`,
    description: `${count} de antrenament: ${collection.title}. ${collection.introduction ?? "Verifică răspunsurile și aprofundează teoria."}`,
    robots: { index: collection.isIndexed, follow: true },
  });
}

export default async function NodeQuestionsPage({ params }: PageProps) {
  const node = getTheoryNode((await params).nodeId);
  if (!node) notFound();

  const collection = getQuizCollection(node);
  const path = `/grile/node/${node.id}/`;

  return (
    <main className="knowledge-page">
      <JsonLd graph={[breadcrumbList({ name: "Grile", path: "/grile/" }, { name: collection.title, path })]} />
      <LearningHeader />
      <div className="knowledge-shell">
        <nav className="knowledge-breadcrumbs" aria-label="Fir de navigare">
          <Link href="/grile/" prefetch={false}><ArrowLeft size={14} aria-hidden="true" /> Grile</Link>
          <span>/</span>
          <Link href={`/teorie/${node.id}/`}><BookOpen size={14} aria-hidden="true" /> {node.title}</Link>
        </nav>
        <header className="knowledge-hero knowledge-hero--stacked knowledge-hero--compact">
          <h1>{collection.title}</h1>
          {collection.introduction && <p className="knowledge-lede">{collection.introduction}</p>}
        </header>
        <GrileBrowser questions={getQuestionsForNode(node.id).map(toQuestionSummary)} title={collection.title} />
      </div>
    </main>
  );
}
