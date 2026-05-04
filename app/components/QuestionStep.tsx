"use client";

import { useEffect, useRef, useState } from "react";
import type { Question } from "@/app/utils/questionnaireData";
import HairStageSelector from "./HairStageSelector";

interface QuestionStepProps {
  question: Question;
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  error: string | null;
  userName?: string;
}

function ChoiceArtwork({ kind }: { kind: string }) {
  switch (kind) {

    /* ── Age group ───────────────────────────────────────────── */
    case "youth":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <radialGradient id="qs-youth-bg" cx="40%" cy="25%" r="75%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#F97316" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-youth-bg)" />
          <circle cx="50" cy="14" r="4" fill="white" opacity="0.3" />
          <path d="M39 9 21 33h14L27 55 47 29H33Z" fill="white" opacity="0.95" />
        </svg>
      );

    case "prime":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-prime-bg" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-prime-bg)" />
          <circle cx="50" cy="14" r="3.5" fill="white" opacity="0.3" />
          <path d="M32 48V20M21 31l11-11 11 11" stroke="white" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="20" y="46" width="24" height="4" rx="2" fill="white" opacity="0.6" />
        </svg>
      );

    case "midage":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-midage-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#7C3AED" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-midage-bg)" />
          <circle cx="52" cy="12" r="3.5" fill="white" opacity="0.3" />
          <path d="M32 12 18 30 32 52 46 30Z" fill="white" opacity="0.93" />
          <path d="M18 30h28M32 12l-7 18M32 12l7 18M18 30l14 22M46 30l-14 22" stroke="rgba(124,58,237,0.3)" strokeWidth="1" fill="none" />
        </svg>
      );

    case "mature":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-mature-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-mature-bg)" />
          <path d="M13 43V24l9 10 10-18 10 18 9-10v19H13Z" fill="white" opacity="0.93" />
          <rect x="13" y="43" width="38" height="5" rx="2.5" fill="white" />
          <circle cx="13" cy="24" r="3" fill="white" />
          <circle cx="32" cy="14" r="3" fill="white" />
          <circle cx="51" cy="24" r="3" fill="white" />
        </svg>
      );

    case "senior":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-senior-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-senior-bg)" />
          <circle cx="50" cy="12" r="3.5" fill="white" opacity="0.25" />
          <path d="M10 32c0-7 5-12 11-12s11 5 11 12S27 44 21 44 10 39 10 32Z" fill="none" stroke="white" strokeWidth="3.5" />
          <path d="M32 32c0-7 5-12 11-12s11 5 11 12-5 12-11 12-11-5-11-12Z" fill="none" stroke="white" strokeWidth="3.5" />
          <circle cx="32" cy="32" r="2.5" fill="white" />
        </svg>
      );

    /* ── Gender ──────────────────────────────────────────────── */
    case "male":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-male-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-male-bg)" />
          <circle cx="48" cy="14" r="3.5" fill="white" opacity="0.3" />
          <circle cx="32" cy="20" r="9" fill="white" opacity="0.93" />
          <path d="M18 50c0-9 6-14 14-14s14 5 14 14" fill="white" opacity="0.93" />
          <path d="M23 17c1-5 5-8 9-8s8 3 9 8" fill="rgba(29,78,216,0.5)" />
        </svg>
      );

    case "female":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-female-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#F9A8D4" />
              <stop offset="100%" stopColor="#9D174D" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-female-bg)" />
          <circle cx="50" cy="12" r="3.5" fill="white" opacity="0.3" />
          <circle cx="32" cy="20" r="9" fill="white" opacity="0.93" />
          <path d="M23 19c-2-6 2-12 9-12s11 6 9 12c3 1 4 4 3 7-5-1-8-3-10-6-2 3-6 5-10 6-1-3 0-6-1-7Z" fill="rgba(157,23,77,0.5)" />
          <path d="M20 50c0-8 5-13 12-13s12 5 12 13" fill="white" opacity="0.93" />
        </svg>
      );

    case "neutral":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-neutral-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#5EEAD4" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-neutral-bg)" />
          <circle cx="32" cy="20" r="9" fill="white" opacity="0.93" />
          <path d="M18 50c0-9 6-14 14-14s14 5 14 14" fill="white" opacity="0.93" />
          <path d="M47 10l1.8 4 4 1.8-4 1.8L47 22l-1.8-4-4-1.8 4-1.8Z" fill="white" opacity="0.9" />
          <path d="M15 14l1.2 2.6 2.6 1.2-2.6 1.2L15 21l-1.2-2.6-2.6-1.2 2.6-1.2Z" fill="white" opacity="0.6" />
        </svg>
      );

    /* ── Hair concerns ───────────────────────────────────────── */
    case "hairfall":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-hairfall-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-hairfall-bg)" />
          <path d="M21 13c-1 12-1 20-3 30" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
          <path d="M31 11c0 11 0 20-2 32" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <path d="M41 13c2 10 3 18 4 28" stroke="white" strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
          <path d="M18 44l3 5 3-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M28 47l3 5 3-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M38 44l3 5 3-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case "thinning":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-thinning-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-thinning-bg)" />
          <path d="M18 14c-1 11-1 20-2 34" stroke="white" strokeWidth="5" strokeLinecap="round" opacity="0.95" />
          <path d="M27 13c0 12 0 21-1 35" stroke="white" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
          <path d="M36 14c1 11 1 20 1 33" stroke="white" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
          <path d="M45 15c1 10 2 18 2 30" stroke="white" strokeWidth="0.8" strokeLinecap="round" opacity="0.35" />
        </svg>
      );

    case "hairline":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-hairline-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-hairline-bg)" />
          <ellipse cx="32" cy="35" rx="15" ry="18" fill="white" opacity="0.92" />
          <path d="M17 31c2-14 13-20 15-20s13 6 15 20Z" fill="rgba(180,83,9,0.5)" />
          <path d="M20 26c3-7 8-11 12-11s9 4 12 11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="3 2.5" fill="none" />
          <path d="M49 11v7M46 14h6" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case "baldpatch":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-bald-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="100%" stopColor="#BE123C" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-bald-bg)" />
          <ellipse cx="32" cy="34" rx="15" ry="18" fill="white" opacity="0.92" />
          <path d="M17 30c2-14 13-19 15-19s13 5 15 19Z" fill="rgba(190,18,60,0.45)" />
          <circle cx="32" cy="27" r="7.5" fill="rgba(255,255,255,0.18)" />
          <circle cx="32" cy="27" r="7.5" fill="none" stroke="white" strokeWidth="2.2" strokeDasharray="3.5 2.5" />
          <circle cx="32" cy="27" r="2.5" fill="white" opacity="0.8" />
        </svg>
      );

    case "dandruff":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-dandruff-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-dandruff-bg)" />
          <path d="M32 12v40M12 32h40" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M18 18l28 28M46 18 18 46" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <path d="M32 12l-4 5h8ZM32 52l-4-5h8Z" fill="white" opacity="0.8" />
          <path d="M12 32l5-4v8ZM52 32l-5-4v8Z" fill="white" opacity="0.8" />
          <circle cx="32" cy="32" r="5.5" fill="white" />
          <circle cx="32" cy="32" r="3" fill="#0EA5E9" />
        </svg>
      );

    case "slowgrowth":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-growth-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-growth-bg)" />
          <circle cx="50" cy="14" r="3.5" fill="white" opacity="0.3" />
          <path d="M32 52V22" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M21 33l11-13 11 13" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M32 40c-7-2-11-9-7-14 2 5 5 10 7 14Z" fill="white" opacity="0.85" />
          <path d="M32 38c7-2 11-9 7-14-2 5-5 10-7 14Z" fill="white" opacity="0.65" />
        </svg>
      );

    /* ── Lifestyle ───────────────────────────────────────────── */
    case "stress":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-stress-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="100%" stopColor="#DC2626" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-stress-bg)" />
          {/* Jagged EKG-style stress line */}
          <path d="M8 32h10l5-14 8 28 6-20 5 12h14" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    case "diet":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-diet-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-diet-bg)" />
          {/* Plate */}
          <circle cx="32" cy="32" r="14" fill="none" stroke="white" strokeWidth="3" opacity="0.9" />
          {/* Fork left */}
          <path d="M18 16v8M16 16v5M20 16v5M18 21v11" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
          {/* X — poor diet */}
          <path d="M26 26l12 12M38 26 26 38" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case "sleep":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-sleep-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#312E81" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-sleep-bg)" />
          {/* Crescent moon */}
          <path d="M38 14c-10 2-17 11-15 22s12 18 22 17c-5 4-12 5-19 2C16 50 11 39 15 28c3-9 12-16 23-14Z" fill="white" opacity="0.93" />
          {/* Z's */}
          <path d="M42 18h8l-8 7h8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.8" />
          <path d="M46 10h5l-5 4h5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6" />
        </svg>
      );

    case "sedentary":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-sedentary-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#475569" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-sedentary-bg)" />
          {/* Sitting figure */}
          <circle cx="32" cy="16" r="7" fill="white" opacity="0.92" />
          {/* Body seated */}
          <path d="M22 26h20v8H22Z" rx="3" fill="white" opacity="0.85" />
          {/* Legs dangling */}
          <path d="M26 34v12M38 34v12" stroke="white" strokeWidth="4" strokeLinecap="round" />
          {/* Couch base */}
          <rect x="10" y="44" width="44" height="6" rx="3" fill="white" opacity="0.7" />
        </svg>
      );

    case "healthy":
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <defs>
            <linearGradient id="qs-healthy-bg" x1="10%" y1="0%" x2="90%" y2="100%">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="31" fill="url(#qs-healthy-bg)" />
          {/* Leaf */}
          <path d="M32 52c0-16-12-28-20-30 2 14 8 24 20 30Z" fill="white" opacity="0.9" />
          <path d="M32 52c0-16 12-28 20-30-2 14-8 24-20 30Z" fill="white" opacity="0.7" />
          <path d="M32 52V26" stroke="rgba(21,128,61,0.5)" strokeWidth="2" strokeLinecap="round" />
          {/* Checkmark */}
          <path d="M18 30l8 9 20-18" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 64 64" className="h-12 w-12 shrink-0" aria-hidden="true">
          <circle cx="32" cy="32" r="31" fill="#E2E8F0" />
          <circle cx="32" cy="32" r="10" fill="#94A3B8" />
        </svg>
      );
  }
}

export default function QuestionStep({
  question,
  value,
  onChange,
  onNext,
  error,
  userName,
}: QuestionStepProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (
      question.type === "text" ||
      question.type === "tel" ||
      question.type === "number"
    ) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [question.id, question.type]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") onNext();
  };

  if (question.type === "stage") {
    return (
      <div className="w-full">
        <HairStageSelector selected={value} onSelect={onChange} />
        {error ? <p className="mt-3 text-sm text-red-500">{error}</p> : null}
      </div>
    );
  }

  if (question.type === "single" || question.type === "lifestyle") {
    return (
      <div className="w-full">
        <div
          className={`grid gap-3 ${
            question.options && question.options.length <= 3
              ? "grid-cols-1 sm:grid-cols-3"
              : "grid-cols-1 sm:grid-cols-2"
          }`}
        >
          {question.options?.map((option) => {
            const isSelected = value === option.id;

            return (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  onChange(option.id);
                  setTimeout(onNext, 180);
                }}
                className={`group relative overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isSelected
                    ? "border-transparent bg-linear-to-br from-[#0d1529] to-[#1a2744] shadow-[0_16px_40px_rgba(15,23,42,0.28),inset_0_1px_0_rgba(255,255,255,0.06)]"
                    : "border-slate-200/80 bg-white shadow-sm hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_12px_28px_rgba(15,23,42,0.1)]"
                }`}
              >
                {/* Top accent glow on selected */}
                {isSelected && (
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400" />
                )}

                <div className="flex items-center gap-3.5">
                  <ChoiceArtwork kind={option.artwork || ""} />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span
                        className={`text-[15px] font-semibold leading-tight ${
                          isSelected ? "text-white" : "text-slate-900"
                        }`}
                      >
                        {option.label}
                      </span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest transition-all ${
                          isSelected
                            ? "bg-linear-to-r from-emerald-400 to-teal-400 text-white"
                            : "bg-slate-100 text-slate-400 group-hover:bg-slate-200"
                        }`}
                      >
                        {isSelected ? "✓ Selected" : "Choose"}
                      </span>
                    </div>
                    {option.description ? (
                      <p
                        className={`mt-1 text-xs leading-5 ${
                          isSelected ? "text-slate-300" : "text-slate-500"
                        }`}
                      >
                        {option.description}
                      </p>
                    ) : null}
                    {question.id === "lifestyle" && userName ? (
                      <p className={`mt-1 text-xs ${isSelected ? "text-emerald-300" : "text-slate-400"}`}>
                        Suggested for {userName}
                      </p>
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
        {error ? <p className="mt-3 text-sm text-red-500">{error}</p> : null}
      </div>
    );
  }

  return (
    <div className="w-full">
      <div
        className={`overflow-hidden rounded-2xl border bg-white transition ${
          focused
            ? "border-slate-900 shadow-[0_0_0_3px_rgba(15,23,42,0.06)]"
            : error
              ? "border-red-400"
              : "border-slate-200"
        }`}
      >
        <input
          ref={inputRef}
          type={question.type === "tel" ? "tel" : "text"}
          inputMode={question.type === "tel" ? "numeric" : "text"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={question.placeholder}
          maxLength={question.type === "tel" ? 10 : 60}
          className="w-full bg-transparent px-4 py-4 text-base text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>

      {error ? <p className="mt-3 text-sm text-red-500">{error}</p> : null}

      <p className="mt-3 text-xs text-slate-400">Press Enter to continue</p>
    </div>
  );
}
