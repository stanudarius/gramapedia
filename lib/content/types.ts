export type ContestEdition = {
  edition: string;
  year: string;
  date: string;
  poster: string;
  posterAlt: string;
  subjectUrl: string;
  rubricUrl: string;
};

export type GrammarCase = {
  id: string;
  category: string;
  prompt: string;
  answer: string;
  rule: string;
  cardSummary?: string;
  examples: string[];
  choices: string[];
  correctChoice: string;
  wrong: string;
  correct: string;
  questionTitle: string;
  seoTitle?: string;
  seoDescription?: string;
  relatedIds: string[];
  datePublished?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  /** Both forms are accepted; the answer is only the better choice in careful writing. */
  isStylePreference?: boolean;
};

export type TheoryNode = {
  id: string;
  title: string;
  type: string;
  body: string;
  parentId: string | null;
  childrenIds: string[];
  relatedIds: string[];
  sourceIds: string[];
  curriculumIds: string[];
};

type QuestionOption = {
  label: string;
  text: string;
};

export type KnowledgeQuestion = {
  id: string;
  number: number;
  categoryId: string;
  categoryLabel: string;
  prompt: string;
  options: QuestionOption[];
  answerKey: string;
  explanation: string;
  /** Day of the last editorial change, as YYYY-MM-DD. */
  reviewedAt: string;
  relatedIds: string[];
};

/** What the lists need; the answers and explanations stay on the page of each question. */
export type QuestionSummary = Pick<KnowledgeQuestion, "id" | "number" | "categoryLabel" | "prompt" | "options">;
