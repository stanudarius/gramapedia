import { truncate } from "@/lib/text";

/** The word or form a question is about, for the page title: „o”, Verbul „a merge” or the start of the prompt. */
export function getQuestionSubject(prompt: string): string {
  const singleLine = prompt.replace(/\s+/g, " ").trim();
  const text = singleLine.replace(/[«»“”„]/g, '"');

  // „Cuvântul "x"”, „verbul "x"” name the subject directly.
  const target = text.match(
    /(?:cuvântul|termenul|verbul|adjectivul|substantivul|pronumele|forma|predicatul|sintagma|prepoziția|conjuncția)\s+(?:personal[^\s]*\s+)?(?:în\s+[^\s]+\s+)?["']([^"']{1,45})["']/i,
  )?.[1].trim();
  if (target) return quoteSubject(target);

  // Otherwise the first short quote, then the first quote of any length.
  const quotes = Array.from(text.matchAll(/["']([^"']{2,45})["']/g), (match) => match[1].trim())
    .filter((quote) => quote.length >= 2 && !/^[,.;:!?]/.test(quote));
  const quote = quotes.find((item) => item.length <= 25 && !/[.,]/.test(item)) ?? quotes[0];
  if (quote) return quoteSubject(quote);

  return truncate(singleLine.replace(/[:.]$/, "").trim(), 50);
}

function quoteSubject(text: string): string {
  return /^a\s+[a-zăâîșț]+/i.test(text) ? `Verbul „${text}”` : `„${text}”`;
}
