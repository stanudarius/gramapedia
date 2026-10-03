import assert from "node:assert/strict";
import { test } from "node:test";
import { countLabel, createTextFilter, stripDiacritics, toSentenceCase, truncate } from "../../lib/text.ts";

test("numbers take „de” from 20 up, except when they end in 01–19", () => {
  const labels = [1, 2, 19, 20, 100, 101, 119, 120].map((count) => countLabel(count, "grilă", "grile"));
  assert.deepEqual(labels, ["1 grilă", "2 grile", "19 grile", "20 de grile", "100 de grile", "101 grile", "119 grile", "120 de grile"]);
});

test("searches ignore order, case, diacritics and punctuation", () => {
  const text = stripDiacritics("Articolul nehotărât „un” și subiectul inclus");
  for (const query of ["subiect inclus", "INCLUS  subiect", "articol, nehotarat", ""]) assert.ok(createTextFilter(query)(text), query);
  for (const query of ["subiect exprimat", "?!"]) assert.ok(!createTextFilter(query)(text), query);
});

test("titles in capitals become sentences, abbreviations stay", () => {
  assert.equal(toSentenceCase("A. CONJUGAREA VERBELOR"), "A. Conjugarea verbelor");
  assert.equal(toSentenceCase("CD vs. CI"), "CD vs. CI");
  assert.equal(toSentenceCase("Modurile verbului"), "Modurile verbului");
});

test("long texts are cut after a whole word", () => {
  assert.equal(truncate("Scurt.", 10), "Scurt.");
  assert.equal(truncate("Virgula, înainte de „dar”", 12), "Virgula…");
  assert.ok(truncate("cuvânt ".repeat(50), 160).length <= 160);
});
