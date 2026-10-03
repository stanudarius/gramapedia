import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { VerbPageHeader } from "@/components/conjugation/verb-page-header";
import { JsonLd } from "@/components/json-ld";
import { ChipLinks } from "@/components/learning/chip-links";
import { LearningHeader } from "@/components/learning/learning-header";
import { ConjugationSearch, ConjugationWorkbench } from "@/components/conjugation/conjugation-workbench";
import { conjugate } from "@/lib/conjugation/lookup";
import { POPULAR_VERBS, POPULAR_VERBS_BY_SLUG } from "@/lib/conjugation/popular-verbs";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POPULAR_VERBS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const item = POPULAR_VERBS_BY_SLUG.get((await params).slug);
  if (!item) notFound();

  const { verb, indicativ } = conjugate(item.verb);
  return pageMetadata({
    path: `/conjugare/${item.slug}/`,
    title: `Conjugarea verbului ${verb}`,
    description: `${verb} la toate modurile și timpurile. Prezent: ${indicativ.prezent.slice(0, 3).join(", ")}. Vezi conjugarea completă și regulile de scriere.`,
    type: "article",
  });
}

export default async function VerbConjugationPage({ params }: PageProps) {
  const item = POPULAR_VERBS_BY_SLUG.get((await params).slug);
  if (!item) notFound();

  const { verb } = conjugate(item.verb);
  const path = `/conjugare/${item.slug}/`;
  const otherVerbs = POPULAR_VERBS.filter(({ slug }) => slug !== item.slug).slice(0, 12);

  return (
    <main className="knowledge-page">
      <JsonLd graph={[breadcrumbList({ name: "Conjugare", path: "/conjugare/" }, { name: verb, path })]} />
      <LearningHeader />

      <div className="shell knowledge-shell">
        <div className="conjugation-page-top">
          <Link href="/conjugare/" className="conjugation-back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Toate verbele</span>
          </Link>
        </div>

        <VerbPageHeader verb={verb} />

        <Suspense fallback={<ConjugationWorkbench initialVerb={verb} />}>
          <ConjugationSearch initialVerb={verb} />
        </Suspense>

        <ChipLinks
          title="Alte verbe căutate frecvent"
          label="Alte verbe căutate frecvent"
          links={otherVerbs.map(({ slug, verb: label }) => ({ href: `/conjugare/${slug}/`, label }))}
        />

      </div>
    </main>
  );
}
