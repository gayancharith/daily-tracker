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

  return (
    <div
      className={`rounded-xl border-2 p-5 text-center transition-all duration-200 ${
        zero
          ? "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-900/20"
          : score === 5
            ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-900/20"
            : "border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
      }`}
    >
      <div className="mb-1 text-3xl font-bold text-gray-800 dark:text-gray-100">
        {score}/5
      </div>
      <p className={`text-sm font-medium ${color}`}>{text}</p>
      {zero && (
        <p className="mt-2 text-xs text-red-400 dark:text-red-500">
          No zero days — even one small step matters.
        </p>
      )}
    </div>
  );
}
