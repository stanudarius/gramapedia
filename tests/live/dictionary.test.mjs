// Queries the real dictionary, so it is run by hand: npm run test:dictionary:live
import assert from "node:assert/strict";
import { test } from "node:test";
import { categorizeSource, extractHeadword, fetchWordDefinitions } from "../../lib/dictionary/api.ts";
import { stripDiacritics } from "../../lib/text.ts";

for (const [word, partOfSpeech] of [["exuberanta", "s. f."], ["incandescenta", "s. f."], ["exuberant", "adj."], ["paradigmă"], ["citi"], ["sustenabil"]]) {
  test(`„${word}” has one DEX and one DOOM entry of its own`, async () => {
    const { definitions } = await fetchWordDefinitions(word);
    assert.deepEqual(definitions.map(({ sourceName }) => categorizeSource(sourceName)), ["dex", "doom"]);
    assert.equal(stripDiacritics(extractHeadword(definitions[0])), stripDiacritics(word));
    if (partOfSpeech) assert.ok(`${definitions[0].htmlRep} ${definitions[0].internalRep}`.includes(partOfSpeech));
  });
}

test("an unknown word is not found", async () => {
  assert.equal(await fetchWordDefinitions("xyznonexistentword9999"), null);
});
