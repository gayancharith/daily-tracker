"use client";

import { HabitKey, HabitStatus, HABIT_LABELS, HABIT_ICONS } from "@/lib/types";

interface HabitCardProps {
  habitKey: HabitKey;
  status: HabitStatus;
  onStatusChange: (key: HabitKey, status: HabitStatus) => void;
}

const statusStyles: Record<string, string> = {
  done: "bg-emerald-50 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-800 shadow-emerald-100/50 dark:shadow-emerald-900/20",
  partial:
    "bg-amber-50 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800 shadow-amber-100/50 dark:shadow-amber-900/20",
  missed:
    "bg-red-50 dark:bg-red-900/30 border-red-200 dark:border-red-800 shadow-red-100/50 dark:shadow-red-900/20",
};

const buttonBase =
  "min-h-[44px] min-w-[72px] flex-1 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer border";

export default function HabitCard({
  habitKey,
  status,
  onStatusChange,
}: HabitCardProps) {
  const handleClick = (newStatus: HabitStatus) => {
    onStatusChange(habitKey, status === newStatus ? null : newStatus);
  };

  return (
    <div
      className={`rounded-2xl border p-5 shadow-sm transition-all duration-300 ${
        status
          ? statusStyles[status]
          : "border-gray-100 bg-white shadow-gray-100/50 dark:border-gray-700/60 dark:bg-gray-800/80 dark:shadow-none"
      }`}
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="text-2xl">{HABIT_ICONS[habitKey]}</span>
        <span className="text-[15px] font-medium tracking-tight text-gray-700 dark:text-gray-200">
          {HABIT_LABELS[habitKey]}
        </span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => handleClick("done")}
          className={`${buttonBase} ${
            status === "done"
              ? "border-emerald-400 bg-emerald-500 text-white shadow-sm dark:border-emerald-600"
              : "border-gray-150 bg-gray-50/80 text-gray-500 hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600 dark:border-gray-600 dark:bg-gray-700/60 dark:text-gray-400 dark:hover:border-emerald-700 dark:hover:bg-emerald-900/20 dark:hover:text-emerald-400"
          }`}
        >
          Done
        </button>
        <button
          onClick={() => handleClick("partial")}
          className={`${buttonBase} ${
            status === "partial"
              ? "border-amber-400 bg-amber-500 text-white shadow-sm dark:border-amber-600"
              : "border-gray-150 bg-gray-50/80 text-gray-500 hover:border-amber-200 hover:bg-amber-50 hover:text-amber-600 dark:border-gray-600 dark:bg-gray-700/60 dark:text-gray-400 dark:hover:border-amber-700 dark:hover:bg-amber-900/20 dark:hover:text-amber-400"
          }`}
        >
          Partial
        </button>
        <button
          onClick={() => handleClick("missed")}
          className={`${buttonBase} ${
            status === "missed"
              ? "border-red-400 bg-red-500 text-white shadow-sm dark:border-red-600"
              : "border-gray-150 bg-gray-50/80 text-gray-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-gray-600 dark:bg-gray-700/60 dark:text-gray-400 dark:hover:border-red-700 dark:hover:bg-red-900/20 dark:hover:text-red-400"
          }`}
        >
          Missed
        </button>
      </div>
    </div>
  );
}
