"use client";

import { useEffect, useState } from "react";
import { DayData, HABIT_KEYS, HABIT_ICONS, getDayScore } from "@/lib/types";
import { loadWeekData, getStreak } from "@/lib/storage";

interface WeekDay {
  key: string;
  data: DayData;
}

function StatusDot({ status }: { status: string | null }) {
  if (status === "done")
    return (
      <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-500" />
    );
  if (status === "partial")
    return (
      <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-500" />
    );
  if (status === "missed")
    return (
      <span className="inline-block h-2.5 w-2.5 rounded-full bg-red-400" />
    );
  return (
    <span className="inline-block h-2.5 w-2.5 rounded-full bg-gray-200 dark:bg-gray-600" />
  );
}

function formatDay(key: string): string {
  const d = new Date(key + "T12:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export default function WeeklyGrid() {
  const [week, setWeek] = useState<WeekDay[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const today = new Date();
    setWeek(loadWeekData(today));
    setStreak(getStreak(today));
  }, []);

  if (week.length === 0) return null;

  const scores = week.map((d) => getDayScore(d.data.habits));
  const bestScore = Math.max(...scores);
  const worstScore = Math.min(...scores);
  const bestDay = week[scores.indexOf(bestScore)];
  const worstDay = week[scores.indexOf(worstScore)];
  const totalDone = scores.reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
        Weekly Overview
      </h2>

      {/* Grid */}
      <div className="overflow-x-auto rounded-xl border-2 border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 dark:border-gray-700">
              <th className="p-2 text-left text-xs font-medium text-gray-500 dark:text-gray-400">
                Day
              </th>
              {HABIT_KEYS.map((k) => (
                <th key={k} className="p-2 text-center text-base" title={k}>
                  {HABIT_ICONS[k]}
                </th>
              ))}
              <th className="p-2 text-center text-xs font-medium text-gray-500 dark:text-gray-400">
                Score
              </th>
            </tr>
          </thead>
          <tbody>
            {week.map((day) => {
              const score = getDayScore(day.data.habits);
              return (
                <tr
                  key={day.key}
                  className="border-b border-gray-50 last:border-0 dark:border-gray-700/50"
                >
                  <td className="whitespace-nowrap p-2 text-xs text-gray-600 dark:text-gray-400">
                    {formatDay(day.key)}
                  </td>
                  {HABIT_KEYS.map((k) => (
                    <td key={k} className="p-2 text-center">
                      <StatusDot status={day.data.habits[k]} />
                    </td>
                  ))}
                  <td className="p-2 text-center text-xs font-semibold text-gray-700 dark:text-gray-300">
                    {score}/5
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border-2 border-gray-200 bg-white p-3 text-center dark:border-gray-700 dark:bg-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Wins This Week
          </p>
          <p className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
            {totalDone}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            habits completed
          </p>
        </div>
        <div className="rounded-xl border-2 border-gray-200 bg-white p-3 text-center dark:border-gray-700 dark:bg-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">Best Day</p>
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
            {bestDay ? formatDay(bestDay.key) : "—"}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            {bestScore}/5
          </p>
        </div>
        <div className="rounded-xl border-2 border-gray-200 bg-white p-3 text-center dark:border-gray-700 dark:bg-gray-800">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Current Streak
          </p>
          <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
            {streak}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            {streak === 1 ? "day" : "days"}
          </p>
        </div>
      </div>
      <div className="rounded-xl border-2 border-gray-200 bg-white p-3 text-center dark:border-gray-700 dark:bg-gray-800">
        <p className="text-xs text-gray-500 dark:text-gray-400">Hardest Day</p>
        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {worstDay ? formatDay(worstDay.key) : "—"}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500">
          {worstScore}/5
        </p>
      </div>
    </div>
  );
}
