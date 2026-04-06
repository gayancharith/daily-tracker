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
    <div className="rounded-xl border-2 border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <p className="mb-3 text-sm font-medium text-gray-600 dark:text-gray-400">
        Wake-up mode
      </p>
      <div className="mb-3 flex gap-2">
        <button
          onClick={() => onChange(mode === "5am" ? null : "5am")}
          className={`cursor-pointer rounded-lg border-2 px-4 py-2 text-sm font-medium transition-all duration-200 ${
            mode === "5am"
              ? "border-indigo-500 bg-indigo-500 text-white"
              : "border-gray-200 bg-gray-50 text-gray-600 hover:border-indigo-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300"
          }`}
        >
          5 AM Day
        </button>
        <button
          onClick={() => onChange(mode === "9am" ? null : "9am")}
          className={`cursor-pointer rounded-lg border-2 px-4 py-2 text-sm font-medium transition-all duration-200 ${
            mode === "9am"
              ? "border-indigo-500 bg-indigo-500 text-white"
              : "border-gray-200 bg-gray-50 text-gray-600 hover:border-indigo-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300"
          }`}
        >
          9 AM Day
        </button>
      </div>
      {mode && (
        <ul className="space-y-1.5 rounded-lg bg-indigo-50 p-3 dark:bg-indigo-900/20">
          {routines[mode].map((item) => (
            <li
              key={item}
              className="text-sm text-indigo-700 dark:text-indigo-300"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
