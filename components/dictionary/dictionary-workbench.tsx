"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X, BookOpen, ArrowRight, Copy, Check } from "lucide-react";
import type { DictionarySearchResult } from "@/lib/dictionary/types";
import {
  fetchWordDefinitions,
  categorizeSource,
  detectVerb,
  cleanDictionaryInput,
  stripDiacritics,
} from "@/lib/dictionary/api";
import { POPULAR_DICTIONARY_WORDS } from "@/lib/dictionary/popular-words";
import { sanitizeDictionaryHtml } from "@/lib/dictionary/sanitize";
import { POPULAR_VERBS_BY_SLUG } from "@/lib/conjugation/popular-verbs";

interface DictionaryWorkbenchProps {
  initialWord?: string;
  navigateOnSearch?: boolean;
}

export function DictionaryWorkbench({
  initialWord = "paradigmă",
  navigateOnSearch = false,
}: DictionaryWorkbenchProps) {
  const params = useSearchParams();
  const word = cleanDictionaryInput(params.get("q") || params.get("cuvant") || "") || initialWord;
  return <DictionarySearch key={word} activeWord={word} navigateOnSearch={navigateOnSearch} />;
}

function DictionarySearch({ activeWord, navigateOnSearch }: { activeWord: string; navigateOnSearch: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState(activeWord);
  const [data, setData] = useState<DictionarySearchResult | null>(null);
  const [status, setStatus] = useState<"loading" | "success" | "not_found" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchWordDefinitions(activeWord, controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        setData(result);
        setStatus(result ? "success" : "not_found");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });
    return () => controller.abort();
  }, [activeWord, attempt]);

  const searchWord = (rawWord: string) => {
    const cleaned = cleanDictionaryInput(rawWord);
    if (!cleaned) return;
    if (navigateOnSearch) {
      const match = POPULAR_DICTIONARY_WORDS.find(
        (item) => item.word.toLowerCase() === cleaned.toLowerCase() || item.slug === cleaned.toLowerCase()
      );
      const href = match ? `/dictionar/${match.slug}/` : `/dictionar/?q=${encodeURIComponent(cleaned)}`;
      if (href !== window.location.pathname + window.location.search) {
        router.push(href);
        return;
      }
    }
    if (cleaned === activeWord) {
      setStatus("loading");
      setAttempt((value) => value + 1);
    } else {
      const url = new URL(window.location.href);
      url.searchParams.set("q", cleaned);
      window.history.replaceState(null, "", url);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    searchWord(query);
  };

  const handleClear = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const handleChipClick = (word: string) => {
    setQuery(word);
    searchWord(word);
  };

  const verbInfo = data && detectVerb(data.word, data.definitions);
  const verb = verbInfo?.verbInfinitive || "";
  const popularVerb = POPULAR_VERBS_BY_SLUG.get(stripDiacritics(verb));
  const conjugationHref = popularVerb ? `/conjugare/${popularVerb.slug}/` : `/conjugare/?q=${encodeURIComponent(verb)}`;
  const definitions = useMemo(() => data?.definitions.map((definition) => ({
    ...definition,
    html: sanitizeDictionaryHtml(definition.htmlRep),
  })) ?? [], [data]);

  const copyDefinition = async (id: string, html: string) => {
    try {
      const template = document.createElement("template");
      template.innerHTML = html;
      await navigator.clipboard.writeText(template.content.textContent.trim());
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // The browser may deny clipboard access.
    }
  };

  return (
    <div className="dictionary-workbench">
      <form className="dictionary-search-box" onSubmit={handleSubmit}>
        <div className="dictionary-search-input-wrapper">
          <Search className="dictionary-search-icon" size={20} aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className="dictionary-search-input"
            placeholder="Caută orice cuvânt (ex: paradigmă, sinestezie, a citi)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Cuvânt de căutat în dicționar"
            autoComplete="off"
            spellCheck="false"
          />
          {query ? (
            <button
              type="button"
              className="dictionary-clear-button"
              onClick={handleClear}
              aria-label="Șterge textul de căutare"
            >
              <X size={18} aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <button type="submit" className="button button--coral dictionary-submit-button">
          Caută în dicționar
        </button>
      </form>

      <div className="dictionary-chips-wrapper" aria-label="Cuvinte recomandate pentru explorare">
        <span className="dictionary-chips-label">Exemple frecvente:</span>
        <div className="dictionary-chips-list">
          {POPULAR_DICTIONARY_WORDS.slice(0, 12).map((item) => (
            <button
              key={item.word}
              type="button"
              className={`dictionary-chip ${activeWord.toLowerCase() === item.word.toLowerCase() ? "dictionary-chip--active" : ""}`}
              onClick={() => handleChipClick(item.word)}
              title={item.hint}
            >
              {item.word}
            </button>
          ))}
        </div>
      </div>

      <div className="dictionary-results-container" aria-live="polite">
        {status === "loading" && (
          <div className="dictionary-skeleton">
            <div className="dictionary-skeleton__card" />
            <div className="dictionary-skeleton__card" />
          </div>
        )}

        {status === "error" && (
          <div className="dictionary-feedback dictionary-feedback--error">
            <div className="dictionary-feedback__icon">⚠️</div>
            <h3>Conexiunea nu a putut fi stabilită</h3>
            <p>Nu am putut interoga dicționarul. Verifică conexiunea.</p>
            <button
              type="button"
              className="button button--small button--plum"
              onClick={() => searchWord(activeWord)}
            >
              Reîncearcă căutarea
            </button>
          </div>
        )}

        {status === "not_found" && (
          <div className="dictionary-feedback dictionary-feedback--empty">
            <div className="dictionary-feedback__icon">📖</div>
            <h3>Nicio definiție găsită pentru «{activeWord}»</h3>
            <p>
              Nu am găsit acest cuvânt în cel mai recent DEX sau DOOM. Verifică dacă forma este scrisă
              corect cu diacritice sau încearcă forma de bază din dicționar (nominativ singular
              pentru substantive / infinitiv pentru verbe).
            </p>
          </div>
        )}

        {status === "success" && data && (
          <div className="dictionary-results-view">
            <div className="dictionary-header-meta">
              <div className="dictionary-word-badge-group">
                <h2 className="dictionary-headword">{data.word}</h2>
              </div>
            </div>

            {verbInfo?.isVerb && (
              <div className="dictionary-verb-callout">
                <BookOpen className="dictionary-verb-callout__icon" size={22} aria-hidden="true" />
                <div className="dictionary-verb-callout__text">
                  <strong>«{data.word}» este un verb.</strong>
                  <p>
                    Vrei să verifici conjugarea completă la toate timpurile și modurile conform DOOM3?
                  </p>
                </div>
                <Link
                  href={conjugationHref}
                  className="button button--small button--coral dictionary-verb-callout__btn"
                >
                  Vezi conjugarea completă <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            )}

            <div className="dictionary-definitions-list">
              {definitions.map((def, idx) => {
                const isCopied = copiedId === def.id;
                const sourceCat = categorizeSource(def.sourceName);

                return (
                  <article key={def.id || idx} className="dictionary-card">
                    <header className="dictionary-card__header">
                      <div className="dictionary-card__badge-wrapper">
                        <span className="dictionary-source-badge">{def.sourceName}</span>
                        <span className={`dictionary-cat-tag dictionary-cat-tag--${sourceCat}`}>
                          {sourceCat === "dex" ? "Dicționar Explicativ" : "Normă Oficială"}
                        </span>
                      </div>
                      <button
                        type="button"
                        className="dictionary-copy-btn"
                        onClick={() => copyDefinition(def.id, def.html)}
                        aria-label="Copiază textul definiției"
                        title={isCopied ? "Copiat în clipboard!" : "Copiază definiția"}
                      >
                        {isCopied ? (
                          <>
                            <Check size={14} aria-hidden="true" />
                            <span>Copiat</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} aria-hidden="true" />
                            <span>Copiază</span>
                          </>
                        )}
                      </button>
                    </header>

                    <div
                      className="dictionary-card__content"
                      dangerouslySetInnerHTML={{ __html: def.html }}
                    />
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
