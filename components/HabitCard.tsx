"use client";

import { HabitKey, HabitStatus, HABIT_LABELS, HABIT_ICONS } from "@/lib/types";

interface HabitCardProps {
  habitKey: HabitKey;
  status: HabitStatus;
  onStatusChange: (key: HabitKey, status: HabitStatus) => void;
}

const statusStyles: Record<string, string> = {
  done: "bg-emerald-100 dark:bg-emerald-900/40 border-emerald-300 dark:border-emerald-700",
  partial:
    "bg-amber-100 dark:bg-amber-900/40 border-amber-300 dark:border-amber-700",
  missed: "bg-red-100 dark:bg-red-900/40 border-red-300 dark:border-red-700",
};

const buttonBase =
  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 cursor-pointer border-2";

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
      className={`rounded-xl border-2 p-4 transition-all duration-200 ${
        status
          ? statusStyles[status]
          : "border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-800"
      }`}
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="text-xl">{HABIT_ICONS[habitKey]}</span>
        <span className="font-medium text-gray-800 dark:text-gray-200">
          {HABIT_LABELS[habitKey]}
        </span>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => handleClick("done")}
          className={`${buttonBase} ${
            status === "done"
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-gray-200 bg-gray-50 text-gray-600 hover:border-emerald-300 hover:bg-emerald-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:border-emerald-600 dark:hover:bg-emerald-900/30"
          }`}
        >
          Done
        </button>
        <button
          onClick={() => handleClick("partial")}
          className={`${buttonBase} ${
            status === "partial"
              ? "border-amber-500 bg-amber-500 text-white"
              : "border-gray-200 bg-gray-50 text-gray-600 hover:border-amber-300 hover:bg-amber-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:border-amber-600 dark:hover:bg-amber-900/30"
          }`}
        >
          Partial
        </button>
        <button
          onClick={() => handleClick("missed")}
          className={`${buttonBase} ${
            status === "missed"
              ? "border-red-500 bg-red-500 text-white"
              : "border-gray-200 bg-gray-50 text-gray-600 hover:border-red-300 hover:bg-red-50 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:border-red-600 dark:hover:bg-red-900/30"
          }`}
        >
          Missed
        </button>
      </div>
    </div>
  );
}
