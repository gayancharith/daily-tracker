"use client";

import { WakeMode } from "@/lib/types";

interface WakeModePanelProps {
  mode: WakeMode;
  onChange: (mode: WakeMode) => void;
}

const routines: Record<"5am" | "9am", string[]> = {
  "5am": [
    "🧘 Meditate",
    "🏃 Move your body",
    "💼 Deep work before reward",
    "🎮 Entertainment only later",
  ],
  "9am": [
    "🚫 No drifting in the morning",
    "💼 Start work early",
    "✅ Finish before evening",
    "🎮 Entertainment after work",
  ],
};

export default function WakeModePanel({ mode, onChange }: WakeModePanelProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/60 dark:bg-gray-800/80">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
        Wake-up mode
      </p>
      <div className="mb-3 flex gap-2">
        <button
          onClick={() => onChange(mode === "5am" ? null : "5am")}
          className={`min-h-[44px] flex-1 cursor-pointer rounded-xl border text-sm font-medium transition-all duration-300 ${
            mode === "5am"
              ? "border-indigo-400 bg-indigo-500 text-white shadow-sm dark:border-indigo-600"
              : "border-gray-100 bg-gray-50/80 text-gray-500 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-gray-600 dark:bg-gray-700/60 dark:text-gray-400 dark:hover:border-indigo-700 dark:hover:text-indigo-400"
          }`}
        >
          5 AM Day
        </button>
        <button
          onClick={() => onChange(mode === "9am" ? null : "9am")}
          className={`min-h-[44px] flex-1 cursor-pointer rounded-xl border text-sm font-medium transition-all duration-300 ${
            mode === "9am"
              ? "border-indigo-400 bg-indigo-500 text-white shadow-sm dark:border-indigo-600"
              : "border-gray-100 bg-gray-50/80 text-gray-500 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 dark:border-gray-600 dark:bg-gray-700/60 dark:text-gray-400 dark:hover:border-indigo-700 dark:hover:text-indigo-400"
          }`}
        >
          9 AM Day
        </button>
      </div>
      {mode && (
        <ul className="animate-fade-in space-y-2 rounded-xl bg-indigo-50/70 p-4 dark:bg-indigo-900/15">
          {routines[mode].map((item) => (
            <li
              key={item}
              className="text-sm text-indigo-600 dark:text-indigo-300"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
