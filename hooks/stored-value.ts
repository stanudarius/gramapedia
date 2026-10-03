import { useSyncExternalStore } from "react";

/** A text kept in localStorage and shared by all the components and tabs that show it. */
export function createStoredValue(key: string, fallback: string) {
  const listeners = new Set<() => void>();

  const read = (): string => {
    try {
      return window.localStorage.getItem(key) ?? fallback;
    } catch {
      return fallback;
    }
  };

  /** Returns false when the browser refuses to store the value. */
  const write = (value: string): boolean => {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      return false;
    }
    listeners.forEach((listener) => listener());
    return true;
  };

  const subscribe = (onStoreChange: () => void) => {
    listeners.add(onStoreChange);
    window.addEventListener("storage", onStoreChange);
    return () => {
      listeners.delete(onStoreChange);
      window.removeEventListener("storage", onStoreChange);
    };
  };

  const useValue = () => useSyncExternalStore(subscribe, read, () => fallback);

  return { read, write, useValue };
}
