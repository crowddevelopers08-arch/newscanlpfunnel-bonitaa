"use client";

import { useEffect, useRef } from "react";
import type { Answers } from "@/app/hooks/useQuestionnaire";
import type { Question } from "@/app/utils/questionnaireData";
import ProgressBar from "./ProgressBar";
import QuestionStep from "./QuestionStep";

interface QuestionnaireContainerProps {
  currentQuestion: number;
  question: Question;
  answers: Answers;
  error: string | null;
  direction: "forward" | "backward";
  totalQuestions: number;
  progress: number;
  setAnswer: (id: string, value: string) => void;
  goNext: () => void;
  goBack: () => void;
}

export default function QuestionnaireContainer({
  currentQuestion,
  question,
  answers,
  error,
  direction,
  totalQuestions,
  setAnswer,
  goNext,
  goBack,
}: QuestionnaireContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const value = answers[question.id as keyof Answers] || "";

  useEffect(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentQuestion]);

  const showNextButton =
    question.type === "text" ||
    question.type === "tel" ||
    question.type === "stage";

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#f6f8fb]"
    >
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl">
          <ProgressBar
            current={currentQuestion + 1}
            total={totalQuestions}
            onBack={goBack}
          />
        </div>
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-76px)] w-full max-w-3xl items-start px-4 py-6 sm:px-6 sm:py-10">
        <div className="w-full rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Question {currentQuestion + 1}
            </p>
            <h2
              key={`q-${currentQuestion}`}
              className={`mt-3 text-2xl font-semibold leading-tight text-slate-900 sm:text-3xl ${
                direction === "forward"
                  ? "animate-fade-slide-in"
                  : "animate-fade-slide-in-reverse"
              }`}
            >
              {question.question}
              {question.id === "name" && answers.name
                ? `, ${answers.name.split(" ")[0]}`
                : ""}
            </h2>

            {question.subtext ? (
              <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                {question.subtext}
              </p>
            ) : null}
          </div>

          <div
            key={`body-${currentQuestion}`}
            className={
              direction === "forward"
                ? "animate-fade-slide-in"
                : "animate-fade-slide-in-reverse"
            }
          >
            <QuestionStep
              question={question}
              value={value}
              onChange={(val) => setAnswer(question.id, val)}
              onNext={goNext}
              error={error}
              userName={answers.name?.split(" ")[0]}
            />
          </div>

          {showNextButton ? (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={goNext}
                className="rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
              >
                {currentQuestion === totalQuestions - 1
                  ? "Continue to Camera"
                  : "Continue"}
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
