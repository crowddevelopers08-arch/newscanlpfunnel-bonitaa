"use client";

import { useQuestionnaire } from "@/app/hooks/useQuestionnaire";
import HeroSection from "@/app/components/HeroSection";
import QuestionnaireContainer from "@/app/components/QuestionnaireContainer";
import ScanSimulation from "@/app/components/ScanSimulation";
import ResultPage from "@/app/components/ResultPage";

export default function Home() {
  const {
    flowStep,
    currentQuestion,
    question,
    answers,
    capturedImage,
    error,
    direction,
    progress,
    totalQuestions,
    setAnswer,
    goNext,
    goBack,
    startQuiz,
    completeScan,
    restart,
  } = useQuestionnaire();

  return (
    <>
      {flowStep === "hero" && <HeroSection onStart={startQuiz} />}

      {flowStep === "quiz" && (
        <QuestionnaireContainer
          currentQuestion={currentQuestion}
          question={question}
          answers={answers}
          error={error}
          direction={direction}
          totalQuestions={totalQuestions}
          progress={progress}
          setAnswer={setAnswer}
          goNext={goNext}
          goBack={goBack}
        />
      )}

      {flowStep === "scan" && (
        <ScanSimulation
          onComplete={completeScan}
          userName={answers.name?.split(" ")[0]}
          concern={answers.concern}
        />
      )}

      {flowStep === "result" && (
        <ResultPage
          answers={answers}
          capturedImage={capturedImage}
          onRestart={restart}
        />
      )}
    </>
  );
}
