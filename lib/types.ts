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

const VALID_HABIT_STATUSES = new Set<string>(["done", "partial", "missed"]);
const VALID_WAKE_MODES = new Set<string>(["5am", "9am"]);

function isValidHabitStatus(value: unknown): value is HabitStatus {
  return (
    value === null ||
    (typeof value === "string" && VALID_HABIT_STATUSES.has(value))
  );
}

function isValidWakeMode(value: unknown): value is WakeMode {
  return (
    value === null || (typeof value === "string" && VALID_WAKE_MODES.has(value))
  );
}

export function sanitizeDayData(raw: unknown): DayData {
  const empty = createEmptyDay();

  if (raw === null || raw === undefined || typeof raw !== "object") {
    return empty;
  }

  const obj = raw as Record<string, unknown>;

  const wakeMode = isValidWakeMode(obj.wakeMode) ? obj.wakeMode : null;

  const reflection = typeof obj.reflection === "string" ? obj.reflection : "";

  const habits = { ...empty.habits };
  if (obj.habits && typeof obj.habits === "object") {
    const rawHabits = obj.habits as Record<string, unknown>;
    for (const key of HABIT_KEYS) {
      if (key in rawHabits && isValidHabitStatus(rawHabits[key])) {
        habits[key] = rawHabits[key] as HabitStatus;
      }
    }
  }

  return { wakeMode, habits, reflection };
}

export function sanitizeStore(raw: unknown): Record<string, DayData> {
  if (
    raw === null ||
    raw === undefined ||
    typeof raw !== "object" ||
    Array.isArray(raw)
  ) {
    return {};
  }

  const obj = raw as Record<string, unknown>;
  const result: Record<string, DayData> = {};
  const datePattern = /^\d{4}-\d{2}-\d{2}$/;

  for (const key of Object.keys(obj)) {
    if (datePattern.test(key)) {
      result[key] = sanitizeDayData(obj[key]);
    }
  }

  return result;
}
