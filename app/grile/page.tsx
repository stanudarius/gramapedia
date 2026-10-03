import type { Metadata } from "next";
import { LearningHeader } from "@/components/learning/learning-header";
import { GrileBrowser } from "@/components/quiz/grile-browser";
import { JsonLd } from "@/components/json-ld";
import { getQuestions, toQuestionSummary } from "@/lib/content/questions";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const path = "/grile/";

export const metadata: Metadata = pageMetadata({
  path,
  title: "Grile de gramatică română cu răspunsuri explicate",
  description:
    "Peste 450 de grile de gramatica limbii române, pe categorii: fonetică, ortografie, vocabular, morfologie și sintaxă. Fiecare are răspunsul corect și o explicație.",
});

export default function GrilePage() {
  const questions = getQuestions().map(toQuestionSummary);

  return (
    <main className="knowledge-page">
      <LearningHeader />
      <JsonLd graph={[breadcrumbList({ name: "Grile", path })]} />
      <div className="knowledge-shell">
        <header className="knowledge-hero knowledge-hero--stacked knowledge-hero--compact">
          <h1>Grile de gramatică română</h1>
        </header>
        <GrileBrowser questions={questions} />
      </div>
    </main>
  );
}
