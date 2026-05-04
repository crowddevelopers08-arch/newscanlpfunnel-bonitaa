"use client";

import Image from "next/image";
import { HAIR_STAGES } from "@/app/utils/questionnaireData";

interface HairStageSelectorProps {
  selected: string;
  onSelect: (id: string) => void;
}

export default function HairStageSelector({
  selected,
  onSelect,
}: HairStageSelectorProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {HAIR_STAGES.map((stage) => {
        const isSelected = selected === stage.id;

        return (
          <button
            key={stage.id}
            type="button"
            onClick={() => onSelect(stage.id)}
            className={`group relative w-full overflow-hidden rounded-[1.6rem] border p-3 text-center transition-all duration-200 sm:w-[calc(33.333%-11px)] ${
              isSelected
                ? "border-transparent bg-linear-to-br from-[#0d1529] to-[#1a2744] shadow-[0_20px_44px_rgba(15,23,42,0.3),inset_0_1px_0_rgba(255,255,255,0.06)]"
                : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_32px_rgba(15,23,42,0.1)]"
            }`}
          >
            {/* Top accent line when selected */}
            {isSelected && (
              <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] rounded-t-2xl bg-linear-to-r from-emerald-400 via-teal-400 to-cyan-400" />
            )}

            {/* Checkmark badge */}
            {isSelected && (
              <span className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-br from-emerald-400 to-teal-500 shadow-md">
                <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </span>
            )}

            {/* Stage image */}
            <div className={`overflow-hidden rounded-[1.1rem] border ${isSelected ? "border-white/10" : "border-slate-200"}`}>
              <Image
                src={`/stages/${stage.id}.jpeg`}
                alt={`${stage.label} hair stage`}
                width={320}
                height={240}
                className="h-36 w-full object-cover"
              />
            </div>

            {/* Labels */}
            <div className="mt-3 text-center">
              <div className={`text-sm font-bold ${isSelected ? "text-white" : "text-slate-800"}`}>
                {stage.label}
              </div>
              <div className="mt-0.5 text-xs font-semibold" style={{ color: isSelected ? "#6ee7b7" : stage.color }}>
                {stage.severity}
              </div>
              <div className={`mt-1.5 text-xs leading-5 ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                {stage.description}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
