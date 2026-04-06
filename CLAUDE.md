# CLAUDE.md

## Project Overview

Daily Tracker — a minimal personal habit tracker for avoiding "zero days". Tracks 5 daily habits with done/partial/missed status. No backend, no auth — all data in localStorage.

## Tech Stack

- Next.js 16 (App Router)
- React 19, TypeScript 5
- Tailwind CSS 4
- localStorage for persistence
- No backend or database

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — lint
- `npm test` — run unit tests (Vitest)
- `npm run test:watch` — run tests in watch mode

## Project Structure

- `app/` — Next.js App Router (single page app)
- `components/` — HabitCard, DailyScore, ReflectionBox, WakeModePanel, WeeklyGrid, MonthlyView
- `lib/types.ts` — Data model, constants, helpers
- `lib/storage.ts` — localStorage hook and utilities

## Data Model

All data stored under localStorage key `"daily-tracker"`, keyed by date (`YYYY-MM-DD`). Each day has: wakeMode, 5 habit statuses, and a reflection string.

## Code Conventions

- ESLint with `eslint-config-next`
- All components are client components (`'use client'`)
- Dark mode via `prefers-color-scheme`

## Gotchas

- **Hydration**: `new Date()` in render body causes SSR mismatch. Use `useSyncExternalStore(emptySubscribe, () => true, () => false)` for mounted checks — not `useEffect` + `setState`
- **Lint**: `react-hooks/set-state-in-effect` rule blocks `setState` inside `useEffect`. To sync state on prop/key change, use React's "adjust state during render" pattern with a tracked previous value
- **Testing**: Vitest + happy-dom (not jsdom — jsdom has ESM/CJS issues with current Node). `globals: true` is set so `vi` works without import. happy-dom renders duplicate text nodes — use `getAllByText`/`getAllByRole` instead of `getByText`

## Quality Checks

- After any change, run `npm run lint` and verify it passes with no errors or warnings
- After any change, run `npm test` and verify all tests pass
- After any change, verify it does not introduce unnecessary re-renders or performance regressions
- Keep localStorage reads/writes minimal — avoid reading on every keystroke if avoidable
- Prefer passing props over re-reading storage when data is already available in a parent
