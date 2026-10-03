"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { LearningPageHeader } from "@/components/learning/learning-page-header";
import { findVerb } from "@/lib/conjugation/lookup";

type VerbPageHeaderProps = { verb: string };

function VerbHeader({ verb }: VerbPageHeaderProps) {
  return (
    <LearningPageHeader
      eyebrow="Morfologie & Flexiune"
      title={`Conjugarea verbului ${verb}`}
      description={`Tabelul complet de conjugare pentru verbul ${verb} la toate timpurile și modurile (indicativ, conjunctiv, condițional, imperativ și forme nepersonale).`}
    />
  );
}

function SearchedVerbHeader({ verb }: VerbPageHeaderProps) {
  const query = useSearchParams().get("q");
  return <VerbHeader verb={(query && findVerb(query)?.verb) || verb} />;
}

/** Heading of a verb page; it follows the verb searched on that page, like the table below it. */
export function VerbPageHeader(props: VerbPageHeaderProps) {
  return <Suspense fallback={<VerbHeader {...props} />}><SearchedVerbHeader {...props} /></Suspense>;
}
