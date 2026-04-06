# Daily Tracker

A minimal personal habit tracker to avoid "zero days". Track 5 daily habits, reflect on your mindset, and build consistency — all in the browser with no backend.

## Features

- **5 Daily Habits** — Meditation, Cleaning, Work, Exercise, Entertainment
- **Status Tracking** — Done, Partial, or Missed for each habit
- **Daily Score** — Supportive messages based on progress (0–5)
- **Wake-up Mode** — 5 AM or 9 AM routines with suggested flows
- **Daily Reflection** — Short journal entry saved per day
- **Weekly Overview** — 7-day grid with streak counter and stats
- **No Zero Days** — Gentle reminders when nothing is tracked
- **Dark Mode** — Follows system preference
- **Offline-first** — All data stored in localStorage

## Tech Stack

- Next.js 16 (App Router)
- React 19, TypeScript 5
- Tailwind CSS 4

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run lint` | Lint |

## Project Structure

```
app/          → Page and layout (single page app)
components/   → HabitCard, DailyScore, ReflectionBox, WakeModePanel, WeeklyGrid
lib/types.ts  → Data model, constants, validation helpers
lib/storage.ts→ localStorage hook and utilities
```

## Data Storage

All data lives in `localStorage` under the key `daily-tracker`, keyed by date (`YYYY-MM-DD`). Data is validated on read — corrupted or missing values fall back to safe defaults.
