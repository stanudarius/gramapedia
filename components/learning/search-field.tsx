"use client";

import { useRef } from "react";
import { Search, X } from "lucide-react";

type SearchFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
};

/** Search box of a list, with its own clear button. */
export function SearchField({ label, placeholder, value, onChange, onBlur }: SearchFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="knowledge-search">
      <Search size={17} aria-hidden="true" />
      <input
        ref={input}
        type="search"
        className="search-input--custom-clear"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
      />
      {value ? (
        <button
          type="button"
          aria-label="Șterge căutarea"
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
