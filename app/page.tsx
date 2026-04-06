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
    <div className="mx-auto max-w-lg space-y-4 p-4 pb-12">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          Daily Tracker
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {formatDate(today)}
        </p>
      </div>

      {/* Score */}
      <DailyScore habits={dayData.habits} />

      {/* Wake Mode */}
      <WakeModePanel mode={dayData.wakeMode} onChange={handleWakeMode} />

      {/* Habits */}
      <div className="space-y-3">
        {HABIT_KEYS.map((key) => (
          <HabitCard
            key={key}
            habitKey={key}
            status={dayData.habits[key]}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>

      {/* Reflection */}
      <ReflectionBox value={dayData.reflection} onChange={handleReflection} />

      {/* Divider */}
      <hr className="border-gray-200 dark:border-gray-700" />

      {/* Weekly Overview */}
      <WeeklyGrid />
    </div>
  );
}
