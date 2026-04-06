export type HabitStatus = "done" | "partial" | "missed" | null;
export type WakeMode = "5am" | "9am" | null;

export const HABIT_KEYS = [
  "meditation",
  "smallTask",
  "workContainer",
  "exercise",
  "entertainment",
] as const;

export type HabitKey = (typeof HABIT_KEYS)[number];

export const HABIT_LABELS: Record<HabitKey, string> = {
  meditation: "Meditation",
  smallTask: "Small Cleaning Task",
  workContainer: "Work Within Time Container",
  exercise: "Exercise / Walk",
  entertainment: "Controlled Entertainment",
};

export const HABIT_ICONS: Record<HabitKey, string> = {
  meditation: "🧘",
  smallTask: "🧹",
  workContainer: "💼",
  exercise: "🏃",
  entertainment: "🎮",
};

export interface DayData {
  wakeMode: WakeMode;
  habits: Record<HabitKey, HabitStatus>;
  reflection: string;
}

export function createEmptyDay(): DayData {
  return {
    wakeMode: null,
    habits: {
      meditation: null,
      smallTask: null,
      workContainer: null,
      exercise: null,
      entertainment: null,
    },
    reflection: "",
  };
}

export function getDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDayScore(habits: Record<HabitKey, HabitStatus>): number {
  return HABIT_KEYS.filter(
    (k) => habits[k] === "done" || habits[k] === "partial",
  ).length;
}

export function isZeroDay(habits: Record<HabitKey, HabitStatus>): boolean {
  return getDayScore(habits) === 0;
}
