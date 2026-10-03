"use client";

import Link from "next/link";
import { useMemo } from "react";
import { SearchField } from "@/components/learning/search-field";
import { DilemmaPreview, type DilemmaSummary } from "./dilemma-preview";
import { useUrlFilters } from "@/hooks/use-url-filters";
import { countLabel, createTextFilter } from "@/lib/text";

type DilemmaBrowserProps = {
  categories: string[];
  /** `searchText` is already lowercase and without diacritics. */
  dilemmas: (DilemmaSummary & { searchText: string })[];
};

const NO_FILTERS = { cauta: "" };

export function DilemmaBrowser({ categories, dilemmas }: DilemmaBrowserProps) {
  const { filters, setFilters, updateAddress } = useUrlFilters(NO_FILTERS);
  const visible = useMemo(() => {
    const matches = createTextFilter(filters.cauta);
    return dilemmas.filter(({ searchText }) => matches(searchText));
  }, [dilemmas, filters.cauta]);

  return (
    <>
      <div className="knowledge-browser__controls">
        <SearchField
          label="Caută în dileme"
          placeholder="Caută o formă, de exemplu „creează”"
          value={filters.cauta}
          onChange={(cauta) => setFilters({ cauta })}
          onBlur={() => updateAddress(filters)}
        />
      </div>
      <div className="knowledge-browser__resultbar">
        <span role="status">{countLabel(visible.length, "dilemă", "dileme")}</span>
      </div>
      {visible.length === 0 ? (
        <div className="knowledge-callout">
          <div>
            <h2>Nicio dilemă găsită</h2>
            <p>Încearcă alt cuvânt sau caută forma în <Link href="/dictionar/">dicționar</Link>.</p>
          </div>
          <button
            type="button"
            className="category-filter-chip"
            onClick={() => {
              setFilters(NO_FILTERS);
              updateAddress(NO_FILTERS);
            }}
          >
            Vezi toate dilemele
          </button>
        </div>
      ) : null}
      <div onClickCapture={() => updateAddress(filters)}>
        {categories.map((category) => {
          const items = visible.filter((dilemma) => dilemma.category === category);
          if (items.length === 0) return null;
          return (
            <section key={category} className="related-dilemmas-section">
              <h2 className="related-dilemmas-title">{category}</h2>
              <div className="related-dilemmas-grid">
                {items.map((dilemma) => <DilemmaPreview key={dilemma.id} dilemma={dilemma} heading="h3" />)}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
