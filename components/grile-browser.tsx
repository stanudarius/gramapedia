"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { KnowledgeQuestion } from "@/lib/knowledge";
import { KnowledgeQuestionCard } from "@/components/knowledge-question-card";

type GrileBrowserProps = {
  questions: KnowledgeQuestion[];
};

export function GrileBrowser({ questions }: GrileBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Toate");
  const categories = useMemo(() => Array.from(new Set(questions.map(question => question.categoryLabel))), [questions]);
  const visibleQuestions = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("ro");
    return questions.filter((question) => {
      const matchesCategory = category === "Toate" || question.categoryLabel === category;
      const searchableText = `${question.prompt} ${question.body} ${question.categoryLabel}`.toLocaleLowerCase("ro");
      return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [category, query, questions]);

  return (
    <>
      <div className="knowledge-browser__controls">
        <label className="knowledge-search">
          <span className="sr-only">Caută în grile</span>
          <Search size={17} aria-hidden="true" />
          <input aria-label="Caută în grile" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Caută..." />
        </label>
        {categories.length > 1 && (
          <div className="knowledge-filters" role="group" aria-label="Filtrează după categorie">
            {["Toate", ...categories].map((item) => (
              <button className={category === item ? "is-active" : ""} key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="knowledge-browser__resultbar">
        <span role="status">{visibleQuestions.length === 1 ? "1 întrebare" : `${visibleQuestions.length} întrebări`}</span>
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
            onClick={() => { setQuery(""); setCategory("Toate"); }}
          >
            Resetează filtrele
          </button>
        </div>
      ) : null}
      <div className="knowledge-question-grid">
        {visibleQuestions.map((question) => <KnowledgeQuestionCard showCategory={categories.length > 1 && category === "Toate"} key={question.id} question={question} />)}
      </div>
    </>
  );
}
