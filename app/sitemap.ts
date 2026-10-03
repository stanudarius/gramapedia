import type { MetadataRoute } from "next";
import { getDilemmaCategories, getDilemmaCategoryPath } from "@/lib/content/dilemma-categories";
import { getDilemmas } from "@/lib/content/dilemmas";
import { getQuestions } from "@/lib/content/questions";
import { getQuizCollection, getQuizCollectionNodes } from "@/lib/content/quiz-collections";
import { getTheoryPages } from "@/lib/content/theory";
import { absoluteUrl } from "@/lib/seo/site-config";
import { POPULAR_VERBS } from "@/lib/conjugation/popular-verbs";
import { POPULAR_DICTIONARY_WORDS } from "@/lib/dictionary/popular-words";

export const dynamic = "force-static";

// Only the quizzes have a real date: file times just show when the repository was cloned, and search
// engines stop trusting a sitemap in which every page changes on every deploy. They ignore priorities.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/dileme/", "/teorie/", "/grile/", "/conjugare/", "/dictionar/",
    ...getDilemmaCategories().map(({ name }) => getDilemmaCategoryPath(name)),
    ...getDilemmas().map(({ id }) => `/dileme/${id}/`),
    ...POPULAR_VERBS.map(({ slug }) => `/conjugare/${slug}/`),
    ...POPULAR_DICTIONARY_WORDS.map(({ slug }) => `/dictionar/${slug}/`),
    ...getTheoryPages().map(({ id }) => `/teorie/${id}/`),
    ...getQuizCollectionNodes().filter((node) => getQuizCollection(node).isIndexed).map(({ id }) => `/grile/node/${id}/`),
  ];
  return [
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...getQuestions().map(({ id, reviewedAt }) => ({ url: absoluteUrl(`/grile/${id}/`), lastModified: reviewedAt })),
  ];
}
