"use client";

import { resolveDynamicValue } from "@/lib/a2ui/parser";

interface A2UICheckBoxProps {
  label?: unknown;
  value?: unknown;
  dataModel: Record<string, unknown>;
  scopePath?: string;
  onLocalChange?: (path: string, value: unknown) => void;
}

export function A2UICheckBox({
  label,
  value,
  dataModel,
  scopePath,
  onLocalChange,
}: A2UICheckBoxProps) {
  const resolvedLabel = resolveDynamicValue<string>(label, dataModel, scopePath);
  const resolvedValue = resolveDynamicValue<boolean>(value, dataModel, scopePath);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (
      value &&
      typeof value === "object" &&
      "path" in (value as Record<string, unknown>) &&
      onLocalChange
    ) {
      onLocalChange((value as { path: string }).path, e.target.checked);
    }
  };

  return (
    <label className="flex items-center gap-2.5 cursor-pointer select-none group">
      <input
        type="checkbox"
        checked={!!resolvedValue}
        onChange={handleChange}
        className="h-4 w-4 rounded border-zinc-300 dark:border-zinc-600 text-blue-600 focus:ring-blue-500/40 transition-colors"
      />
      {resolvedLabel && (
        <span className="text-sm text-zinc-700 dark:text-zinc-300 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
          {String(resolvedLabel)}
        </span>
      )}
    </label>
  );
}
