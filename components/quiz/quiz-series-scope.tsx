"use client";

import type { ReactNode } from "react";
import { saveQuizSeries, type QuizSeries } from "@/lib/quiz-series";

/** Questions opened from here continue with the next one in the same list. */
export function QuizSeriesScope({ series, className, children }: { series: QuizSeries; className?: string; children: ReactNode }) {
  return <div className={className} onClickCapture={() => saveQuizSeries(series)}>{children}</div>;
}
