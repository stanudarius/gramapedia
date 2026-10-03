import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanDictionaryInput, detectVerb, extractHeadword, fetchWordDefinitions, filterLatestDexAndDoom } from "../../lib/dictionary/api.ts";

const entry = (id, sourceName, internalRep = "", htmlRep = "") => ({ id, sourceName, internalRep, htmlRep });
const pick = (word, ...definitions) => filterLatestDexAndDoom(definitions, word).map(({ id }) => id);

test("only the first entry of the latest DEX and of the latest DOOM is kept", () => {
  assert.deepEqual(pick(undefined,
    entry("nodex", "NODEX"), entry("dex98", "DEX '98"), entry("dex09", "DEX '09"), entry("dex09-2", "DEX '09"), entry("argou", "Argou"),
    entry("doom2", "DOOM 2"), entry("doom3", "DOOM 3"), entry("doom3-2", "DOOM 3"), entry("sinonime", "Sinonime"),
  ), ["dex09", "doom3"]);
});

test("the entry belongs to the searched word, not to a similar one", () => {
  assert.equal(extractHeadword(entry("x", "DOOM 3", "@cit&#039;i (a ~)@ #vb.#")), "citi");
  assert.equal(extractHeadword(entry("x", "DOOM 3", "@!m&#039;onstru^{2}@ #s.# #m.#")), "monstru");
  assert.deepEqual(pick("citi", entry("doom2", "DOOM 2", "@citi@ #vb.#"), entry("doom3", "DOOM 3", "@cit&#039;i (a ~)@ #vb.#")), ["doom3"]);
  assert.deepEqual(pick("casă", entry("verb", "DEX '16", "@CAS&#039;A,@ #vb.#"), entry("noun", "DEX '09", "@C&#039;ASĂ,@ #s. f.#")), ["noun"]);
  assert.deepEqual(pick("carte", entry("other", "DEX '16", "@CARTA,@"), entry("old", "DEX '09", "@C&#039;ARTE,@")), ["old"]);
  assert.deepEqual(pick("invata", entry("a", "DEX '16", "@ÎNVĂȚ&#039;A,@")), ["a"], "typing without diacritics still matches");
  assert.equal(cleanDictionaryInput(" «citi». "), "citi");
});

test("a misspelling is „not found”, not a network error", async (t) => {
  const requested = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    requested.push(url);
    return Response.json({ word: "incadescenta", definitions: [] });
  });
  assert.equal(await fetchWordDefinitions("incadescenta"), null);
  assert.ok(requested.length > 0 && requested.every((url) => url.endsWith("/json")), "the HTML page is blocked by CORS in browsers");
});

test("verbs are told apart from nouns", () => {
  const noun = [
    entry("dex", "DEX '09", "", 'PARADÍGMĂ, <abbr data-bs-content="substantiv">s. f.</abbr> 1. Ansamblu de forme flexionare.'),
    entry("doom", "DOOM 3", "", "paradígmă s. f., g.-d. art. paradígmei; pl. paradígme"),
  ];
  const verb = [
    entry("dex", "DEX '09", "", 'CITÍ, <abbr data-bs-content="verb">vb. IV.</abbr> Tranz. A parcurge cu privirea semne grafice.'),
    entry("doom", "DOOM 3", "", "cití (a ~) vb., ind. prez. 1 sg. și 3 pl. citésc"),
  ];
  assert.equal(detectVerb("paradigmă", noun).isVerb, false);
  assert.deepEqual([detectVerb("citi", verb).isVerb, detectVerb("citi", verb).verbInfinitive], [true, "citi"]);
});
