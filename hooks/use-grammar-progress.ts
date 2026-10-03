"use client";

import { useCallback, useMemo } from "react";
import { createStoredValue } from "./stored-value";

type GrammarProgress = {
  attempts: number;
  bestScore: number;
  bestTotal?: number;
  lastScore: number;
};

type ProgressMap = Record<string, GrammarProgress>;

const storedProgress = createStoredValue("gramapedia:grammar-progress", "{}");

const parseProgress = (storedValue: string): ProgressMap => {
  try {
    const parsedProgress: unknown = JSON.parse(storedValue);
    if (!parsedProgress || typeof parsedProgress !== "object" || Array.isArray(parsedProgress)) return {};

    return Object.fromEntries(
      Object.entries(parsedProgress).filter(([, value]) => {
        if (!value || typeof value !== "object" || Array.isArray(value)) return false;
        const record = value as Partial<GrammarProgress>;
        return typeof record.attempts === "number"
          && typeof record.bestScore === "number"
          && typeof record.lastScore === "number";
      }),
    ) as ProgressMap;
  } catch {
    return {};
  }
};

export function useGrammarProgress(progressKey: string) {
  const stored = storedProgress.useValue();
  const progress = useMemo(() => parseProgress(stored)[progressKey] ?? null, [progressKey, stored]);

  /** Returns false when the browser refuses to store the score. */
  const recordAttempt = useCallback((score: number, total: number): boolean => {
    if (total <= 0) return true;
    const currentProgress = parseProgress(storedProgress.read());
    const previous = currentProgress[progressKey] ?? { attempts: 0, bestScore: 0, lastScore: 0 };
    const isBest = score > previous.bestScore || (score === previous.bestScore && total <= (previous.bestTotal ?? Infinity));
    const nextProgress = {
      attempts: previous.attempts + 1,
      bestScore: Math.max(previous.bestScore, score),
      bestTotal: isBest ? total : previous.bestTotal,
      lastScore: score,
    };

    return storedProgress.write(JSON.stringify({ ...currentProgress, [progressKey]: nextProgress }));
  }, [progressKey]);

  return { progress, recordAttempt };
}
