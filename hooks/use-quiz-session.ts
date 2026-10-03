"use client";

import { useMemo } from "react";
import { createStoredValue } from "./stored-value";

/** An unfinished quiz: `index` is the next question, everything before it is answered. */
type QuizSession = { cases: string; index: number; score: number; mistakeIds: string[] };

const MAX_SESSIONS = 5;
const storedSessions = createStoredValue("gramapedia:quiz-sessions", "");

const isSession = (value: unknown): value is QuizSession => {
  if (!value || typeof value !== "object") return false;
  const { cases, index, score, mistakeIds } = value as Partial<QuizSession>;
  if (typeof cases !== "string" || !Array.isArray(mistakeIds)) return false;
  const ids = cases.split(",");
  return Number.isInteger(index) && index! > 0 && index! < ids.length
    && Number.isInteger(score) && score! >= 0 && score! <= index!
    && mistakeIds.every((id) => ids.includes(id));
};

const parseSessions = (stored: string): QuizSession[] => {
  try {
    const sessions: unknown = JSON.parse(stored);
    return Array.isArray(sessions) ? sessions.filter(isSession) : [];
  } catch {
    return [];
  }
};

/** Identifies a quiz by its questions, so another filter never resumes the wrong one. */
export const quizSessionKey = (cases: { id: string }[]) => cases.map(({ id }) => id).join(",");

export function readQuizSession(key: string): QuizSession | null {
  return parseSessions(storedSessions.read()).find(({ cases }) => cases === key) ?? null;
}

export function saveQuizSession(key: string, session: Omit<QuizSession, "cases"> | null) {
  const others = parseSessions(storedSessions.read()).filter(({ cases }) => cases !== key);
  // Without storage the quiz still works, it only starts from the beginning next time.
  storedSessions.write(
    JSON.stringify((session ? [{ cases: key, ...session }, ...others] : others).slice(0, MAX_SESSIONS)),
  );
}

export function useQuizSession(key: string): QuizSession | null {
  const stored = storedSessions.useValue();
  return useMemo(() => parseSessions(stored).find(({ cases }) => cases === key) ?? null, [key, stored]);
}
