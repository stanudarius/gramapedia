"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, BookmarkCheck, Check, ListChecks, Search, X } from "lucide-react";
import type { GrammarCase } from "@/lib/content-types";
import { KnowledgeProse } from "@/components/knowledge-content";
import { GrammarQuiz } from "@/components/grammar-quiz";
import { useSavedGrammarCases } from "@/hooks/use-saved-grammar-cases";
import { trackDilemmaClick } from "@/lib/analytics";

interface DilemmaLabProps {
  grammarCases: GrammarCase[];
  categoryLinks: { label: string; href: string }[];
}

export function DilemmaLab({ grammarCases, categoryLinks }: DilemmaLabProps) {
  const grammarCategories = useMemo(() => ["Toate", ...new Set(grammarCases.map((item) => item.category))], [grammarCases]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const emptyStateButton = useRef<HTMLButtonElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toate");
  const { savedIdSet, toggleSaved } = useSavedGrammarCases();
  const savedCount = grammarCases.filter(item => savedIdSet.has(item.id)).length;
  const filteredCases = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLocaleLowerCase("ro");

    return grammarCases.filter((item) => {
      const belongsToCategory = selectedCategory === "Toate" || item.category === selectedCategory;
      const searchableText = [item.prompt, item.answer, item.rule, item.category, ...item.examples]
        .join(" ")
        .toLocaleLowerCase("ro");
      const matchesSearch = normalizedQuery.length === 0 || searchableText.includes(normalizedQuery);

      return belongsToCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory, grammarCases]);
  const visibleCases = showSavedOnly ? filteredCases.filter((item) => savedIdSet.has(item.id)) : filteredCases;
  const visibleCaseCount = visibleCases.length;
  const savedOutsideFilters = showSavedOnly && savedCount > 0 && visibleCaseCount === 0;
  const displayedActiveIndex = Math.min(activeIndex, Math.max(visibleCaseCount - 1, 0));

  const updateActiveIndex = useCallback(() => {
    const container = scrollRef.current;
    if (!container || container.clientHeight === 0) return;

    let nextIndex = 0;
    for (let index = 1; index < visibleCaseCount; index++) {
      const card = cardRefs.current[index];
      if (!card || card.offsetTop > container.scrollTop + 2) break;
      nextIndex = index;
    }
    setActiveIndex((currentIndex) => (currentIndex === nextIndex ? currentIndex : nextIndex));
  }, [visibleCaseCount]);

  const scrollToCard = useCallback((index: number) => {
    const nextIndex = Math.max(0, Math.min(index, visibleCaseCount - 1));
    const card = cardRefs.current[nextIndex];
    const container = scrollRef.current;
    if (!card || !container) return;

    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    container.scrollTo({ top: card.offsetTop, behavior });
  }, [visibleCaseCount]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationFrame = 0;
    const handleScroll = () => {
      if (animationFrame) return;

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        updateActiveIndex();
      });
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    updateActiveIndex();

    return () => {
      container.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(animationFrame);
    };
  }, [isQuizMode, updateActiveIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToCard(activeIndex + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToCard(activeIndex - 1);
    }

    if (event.key === "Home") {
      event.preventDefault();
      scrollToCard(0);
    }

    if (event.key === "End") {
      event.preventDefault();
      scrollToCard(visibleCaseCount - 1);
    }
  };

  const resetScrollPosition = () => {
    setActiveIndex(0);
    window.requestAnimationFrame(() => scrollRef.current?.scrollTo({ top: 0, behavior: "auto" }));
  };

  const updateSearchQuery = (value: string) => {
    setSearchQuery(value);
    resetScrollPosition();
  };

  const updateCategory = (category: string) => {
    setSelectedCategory(category);
    resetScrollPosition();
  };

  const setSavedFilter = (showSaved: boolean) => {
    setShowSavedOnly(showSaved);
    resetScrollPosition();
  };

  const toggleSavedCard = (id: string) => {
    toggleSaved(id);
    if (showSavedOnly) {
      resetScrollPosition();
      window.requestAnimationFrame(() => {
        const nextButton = scrollRef.current?.querySelector<HTMLButtonElement>(".dilemma-panel__bookmark");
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
              className="grammar-discovery__action grammar-discovery__action--quiz"
              type="button"
              disabled={visibleCaseCount === 0}
              onClick={() => setIsQuizMode(true)}
            >
              <ListChecks size={16} aria-hidden="true" />
              Testează-te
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

      {!isQuizMode && visibleCaseCount > 0 && (
        <div className="grammar-scroll__indicator">
          <span className="grammar-scroll__position" aria-live="polite">
            {String(displayedActiveIndex + 1).padStart(2, "0")} / {String(visibleCaseCount).padStart(2, "0")}
          </span>
          <div
            className="grammar-scroll__progress"
            role="progressbar"
            aria-label="Progresul în seria de dileme gramaticale"
            aria-valuemin={1}
            aria-valuemax={visibleCaseCount}
            aria-valuenow={displayedActiveIndex + 1}
          >
            <span style={{ transform: `scaleX(${(displayedActiveIndex + 1) / visibleCaseCount})` }} />
          </div>
        </div>
      )}

      {isQuizMode ? (
        <GrammarQuiz
          cases={visibleCases}
          progressKey={showSavedOnly ? "saved" : "all"}
          onExit={() => setIsQuizMode(false)}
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
          ref={scrollRef}
          className="grammar-scroll"
          tabIndex={0}
          role="region"
          aria-label="Dileme gramaticale și reguli"
          onKeyDown={handleKeyDown}
        >
          {visibleCases.map((item, index) => {
            const isSaved = savedIdSet.has(item.id);
            const example = item.examples[0];

            return (
              <article
                className={`grammar-card dilemma-panel${isSaved ? " is-saved" : ""}`}
                key={item.id}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
              >
                <div className="dilemma-panel__question">
                  <span className="eyebrow eyebrow--coral">{item.category}</span>
                  <h3>{item.prompt}</h3>
                  <div className="dilemma-panel__controls">
                    <button
                      type="button"
                      className="dilemma-panel__action dilemma-panel__bookmark"
                      aria-label="Salvează dilema"
                      aria-pressed={isSaved}
                      title={isSaved ? "Scoate dilema din salvate" : "Salvează dilema"}
                      onClick={() => toggleSavedCard(item.id)}
                    >
                      <Bookmark size={18} aria-hidden="true" fill={isSaved ? "currentColor" : "none"} />
                    </button>
                    <Link
                      href={`/dileme/${item.id}/`}
                      className="dilemma-panel__action dilemma-panel__open"
                      onClick={() => trackDilemmaClick(item.id, item.category, "lab_card_arrow")}
                      title="Vezi pagina dedicată regulii"
                      aria-label={`Vezi pagina dedicată regulii pentru ${item.prompt}`}
                    >
                      <ArrowRight size={22} strokeWidth={1.5} />
                    </Link>
                  </div>
                </div>

                <div className="dilemma-panel__answer">
                  <div className="answer-label">
                    <Check size={16} aria-hidden="true" />
                    <span>Răspuns și explicație</span>
                  </div>
                  <p className="answer-title">{item.answer}</p>
                  <KnowledgeProse content={item.cardSummary ?? item.rule} />
                  {example && (
                    <div className="example-list">
                      <p><span aria-hidden="true">/</span> {example}</p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
      {!isQuizMode && visibleCaseCount > 0 && categoryLinks.length > 0 && (
        <nav className="grammar-marquee" aria-label="Categorii de dileme">
          <div className="grammar-marquee__window">
            <div className="grammar-marquee__track">
              {[false, true].map(isCopy => (
                <div key={String(isCopy)} className="grammar-marquee__group" aria-hidden={isCopy || undefined}>
                  {categoryLinks.map(({ label, href }) => (
                    <Link key={href} href={href} tabIndex={isCopy ? -1 : undefined} className="grammar-marquee__item">
                      Dileme de {label.toLocaleLowerCase("ro")}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
