import { useCallback, useEffect, useRef, useState } from "react";

const CONFIRMATION_MS = 2000;

type CopyState = { id: string; status: "copied" | "failed" } | null;

/** Copies a text and reports, for the button with that `id`, whether it worked. */
export function useCopy() {
  const [state, setState] = useState<CopyState>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = useCallback(async (id: string, text: string) => {
    // A second copy must not lose its confirmation to the timer of the first one.
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setState({ id, status: "copied" });
      timer.current = setTimeout(() => setState(null), CONFIRMATION_MS);
    } catch {
      setState({ id, status: "failed" });
    }
  }, []);

  return {
    copy,
    copiedId: state?.status === "copied" ? state.id : null,
    failedId: state?.status === "failed" ? state.id : null,
  };
}
