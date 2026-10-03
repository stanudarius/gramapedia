"use client";

import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { LearningPager } from "@/components/learning/learning-pager";
import { parseQuizSeries, readStoredQuizSeries, type QuizSeries } from "@/lib/quiz-series";

type QuestionSeriesProps = { questionId: string; fallback: QuizSeries };

const subscribe = () => () => {};

/** The list the student came from, or the question's own category when there is none. */
function useQuizSeries({ questionId, fallback }: QuestionSeriesProps): QuizSeries {
  const stored = useSyncExternalStore(subscribe, readStoredQuizSeries, () => "");
  return useMemo(() => {
    const series = parseQuizSeries(stored);
    return series?.ids.includes(questionId) ? series : fallback;
  }, [fallback, questionId, stored]);
}

export function QuestionSeriesLink(props: QuestionSeriesProps) {
  const series = useQuizSeries(props);
  return <Link href={series.href} prefetch={false}>{series.label}</Link>;
}

export function QuestionSeriesPager(props: QuestionSeriesProps) {
  const { ids, label } = useQuizSeries(props);
  const index = ids.indexOf(props.questionId);
  const link = (id: string | undefined, direction: string) =>
    id ? { href: `/grile/${id}/`, label: `${direction}: #${Number(id.slice(4))}` } : undefined;

  return (
    <LearningPager
      label="Navigare între grile"
      status={`${label}: ${index + 1} din ${ids.length}`}
      previous={link(ids[index - 1], "Anterioara")}
      next={link(ids[index + 1], "Următoarea")}
    />
  );
}
