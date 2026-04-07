"use client";

import { useMemo, useState } from "react";
import { DayData, getDateKey, getDayScore } from "@/lib/types";
import { loadMonthData } from "@/lib/storage";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function scoreColor(score: number): string {
  if (score === 0) return "bg-gray-100 dark:bg-gray-700/50";
  if (score === 1) return "bg-red-200 dark:bg-red-900/40";
  if (score === 2) return "bg-amber-200 dark:bg-amber-800/40";
  if (score === 3) return "bg-yellow-200 dark:bg-yellow-700/40";
  if (score === 4) return "bg-emerald-200 dark:bg-emerald-800/40";
  return "bg-emerald-400 dark:bg-emerald-600/60";
}

interface MonthlyViewProps {
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
  refreshKey?: unknown;
}

export default function MonthlyView({
  selectedDate,
  onSelectDate,
  refreshKey,
}: MonthlyViewProps) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const monthData = useMemo(
    () => loadMonthData(year, month),
    // refreshKey triggers reload when habits change
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [year, month, refreshKey],
  );

  const todayKey = getDateKey(now);
  const selectedKey = getDateKey(selectedDate);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = new Date(year, month, 1).getDay();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const monthLabel = new Date(year, month).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const canGoForward =
    year < now.getFullYear() ||
    (year === now.getFullYear() && month < now.getMonth());

  function prev() {
    if (month === 0) {
      setMonth(11);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  }

  function next() {
    if (!canGoForward) return;
    if (month === 11) {
      setMonth(0);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  }

  return (
    <div className="space-y-3">
      {/* Month navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={prev}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700/50"
        >
          ← Prev
        </button>
        <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {monthLabel}
        </h3>
        <button
          onClick={next}
          disabled={!canGoForward}
          className="rounded-lg px-3 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30 dark:text-gray-400 dark:hover:bg-gray-700/50"
        >
          Next →
        </button>
      </div>

      {/* Calendar grid */}
      <div className="rounded-2xl border border-gray-100 bg-white p-3 shadow-sm dark:border-gray-700/60 dark:bg-gray-800/80">
        {/* Weekday headers */}
        <div className="mb-1 grid grid-cols-7 gap-1">
          {WEEKDAYS.map((wd) => (
            <div
              key={wd}
              className="text-center text-[10px] font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500"
            >
              {wd}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) {
              return <div key={`empty-${i}`} className="aspect-square" />;
            }

            const dateKey = getDateKey(new Date(year, month, day));
            const isFuture =
              year > now.getFullYear() ||
              (year === now.getFullYear() && month > now.getMonth()) ||
              (year === now.getFullYear() &&
                month === now.getMonth() &&
                day > now.getDate());
            const data: DayData | undefined = monthData[dateKey];
            const score = data ? getDayScore(data.habits) : 0;
            const hasData = !!data;
            const isToday = dateKey === todayKey;
            const isSelected = dateKey === selectedKey;

            return (
              <button
                key={dateKey}
                onClick={() => onSelectDate(new Date(year, month, day))}
                disabled={isFuture}
                className={`relative flex aspect-square flex-col items-center justify-center rounded-lg text-xs transition-all duration-200 ${
                  isFuture
                    ? "cursor-not-allowed opacity-30"
                    : "cursor-pointer hover:ring-2 hover:ring-blue-300 dark:hover:ring-blue-600"
                } ${
                  isSelected ? "ring-2 ring-blue-400 dark:ring-blue-500" : ""
                } ${hasData ? scoreColor(score) : "bg-gray-50 dark:bg-gray-800/40"}`}
                title={`${dateKey}: ${score}/5`}
              >
                <span
                  className={`text-[11px] font-medium ${
                    isToday
                      ? "text-blue-700 dark:text-blue-300"
                      : isSelected
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {day}
                </span>
                {hasData && !isFuture && (
                  <span className="text-[9px] font-bold text-gray-500 dark:text-gray-400">
                    {score}
                  </span>
                )}
                {isToday && (
                  <span className="absolute bottom-0.5 h-1 w-1 rounded-full bg-blue-500 dark:bg-blue-400" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 dark:text-gray-500">
        <span>Less</span>
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <div
            key={s}
            className={`h-3 w-3 rounded-sm ${scoreColor(s)}`}
            title={`${s}/5`}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
