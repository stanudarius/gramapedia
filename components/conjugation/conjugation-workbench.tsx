"use client";

import { useDeferredValue, useEffect, useId, useMemo, useRef, useState } from "react";
import { Check, Copy, Search, ToggleLeft, ToggleRight, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useCopy } from "@/hooks/use-copy";
import { conjugate, findVerb } from "@/lib/conjugation/lookup";
import { conjugationToText, type MoodId } from "./conjugation-moods";
import { ConjugationTables } from "./conjugation-tables";
import { SpellingTraps } from "./spelling-traps";

const MOOD_FILTERS: { id?: MoodId; label: string }[] = [
  { label: "Toate modurile" },
  { id: "indicativ", label: "Indicativ" },
  { id: "conjunctiv", label: "Conjunctiv" },
  { id: "conditional", label: "Condițional-Optativ" },
  { id: "imperativ", label: "Imperativ" },
  { id: "nepersonale", label: "Forme nepersonale" },
];

interface ConjugationWorkbenchProps {
  initialVerb?: string;
}

const ADDRESS_DELAY_MS = 800;

/** The conjugator, with the searched verb kept in the address as `?q=`. */
export function ConjugationSearch({ initialVerb = "fi" }: ConjugationWorkbenchProps) {
  const query = useSearchParams().get("q")?.trim() || initialVerb;
  return <ConjugationWorkbench initialVerb={query} />;
}

export function ConjugationWorkbench({ initialVerb = "fi" }: ConjugationWorkbenchProps) {
  const [draft, setDraft] = useState<{ value: string; base: string } | null>(null);
  // What was typed, until the page itself moves on to another verb.
  const searchTerm = draft && (draft.base === initialVerb || draft.value.trim() === initialVerb) ? draft.value : initialVerb;
  const setSearchTerm = (value: string) => setDraft({ value, base: initialVerb });
  const deferredSearch = useDeferredValue(searchTerm);
  const [activeMood, setActiveMood] = useState<MoodId>();
  const [showPronouns, setShowPronouns] = useState(true);
  const { copy, copiedId, failedId } = useCopy();
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  // Computed with the deferred value so typing is never blocked. An empty box shows the page's verb.
  const query = deferredSearch.trim() || initialVerb || "fi";
  const found = useMemo(() => findVerb(query), [query]);
  const conjugation = useMemo(() => found ?? conjugate("fi"), [found]);

  // Once typing stops on a known verb, Back, reload and shared links lead to it.
  useEffect(() => {
    const value = searchTerm.trim();
    if (!value || value === initialVerb || !findVerb(value)) return;
    const timer = setTimeout(() => {
      const url = new URL(window.location.href);
      url.searchParams.set("q", value);
      window.history.replaceState(null, "", url);
    }, ADDRESS_DELAY_MS);
    return () => clearTimeout(timer);
  }, [initialVerb, searchTerm]);

  const isCopied = copiedId === conjugation.verb;
  const hasCopyFailed = failedId === conjugation.verb;

  return (
    <div className="conjugation-workbench">
      <div className="conjugation-search-panel">
        <div className="conjugation-input-wrapper">
          <Search className="conjugation-input-icon" size={20} aria-hidden="true" />
          <input
            id={inputId}
            ref={inputRef}
            className="conjugation-input search-input--custom-clear"
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Caută un verb (ex: a fi, așază, fuseserăm)"
            aria-label="Caută sau introdu un verb pentru conjugare"
            autoComplete="off"
            spellCheck="false"
          />
          {searchTerm ? (
            <button
              className="conjugation-clear-btn"
              type="button"
              onClick={() => {
                setSearchTerm("");
                inputRef.current?.focus();
              }}
              aria-label="Șterge căutarea"
            >
              <X size={16} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {!found ? (
        <div className="conjugation-doom-box" role="status">
          <p className="conjugation-doom-item__desc">
            <strong>Nu am găsit „{query}” printre verbele noastre.</strong> Verifică scrierea sau caută infinitivul,
            de exemplu <em>a merge</em>. Lista nu cuprinde toate verbele limbii române.
          </p>
        </div>
      ) : (
      <>
      {!conjugation.isVerified ? (
        <div className="conjugation-doom-box" role="status">
          <p className="conjugation-doom-item__desc">
            <strong>Forme generate automat.</strong> Verbul „{conjugation.verb}” nu este în lista noastră de
            verbe verificate, deci formele de mai jos pot fi greșite. Compară-le cu DOOM3 sau cu un dicționar.
          </p>
        </div>
      ) : null}

      {conjugation.homonymNote ? (
        <div className="conjugation-doom-box">
          <p className="conjugation-doom-item__desc">
            <strong>Verb cu două sensuri.</strong> {conjugation.homonymNote}
          </p>
        </div>
      ) : null}

      <div className="conjugation-hero">
        <div className="conjugation-hero__main">
          <div className="conjugation-hero__eyebrow">
            <span className="eyebrow eyebrow--coral">
              Grupa {conjugation.groupRoman} ({conjugation.isIrregular ? "Neregulat / Alternanțe" : "Regulat"})
            </span>
          </div>
          <h2 className="conjugation-hero__title">{conjugation.verb}</h2>
          <p className="conjugation-hero__subtitle">
            Infinitiv: <em>{conjugation.infinitive}</em> • Participiu:{" "}
            <em>{conjugation.formeNepersonale.participiu}</em> • Gerunziu:{" "}
            <em>{conjugation.formeNepersonale.gerunziu}</em>
          </p>
        </div>

        <div className="conjugation-hero__actions">
          <button
            type="button"
            className="conjugation-action-btn"
            onClick={() => setShowPronouns(!showPronouns)}
            aria-pressed={showPronouns}
            title={showPronouns ? "Ascunde pronumele" : "Arată pronumele"}
          >
            {showPronouns ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
            <span>{showPronouns ? "Cu pronume" : "Fără pronume"}</span>
          </button>

          <button
            type="button"
            className={`conjugation-action-btn${isCopied ? " is-copied" : ""}`}
            onClick={() => copy(conjugation.verb, conjugationToText(conjugation))}
            title="Copiază întreaga paradigmă"
          >
            {isCopied ? <Check size={16} /> : <Copy size={16} />}
            <span>{isCopied ? "Copiat în clipboard!" : "Copiază conjugarea"}</span>
          </button>
        </div>
        {hasCopyFailed ? (
          <p className="error-note" role="alert">Browserul nu a permis copierea. Selectează formele și copiază-le manual.</p>
        ) : null}
      </div>

      <SpellingTraps notes={conjugation.notes} />

      <div className="conjugation-filters" aria-label="Filtrează modurile verbale">
        {MOOD_FILTERS.map(({ id, label }) => (
          <button
            key={label}
            type="button"
            aria-pressed={activeMood === id}
            className={`category-filter-chip${activeMood === id ? " is-active" : ""}`}
            onClick={() => setActiveMood(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <ConjugationTables conjugation={conjugation} mood={activeMood} showPronouns={showPronouns} />
      </>
      )}
    </div>
  );
}
