"use client";

interface ReflectionBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export default function ReflectionBox({ value, onChange }: ReflectionBoxProps) {
  return (
    <div className="rounded-xl border-2 border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
      <label className="mb-2 block text-sm font-medium text-gray-600 dark:text-gray-400">
        Today my mind was mostly...
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Calm, scattered, focused, anxious, grateful..."
        rows={3}
        className="w-full resize-none rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-800 placeholder-gray-400 focus:border-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-300 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-200 dark:placeholder-gray-500 dark:focus:border-blue-600 dark:focus:ring-blue-600"
      />
    </div>
  );
}
