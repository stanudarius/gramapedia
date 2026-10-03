"use client";

import { useId, useRef, useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import type { KnowledgeQuestion } from "@/lib/content/types";

export function QuestionPractice({ question }: { question: KnowledgeQuestion }) {
  const [selected, setSelected] = useState<string | null>(null);
  const [isAnswered, setAnswered] = useState(false);
  const groupId = useId();
  const firstOption = useRef<HTMLInputElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const normalizedKey = question.answerKey?.toLowerCase().trim();
  const isCorrect = selected?.toLowerCase() === normalizedKey;

  return (
    <section className="question-practice" aria-labelledby={`${groupId}-title`}>
      <h2 id={`${groupId}-title`} className="question-practice__prompt">
        {question.prompt || `Întrebarea ${question.number}`}
      </h2>
      {question.options.length > 0 ? (
        <div className="question-practice__options" role="radiogroup" aria-label="Variante de răspuns">
          {question.options.map((option) => {
            const optLabel = option.label.toLowerCase().trim();
            const isTargetCorrect = isAnswered && optLabel === normalizedKey;
            const isUserWrong = isAnswered && selected?.toLowerCase().trim() === optLabel && !isCorrect;
            const state = isTargetCorrect ? " is-correct" : isUserWrong ? " is-incorrect" : "";

            return (
              <label
                className={`question-practice__option${state}`}
                key={option.label}
              >
                <input
                  ref={option === question.options[0] ? firstOption : undefined}
                  className="sr-only"
                  type="radio"
                  name={groupId}
                  value={option.label}
                  checked={selected === option.label}
                  onChange={() => setSelected(option.label)}
                  disabled={isAnswered}
                />
                <span className="question-practice__option-label">{option.label.toUpperCase()}</span>
                <span className="question-practice__option-text">{option.text}</span>
                {isTargetCorrect ? (
                  <Check size={18} className="question-practice__status-icon is-correct" aria-hidden="true" />
                ) : null}
                {isUserWrong ? (
                  <X size={18} className="question-practice__status-icon is-incorrect" aria-hidden="true" />
                ) : null}
              </label>
            );
          })}
        </div>
      ) : (
        <p className="knowledge-muted">Variantele sunt păstrate în formatul extras din material.</p>
      )}
      {!isAnswered && question.options.length > 0 && (
        <button className="question-practice__retry-button" type="button" disabled={selected === null}
          onClick={() => {
            setAnswered(true);
            requestAnimationFrame(() => feedback.current?.focus());
          }}>
          Verifică răspunsul
        </button>
      )}
      {/* In the page from the start: also for readers without JavaScript and for search engines. */}
      {!isAnswered && (
        <details className="question-practice__answer">
          <summary>Arată răspunsul și explicația</summary>
          <p><strong>Varianta corectă este {question.answerKey.toUpperCase()}.</strong> {question.explanation}</p>
        </details>
      )}
      {isAnswered ? (
        <div className={`question-practice__feedback${isCorrect ? " is-correct" : " is-incorrect"}`} role="status" ref={feedback} tabIndex={-1}>
          <div className="question-practice__feedback-info">
            <strong>
              {isCorrect
                ? "Răspuns corect!"
                : `Răspuns incorect. Varianta corectă este ${question.answerKey.toUpperCase()}.`}
            </strong>
            <p>{question.explanation}</p>
          </div>
          <button
            className="question-practice__retry-button"
            type="button"
            onClick={() => {
              setSelected(null);
              setAnswered(false);
              requestAnimationFrame(() => firstOption.current?.focus());
            }}
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>Încearcă din nou</span>
          </button>
        </div>
      ) : null}
    </section>
  );
}
