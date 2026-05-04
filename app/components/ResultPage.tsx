"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { Answers } from "@/app/hooks/useQuestionnaire";
import { HAIR_STAGES } from "@/app/utils/questionnaireData";
import { analyzeAnswers } from "@/app/utils/hairAnalysis";
import CTASection from "./CTASection";

interface ResultPageProps {
  answers: Answers;
  capturedImage?: string | null;
  onRestart: () => void;
}

const SEVERITY_CONFIG = {
  mild: {
    color: "text-emerald-600",
    border: "border-emerald-200",
    badge: "bg-emerald-100 text-emerald-700",
    bar: "bg-linear-to-r from-emerald-400 to-teal-400",
    label: "Early Stage",
    headerGrad: "from-emerald-900 via-teal-900 to-slate-900",
    scoreColor: "text-emerald-500",
  },
  moderate: {
    color: "text-amber-600",
    border: "border-amber-200",
    badge: "bg-amber-100 text-amber-700",
    bar: "bg-linear-to-r from-amber-400 to-orange-400",
    label: "Moderate Stage",
    headerGrad: "from-slate-900 via-teal-900 to-slate-900",
    scoreColor: "text-amber-500",
  },
  severe: {
    color: "text-red-600",
    border: "border-red-200",
    badge: "bg-red-100 text-red-700",
    bar: "bg-linear-to-r from-red-500 to-rose-500",
    label: "Advanced Stage",
    headerGrad: "from-slate-900 via-rose-900 to-slate-900",
    scoreColor: "text-red-500",
  },
};

const SEVERITY_SCORE = { mild: 35, moderate: 62, severe: 85 };

const TIME_SLOTS = ["Morning (9am – 12pm)", "Afternoon (12pm – 4pm)", "Evening (4pm – 7pm)"];

/* ── Booking modal ──────────────────────────────────────────── */
function BookingModal({
  prefillName,
  prefillPhone,
  onClose,
}: {
  prefillName?: string;
  prefillPhone?: string;
  onClose: () => void;
}) {
  const [name, setName] = useState(prefillName ?? "");
  const [phone, setPhone] = useState(prefillPhone ?? "");
  const [slot, setSlot] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; slot?: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function validate() {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, "")))
      e.phone = "Enter a valid 10-digit mobile number.";
    if (!slot) e.slot = "Please choose a preferred time.";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setLoading(true);
    /* POST lead to backend here */
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 800);
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/70 px-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-[0_32px_80px_rgba(15,23,42,0.28)]">
        <div className="h-1.5 w-full bg-linear-to-r from-teal-400 via-emerald-400 to-cyan-400" />

        <button
          onClick={onClose}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="px-6 pb-7 pt-5">
          {submitted ? (
            /* Success state */
            <div className="py-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                <svg className="h-8 w-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Booking Confirmed!</h3>
              <p className="mt-2 text-sm text-slate-500">
                Our specialist will call <span className="font-semibold text-slate-800">+91 {phone}</span> during your chosen slot.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Preferred time: <span className="font-medium text-slate-600">{slot}</span>
              </p>
              <button
                onClick={onClose}
                className="mt-6 w-full rounded-xl bg-linear-to-r from-teal-500 to-emerald-500 py-3 text-sm font-bold text-white transition hover:opacity-90"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-teal-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  Free Consultation
                </span>
                <h3 className="mt-3 text-xl font-bold text-slate-900">Book your free 20-min call</h3>
                <p className="mt-1.5 text-sm text-slate-500">
                  A hair specialist will call you at your preferred time — no fees, no obligation.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Name */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })); }}
                    placeholder="e.g. Rahul Sharma"
                    className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 transition focus:ring-2 focus:ring-teal-400/30 ${errors.name ? "border-red-400" : "border-slate-200 focus:border-teal-400"}`}
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Mobile Number</label>
                  <div className={`flex overflow-hidden rounded-xl border transition focus-within:ring-2 focus-within:ring-teal-400/30 ${errors.phone ? "border-red-400" : "border-slate-200 focus-within:border-teal-400"}`}>
                    <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-500">+91</span>
                    <input
                      type="tel"
                      inputMode="numeric"
                      value={phone}
                      onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: undefined })); }}
                      placeholder="10-digit number"
                      maxLength={10}
                      className="flex-1 bg-white px-3 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                </div>

                {/* Time slot */}
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">Preferred Call Time</label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {TIME_SLOTS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => { setSlot(s); setErrors((p) => ({ ...p, slot: undefined })); }}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition ${
                          slot === s
                            ? "border-teal-400 bg-teal-50 text-teal-700"
                            : "border-slate-200 bg-white text-slate-600 hover:border-teal-300"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  {errors.slot && <p className="mt-1 text-xs text-red-500">{errors.slot}</p>}
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="mt-2 w-full rounded-xl bg-linear-to-r from-teal-500 to-emerald-500 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:opacity-90 disabled:opacity-70"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                      Booking…
                    </span>
                  ) : "Confirm Free Consultation →"}
                </button>

                <p className="text-center text-[11px] text-slate-400">🔒 Your details are never shared.</p>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Lead-capture modal (plan unlock) ──────────────────────── */
function LeadModal({
  prefillName,
  prefillPhone,
  onSubmit,
  onClose,
}: {
  prefillName?: string;
  prefillPhone?: string;
  onSubmit: () => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(prefillName ?? "");
  const [phone, setPhone] = useState(prefillPhone ?? "");
  const [area, setArea] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; area?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Please enter your name.";
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, "")))
      e.phone = "Enter a valid 10-digit mobile number.";
    if (!area.trim()) e.area = "Please enter your city or area.";
    return e;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitting(true);
    setTimeout(() => { onSubmit(); }, 600);
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/70 px-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-[0_32px_80px_rgba(15,23,42,0.28)]">
        <div className="h-1.5 w-full bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400" />

        <button onClick={onClose} className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="px-6 pb-7 pt-5">
          <div className="mb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Unlock Full Plan
            </span>
            <h3 className="mt-3 text-xl font-bold text-slate-900">Get your personalised treatment plan</h3>
            <p className="mt-1.5 text-sm text-slate-500">Enter your details to reveal all three phases of your recovery plan.</p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Full Name</label>
              <input type="text" value={name} onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: undefined })); }} placeholder="e.g. Rahul Sharma"
                className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 transition focus:ring-2 focus:ring-teal-400/30 ${errors.name ? "border-red-400" : "border-slate-200 focus:border-teal-400"}`} />
              {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">Mobile Number</label>
              <div className={`flex overflow-hidden rounded-xl border transition focus-within:ring-2 focus-within:ring-teal-400/30 ${errors.phone ? "border-red-400" : "border-slate-200 focus-within:border-teal-400"}`}>
                <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-500">+91</span>
                <input type="tel" inputMode="numeric" value={phone} onChange={(e) => { setPhone(e.target.value); setErrors((p) => ({ ...p, phone: undefined })); }} placeholder="10-digit number" maxLength={10}
                  className="flex-1 bg-white px-3 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400" />
              </div>
              {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-700">City / Area</label>
              <input type="text" value={area} onChange={(e) => { setArea(e.target.value); setErrors((p) => ({ ...p, area: undefined })); }} placeholder="e.g. Mumbai, Delhi, Bangalore"
                className={`w-full rounded-xl border px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 transition focus:ring-2 focus:ring-teal-400/30 ${errors.area ? "border-red-400" : "border-slate-200 focus:border-teal-400"}`} />
              {errors.area && <p className="mt-1 text-xs text-red-500">{errors.area}</p>}
            </div>

            <button type="submit" disabled={submitting} className="mt-2 w-full rounded-xl bg-linear-to-r from-teal-500 to-emerald-500 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:opacity-90 disabled:opacity-70">
              {submitting ? (
                <span className="flex items-center justify-center gap-2">
                  <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Unlocking…
                </span>
              ) : "Reveal Full Treatment Plan →"}
            </button>
            <p className="text-center text-[11px] text-slate-400">🔒 Your details are safe and never shared.</p>
          </form>
        </div>
      </div>
    </div>
  );
}

/* ── Result page ────────────────────────────────────────────── */
export default function ResultPage({
  answers,
  capturedImage,
  onRestart,
}: ResultPageProps) {
  const [showPlan, setShowPlan] = useState(false);
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const diagnosis = useMemo(() => analyzeAnswers(answers), [answers]);
  const config = SEVERITY_CONFIG[diagnosis.severity];
  const score = SEVERITY_SCORE[diagnosis.severity];
  const firstName = answers.name?.split(" ")[0] || "You";
  const selectedStage = HAIR_STAGES.find((s) => s.id === answers.stage) ?? HAIR_STAGES[2];

  function handleSeePlan() {
    if (showPlan) { setShowPlan(false); } else { setLeadModalOpen(true); }
  }

  return (
    <div className="min-h-screen bg-[#f6f8fb]">

      {leadModalOpen && (
        <LeadModal
          prefillName={answers.name}
          prefillPhone={answers.phone}
          onSubmit={() => { setLeadModalOpen(false); setShowPlan(true); }}
          onClose={() => setLeadModalOpen(false)}
        />
      )}

      {bookingModalOpen && (
        <BookingModal
          prefillName={answers.name}
          prefillPhone={answers.phone}
          onClose={() => setBookingModalOpen(false)}
        />
      )}

      {/* ── Hero header ─────────────────────────────────────────── */}
      <div className={`bg-linear-to-br ${config.headerGrad} px-4 pb-16 pt-10 text-white`}>
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur">
            <svg className="h-3.5 w-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            AI Hair Analysis Complete
          </div>
          <h1 className="text-3xl font-bold sm:text-4xl">{firstName}&apos;s Hair Report</h1>
          <p className="mt-2 text-sm text-slate-300">Personalised diagnosis based on your answers</p>
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 pb-10 -mt-8">

        {/* Score card */}
        <div className={`mb-5 rounded-3xl border bg-white p-6 shadow-[0_16px_48px_rgba(15,23,42,0.1)] ${config.border}`}>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${config.badge}`}>{config.label}</span>
              <h2 className={`mt-3 text-xl font-bold leading-snug ${config.color}`}>{diagnosis.title}</h2>
            </div>
            <div className="shrink-0 text-right">
              <div className={`text-5xl font-black leading-none ${config.scoreColor}`}>{score}</div>
              <div className="text-xs text-slate-400">/ 100</div>
              <div className="mt-0.5 text-[11px] text-slate-500">Hair Loss Score</div>
            </div>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div className={`h-full rounded-full ${config.bar} transition-all duration-1000`} style={{ width: `${score}%` }} />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{diagnosis.summary}</p>
        </div>

        {/* Stage snapshot */}
        <div className="mb-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0 flex-1">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-slate-400">
                Selected Stage
              </p>
              <div className="flex items-center gap-4">
              <div className="shrink-0 overflow-hidden rounded-2xl border border-slate-200">
                <Image
                  src={`/stages/${selectedStage.id}.jpeg`}
                  alt={`${selectedStage.label} hair stage`}
                  width={200}
                  height={150}
                  className="h-24 w-24 object-cover"
                />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">{selectedStage.label}</h3>
                <p className="mt-0.5 text-sm font-semibold" style={{ color: selectedStage.color }}>
                  {selectedStage.severity}
                </p>
                <p className="mt-1 text-sm text-slate-500">{selectedStage.description}</p>
              </div>
            </div>
            </div>

            {capturedImage ? (
              <div className="w-full md:max-w-[220px]">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-slate-400">
                  Captured Image
                </p>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={capturedImage}
                    alt="Captured hair scan preview"
                    className="h-32 w-full object-cover md:h-36"
                  />
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Metrics */}
        <div className="mb-5 grid grid-cols-3 gap-3">
          {[
            { label: "Affected Area", value: diagnosis.detectedArea, icon: "📍" },
            { label: "Est. Recovery", value: diagnosis.recoveryTime, icon: "🕐" },
            { label: "Success Rate", value: `${diagnosis.successRate}%`, icon: "📈" },
          ].map((metric) => (
            <div key={metric.label} className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
              <div className="mb-2 text-2xl">{metric.icon}</div>
              <div className="text-sm font-bold capitalize text-slate-800">{metric.value}</div>
              <div className="mt-0.5 text-[10px] text-slate-400">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Root causes */}
        <div className="mb-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="mb-4 flex items-center gap-2.5 text-base font-bold text-slate-800">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-red-50 text-sm">🔍</span>
            Identified Root Causes
          </h3>
          <div className="space-y-3">
            {diagnosis.causes.map((cause, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-100">
                  <span className="h-2 w-2 rounded-full bg-red-400" />
                </span>
                <p className="text-sm text-slate-600">{cause}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Treatment plan */}
        <div className="mb-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2.5 text-base font-bold text-slate-800">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-50 text-sm">💊</span>
              Your Treatment Plan
            </h3>
            <button onClick={handleSeePlan} className="rounded-full bg-linear-to-r from-teal-500 to-emerald-500 px-4 py-1.5 text-xs font-bold text-white shadow-sm transition hover:opacity-90">
              {showPlan ? "Hide plan" : "See full plan"}
            </button>
          </div>

          <div className="space-y-5">
            {diagnosis.treatmentPlan.map((phase, i) => (
              <div key={i} className={`transition-all duration-300 ${!showPlan && i > 0 ? "pointer-events-none select-none opacity-35 blur-[1.5px]" : ""}`}>
                <div className="mb-2 flex items-center gap-2">
                  <span className="text-xl">{phase.icon}</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{phase.phase}</p>
                    <p className="text-xs text-teal-600">{phase.duration}</p>
                  </div>
                </div>
                <div className="ml-9 space-y-1.5">
                  {phase.items.map((item, j) => (
                    <div key={j} className="flex items-start gap-2 text-xs text-slate-600">
                      <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </div>
                  ))}
                </div>
                {!showPlan && i === 0 && (
                  <button onClick={() => setLeadModalOpen(true)} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-teal-300 bg-teal-50/60 py-2.5 text-xs font-semibold text-teal-600 transition hover:bg-teal-50">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Unlock Phase 2 &amp; 3 — Enter your details
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA card */}
        <div className="mb-5 overflow-hidden rounded-3xl bg-linear-to-br from-teal-600 to-emerald-600 p-6 text-center text-white shadow-[0_16px_48px_rgba(13,148,136,0.35)]">
          <h3 className="text-xl font-bold">Ready to Start Your Recovery?</h3>
          <p className="mt-2 text-sm text-teal-100">
            Book a free 20-minute consultation with our hair specialist and get your prescription plus starter kit.
          </p>
          <button
            onClick={() => setBookingModalOpen(true)}
            className="mt-5 w-full rounded-2xl bg-white py-4 text-base font-bold text-teal-700 shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-teal-50 active:scale-[0.98]"
          >
            Book Free Consultation
          </button>
          <p className="mt-3 text-xs text-teal-200">Free consultation · No obligation · Same-day slots available</p>
        </div>

        <div className="text-center">
          <button onClick={onRestart} className="text-sm text-slate-400 underline transition-colors hover:text-slate-600">
            Retake Analysis
          </button>
        </div>
      </div>

      {/* CTASection — restarts the quiz */}
      <CTASection onStart={onRestart} />
    </div>
  );
}
