"use client";

import { useEffect, useState } from "react";

type State =
  | { status: "loading" | "unavailable" | "error" }
  | { status: "ready"; account: { email: string | null } | null; signInError: boolean };

export function AccountPanel() {
  const [state, setState] = useState<State>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    const signInError = new URLSearchParams(location.search).get("eroare") === "conectare";
    fetch("/api/cont/", { signal: controller.signal, cache: "no-store" })
      .then(async response => {
        if (response.status === 404) {
          setState({ status: "unavailable" });
          return;
        }
        if (!response.ok) throw new Error("Account unavailable");
        const { account } = await response.json();
        if (!controller.signal.aborted) setState({ status: "ready", account, signInError });
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ status: "error" });
      });
    return () => controller.abort();
  }, []);

  if (state.status !== "ready") {
    const message = {
      loading: "Se încarcă informațiile contului.",
      unavailable: "Conturile Gramapedia vor fi disponibile în curând.",
      error: "Contul nu poate fi încărcat momentan. Reîncarcă pagina pentru a încerca din nou.",
    }[state.status];
    return <p role="status">{message}</p>;
  }

  return (
    <>
      {state.signInError && <p className="error-note" role="alert">Conectarea nu a reușit. Încearcă din nou.</p>}
      {state.account ? (
        <div className="knowledge-callout">
          <p>Conectat{state.account.email ? ` ca ${state.account.email}` : ""}.</p>
          <form action="/api/cont/deconectare/" method="post">
            <button type="submit" className="button button--coral">Deconectare</button>
          </form>
        </div>
      ) : (
        <div className="knowledge-callout">
          <form action="/api/cont/inregistrare/" method="post">
            <button type="submit" className="button button--coral">Creează un cont</button>
          </form>
          <form action="/api/cont/conectare/" method="post">
            <button type="submit" className="button">Conectare</button>
          </form>
        </div>
      )}
    </>
  );
}
