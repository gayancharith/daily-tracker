"use client";

import { getDayScore, isZeroDay, HabitKey, HabitStatus } from "@/lib/types";

interface DailyScoreProps {
  habits: Record<HabitKey, HabitStatus>;
}

function getMessage(score: number): { text: string; color: string } {
  if (score === 5)
    return {
      text: "🎉 Perfect day! All 5 done!",
      color: "text-emerald-600 dark:text-emerald-400",
    };
  if (score >= 3)
    return {
      text: "💪 Good effort — keep it going!",
      color: "text-blue-600 dark:text-blue-400",
    };
  if (score >= 1)
    return {
      text: "👣 You still showed up. That counts.",
      color: "text-amber-600 dark:text-amber-400",
    };
  return {
    text: "🌱 Just do one small thing today.",
    color: "text-red-500 dark:text-red-400",
  };
}

export default function DailyScore({ habits }: DailyScoreProps) {
  const score = getDayScore(habits);
  const zero = isZeroDay(habits);
  const { text, color } = getMessage(score);
  const perfect = score === 5;

  return (
    <div
      className={`animate-scale-in rounded-2xl border p-6 text-center shadow-sm transition-all duration-300 ${
        zero
          ? "border-red-100 bg-red-50/80 dark:border-red-800/60 dark:bg-red-900/15"
          : perfect
            ? "animate-celebrate border-emerald-100 bg-emerald-50/80 dark:border-emerald-800/60 dark:bg-emerald-900/15"
            : "border-gray-100 bg-white dark:border-gray-700/60 dark:bg-gray-800/80"
      }`}
    >
      <div className="mb-2 text-4xl font-bold tracking-tight text-gray-800 dark:text-gray-100">
        {score}/5
      </div>
      <p className={`text-sm font-medium ${color}`}>{text}</p>
      {zero && (
        <p className="mt-3 text-xs text-red-400/80 dark:text-red-400/60">
          No zero days — even one small step matters.
        </p>
      )}
    </div>
  );
}
