"use client";

import { useMemo } from "react";
import { SearchField } from "@/components/learning/search-field";
import type { QuestionSummary } from "@/lib/content/types";
import { KnowledgeQuestionCard } from "./knowledge-question-card";
import { filtersToSearch, useUrlFilters } from "@/hooks/use-url-filters";
import { saveQuizSeries } from "@/lib/quiz-series";
import { countLabel, createTextFilter, stripDiacritics } from "@/lib/text";

type GrileBrowserProps = {
  questions: QuestionSummary[];
  /** Name of a topic list; the full bank has none. */
  title?: string;
};

const ALL = "Toate";
const NO_FILTERS = { categorie: ALL, cauta: "" };

export function GrileBrowser({ questions, title }: GrileBrowserProps) {
  const categories = useMemo(() => Array.from(new Set(questions.map(question => question.categoryLabel))), [questions]);
  const { filters, setFilters, updateAddress } = useUrlFilters(NO_FILTERS);
  const query = filters.cauta;
  const category = categories.includes(filters.categorie) ? filters.categorie : ALL;
  const applyFilters = (next: typeof NO_FILTERS) => {
    setFilters(next);
    updateAddress(next);
  };
  const searchableQuestions = useMemo(() => questions.map((question) => ({
    question,
    text: stripDiacritics(`${question.prompt} ${question.options.map(({ text }) => text).join(" ")} ${question.categoryLabel}`),
  })), [questions]);
  const visibleQuestions = useMemo(() => {
    const inCategory = searchableQuestions.filter(({ question }) => category === ALL || question.categoryLabel === category);
    // „8”, „#8”, „GRI-008” and „grila 8” open that question.
    const number = stripDiacritics(query).match(/^(?:#|gri-?|grila\s*#?)?\s*(\d+)$/)?.[1];
    const byNumber = number ? inCategory.filter(({ question }) => question.number === Number(number)) : [];
    const matches = createTextFilter(query);
    const found = byNumber.length ? byNumber : inCategory.filter(({ text }) => matches(text));
    return found.map(({ question }) => question);
  }, [category, query, searchableQuestions]);

  // Remember the visible list before a question opens.
  const rememberSeries = () => {
    updateAddress(filters);
    const label = category !== ALL ? category : title ?? (query.trim() ? `Căutare „${query.trim()}”` : null);
    saveQuizSeries(label ? {
      href: `${window.location.pathname}${filtersToSearch(filters, NO_FILTERS)}`,
      label,
      ids: visibleQuestions.map((question) => question.id),
    } : null);
  };

  return (
    <>
      <div className="knowledge-browser__controls">
        <SearchField
          label="Caută în grile"
          placeholder="Caută..."
          value={query}
          onChange={(cauta) => setFilters({ ...filters, cauta })}
          onBlur={() => updateAddress(filters)}
        />
        {categories.length > 1 && (
          <div className="knowledge-filters" role="group" aria-label="Filtrează după categorie">
            {[ALL, ...categories].map((item) => (
              <button className={category === item ? "is-active" : ""} key={item} type="button" aria-pressed={category === item} onClick={() => applyFilters({ ...filters, categorie: item })}>
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="knowledge-browser__resultbar">
        <span role="status">{countLabel(visibleQuestions.length, "întrebare", "întrebări")}</span>
      </div>
      {visibleQuestions.length === 0 ? (
        <div className="knowledge-callout">
          <div>
            <h2>Nicio întrebare găsită</h2>
            <p>Încearcă alt cuvânt sau resetează filtrele.</p>
          </div>
          <button
            type="button"
            className="category-filter-chip"
            onClick={() => applyFilters(NO_FILTERS)}
          >
            Resetează filtrele
          </button>
        </div>
      ) : null}
      <div className="knowledge-question-grid" onClickCapture={rememberSeries}>
        {visibleQuestions.map((question) => <KnowledgeQuestionCard headingLevel="h2" showCategory={categories.length > 1 && category === ALL} key={question.id} question={question} />)}
      </div>
    </>
  );
}
