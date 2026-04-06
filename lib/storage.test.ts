import { describe, it, expect, beforeEach } from "vitest";
import { loadDayData, loadWeekData, loadMonthData, getStreak } from "./storage";
import { createEmptyDay, getDateKey, DayData } from "./types";

const STORAGE_KEY = "daily-tracker";

function setStorage(data: Record<string, DayData>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function makeDayWithScore(count: number): DayData {
  const day = createEmptyDay();
  const keys = [
    "meditation",
    "smallTask",
    "workContainer",
    "exercise",
    "entertainment",
  ] as const;
  for (let i = 0; i < count && i < keys.length; i++) {
    day.habits[keys[i]] = "done";
  }
  return day;
}

beforeEach(() => {
  localStorage.clear();
});

describe("loadDayData", () => {
  it("returns empty day when nothing stored", () => {
    const result = loadDayData("2026-04-06");
    expect(result).toEqual(createEmptyDay());
  });

  it("returns stored data for a date key", () => {
    const day = makeDayWithScore(3);
    day.reflection = "test";
    setStorage({ "2026-04-06": day });

    const result = loadDayData("2026-04-06");
    expect(result.habits.meditation).toBe("done");
    expect(result.reflection).toBe("test");
  });

  it("returns empty day for a date with no data", () => {
    setStorage({ "2026-04-05": makeDayWithScore(1) });
    const result = loadDayData("2026-04-06");
    expect(result).toEqual(createEmptyDay());
  });

  it("handles corrupt localStorage gracefully", () => {
    localStorage.setItem(STORAGE_KEY, "not json");
    const result = loadDayData("2026-04-06");
    expect(result).toEqual(createEmptyDay());
  });
});

describe("loadWeekData", () => {
  it("returns 7 days", () => {
    const result = loadWeekData(new Date(2026, 3, 6));
    expect(result).toHaveLength(7);
  });

  it("ends with the given date", () => {
    const today = new Date(2026, 3, 6);
    const result = loadWeekData(today);
    expect(result[6].key).toBe("2026-04-06");
  });

  it("starts 6 days before the given date", () => {
    const today = new Date(2026, 3, 6);
    const result = loadWeekData(today);
    expect(result[0].key).toBe("2026-03-31");
  });

  it("returns stored data for days that have it", () => {
    const day = makeDayWithScore(2);
    setStorage({ "2026-04-04": day });

    const result = loadWeekData(new Date(2026, 3, 6));
    const april4 = result.find((d) => d.key === "2026-04-04");
    expect(april4?.data.habits.meditation).toBe("done");
  });

  it("returns empty days for days without data", () => {
    const result = loadWeekData(new Date(2026, 3, 6));
    for (const day of result) {
      expect(day.data).toEqual(createEmptyDay());
    }
  });
});

describe("loadMonthData", () => {
  it("returns only days with stored data", () => {
    setStorage({
      "2026-04-01": makeDayWithScore(1),
      "2026-04-15": makeDayWithScore(3),
      "2026-03-31": makeDayWithScore(5),
    });

    const result = loadMonthData(2026, 3); // April (0-indexed)
    expect(Object.keys(result)).toHaveLength(2);
    expect(result["2026-04-01"]).toBeDefined();
    expect(result["2026-04-15"]).toBeDefined();
    expect(result["2026-03-31"]).toBeUndefined();
  });

  it("returns empty object when no data stored", () => {
    expect(loadMonthData(2026, 3)).toEqual({});
  });

  it("handles February correctly", () => {
    setStorage({
      "2026-02-28": makeDayWithScore(1),
      "2026-02-29": makeDayWithScore(1), // not a leap year in 2026
    });
    const result = loadMonthData(2026, 1); // February
    expect(Object.keys(result)).toHaveLength(1);
    expect(result["2026-02-28"]).toBeDefined();
  });
});

describe("getStreak", () => {
  it("returns 0 when no data stored", () => {
    expect(getStreak(new Date(2026, 3, 6))).toBe(0);
  });

  it("returns 1 when only today has activity", () => {
    const today = new Date(2026, 3, 6);
    setStorage({ [getDateKey(today)]: makeDayWithScore(1) });
    expect(getStreak(today)).toBe(1);
  });

  it("counts consecutive days with at least one done/partial", () => {
    setStorage({
      "2026-04-06": makeDayWithScore(1),
      "2026-04-05": makeDayWithScore(2),
      "2026-04-04": makeDayWithScore(1),
    });
    expect(getStreak(new Date(2026, 3, 6))).toBe(3);
  });

  it("stops at a gap day", () => {
    setStorage({
      "2026-04-06": makeDayWithScore(1),
      "2026-04-05": makeDayWithScore(1),
      // gap on 04-04
      "2026-04-03": makeDayWithScore(1),
    });
    expect(getStreak(new Date(2026, 3, 6))).toBe(2);
  });

  it("starts from yesterday if today has no activity", () => {
    setStorage({
      "2026-04-05": makeDayWithScore(1),
      "2026-04-04": makeDayWithScore(1),
    });
    expect(getStreak(new Date(2026, 3, 6))).toBe(2);
  });

  it("treats all-missed day as no activity (breaks streak)", () => {
    const allMissed = createEmptyDay();
    for (const key of [
      "meditation",
      "smallTask",
      "workContainer",
      "exercise",
      "entertainment",
    ] as const) {
      allMissed.habits[key] = "missed";
    }
    setStorage({
      "2026-04-06": makeDayWithScore(1),
      "2026-04-05": allMissed,
    });
    expect(getStreak(new Date(2026, 3, 6))).toBe(1);
  });
});
