import { describe, it, expect } from "vitest";
import {
  createEmptyDay,
  getDateKey,
  getDayScore,
  isZeroDay,
  sanitizeDayData,
  sanitizeStore,
  HABIT_KEYS,
} from "./types";

describe("createEmptyDay", () => {
  it("returns a day with all habits null, no wakeMode, and empty reflection", () => {
    const day = createEmptyDay();
    expect(day.wakeMode).toBeNull();
    expect(day.reflection).toBe("");
    for (const key of HABIT_KEYS) {
      expect(day.habits[key]).toBeNull();
    }
  });

  it("returns a new object each time", () => {
    const a = createEmptyDay();
    const b = createEmptyDay();
    expect(a).not.toBe(b);
    expect(a.habits).not.toBe(b.habits);
  });
});

describe("getDateKey", () => {
  it("formats single-digit month and day with leading zeros", () => {
    expect(getDateKey(new Date(2026, 0, 5))).toBe("2026-01-05");
  });

  it("formats double-digit month and day", () => {
    expect(getDateKey(new Date(2026, 11, 25))).toBe("2026-12-25");
  });

  it("handles year boundaries", () => {
    expect(getDateKey(new Date(2025, 11, 31))).toBe("2025-12-31");
    expect(getDateKey(new Date(2026, 0, 1))).toBe("2026-01-01");
  });
});

describe("getDayScore", () => {
  it("returns 0 when all habits are null", () => {
    expect(getDayScore(createEmptyDay().habits)).toBe(0);
  });

  it("counts done habits", () => {
    const habits = createEmptyDay().habits;
    habits.meditation = "done";
    habits.exercise = "done";
    expect(getDayScore(habits)).toBe(2);
  });

  it("counts partial habits", () => {
    const habits = createEmptyDay().habits;
    habits.smallTask = "partial";
    expect(getDayScore(habits)).toBe(1);
  });

  it("does not count missed habits", () => {
    const habits = createEmptyDay().habits;
    habits.meditation = "missed";
    habits.exercise = "done";
    expect(getDayScore(habits)).toBe(1);
  });

  it("returns 5 when all habits are done", () => {
    const habits = createEmptyDay().habits;
    for (const key of HABIT_KEYS) {
      habits[key] = "done";
    }
    expect(getDayScore(habits)).toBe(5);
  });

  it("counts mix of done and partial as score", () => {
    const habits = createEmptyDay().habits;
    habits.meditation = "done";
    habits.smallTask = "partial";
    habits.workContainer = "missed";
    habits.exercise = "done";
    habits.entertainment = null;
    expect(getDayScore(habits)).toBe(3);
  });
});

describe("isZeroDay", () => {
  it("returns true for empty habits", () => {
    expect(isZeroDay(createEmptyDay().habits)).toBe(true);
  });

  it("returns true when all habits are missed", () => {
    const habits = createEmptyDay().habits;
    for (const key of HABIT_KEYS) {
      habits[key] = "missed";
    }
    expect(isZeroDay(habits)).toBe(true);
  });

  it("returns false when at least one habit is done", () => {
    const habits = createEmptyDay().habits;
    habits.meditation = "done";
    expect(isZeroDay(habits)).toBe(false);
  });

  it("returns false when at least one habit is partial", () => {
    const habits = createEmptyDay().habits;
    habits.exercise = "partial";
    expect(isZeroDay(habits)).toBe(false);
  });
});

describe("sanitizeDayData", () => {
  it("returns empty day for null input", () => {
    const result = sanitizeDayData(null);
    expect(result).toEqual(createEmptyDay());
  });

  it("returns empty day for undefined input", () => {
    const result = sanitizeDayData(undefined);
    expect(result).toEqual(createEmptyDay());
  });

  it("returns empty day for non-object input", () => {
    expect(sanitizeDayData("string")).toEqual(createEmptyDay());
    expect(sanitizeDayData(42)).toEqual(createEmptyDay());
    expect(sanitizeDayData(true)).toEqual(createEmptyDay());
  });

  it("preserves valid habit statuses", () => {
    const input = {
      habits: {
        meditation: "done",
        smallTask: "partial",
        workContainer: "missed",
        exercise: null,
        entertainment: "done",
      },
      wakeMode: "5am",
      reflection: "Good day",
    };
    const result = sanitizeDayData(input);
    expect(result.habits.meditation).toBe("done");
    expect(result.habits.smallTask).toBe("partial");
    expect(result.habits.workContainer).toBe("missed");
    expect(result.habits.exercise).toBeNull();
    expect(result.habits.entertainment).toBe("done");
    expect(result.wakeMode).toBe("5am");
    expect(result.reflection).toBe("Good day");
  });

  it("strips invalid habit statuses", () => {
    const input = {
      habits: {
        meditation: "invalid",
        smallTask: 123,
        workContainer: true,
      },
    };
    const result = sanitizeDayData(input);
    expect(result.habits.meditation).toBeNull();
    expect(result.habits.smallTask).toBeNull();
    expect(result.habits.workContainer).toBeNull();
  });

  it("strips invalid wake mode", () => {
    expect(sanitizeDayData({ wakeMode: "noon" }).wakeMode).toBeNull();
    expect(sanitizeDayData({ wakeMode: 123 }).wakeMode).toBeNull();
  });

  it("accepts valid wake modes", () => {
    expect(sanitizeDayData({ wakeMode: "5am" }).wakeMode).toBe("5am");
    expect(sanitizeDayData({ wakeMode: "9am" }).wakeMode).toBe("9am");
    expect(sanitizeDayData({ wakeMode: null }).wakeMode).toBeNull();
  });

  it("strips non-string reflection", () => {
    expect(sanitizeDayData({ reflection: 42 }).reflection).toBe("");
    expect(sanitizeDayData({ reflection: null }).reflection).toBe("");
  });

  it("ignores unknown habit keys", () => {
    const input = {
      habits: {
        meditation: "done",
        unknownHabit: "done",
      },
    };
    const result = sanitizeDayData(input);
    expect(result.habits.meditation).toBe("done");
    expect("unknownHabit" in result.habits).toBe(false);
  });
});

describe("sanitizeStore", () => {
  it("returns empty object for null", () => {
    expect(sanitizeStore(null)).toEqual({});
  });

  it("returns empty object for array", () => {
    expect(sanitizeStore([1, 2, 3])).toEqual({});
  });

  it("returns empty object for non-object", () => {
    expect(sanitizeStore("string")).toEqual({});
    expect(sanitizeStore(42)).toEqual({});
  });

  it("filters out non-date keys", () => {
    const input = {
      "2026-04-06": { habits: {}, wakeMode: null, reflection: "" },
      "not-a-date": { habits: {} },
      hello: "world",
    };
    const result = sanitizeStore(input);
    expect(Object.keys(result)).toEqual(["2026-04-06"]);
  });

  it("sanitizes each day entry", () => {
    const input = {
      "2026-04-06": {
        habits: { meditation: "done" },
        wakeMode: "invalid",
        reflection: 123,
      },
    };
    const result = sanitizeStore(input);
    expect(result["2026-04-06"].habits.meditation).toBe("done");
    expect(result["2026-04-06"].wakeMode).toBeNull();
    expect(result["2026-04-06"].reflection).toBe("");
  });

  it("handles multiple valid date entries", () => {
    const input = {
      "2026-01-01": { habits: { meditation: "done" } },
      "2026-12-31": { habits: { exercise: "partial" } },
    };
    const result = sanitizeStore(input);
    expect(Object.keys(result)).toHaveLength(2);
    expect(result["2026-01-01"].habits.meditation).toBe("done");
    expect(result["2026-12-31"].habits.exercise).toBe("partial");
  });
});
