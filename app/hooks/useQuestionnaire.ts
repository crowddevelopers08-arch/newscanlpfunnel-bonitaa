"use client";

import { useState, useCallback } from "react";
import { QUESTIONS } from "@/app/utils/questionnaireData";

export type FlowStep = "hero" | "quiz" | "scan" | "result";

export interface Answers {
  name?: string;
  phone?: string;
  age?: string;
  gender?: string;
  concern?: string;
  stage?: string;
  lifestyle?: string;
}

export function useQuestionnaire() {
  const [flowStep, setFlowStep] = useState<FlowStep>("hero");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [error, setError] = useState<string | null>(null);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const totalQuestions = QUESTIONS.length;
  const question = QUESTIONS[currentQuestion];
  const progress = ((currentQuestion) / totalQuestions) * 100;

  const setAnswer = useCallback((questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
    setError(null);
  }, []);

  const validateCurrent = useCallback((): boolean => {
    const q = QUESTIONS[currentQuestion];
    const val = answers[q.id as keyof Answers] || "";

    if (q.validation) {
      const err = q.validation(val);
      if (err) {
        setError(err);
        return false;
      }
    }

    if ((q.type === "single" || q.type === "stage" || q.type === "lifestyle") && !val) {
      setError("Please make a selection to continue");
      return false;
    }

    setError(null);
    return true;
  }, [currentQuestion, answers]);

  const goNext = useCallback(() => {
    if (!validateCurrent()) return;

    setDirection("forward");
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setFlowStep("scan");
    }
  }, [currentQuestion, totalQuestions, validateCurrent]);

  const goBack = useCallback(() => {
    setDirection("backward");
    setError(null);
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    } else {
      setFlowStep("hero");
    }
  }, [currentQuestion]);

  const startQuiz = useCallback(() => {
    setFlowStep("quiz");
    setCurrentQuestion(0);
    setAnswers({});
    setError(null);
  }, []);

  const completeScan = useCallback((image: string) => {
    setCapturedImage(image);
    setFlowStep("result");
  }, []);

  const restart = useCallback(() => {
    setFlowStep("hero");
    setCurrentQuestion(0);
    setAnswers({});
    setError(null);
    setCapturedImage(null);
  }, []);

  return {
    flowStep,
    currentQuestion,
    question,
    answers,
    error,
    direction,
    capturedImage,
    progress,
    totalQuestions,
    setAnswer,
    goNext,
    goBack,
    startQuiz,
    completeScan,
    restart,
  };
}
