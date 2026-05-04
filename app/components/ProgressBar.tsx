"use client";

interface ProgressBarProps {
  current: number;
  total: number;
  onBack: () => void;
}

export default function ProgressBar({ current, total, onBack }: ProgressBarProps) {
  const progress = (current / total) * 100;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-4 sm:px-6">
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-slate-800"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        <span className="rounded-full bg-linear-to-br from-slate-900 to-slate-700 px-3.5 py-1 text-xs font-semibold text-white shadow-sm">
          {current} / {total}
        </span>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/80">
        <div
          className="h-full rounded-full bg-linear-to-r from-emerald-400 to-teal-400 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
