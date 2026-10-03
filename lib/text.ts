/** Lowercase text without diacritics: the form in which searches compare texts. */
export function stripDiacritics(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** Filter for a search box: every word typed must appear in the text, in any order. */
export function createTextFilter(query: string): (searchText: string) => boolean {
  const words = stripDiacritics(query).split(/[^a-z0-9]+/).filter(Boolean);
  // Only signs were typed, so there is nothing to find.
  if (!words.length && query.trim()) return () => false;
  return (searchText) => words.every((word) => searchText.includes(word));
}

const ABBREVIATIONS = /^(?:CD|CI|CP|SB|DOOM)$/;

/** „A. CONJUGAREA VERBELOR” → „A. Conjugarea verbelor”. Numbering, abbreviations and mixed-case text are kept. */
export function toSentenceCase(text: string): string {
  const [, numbering = "", title = ""] = text.match(/^((?:[A-Z]|[IVX]+|\d+)\. )?([\s\S]*)$/)!;
  const firstWord = title.match(/\p{L}{2,}/u)?.[0];
  if (!firstWord || firstWord !== firstWord.toLocaleUpperCase("ro")) return text;
  const isAllCaps = title.replace(/\bvs\./g, "") === title.replace(/\bvs\./g, "").toLocaleUpperCase("ro");
  const lowered = title
    .replace(isAllCaps ? /\p{L}+/gu : /\p{L}{2,}/gu, (word) =>
      word === word.toLocaleUpperCase("ro") && !ABBREVIATIONS.test(word) ? word.toLocaleLowerCase("ro") : word)
    .replace(/(^|(?<!vs)\. )(\p{L})/gu, (_, start, letter) => start + letter.toLocaleUpperCase("ro"));
  return numbering + lowered;
}

/** Removes the Markdown marks used in lessons and rules, for plain-text descriptions. */
export function stripMarkdown(text: string): string {
  return text
    .replace(/!!(?:(?:OBS|DAR)?!!)?/gi, "")
    .replace(/[*`]/g, "");
}

/** Cuts a text after a whole word, to at most `max` characters. */
export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, "").replace(/[\s.,:;—-]+$/, "")}…`;
}

/** Number + noun, with „de” where Romanian requires it: 1 grilă, 19 grile, 20 de grile, 101 grile. */
export function countLabel(count: number, one: string, many: string): string {
  if (count === 1) return `1 ${one}`;
  const rest = count % 100;
  const needsDe = count >= 20 && (rest === 0 || rest >= 20);
  return `${count} ${needsDe ? "de " : ""}${many}`;
}
