"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowRight, Bookmark, BookmarkCheck, ListChecks, Search, X } from "lucide-react";
import { quizSessionKey, useQuizSession } from "@/hooks/use-quiz-session";
import { useSavedGrammarCases } from "@/hooks/use-saved-grammar-cases";
import type { GrammarCase } from "@/lib/content/types";
import { createTextFilter, stripDiacritics } from "@/lib/text";
import { CategoryMarquee } from "./category-marquee";
import { DilemmaCard } from "./dilemma-card";
import { GrammarQuiz } from "./grammar-quiz";
import { useCardDeck } from "./use-card-deck";

interface DilemmaLabProps {
  grammarCases: GrammarCase[];
  categoryLinks: { label: string; href: string }[];
}

export function DilemmaLab({ grammarCases, categoryLinks }: DilemmaLabProps) {
  const grammarCategories = useMemo(() => ["Toate", ...new Set(grammarCases.map((item) => item.category))], [grammarCases]);
  const quizButton = useRef<HTMLButtonElement>(null);
  const emptyStateButton = useRef<HTMLButtonElement>(null);
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toate");
  const [hasSaveFailed, setHasSaveFailed] = useState(false);
  const { savedIdSet, toggleSaved } = useSavedGrammarCases();
  const savedCount = grammarCases.filter(item => savedIdSet.has(item.id)).length;
  const filteredCases = useMemo(() => {
    const matches = createTextFilter(searchQuery);
    return grammarCases.filter(({ prompt, answer, rule, category, examples }) =>
      (selectedCategory === "Toate" || category === selectedCategory)
      && matches(stripDiacritics([prompt, answer, rule, category, ...examples].join(" "))));
  }, [searchQuery, selectedCategory, grammarCases]);
  const visibleCases = showSavedOnly ? filteredCases.filter((item) => savedIdSet.has(item.id)) : filteredCases;
  const visibleCaseCount = visibleCases.length;
  const quizSession = useQuizSession(quizSessionKey(visibleCases));
  const quizScope = showSavedOnly ? "saved" : "all";
  const savedOutsideFilters = showSavedOnly && savedCount > 0 && visibleCaseCount === 0;
  const { deckRef, activeIndex, handleKeyDown, reset: resetDeck } = useCardDeck(visibleCaseCount, !isQuizMode);

  const updateSearchQuery = (value: string) => {
    setSearchQuery(value);
    resetDeck();
  };

  const updateCategory = (category: string) => {
    setSelectedCategory(category);
    resetDeck();
  };

  const setSavedFilter = (showSaved: boolean) => {
    setShowSavedOnly(showSaved);
    resetDeck();
  };

  const toggleSavedCard = (id: string) => {
    const isStored = toggleSaved(id);
    setHasSaveFailed(!isStored);
    if (isStored && showSavedOnly) {
      resetDeck();
      window.requestAnimationFrame(() => {
        const nextButton = deckRef.current?.querySelector<HTMLButtonElement>(".dilemma-panel__bookmark");
        (nextButton ?? emptyStateButton.current)?.focus({ preventScroll: true });
      });
    }
  };

  return (
    <div className="dilemma-lab">
      {!isQuizMode ? (
        <div className="grammar-discovery">
          <div className="grammar-search">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              className="search-input--custom-clear"
              aria-label="Caută în cardurile gramaticale"
              value={searchQuery}
              placeholder="Caută în dileme"
              onChange={(event) => updateSearchQuery(event.target.value)}
            />
            {searchQuery ? (
              <button type="button" aria-label="Golește căutarea" onClick={() => updateSearchQuery("")}>
                <X size={15} aria-hidden="true" />
              </button>
            ) : null}
          </div>
          <div className="grammar-discovery__actions" role="group" aria-label="Comenzi dileme">
            <button
              className="grammar-discovery__action"
              type="button"
              aria-pressed={showSavedOnly}
              aria-label={showSavedOnly ? "Arată toate cardurile" : `Carduri salvate: ${savedCount}`}
              disabled={savedCount === 0 && !showSavedOnly}
              onClick={() => setSavedFilter(!showSavedOnly)}
            >
              <BookmarkCheck size={16} aria-hidden="true" />
              {showSavedOnly ? "Toate cardurile" : `Salvate (${savedCount})`}
            </button>
            <button
              ref={quizButton}
              className="grammar-discovery__action grammar-discovery__action--quiz"
              type="button"
              disabled={visibleCaseCount === 0}
              onClick={() => setIsQuizMode(true)}
            >
              <ListChecks size={16} aria-hidden="true" />
              {quizSession ? `Continuă testul (${quizSession.index}/${visibleCaseCount})` : "Testează-te"}
            </button>
          </div>
          <div className="grammar-category-filters" role="group" aria-label="Filtrează după categorie">
            {grammarCategories.map((category) => (
              <button
                className={selectedCategory === category ? "is-active" : ""}
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => updateCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {!isQuizMode && hasSaveFailed ? (
        <p className="grammar-notice" role="alert">
          Lista de dileme salvate nu a putut fi schimbată: browserul nu permite stocarea datelor pentru acest site sau nu mai are spațiu.
        </p>
      ) : null}

      {!isQuizMode && visibleCaseCount > 0 && (
        <div className="grammar-scroll__indicator">
          <span className="grammar-scroll__position" aria-live="polite">
            {String(activeIndex + 1).padStart(2, "0")} / {String(visibleCaseCount).padStart(2, "0")}
          </span>
          <div
            className="grammar-scroll__progress"
            role="progressbar"
            aria-label="Progresul în seria de dileme gramaticale"
            aria-valuemin={1}
            aria-valuemax={visibleCaseCount}
            aria-valuenow={activeIndex + 1}
          >
            <span style={{ transform: `scaleX(${(activeIndex + 1) / visibleCaseCount})` }} />
          </div>
        </div>
      )}

      {isQuizMode ? (
        <GrammarQuiz
          cases={visibleCases}
          progressKey={selectedCategory === "Toate" ? quizScope : `${quizScope}:${selectedCategory}`}
          onExit={() => {
            setIsQuizMode(false);
            window.requestAnimationFrame(() => quizButton.current?.focus());
          }}
        />
      ) : visibleCaseCount === 0 ? (
        <div className="grammar-saved-empty">
          <Bookmark size={22} aria-hidden="true" />
          <h3>{savedOutsideFilters ? "Niciun card salvat nu se potrivește." : showSavedOnly ? "Nu ai carduri salvate încă." : "Nu am găsit carduri potrivite."}</h3>
          <p>{showSavedOnly && !savedOutsideFilters ? "Păstrează o dilemă din serie pentru a o regăsi aici." : "Încearcă un alt termen sau elimină filtrul de categorie."}</p>
          <button ref={emptyStateButton} className="grammar-quiz__button grammar-quiz__button--primary" type="button" onClick={() => {
            setSearchQuery("");
            setSelectedCategory("Toate");
            setSavedFilter(savedOutsideFilters);
          }}>
            {showSavedOnly && !savedOutsideFilters ? "Vezi toate cardurile" : "Resetează filtrele"}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div
          ref={deckRef}
          className="grammar-scroll"
          tabIndex={0}
          role="region"
          aria-label="Dileme gramaticale și reguli"
          onKeyDown={handleKeyDown}
        >
          {visibleCases.map((item, index) => (
            <DilemmaCard
              key={item.id}
              item={item}
              isActive={index === activeIndex}
              isSaved={savedIdSet.has(item.id)}
              onToggleSaved={() => toggleSavedCard(item.id)}
            />
          ))}
        </div>
      )}
      {!isQuizMode && visibleCaseCount > 0 && categoryLinks.length > 0 && (
        <CategoryMarquee links={categoryLinks} />
      )}
    </div>
  );
}
