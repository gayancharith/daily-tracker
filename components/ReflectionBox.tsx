"use client";

interface ReflectionBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ReflectionBox({ value, onChange }: ReflectionBoxProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm dark:border-gray-700/60 dark:bg-gray-800/80">
      <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
        Today my mind was mostly...
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Calm, scattered, focused, anxious, grateful..."
        rows={3}
        className="w-full resize-none rounded-xl border border-gray-100 bg-gray-50/60 p-4 text-sm leading-relaxed text-gray-700 placeholder-gray-300 transition-all duration-300 focus:border-blue-200 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100 dark:border-gray-600 dark:bg-gray-700/40 dark:text-gray-200 dark:placeholder-gray-500 dark:focus:border-blue-700 dark:focus:bg-gray-700/60 dark:focus:ring-blue-900/30"
      />
    </div>
  );
}
