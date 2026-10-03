"use client";

import { useCallback, useMemo } from "react";
import { createStoredValue } from "./stored-value";

const storedIds = createStoredValue("gramapedia:saved-grammar-cases", "[]");

const parseSavedIds = (storedValue: string) => {
  try {
    const parsedIds: unknown = JSON.parse(storedValue);
    return Array.isArray(parsedIds) && parsedIds.every((id): id is string => typeof id === "string")
      ? parsedIds
      : [];
  } catch {
    return [];
  }
};

export function useSavedGrammarCases() {
  const storedValue = storedIds.useValue();
  const savedIdSet = useMemo(() => new Set(parseSavedIds(storedValue)), [storedValue]);

  /** Returns false when the browser refuses to store the change. */
  const toggleSaved = useCallback((id: string): boolean => {
    const currentIds = parseSavedIds(storedIds.read());
    const nextIds = currentIds.includes(id)
      ? currentIds.filter((currentId) => currentId !== id)
      : [...currentIds, id];

    return storedIds.write(JSON.stringify(nextIds));
  }, []);

  return { savedIdSet, toggleSaved };
}
