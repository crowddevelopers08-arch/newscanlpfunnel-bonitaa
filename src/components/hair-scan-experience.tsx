"use client";

import { useEffect, useRef, useState } from "react";

type Option = {
  label: string;
  helper: string;
  artwork: string;
};

type Question = {
  stepNumber: number;
  prompt: string;
  detail: string;
  options: Option[];
};

const questions: Question[] = [
  {
    stepNumber: 3,
    prompt: "What's your age group?",
    detail: "Hair loss patterns differ by age.",
    options: [
      { label: "18–25", helper: "Young Adult", artwork: "youth" },
      { label: "26–35", helper: "Adult", artwork: "prime" },
      { label: "36–45", helper: "Mid-Age", artwork: "midage" },
      { label: "46–55", helper: "Mature", artwork: "mature" },
      { label: "55+", helper: "Senior", artwork: "senior" },
    ],
  },
  {
    stepNumber: 4,
    prompt: "What's your gender?",
    detail: "Helps us personalise your treatment.",
    options: [
      { label: "Male", helper: "Tailored male pattern guidance", artwork: "male" },
      { label: "Female", helper: "Tailored female pattern guidance", artwork: "female" },
      {
        label: "Other / Prefer not to say",
        helper: "Neutral treatment path",
        artwork: "neutral",
      },
    ],
  },
  {
    stepNumber: 5,
    prompt: "What's your primary hair concern?",
    detail: "Select the one that bothers you most.",
    options: [
      { label: "Excessive Hair Fall", helper: "More than 100 strands/day", artwork: "hairfall" },
      { label: "Hair Thinning", helper: "Hair feels weak and fine", artwork: "thinning" },
      { label: "Receding Hairline", helper: "Hairline moving back", artwork: "hairline" },
      { label: "Bald Patches", helper: "Visible bald spots", artwork: "baldpatch" },
      { label: "Dandruff / Scalp Issues", helper: "Itchy or flaky scalp", artwork: "dandruff" },
      { label: "Slow Hair Growth", helper: "Hair not growing fast enough", artwork: "slowgrowth" },
    ],
  },
];

const totalSteps = 7;

function ChoiceArtwork({ kind }: { kind: string }) {
  switch (kind) {
    /* ── Age group ─────────────────────────────────────────── */
    case "youth":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <radialGradient id="youth-bg" cx="40%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#F97316" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#youth-bg)" />
          {/* Glow orbs */}
          <circle cx="50" cy="14" r="4" fill="white" opacity="0.35" />
          <circle cx="14" cy="50" r="3" fill="white" opacity="0.25" />
          {/* Lightning bolt — energy & youth */}
          <path d="M39 9 21 33h14L27 55 47 29H33Z" fill="white" opacity="0.95" />
        </svg>
      );

    case "prime":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="prime-bg" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#prime-bg)" />
          <circle cx="50" cy="14" r="4" fill="white" opacity="0.3" />
          {/* Rising arrow — ascent & prime years */}
          <path
            d="M32 48V20M21 31l11-11 11 11"
            stroke="white"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <rect x="20" y="46" width="24" height="4" rx="2" fill="white" opacity="0.65" />
        </svg>
      );

    case "midage":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="midage-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#midage-bg)" />
          <circle cx="52" cy="12" r="3.5" fill="white" opacity="0.3" />
          {/* Diamond — refined & distinguished */}
          <path d="M32 12 18 30 32 52 46 30Z" fill="white" opacity="0.92" />
          <path
            d="M18 30h28M32 12l-7 18M32 12l7 18M18 30l14 22M46 30l-14 22"
            stroke="rgba(124,58,237,0.35)"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      );

    case "mature":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="mature-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#mature-bg)" />
          {/* Crown — experience & distinction */}
          <path d="M13 43V24l9 10 10-18 10 18 9-10v19H13Z" fill="white" opacity="0.93" />
          <rect x="13" y="43" width="38" height="5" rx="2.5" fill="white" />
          <circle cx="13" cy="24" r="3.5" fill="white" />
          <circle cx="32" cy="14" r="3.5" fill="white" />
          <circle cx="51" cy="24" r="3.5" fill="white" />
        </svg>
      );

    case "senior":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="senior-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#senior-bg)" />
          <circle cx="50" cy="12" r="4" fill="white" opacity="0.25" />
          {/* Infinity loop — wisdom & legacy */}
          <path
            d="M19 32c0-6 4.5-10.5 10.5-10.5S39 26 39 32s-4.5 10.5-9.5 10.5S19 38 19 32Z"
            fill="none"
            stroke="white"
            strokeWidth="3.5"
          />
          <path
            d="M39 32c0-6 4-10.5 9.5-10.5S57 26 57 32s-4 10.5-9.5 10.5S39 38 39 32Z"
            fill="none"
            stroke="white"
            strokeWidth="3.5"
          />
          {/* Clip the left lobe that extends past circle */}
          <circle cx="32" cy="32" r="2.5" fill="white" />
        </svg>
      );

    /* ── Gender ─────────────────────────────────────────────── */
    case "male":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="male-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#male-bg)" />
          <circle cx="48" cy="14" r="3.5" fill="white" opacity="0.3" />
          {/* Head */}
          <circle cx="32" cy="20" r="9" fill="white" opacity="0.93" />
          {/* Shoulders / body */}
          <path d="M18 50c0-9 6-14 14-14s14 5 14 14" fill="white" opacity="0.93" />
          {/* Short hair top detail */}
          <path
            d="M23 17c1-5 5-8 9-8s8 3 9 8"
            fill="rgba(29,78,216,0.55)"
          />
        </svg>
      );

    case "female":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="female-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#F9A8D4" />
              <stop offset="100%" stopColor="#9D174D" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#female-bg)" />
          <circle cx="50" cy="12" r="3.5" fill="white" opacity="0.3" />
          {/* Head */}
          <circle cx="32" cy="20" r="9" fill="white" opacity="0.93" />
          {/* Flowing hair */}
          <path
            d="M23 19c-2-6 2-12 9-12s11 6 9 12c3 1 4 4 3 7-5-1-8-3-10-6-2 3-6 5-10 6-1-3 0-6-1-7Z"
            fill="rgba(157,23,77,0.55)"
          />
          {/* Body */}
          <path d="M20 50c0-8 5-13 12-13s12 5 12 13" fill="white" opacity="0.93" />
        </svg>
      );

    case "neutral":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="neutral-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#neutral-bg)" />
          {/* Head */}
          <circle cx="32" cy="20" r="9" fill="white" opacity="0.93" />
          {/* Body */}
          <path d="M18 50c0-9 6-14 14-14s14 5 14 14" fill="white" opacity="0.93" />
          {/* Sparkle — inclusive */}
          <path
            d="M47 10l1.8 4 4 1.8-4 1.8L47 22l-1.8-4-4-1.8 4-1.8Z"
            fill="white"
            opacity="0.9"
          />
          <path
            d="M15 14l1.2 2.6 2.6 1.2-2.6 1.2L15 21.6l-1.2-2.6-2.6-1.2 2.6-1.2Z"
            fill="white"
            opacity="0.6"
          />
        </svg>
      );

    /* ── Hair concerns ──────────────────────────────────────── */
    case "hairfall":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="hairfall-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#hairfall-bg)" />
          {/* Falling hair strands */}
          <path d="M21 13c-1 12-1 20-3 30" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
          <path d="M31 11c0 11 0 20-2 32" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <path d="M41 13c2 10 3 18 4 28" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
          {/* Down-arrow tips */}
          <path d="M18 44l3 5 3-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M28 47l3 5 3-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M38 44l3 5 3-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case "thinning":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="thinning-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#thinning-bg)" />
          {/* Strands decreasing in thickness left→right = thinning */}
          <path d="M18 14c-1 11-1 20-2 34" stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.95" />
          <path d="M27 13c0 12 0 21-1 35" stroke="white" strokeWidth="3.2" strokeLinecap="round" opacity="0.75" />
          <path d="M36 14c1 11 1 20 1 33" stroke="white" strokeWidth="1.8" strokeLinecap="round" opacity="0.55" />
          <path d="M45 15c1 10 2 18 2 30" stroke="white" strokeWidth="0.9" strokeLinecap="round" opacity="0.35" />
        </svg>
      );

    case "hairline":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="hairline-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#hairline-bg)" />
          {/* Head silhouette */}
          <ellipse cx="32" cy="35" rx="15" ry="18" fill="white" opacity="0.92" />
          {/* Hair cap */}
          <path d="M17 31c2-14 13-20 15-20s13 6 15 20Z" fill="rgba(180,83,9,0.55)" />
          {/* Receding arc dashed line */}
          <path
            d="M20 26c3-7 8-11 12-11s9 4 12 11"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="3 2.5"
            fill="none"
          />
          {/* Arrow pointing at hairline */}
          <path d="M47 16l5-5M52 16l-5-5" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M49 11v7" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "baldpatch":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="bald-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#bald-bg)" />
          {/* Head silhouette */}
          <ellipse cx="32" cy="34" rx="15" ry="18" fill="white" opacity="0.92" />
          {/* Hair cap */}
          <path d="M17 30c2-14 13-19 15-19s13 5 15 19Z" fill="rgba(190,18,60,0.5)" />
          {/* Bald patch circle */}
          <circle cx="32" cy="27" r="7.5" fill="rgba(255,255,255,0.18)" />
          <circle
            cx="32"
            cy="27"
            r="7.5"
            fill="none"
            stroke="white"
            strokeWidth="2.2"
            strokeDasharray="3.5 2.5"
          />
          {/* Centre dot */}
          <circle cx="32" cy="27" r="2.5" fill="white" opacity="0.8" />
        </svg>
      );

    case "dandruff":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="dandruff-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#dandruff-bg)" />
          {/* Snowflake / crystal — scalp flaking */}
          <path d="M32 12v40M12 32h40" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          <path
            d="M18 18l28 28M46 18 18 46"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Arm tips */}
          <path d="M32 12l-4 5h8ZM32 52l-4-5h8Z" fill="white" opacity="0.8" />
          <path d="M12 32l5-4v8ZM52 32l-5-4v8Z" fill="white" opacity="0.8" />
          {/* Centre jewel */}
          <circle cx="32" cy="32" r="5.5" fill="white" />
          <circle cx="32" cy="32" r="3" fill="#0EA5E9" />
        </svg>
      );

    case "slowgrowth":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="growth-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#growth-bg)" />
          <circle cx="50" cy="14" r="3.5" fill="white" opacity="0.3" />
          {/* Hair strand growing upward */}
          <path d="M32 52V22" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          {/* Arrow head */}
          <path
            d="M21 33l11-13 11 13"
            stroke="white"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          {/* Left leaf */}
          <path
            d="M32 40c-7-2-11-9-7-14 2 5 5 10 7 14Z"
            fill="white"
            opacity="0.85"
          />
          {/* Right leaf */}
          <path
            d="M32 38c7-2 11-9 7-14-2 5-5 10-7 14Z"
            fill="white"
            opacity="0.65"
          />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0" aria-hidden="true">
          <circle cx="32" cy="32" r="31" fill="#E2E8F0" />
          <circle cx="32" cy="32" r="10" fill="#94A3B8" />
        </svg>
      );
  }
}

export default function HairScanExperience() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [cameraState, setCameraState] = useState<
    "idle" | "starting" | "live" | "captured" | "error"
  >("idle");
  const [cameraMessage, setCameraMessage] = useState(
    "Start the camera to capture a clear image of your scalp."
  );
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const activeQuestion = questions[currentStep];
  const progress = (activeQuestion.stepNumber / totalSteps) * 100;
  const allQuestionsAnswered = answers.length === questions.length;

  function stopCamera() {
    if (streamRef.current) {
      for (const track of streamRef.current.getTracks()) {
        track.stop();
      }
      streamRef.current = null;
    }
  }

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  async function startCamera() {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    ) {
      setCameraState("error");
      setCameraMessage("Camera access is not supported in this browser.");
      return;
    }

    stopCamera();
    setCameraState("starting");
    setCameraMessage("Requesting camera access…");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setCapturedPhoto(null);
      setCameraState("live");
      setCameraMessage(
        "Camera is live. Hold steady and keep the scalp well lit."
      );
    } catch {
      setCameraState("error");
      setCameraMessage(
        "Could not open the camera. Please allow camera permission and try again."
      );
    }
  }

  function capturePhoto() {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || video.videoWidth === 0 || video.videoHeight === 0) {
      setCameraState("error");
      setCameraMessage("The camera preview is not ready yet. Please try again.");
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");
    if (!context) {
      setCameraState("error");
      setCameraMessage("Image capture is not available right now.");
      return;
    }

    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const photo = canvas.toDataURL("image/jpeg", 0.92);

    setCapturedPhoto(photo);
    setCameraState("captured");
    setCameraMessage("Photo captured. Retake if you want a sharper image.");
    stopCamera();
  }

  function chooseAnswer(index: number) {
    const nextAnswers = [...answers];
    nextAnswers[currentStep] = index;
    setAnswers(nextAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  }

  function goBack() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">

        {/* ── Question card ─────────────────────────────────────── */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-[linear-gradient(135deg,rgba(255,255,255,0.97),rgba(248,250,255,0.9))] p-6 shadow-[0_32px_80px_rgba(18,38,63,0.13)] backdrop-blur md:p-8">

          {/* Subtle corner glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="relative flex flex-col gap-6">

            {/* Header row */}
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.4em] text-emerald-500">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Question {activeQuestion.stepNumber}
                </p>
                <h1 className="mt-2 max-w-xl text-[1.75rem] font-bold tracking-tight text-slate-900 sm:text-[2.4rem] sm:leading-[1.15]">
                  {activeQuestion.prompt}
                </h1>
                <p className="mt-2 text-base text-slate-500">{activeQuestion.detail}</p>
              </div>

              {/* Step badge */}
              <div className="shrink-0 rounded-full bg-linear-to-br from-slate-900 to-slate-700 px-4 py-1.5 text-sm font-semibold text-white shadow-md">
                {activeQuestion.stepNumber} / {totalSteps}
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-1.5">
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/70">
                <div
                  className="h-full rounded-full bg-linear-to-r from-emerald-400 to-teal-400 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-slate-400">
                Tap a card to select and move to the next question.
              </p>
            </div>

            {/* Option cards grid */}
            <div
              className={`grid gap-3 ${
                activeQuestion.options.length <= 3 ? "md:grid-cols-3" : "md:grid-cols-2"
              }`}
            >
              {activeQuestion.options.map((option, index) => {
                const selected = answers[currentStep] === index;

                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => chooseAnswer(index)}
                    className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 ${
                      selected
                        ? "border-transparent bg-linear-to-br from-[#0d1529] to-[#1a2744] shadow-[0_20px_50px_rgba(15,23,42,0.32),inset_0_1px_0_rgba(255,255,255,0.06)]"
                        : "border-slate-200/80 bg-white shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_36px_rgba(15,23,42,0.1)]"
                    }`}
                  >
                    {/* Selected top accent line */}
                    {selected && (
                      <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400" />
                    )}

                    <div className="flex items-center gap-3.5">
                      <ChoiceArtwork kind={option.artwork} />

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3
                            className={`text-[15px] font-semibold leading-tight ${
                              selected ? "text-white" : "text-slate-900"
                            }`}
                          >
                            {option.label}
                          </h3>
                          <span
                            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest transition-all ${
                              selected
                                ? "bg-linear-to-r from-emerald-400 to-teal-400 text-white shadow-sm"
                                : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                            }`}
                          >
                            {selected ? "✓ Selected" : "Choose"}
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-xs leading-5 ${
                            selected ? "text-slate-300" : "text-slate-500"
                          }`}
                        >
                          {option.helper}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Footer nav */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/70 pt-3">
              <button
                type="button"
                onClick={goBack}
                disabled={currentStep === 0}
                className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Previous
              </button>
              <p className="text-xs text-slate-400">
                {answers.filter((a) => a !== undefined).length} of {questions.length} answered
              </p>
            </div>
          </div>
        </div>

        {/* ── Camera panel ──────────────────────────────────────── */}
        <aside className="relative overflow-hidden rounded-[2rem] border border-slate-200/60 bg-[linear-gradient(160deg,rgba(11,17,32,0.99),rgba(16,24,44,0.96))] p-6 text-white shadow-[0_32px_80px_rgba(15,23,42,0.34)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.2),transparent_35%),radial-gradient(circle_at_bottom_left,rgba(45,212,191,0.14),transparent_30%)]" />

          <div className="relative flex h-full flex-col gap-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-emerald-300/80">
                Image Capture
              </p>
              <h2 className="mt-2 text-xl font-semibold leading-snug tracking-tight">
                Open the camera and capture a clear scalp photo.
              </h2>
            </div>

            {/* Video / photo preview */}
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/80">
              {capturedPhoto ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={capturedPhoto}
                  alt="Captured scalp preview"
                  className="aspect-[4/5] w-full object-cover"
                />
              ) : (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className={`aspect-[4/5] w-full object-cover ${
                    cameraState === "live" || cameraState === "starting" ? "block" : "hidden"
                  }`}
                />
              )}

              {cameraState === "idle" || cameraState === "error" ? (
                <div className="flex aspect-[4/5] items-center justify-center p-6 text-center">
                  <div>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
                      <svg viewBox="0 0 24 24" className="h-8 w-8 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
                        <path d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
                      </svg>
                    </div>
                    <p className="text-sm leading-7 text-slate-300">{cameraMessage}</p>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Status message */}
            <p className="rounded-2xl border border-emerald-400/15 bg-emerald-400/8 px-4 py-3 text-sm leading-6 text-emerald-50/90">
              {cameraMessage}
            </p>

            {/* Camera buttons */}
            <div className="flex flex-wrap gap-3">
              {cameraState !== "live" ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-100"
                >
                  {cameraState === "captured" ? "Open camera again" : "Open camera"}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={capturePhoto}
                  className="rounded-full bg-emerald-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
                >
                  Capture image
                </button>
              )}

              {capturedPhoto ? (
                <button
                  type="button"
                  onClick={startCamera}
                  className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/8"
                >
                  Retake
                </button>
              ) : null}
            </div>

            {/* Progress summary */}
            <div className="grid gap-3 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
              <div className="flex items-center justify-between gap-3">
                <span>Questions completed</span>
                <span className="font-semibold">
                  {answers.filter((a) => a !== undefined).length}/{questions.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Photo status</span>
                <span className="font-semibold">
                  {capturedPhoto ? "✓ Captured" : "Pending"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span>Ready for review</span>
                <span
                  className={`font-semibold ${
                    allQuestionsAnswered && capturedPhoto ? "text-emerald-400" : ""
                  }`}
                >
                  {allQuestionsAnswered && capturedPhoto ? "✓ Yes" : "Not yet"}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </section>
  );
}
