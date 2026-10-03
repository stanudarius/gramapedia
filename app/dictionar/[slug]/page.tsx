import { LearningPageHeader } from "@/components/learning/learning-page-header";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { ChipLinks } from "@/components/learning/chip-links";
import { LearningHeader } from "@/components/learning/learning-header";
import { DictionaryNoscript } from "@/components/dictionary/dictionary-noscript";
import { DictionaryWorkbench } from "@/components/dictionary/dictionary-workbench";
import { POPULAR_DICTIONARY_WORDS, POPULAR_WORDS_BY_SLUG } from "@/lib/dictionary/popular-words";
import { WORD_NOTES } from "@/lib/dictionary/word-notes";
import { breadcrumbList } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return POPULAR_DICTIONARY_WORDS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const item = POPULAR_WORDS_BY_SLUG.get((await params).slug);
  if (!item) notFound();

  return pageMetadata({
    path: `/dictionar/${item.slug}/`,
    title: `Ce înseamnă „${item.word}”? Definiție și exemplu`,
    description: `${WORD_NOTES[item.slug].explanation} Exemplu, capcane, definiția din DEX și normele din DOOM3.`,
    type: "article",
  });
}

export default async function DictionaryWordPage({ params }: PageProps) {
  const item = POPULAR_WORDS_BY_SLUG.get((await params).slug);
  if (!item) notFound();

  const path = `/dictionar/${item.slug}/`;
  const note = WORD_NOTES[item.slug];
  const otherWords = POPULAR_DICTIONARY_WORDS.filter(({ slug }) => slug !== item.slug).slice(0, 10);

  return (
    <main className="knowledge-page">
      <JsonLd graph={[breadcrumbList({ name: "Dicționar", path: "/dictionar/" }, { name: item.word, path })]} />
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
          title={`Ce înseamnă „${item.word}”?`}
          description={`${item.hint}. Consultă mai jos definiția completă din cel mai recent DEX și normele ortografice din cel mai recent DOOM3.`}
        />

        <dl className="dictionary-note">
          <dt>Explicație</dt>
          <dd>{note.explanation}</dd>
          <dt>Exemplu</dt>
          <dd>{note.example}</dd>
          <dt>Capcană</dt>
          <dd>{note.pitfall}</dd>
        </dl>

        <DictionaryNoscript />
        <Suspense fallback={<div className="dictionary-workbench dictionary-workbench--loading" />}>
          <DictionaryWorkbench initialWord={item.word} navigateOnSearch={true} />
        </Suspense>

        <ChipLinks
          title="Alte cuvinte frecvente în programa școlară"
          label="Alte cuvinte recomandate"
          links={otherWords.map(({ slug, word }) => ({ href: `/dictionar/${slug}/`, label: word }))}
        />

      </div>
    </main>
  );
}
