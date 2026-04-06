"use client";

import { useState, useCallback } from "react";
import {
  DayData,
  createEmptyDay,
  getDateKey,
  sanitizeDayData,
  sanitizeStore,
} from "./types";

const STORAGE_KEY = "daily-tracker";

function loadAll(): Record<string, DayData> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return sanitizeStore(parsed);
  } catch {
    return {};
  }
}

function saveAll(data: Record<string, DayData>) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Storage full or unavailable — fail silently
  }
}

export function useHabitStore(date: Date) {
  const key = getDateKey(date);
  const [prevKey, setPrevKey] = useState(key);
  const [dayData, setDayData] = useState<DayData>(() => {
    const all = loadAll();
    return all[key] ? sanitizeDayData(all[key]) : createEmptyDay();
  });

  if (prevKey !== key) {
    setPrevKey(key);
    const all = loadAll();
    setDayData(all[key] ? sanitizeDayData(all[key]) : createEmptyDay());
  }

  const update = useCallback(
    (updater: (prev: DayData) => DayData) => {
      setDayData((prev) => {
        const next = updater(prev);
        const all = loadAll();
        all[key] = next;
        saveAll(all);
        return next;
      });
    },
    [key],
  );

  return { dayData, update };
}

export function loadDayData(dateKey: string): DayData {
  const all = loadAll();
  return all[dateKey] ?? createEmptyDay();
}

export function loadWeekData(today: Date): { key: string; data: DayData }[] {
  const all = loadAll();
  const days: { key: string; data: DayData }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const k = getDateKey(d);
    days.push({ key: k, data: all[k] ?? createEmptyDay() });
  }
  return days;
}

export function loadMonthData(
  year: number,
  month: number,
): Record<string, DayData> {
  const all = loadAll();
  const result: Record<string, DayData> = {};
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= daysInMonth; d++) {
    const k = getDateKey(new Date(year, month, d));
    if (all[k]) result[k] = all[k];
  }
  return result;
}

export function getStreak(today: Date): number {
  const all = loadAll();
  let streak = 0;
  const d = new Date(today);

  // Check today first
  const todayKey = getDateKey(d);
  const todayData = all[todayKey];
  if (
    !todayData ||
    Object.values(todayData.habits).every(
      (s) => s !== "done" && s !== "partial",
    )
  ) {
    // Today is empty — start checking from yesterday
    d.setDate(d.getDate() - 1);
  }

  // Count backwards
  for (let i = 0; i < 365; i++) {
    const k = getDateKey(d);
    const data = all[k];
    if (
      data &&
      Object.values(data.habits).some((s) => s === "done" || s === "partial")
    ) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}
