"use client";

import { resolveDynamicValue } from "@/lib/a2ui/parser";

interface A2UISliderProps {
  value?: unknown;
  min?: number;
  max?: number;
  step?: number;
  label?: unknown;
  dataModel: Record<string, unknown>;
  scopePath?: string;
  onLocalChange?: (path: string, value: unknown) => void;
}

export function A2UISlider({
  value,
  min = 0,
  max = 100,
  step = 1,
  label,
  dataModel,
  scopePath,
  onLocalChange,
}: A2UISliderProps) {
  const resolvedLabel = resolveDynamicValue<string>(label, dataModel, scopePath);
  const resolvedValue = resolveDynamicValue<number>(value, dataModel, scopePath) ?? min;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (
      value &&
      typeof value === "object" &&
      "path" in (value as Record<string, unknown>) &&
      onLocalChange
    ) {
      onLocalChange((value as { path: string }).path, Number(e.target.value));
    }
  };

  return (
    <div className="flex flex-col gap-1.5">
      {resolvedLabel && (
        <div className="flex justify-between items-center">
          <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
            {String(resolvedLabel)}
          </label>
          <span className="text-sm text-zinc-500 tabular-nums">{resolvedValue}</span>
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={resolvedValue}
        onChange={handleChange}
        className="w-full h-2 rounded-lg appearance-none bg-zinc-200 dark:bg-zinc-700 accent-blue-600 cursor-pointer"
      />
    </div>
  );
}
