"use client";

import { useEffect, useState } from "react";
import { DayData, HABIT_KEYS, HABIT_ICONS, getDayScore } from "@/lib/types";
import { loadWeekData, getStreak } from "@/lib/storage";

interface WeekDay {
  key: string;
  data: DayData;
}

function StatusDot({ status }: { status: string | null }) {
  const base = "inline-block h-3 w-3 rounded-full transition-all duration-300";
  if (status === "done")
    return (
      <span
        className={`${base} bg-emerald-400 shadow-sm shadow-emerald-200 dark:shadow-none`}
      />
    );
  if (status === "partial")
    return (
      <span
        className={`${base} bg-amber-400 shadow-sm shadow-amber-200 dark:shadow-none`}
      />
    );
  if (status === "missed") return <span className={`${base} bg-red-300`} />;
  return <span className={`${base} bg-gray-100 dark:bg-gray-700`} />;
}

function formatDay(key: string): string {
  const d = new Date(key + "T12:00:00");
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

interface WeeklyGridProps {
  refreshKey?: unknown;
}

export default function WeeklyGrid({ refreshKey }: WeeklyGridProps) {
  const [week, setWeek] = useState<WeekDay[]>([]);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const today = new Date();
    setWeek(loadWeekData(today));
    setStreak(getStreak(today));
  }, [refreshKey]);

  if (week.length === 0) return null;

  const scores = week.map((d) => getDayScore(d.data.habits));
  const bestScore = Math.max(...scores);
  const worstScore = Math.min(...scores);
  const bestDay = week[scores.indexOf(bestScore)];
  const worstDay = week[scores.indexOf(worstScore)];
  const totalDone = scores.reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-4">
      <h2 className="text-base font-semibold tracking-tight text-gray-700 dark:text-gray-300">
        Weekly Overview
      </h2>

      {/* Grid */}
      <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm dark:border-gray-700/60 dark:bg-gray-800/80">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-50 dark:border-gray-700/50">
              <th className="px-3 py-3 text-left text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                Day
              </th>
              {HABIT_KEYS.map((k) => (
                <th
                  key={k}
                  className="px-2 py-3 text-center text-base"
                  title={k}
                >
                  {HABIT_ICONS[k]}
                </th>
              ))}
              <th className="px-3 py-3 text-center text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                Score
              </th>
            </tr>
          </thead>
          <tbody>
            {week.map((day, i) => {
              const score = getDayScore(day.data.habits);
              const isToday = i === week.length - 1;
              return (
                <tr
                  key={day.key}
                  className={`border-b border-gray-50/80 last:border-0 transition-colors duration-200 dark:border-gray-700/30 ${
                    isToday ? "bg-blue-50/40 dark:bg-blue-900/10" : ""
                  }`}
                >
                  <td className="whitespace-nowrap px-3 py-2.5 text-xs text-gray-500 dark:text-gray-400">
                    {isToday ? (
                      <span className="font-semibold text-blue-600 dark:text-blue-400">
                        Today
                      </span>
                    ) : (
                      formatDay(day.key)
                    )}
                  </td>
                  {HABIT_KEYS.map((k) => (
                    <td key={k} className="px-2 py-2.5 text-center">
                      <StatusDot status={day.data.habits[k]} />
                    </td>
                  ))}
                  <td className="px-3 py-2.5 text-center text-xs font-semibold text-gray-600 dark:text-gray-400">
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
        <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm dark:border-gray-700/60 dark:bg-gray-800/80">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Wins
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-emerald-500 dark:text-emerald-400">
            {totalDone}
          </p>
          <p className="text-[10px] text-gray-300 dark:text-gray-600">
            completed
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm dark:border-gray-700/60 dark:bg-gray-800/80">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Best Day
          </p>
          <p className="mt-1 text-sm font-semibold text-gray-600 dark:text-gray-300">
            {bestDay ? formatDay(bestDay.key) : "—"}
          </p>
          <p className="text-[10px] text-gray-300 dark:text-gray-600">
            {bestScore}/5
          </p>
        </div>
        <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm dark:border-gray-700/60 dark:bg-gray-800/80">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            Streak
          </p>
          <p className="mt-1 text-2xl font-bold tracking-tight text-indigo-500 dark:text-indigo-400">
            {streak}
          </p>
          <p className="text-[10px] text-gray-300 dark:text-gray-600">
            {streak === 1 ? "day" : "days"}
          </p>
        </div>
      </div>
      <div className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm dark:border-gray-700/60 dark:bg-gray-800/80">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
          Hardest Day
        </p>
        <p className="mt-1 text-sm font-semibold text-gray-600 dark:text-gray-300">
          {worstDay ? formatDay(worstDay.key) : "—"}
        </p>
        <p className="text-[10px] text-gray-300 dark:text-gray-600">
          {worstScore}/5
        </p>
      </div>
    </div>
  );
}
