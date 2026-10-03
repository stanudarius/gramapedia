"use client";

import { KnowledgeProse } from "@/components/learning/knowledge-content";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check, RotateCcw, X } from "lucide-react";
import type { GrammarCase } from "@/lib/content/types";
import { useGrammarProgress } from "@/hooks/use-grammar-progress";
import { quizSessionKey, readQuizSession, saveQuizSession } from "@/hooks/use-quiz-session";
import { trackQuizComplete, trackQuizStart } from "@/lib/analytics";
import { countLabel } from "@/lib/text";

type GrammarQuizProps = {
  cases: GrammarCase[];
  progressKey: string;
  onExit: () => void;
};

const formatCounter = (value: number) => value.toString().padStart(2, "0");

const normalizeChoice = (val: string) =>
  (val || "")
    .replace(/^[«"„”']+|[»"„”'.]+$/g, "")
    .trim()
    .toLowerCase();

const isChoiceMatch = (a: string | null | undefined, b: string | null | undefined) => {
  if (!a || !b) return false;
  if (a === b) return true;
  return normalizeChoice(a) === normalizeChoice(b);
};

/** Rotates the choices by a stable amount, so the right one is not always among the first two. */
const orderChoices = ({ id, choices }: GrammarCase) => {
  const shift = [...id].reduce((sum, letter) => sum + letter.charCodeAt(0), 0) % choices.length;
  return [...choices.slice(shift), ...choices.slice(0, shift)];
};

/** Moves focus and scrolls only when the element is not already in view. */
const reveal = (element: HTMLElement | null) => {
  if (!element) return;
  element.focus({ preventScroll: true });
  const { top, bottom } = element.getBoundingClientRect();
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  if (top < offset || bottom > window.innerHeight) element.scrollIntoView({ block: top < offset ? "start" : "nearest" });
};

export function GrammarQuiz({ cases, progressKey, onExit }: GrammarQuizProps) {
  const sessionKey = quizSessionKey(cases);
  // The quiz only mounts after a click, so storage can be read right away.
  const [resumed, setResumed] = useState(() => readQuizSession(sessionKey));
  const [currentIndex, setCurrentIndex] = useState(resumed?.index ?? 0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(resumed?.score ?? 0);
  const [isComplete, setIsComplete] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [mistakeIds, setMistakeIds] = useState<string[]>(resumed?.mistakeIds ?? []);
  const [isScoreLost, setIsScoreLost] = useState(false);
  const groupId = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const { progress, recordAttempt } = useGrammarProgress(progressKey);
  const activeCases = isReviewMode ? cases.filter((item) => mistakeIds.includes(item.id)) : cases;
  const currentCase = activeCases[currentIndex];

  useEffect(() => {
    trackQuizStart(progressKey);
  }, [progressKey]);

  // Keep keyboard and screen-reader users in place: question first, then the result.
  useEffect(() => {
    reveal(heading.current);
  }, [currentIndex, isComplete, isReviewMode]);

  useEffect(() => {
    if (isAnswered) reveal(feedback.current);
  }, [isAnswered]);

  if (!currentCase) {
    return (
      <div className="grammar-quiz grammar-quiz--summary" aria-labelledby="quiz-empty-title">
        <span className="eyebrow eyebrow--coral">Mod de exersare</span>
        <h3 id="quiz-empty-title">Nu există carduri pentru această selecție.</h3>
        <p>Resetează filtrele sau revino la toate cardurile.</p>
        <button className="grammar-quiz__button grammar-quiz__button--primary" type="button" onClick={onExit}>
          Vezi cardurile
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    );
  }

  const checkAnswer = () => {
    if (!selectedChoice || isAnswered) return;

    const isRight = isChoiceMatch(selectedChoice, currentCase.correctChoice);
    const nextScore = isRight ? score + 1 : score;
    const nextMistakes = isRight || isReviewMode || mistakeIds.includes(currentCase.id) ? mistakeIds : [...mistakeIds, currentCase.id];
    setIsAnswered(true);
    setScore(nextScore);
    setMistakeIds(nextMistakes);
    // The last question is saved by finishing the quiz.
    if (!isReviewMode && currentIndex < cases.length - 1) {
      saveQuizSession(sessionKey, { index: currentIndex + 1, score: nextScore, mistakeIds: nextMistakes });
    }
  };

  const resetQuestion = () => {
    setIsAnswered(false);
    setSelectedChoice(null);
  };

  const goToNextQuestion = () => {
    if (!isAnswered) return;

    if (currentIndex === activeCases.length - 1) {
      if (!isReviewMode) {
        saveQuizSession(sessionKey, null);
        setIsScoreLost(!recordAttempt(score, cases.length));
        trackQuizComplete(score, cases.length);
      }
      setIsComplete(true);
      return;
    }

    setCurrentIndex((index) => index + 1);
    resetQuestion();
  };

  const restart = () => {
    saveQuizSession(sessionKey, null);
    setResumed(null);
    setCurrentIndex(0);
    resetQuestion();
    setScore(0);
    setIsComplete(false);
    setIsReviewMode(false);
    setMistakeIds([]);
  };

  const startReview = () => {
    setCurrentIndex(0);
    resetQuestion();
    setScore(0);
    setIsComplete(false);
    setIsReviewMode(true);
  };

  if (isComplete) {
    return (
      <div className="grammar-quiz grammar-quiz--summary" aria-labelledby="quiz-summary-title">
        <span className="eyebrow eyebrow--coral">{isReviewMode ? "Revizuirea s-a încheiat" : "Seria s-a încheiat"}</span>
        <h3 id="quiz-summary-title" ref={heading} tabIndex={-1}>Ai obținut {score} din {countLabel(activeCases.length, "răspuns corect", "răspunsuri corecte")}.</h3>
        <p>{isReviewMode ? "Ai parcurs cardurile pe care merita să le revezi." : "Revino la carduri pentru a reciti regulile sau reia exercițiul pentru o nouă încercare."}</p>
        {!isReviewMode && isScoreLost ? (
          <p className="grammar-notice" role="alert">Scorul nu a fost salvat: browserul nu permite stocarea datelor pentru acest site sau nu mai are spațiu.</p>
        ) : null}
        {!isReviewMode && progress ? (
          <p className="grammar-quiz__best">
            Cel mai bun scor: {progress.bestScore}{progress.bestTotal ? ` / ${progress.bestTotal}` : " puncte"} · încercări: {progress.attempts}
          </p>
        ) : null}
        <div className="grammar-quiz__summary-actions">
          <button className="grammar-quiz__button grammar-quiz__button--primary" type="button" onClick={restart}>
            <RotateCcw size={15} aria-hidden="true" />
            {isReviewMode ? "Începe un test nou" : "Reia exercițiul"}
          </button>
          {!isReviewMode && mistakeIds.length > 0 ? (
            <button className="grammar-quiz__button" type="button" onClick={startReview}>
              Revizuiește {countLabel(mistakeIds.length, "greșeală", "greșeli")}
            </button>
          ) : null}
          <button className="grammar-quiz__button" type="button" onClick={onExit}>
            Vezi cardurile
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    );
  }

  const isCorrect = isChoiceMatch(selectedChoice, currentCase.correctChoice);

  return (
    <div className="grammar-quiz" aria-labelledby="quiz-question-title">
      <div className="grammar-quiz__topline">
        <span className="eyebrow eyebrow--coral">Mod de exersare · {currentCase.category}</span>
        <span className="grammar-quiz__counter">
          {formatCounter(currentIndex + 1)} / {formatCounter(activeCases.length)}
        </span>
      </div>

      <h3 id="quiz-question-title" ref={heading} tabIndex={-1}>{currentCase.prompt}</h3>

      <div className="grammar-quiz__choices" role="radiogroup" aria-label="Alege răspunsul">
        {orderChoices(currentCase).map((choice, index) => {
          const isSelected = selectedChoice === choice;
          const isAnswer = isChoiceMatch(choice, currentCase.correctChoice);
          const choiceClass = [
            "grammar-quiz__choice",
            isSelected ? "is-selected" : "",
            isAnswered && isAnswer ? "is-correct" : "",
            isAnswered && isSelected && !isCorrect ? "is-incorrect" : "",
          ].filter(Boolean).join(" ");

          return (
            <label className={choiceClass} key={choice}>
              <input
                className="sr-only"
                type="radio"
                name={groupId}
                value={choice}
                checked={isSelected}
                disabled={isAnswered}
                onChange={() => setSelectedChoice(choice)}
              />
              <span className="grammar-quiz__choice-index">{formatCounter(index + 1)}</span>
              <span>
                {choice}
                {isAnswered && isAnswer ? <span className="sr-only"> (răspunsul corect)</span> : null}
                {isAnswered && isSelected && !isCorrect ? <span className="sr-only"> (răspunsul tău, greșit)</span> : null}
              </span>
              {isAnswered && isAnswer ? <Check size={17} aria-hidden="true" /> : null}
              {isAnswered && isSelected && !isCorrect ? <X size={17} aria-hidden="true" /> : null}
            </label>
          );
        })}
      </div>

      {isAnswered ? (
        <div className={`grammar-quiz__feedback${isCorrect ? " is-correct" : " is-incorrect"}`} role="status" ref={feedback} tabIndex={-1}>
          <strong>{isCorrect ? "Corect." : `Răspunsul corect este „${currentCase.correctChoice}”.`}</strong>
          <KnowledgeProse content={currentCase.rule} />
        </div>
      ) : (
        <div className="grammar-quiz__hint">
          {resumed && !isReviewMode && currentIndex === resumed.index ? (
            <>
              Ai reluat testul de unde ai rămas: {score} din {countLabel(currentIndex, "răspuns corect", "răspunsuri corecte")} până acum.{" "}
              <button className="grammar-quiz__restart" type="button" onClick={restart}>Ia testul de la capăt</button>
            </>
          ) : "Alege o variantă și verifică răspunsul pentru a vedea explicația."}
        </div>
      )}

      <div className="grammar-quiz__actions">
        <button className="grammar-quiz__button" type="button" onClick={onExit}>
          Înapoi la carduri
        </button>
        <button
          className="grammar-quiz__button grammar-quiz__button--primary"
          type="button"
          disabled={!selectedChoice}
          onClick={isAnswered ? goToNextQuestion : checkAnswer}
        >
          {!isAnswered ? "Verifică răspunsul" : currentIndex === activeCases.length - 1 ? "Vezi rezultatul" : "Următoarea"}
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
