"use client";

import { useCallback, useMemo, useState, useSyncExternalStore } from "react";

type Filters = Record<string, string>;

const subscribe = () => () => {};

/** Query string for the filters that differ from their default value. */
export function filtersToSearch<T extends Filters>(filters: T, defaults: T): string {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(filters)) {
    if (value.trim() && value !== defaults[name]) params.set(name, value.trim());
  }
  const search = params.toString();
  return search ? `?${search}` : "";
}

/**
 * List filters kept in the address, so Back and shared links return to the same list.
 * Typing only changes the state; `updateAddress` runs on blur or before leaving the page.
 * `defaults` must be a constant defined outside the component.
 */
export function useUrlFilters<T extends Filters>(defaults: T) {
  const search = useSyncExternalStore(subscribe, () => window.location.search, () => "");
  const [changed, setFilters] = useState<T | null>(null);
  const filters = useMemo(() => {
    if (changed) return changed;
    const params = new URLSearchParams(search);
    return Object.fromEntries(Object.entries(defaults).map(([name, value]) => [name, params.get(name) ?? value])) as T;
  }, [changed, defaults, search]);
  const updateAddress = useCallback((next: T) => {
    const nextSearch = filtersToSearch(next, defaults);
    if (nextSearch !== window.location.search) {
      window.history.replaceState(null, "", `${window.location.pathname}${nextSearch}`);
    }
  }, [defaults]);
  return { filters, setFilters, updateAddress };
}
