"use client";

interface HeroSectionProps {
  onStart: () => void;
}

const STATS = [
  { value: "50,000+", label: "Patients Treated" },
  { value: "94%", label: "Success Rate" },
  { value: "6 Months", label: "Avg. Recovery" },
];

const TRUST_LOGOS = [
  "Ayurvedic Certified",
  "Dermatologist Backed",
  "ISO 9001:2015",
  "FSSAI Approved",
];

const FAQS = [
  {
    question: "Is the analysis really free?",
    answer:
      "Yes. Users can complete the guided assessment and preview the recommendation flow before deciding whether to book a consultation.",
  },
  {
    question: "Do I need a professional scalp photo?",
    answer:
      "No. A clear phone capture with good light is enough for the guided scan step and the next recommended action.",
  },
  {
    question: "What happens after booking?",
    answer:
      "A specialist connects during the selected time slot, explains the findings, and helps with the most suitable treatment path.",
  },
];

export default function HeroSection({ onStart }: HeroSectionProps) {
  function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-linear-to-br from-slate-900 via-teal-950 to-slate-900 text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] translate-x-1/4 -translate-y-1/2 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] -translate-x-1/4 translate-y-1/2 rounded-full bg-emerald-500/10 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <nav className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal-500">
            <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight">GrowMedico</span>
        </div>

        <div className="hidden items-center gap-6 text-sm text-slate-400 sm:flex">
          <a href="#how" className="transition-colors hover:text-white">
            How it Works
          </a>
          <a href="#faq" className="transition-colors hover:text-white">
            FAQ
          </a>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold transition-colors hover:bg-teal-400"
        >
          Get Free Analysis
        </button>
      </nav>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-500/20 bg-teal-500/10 px-4 py-2 text-sm font-medium text-teal-300 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
            AI-Powered Hair Analysis Trusted by Dermatologists
          </div>

          <h1 className="mb-6 text-4xl font-black leading-[1.1] sm:text-5xl md:text-6xl">
            Stop Hair Loss.{" "}
            <span className="bg-gradient-to-r from-teal-400 to-emerald-300 bg-clip-text text-transparent">
              Regrow Your Confidence.
            </span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
            Get a <strong className="text-white">personalised hair recovery plan</strong> in under 2
            minutes. Our AI scans your condition and recommends a science-backed treatment with no
            guesswork.
          </p>

          <div className="mb-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              type="button"
              onClick={onStart}
              className="group flex items-center gap-3 rounded-2xl bg-gradient-to-r from-teal-500 to-emerald-400 px-8 py-4 text-lg font-bold text-white shadow-2xl shadow-teal-500/30 transition-all duration-200 hover:scale-[1.03] hover:shadow-teal-500/50 active:scale-[0.98]"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              Book Free Appointment
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection("how")}
              className="flex items-center gap-2 text-slate-300 transition-colors hover:text-white"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
                <svg className="ml-0.5 h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <span className="text-sm">See how it works</span>
            </button>
          </div>

          <div className="mx-auto mb-12 grid max-w-xl grid-cols-3 gap-4">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-black text-teal-400 sm:text-3xl">{stat.value}</div>
                <div className="mt-1 text-xs text-slate-400 sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="mb-12 hidden items-center justify-center gap-6 sm:flex">
            {[
              { stage: "Thinning", icon: "Problem", state: "Stage 1", color: "border-red-500/30 bg-red-500/5" },
              { stage: "Analysis", icon: "AI Scan", state: "Stage 2", color: "border-teal-500/30 bg-teal-500/5" },
              { stage: "Regrowth", icon: "Solution", state: "Stage 3", color: "border-emerald-500/30 bg-emerald-500/5" },
            ].map((item, index) => (
              <div key={item.stage} className="flex items-center gap-4">
                <div className={`flex flex-col items-center gap-1.5 rounded-2xl border px-5 py-4 backdrop-blur-sm ${item.color}`}>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-300">
                    {item.state}
                  </span>
                  <span className="text-lg font-semibold text-white">{item.icon}</span>
                  <span className="text-sm text-slate-300">{item.stage}</span>
                </div>
                {index < 2 ? (
                  <svg className="h-5 w-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                ) : null}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {TRUST_LOGOS.map((logo) => (
              <div
                key={logo}
                className="rounded-lg border border-slate-700 bg-white/5 px-3 py-1.5 text-xs text-slate-400 backdrop-blur-sm"
              >
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>

      <section id="how" className="relative z-10 border-t border-white/10 bg-white/5 px-4 py-16 backdrop-blur-sm">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-10 text-center text-2xl font-bold">How It Works</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Answer 7 Questions",
                desc: "Tell us about your hair concern, age, and lifestyle. It only takes about 2 minutes.",
              },
              {
                step: "02",
                title: "AI Scalp Analysis",
                desc: "The guided flow reviews your answers and simulated scan details to flag likely thinning zones.",
              },
              {
                step: "03",
                title: "Get Your Plan",
                desc: "Receive a personalised treatment roadmap with next steps and booking options.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-white/10 bg-white/5 p-5 transition-colors hover:bg-white/10"
              >
                <div className="absolute right-4 top-3 text-4xl font-black leading-none text-teal-500/20">
                  {item.step}
                </div>
                <h3 className="mb-2 mt-8 font-bold text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 rounded-2xl bg-teal-500 px-8 py-4 font-bold text-white transition-all hover:scale-[1.02] hover:bg-teal-400"
            >
              Start My Analysis Now
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <section id="faq" className="relative z-10 border-t border-white/10 bg-slate-950/60 px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.28em] text-teal-300">FAQ</span>
            <h2 className="mt-3 text-3xl font-bold text-white">Common Questions Before You Start</h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-300">
              Every visible call to action now points somewhere real, so users can explore and move
              forward without dead ends.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {FAQS.map((item) => (
              <article
                key={item.question}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
              >
                <h3 className="text-lg font-semibold text-white">{item.question}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{item.answer}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-slate-950 transition hover:bg-teal-50"
            >
              Start Free Hair Analysis
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
