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
  upvoteCount?: number;
  reviewedBy?: string;
  reviewedAt?: string;
};

