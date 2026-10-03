import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RelatedDilemmas } from "@/components/dilemmas/related-dilemmas";
import { JsonLd } from "@/components/json-ld";
import { LearningHeader } from "@/components/learning/learning-header";
import { TheoryCallout } from "@/components/learning/theory-callout";
import { QuestionPractice } from "@/components/quiz/question-practice";
import { QuestionSeriesLink, QuestionSeriesPager } from "@/components/quiz/question-series";
import { getDilemmasForTheoryNode } from "@/lib/content/dilemma-lessons";
import { getQuestionSubject } from "@/lib/content/question-subject";
import { getQuestion, getQuestions } from "@/lib/content/questions";
import { getLessonIdForCategory } from "@/lib/content/quiz-categories";
import { getTheoryNode } from "@/lib/content/theory";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { truncate } from "@/lib/text";

type PageProps = { params: Promise<{ questionId: string }> };

export function generateStaticParams() {
  return getQuestions().map((question) => ({ questionId: question.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const question = getQuestion((await params).questionId);
  if (!question) notFound();

  // Quotes inside a quote are written « ».
  const quote = truncate(question.prompt.replace(/\s+/g, " ").trim(), 85).replaceAll("„", "«").replaceAll("”", "»");

  return pageMetadata({
    path: `/grile/${question.id}/`,
    title: `Grila #${question.number}: ${getQuestionSubject(question.prompt)}`,
    description: `Grila #${question.number} de gramatică: „${quote}”. Vezi răspunsul corect și explicația.`,
  });
}

export default async function QuestionPage({ params }: PageProps) {
  const question = getQuestion((await params).questionId);
  if (!question) notFound();

  const categoryLessonId = getLessonIdForCategory(question.categoryId);
  const theoryNode = [...question.relatedIds, categoryLessonId].map(getTheoryNode).find((node) => node !== null);
  const categorySeries = {
    href: `/grile/node/${categoryLessonId}/`,
    label: question.categoryLabel,
    ids: getQuestions().filter((item) => item.categoryId === question.categoryId).map((item) => item.id),
  };

  return (
    <main className="knowledge-page">
      <LearningHeader />
      <JsonLd
        graph={[
          breadcrumbList(
            { name: "Grile", path: "/grile/" },
            { name: `Grila #${question.number}`, path: `/grile/${question.id}/` },
          ),
        ]}
      />
      <div className="knowledge-shell knowledge-shell--detail">
        <nav className="knowledge-breadcrumbs" aria-label="Fir de navigare">
          <Link href="/grile/" prefetch={false}><ArrowLeft size={14} aria-hidden="true" /> Grile</Link>
          <span>/</span>
          <QuestionSeriesLink questionId={question.id} fallback={categorySeries} />
        </nav>
        <section className="knowledge-detail-header">
          <h1>Grila #{question.number}</h1>
        </section>
        <QuestionPractice question={question} />
        <QuestionSeriesPager questionId={question.id} fallback={categorySeries} />
        {theoryNode ? <TheoryCallout node={theoryNode} /> : null}
        <RelatedDilemmas
          title="Dileme de exprimare corelate"
          label="Dileme rezolvate corelate"
          dilemmas={theoryNode ? getDilemmasForTheoryNode(theoryNode.id, 2) : []}
          hasAllLink
        />
      </div>
    </main>
  );
}
