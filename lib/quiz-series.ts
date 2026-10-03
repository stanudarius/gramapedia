const STORAGE_KEY = "gramapedia:serie-grile";

/** The filtered list a question was opened from, so „next” stays on the same topic. */
export type QuizSeries = { href: string; label: string; ids: string[] };

export function saveQuizSeries(series: QuizSeries | null) {
  try {
    if (series) window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(series));
    else window.sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage can be blocked; the question page then follows its own category.
  }
}

export function readStoredQuizSeries(): string {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function parseQuizSeries(stored: string): QuizSeries | null {
  try {
    const series = JSON.parse(stored) as Partial<QuizSeries> | null;
    // Only links inside the learning pages: the value comes from storage.
    if (typeof series?.href !== "string" || !/^\/(?:grile|teorie)\//.test(series.href)) return null;
    if (typeof series.label !== "string" || !Array.isArray(series.ids)) return null;
    return { href: series.href, label: series.label, ids: series.ids.filter((id) => /^GRI-\d+$/.test(id)) };
  } catch {
    return null;
  }
}
