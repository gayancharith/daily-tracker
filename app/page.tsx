"use client";

import { HABIT_KEYS, HabitKey, HabitStatus, WakeMode } from "@/lib/types";
import { useHabitStore } from "@/lib/storage";
import HabitCard from "@/components/HabitCard";
import DailyScore from "@/components/DailyScore";
import ReflectionBox from "@/components/ReflectionBox";
import WakeModePanel from "@/components/WakeModePanel";
import WeeklyGrid from "@/components/WeeklyGrid";

function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function Home() {
  const today = new Date();
  const { dayData, update } = useHabitStore(today);

  const handleStatusChange = (key: HabitKey, status: HabitStatus) => {
    update((prev) => ({
      ...prev,
      habits: { ...prev.habits, [key]: status },
    }));
  };

  const handleReflection = (reflection: string) => {
    update((prev) => ({ ...prev, reflection }));
  };

  const handleWakeMode = (wakeMode: WakeMode) => {
    update((prev) => ({ ...prev, wakeMode }));
  };

  return (
    <div className="mx-auto max-w-lg space-y-5 px-5 pb-16 pt-8">
      {/* Header */}
      <div className="animate-fade-in text-center">
        <h1 className="text-2xl font-bold tracking-tight text-gray-800 dark:text-gray-100">
          Daily Tracker
        </h1>
        <p className="mt-1 text-sm text-gray-400 dark:text-gray-500">
          {formatDate(today)}
        </p>
      </div>

      {/* Score */}
      <DailyScore habits={dayData.habits} />

      {/* Wake Mode */}
      <WakeModePanel mode={dayData.wakeMode} onChange={handleWakeMode} />

      {/* Habits */}
      <div className="space-y-3">
        {HABIT_KEYS.map((key, i) => (
          <div
            key={key}
            className="animate-fade-in"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <HabitCard
              habitKey={key}
              status={dayData.habits[key]}
              onStatusChange={handleStatusChange}
            />
          </div>
        ))}
      </div>

      {/* Reflection */}
      <ReflectionBox value={dayData.reflection} onChange={handleReflection} />

      {/* Divider */}
      <div className="flex items-center gap-4 py-2">
        <div className="h-px flex-1 bg-gray-100 dark:bg-gray-700/50" />
        <span className="text-[10px] font-semibold uppercase tracking-widest text-gray-300 dark:text-gray-600">
          This Week
        </span>
        <div className="h-px flex-1 bg-gray-100 dark:bg-gray-700/50" />
      </div>

      {/* Weekly Overview */}
      <WeeklyGrid refreshKey={dayData} />
    </div>
  );
}
