import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { notFound } from "next/navigation";
import { LearningHeader } from "@/components/learning-header";
import { quizTopics } from "@/lib/quiz-topics";
import { siteConfig } from "@/lib/site-config";
import { GrileBrowser } from "@/components/grile-browser";
import { getQuizCollectionId, getQuizCollectionTitle, getQuestionsForNode, getTheoryNode, getTheoryNodes } from "@/lib/knowledge";

export function generateStaticParams() {
  return getTheoryNodes()
    .filter((node) => getQuizCollectionId(node.id) === node.id)
    .map((node) => ({ nodeId: node.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ nodeId: string }> }): Promise<Metadata> {
  const { nodeId } = await params;
  const node = getTheoryNode(nodeId);
  const questions = getQuestionsForNode(nodeId);

  if (!node || questions.length === 0) {
    return {
      title: "Grile",
      robots: { index: false, follow: false },
    };
  }

  const title = `Grile · ${getQuizCollectionTitle(node)} (${questions.length} grile)`;
  const description = `Exersează ${questions.length} grile de antrenament din banca «${getQuizCollectionTitle(node)}». Verifică răspunsurile și aprofundează teoria gramaticală.`;
  const url = `${siteConfig.url}/grile/node/${nodeId}/`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: "Gramapedia", locale: "ro_RO", type: "website", images: ["/og-image.png"] },
    robots: { index: true, follow: true },
  };
}

export default async function NodeQuestionsPage({ params }: { params: Promise<{ nodeId: string }> }) {
  const { nodeId } = await params;
  const node = getTheoryNode(nodeId);
  if (!node) notFound();

  const questions = getQuestionsForNode(nodeId);
  if (questions.length === 0) notFound();

  const topic = quizTopics[node.id];
  const url = `${siteConfig.url}/grile/node/${node.id}/`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", url, name: `Grile · ${getQuizCollectionTitle(node)}`, inLanguage: "ro" },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Acasă", item: `${siteConfig.url}/` },
          { "@type": "ListItem", position: 2, name: "Grile", item: `${siteConfig.url}/grile/` },
          { "@type": "ListItem", position: 3, name: node.title, item: url },
        ],
      },
    ],
  };

  return (
    <main className="knowledge-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <LearningHeader />
      <div className="knowledge-shell">
        <nav className="knowledge-breadcrumbs" aria-label="Fir de navigare">
          <Link href="/grile/"><ArrowLeft size={14} aria-hidden="true" /> Grile</Link>
          <span>/</span>
          <Link href={node.id === "GRA-ROOT" ? "/teorie/" : `/teorie/${node.id}/`}><BookOpen size={14} aria-hidden="true" /> {node.title}</Link>
        </nav>
        <header className="knowledge-hero knowledge-hero--stacked knowledge-hero--compact">
          <h1>{getQuizCollectionTitle(node)}</h1>
          {topic && <p className="knowledge-lede">{topic.introduction}</p>}
        </header>
        <GrileBrowser questions={questions} />
      </div>
    </main>
  );
}
