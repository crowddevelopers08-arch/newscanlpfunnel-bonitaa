"use client";

import { useState } from "react";

const TESTIMONIALS = [
  {
    name: "Rahul Sharma",
    age: 32,
    location: "Mumbai",
    concern: "Receding Hairline",
    result: "80% regrowth in 5 months",
    rating: 5,
    avatar: "RS",
    avatarBg: "bg-blue-500",
    quote:
      "I was losing hope when my hairline started receding at 30. After Grow Medico's personalised plan, I can see actual regrowth at my temples. My confidence is back!",
    beforeAfter: { before: "Stage IV", after: "Stage II" },
  },
  {
    name: "Priya Mehta",
    age: 28,
    location: "Delhi",
    concern: "Postpartum Hair Loss",
    result: "Full volume restored in 4 months",
    rating: 5,
    avatar: "PM",
    avatarBg: "bg-rose-500",
    quote:
      "After my pregnancy I lost almost 40% of my hair. The AI-based analysis pinpointed my exact deficiencies. The results were visible from month two itself!",
    beforeAfter: { before: "Severe thinning", after: "Full density" },
  },
  {
    name: "Aakash Patel",
    age: 45,
    location: "Bengaluru",
    concern: "Crown Baldness",
    result: "60% density improvement",
    rating: 5,
    avatar: "AP",
    avatarBg: "bg-amber-500",
    quote:
      "At 45 I thought baldness was inevitable. The 6-month intensive program gave me visible baby hair growth on my crown. Absolutely worth every rupee.",
    beforeAfter: { before: "Stage VI", after: "Stage IV" },
  },
  {
    name: "Sneha Gupta",
    age: 35,
    location: "Pune",
    concern: "Stress-induced Hair Fall",
    result: "90% reduction in fall",
    rating: 5,
    avatar: "SG",
    avatarBg: "bg-purple-500",
    quote:
      "Work stress was literally pulling my hair out — 200+ strands a day. Within 6 weeks of starting the plan, the fall reduced dramatically. I wish I'd found this sooner.",
    beforeAfter: { before: "200+ strands/day", after: "< 20 strands/day" },
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const current = TESTIMONIALS[active];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-teal-600 text-sm font-semibold uppercase tracking-wider">Real Stories</span>
          <h2 className="text-3xl font-bold text-slate-800 mt-2">
            Thousands Transformed.<br />
            <span className="text-teal-600">Yours Could Be Next.</span>
          </h2>
          <p className="text-slate-500 mt-3 max-w-md mx-auto">
            Over 50,000 people have regained their hair confidence with our personalised treatment plans.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          {[
            { stat: "50,000+", label: "Patients Treated" },
            { stat: "94%", label: "Success Rate" },
            { stat: "4.9 ★", label: "Average Rating" },
          ].map((s) => (
            <div key={s.label} className="text-center bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <div className="text-2xl font-bold text-teal-600">{s.stat}</div>
              <div className="text-xs text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Main testimonial card */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 sm:p-8 mb-6 transition-all duration-300">
          <div className="flex flex-col sm:flex-row gap-6">
            {/* Avatar & info */}
            <div className="flex sm:flex-col items-center sm:items-center gap-4 sm:gap-3 sm:w-36 flex-shrink-0">
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full ${current.avatarBg} flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}
              >
                {current.avatar}
              </div>
              <div className="sm:text-center">
                <div className="font-bold text-slate-800">{current.name}</div>
                <div className="text-xs text-slate-500">
                  Age {current.age} · {current.location}
                </div>
                <div className="mt-1.5">
                  <StarRating rating={current.rating} />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs bg-red-50 text-red-600 px-2.5 py-1 rounded-full font-medium">
                  Concern: {current.concern}
                </span>
                <span className="text-xs bg-teal-50 text-teal-600 px-2.5 py-1 rounded-full font-medium">
                  ✓ {current.result}
                </span>
              </div>

              <blockquote className="text-slate-600 text-base leading-relaxed italic mb-5">
                &ldquo;{current.quote}&rdquo;
              </blockquote>

              {/* Before/After pill */}
              <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3">
                <div className="text-center flex-1">
                  <div className="text-xs text-slate-400 mb-1">Before</div>
                  <div className="text-sm font-semibold text-red-500">{current.beforeAfter.before}</div>
                </div>
                <div className="text-slate-300">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <div className="text-center flex-1">
                  <div className="text-xs text-slate-400 mb-1">After</div>
                  <div className="text-sm font-semibold text-teal-600">{current.beforeAfter.after}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel dots */}
        <div className="flex justify-center gap-3">
          {TESTIMONIALS.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 transition-all duration-200 ${
                i === active
                  ? "opacity-100"
                  : "opacity-50 hover:opacity-75"
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full ${t.avatarBg} flex items-center justify-center text-white text-xs font-bold transition-all ${
                  i === active ? "scale-125 ring-2 ring-offset-2 ring-teal-400" : ""
                }`}
              >
                {t.avatar}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
