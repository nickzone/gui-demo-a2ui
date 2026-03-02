"use client";

import { resolveDynamicValue } from "@/lib/a2ui/parser";

interface A2UITextFieldProps {
  label?: unknown;
  value?: unknown;
  variant?: string;
  dataModel: Record<string, unknown>;
  scopePath?: string;
  surfaceId: string;
  onLocalChange?: (path: string, value: unknown) => void;
}

export function A2UITextField({
  label,
  value,
  variant,
  dataModel,
  scopePath,
  onLocalChange,
}: A2UITextFieldProps) {
  const resolvedLabel = resolveDynamicValue<string>(label, dataModel, scopePath);
  const resolvedValue = resolveDynamicValue<string>(value, dataModel, scopePath);

  const isTextArea = variant === "longText";
  const inputType =
    variant === "number"
      ? "number"
      : variant === "date"
        ? "date"
        : variant === "obscured"
          ? "password"
          : "text";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (
      value &&
      typeof value === "object" &&
      "path" in (value as Record<string, unknown>) &&
      onLocalChange
    ) {
      const path = (value as { path: string }).path;
      onLocalChange(path, e.target.value);
    }
  };

  const baseStyle =
    "w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-colors";

  return (
    <div className="flex flex-col gap-1.5">
      {resolvedLabel && (
        <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {String(resolvedLabel)}
        </label>
      )}
      {isTextArea ? (
        <textarea
          className={`${baseStyle} min-h-[80px] resize-y`}
          value={resolvedValue !== undefined ? String(resolvedValue) : ""}
          onChange={handleChange}
          placeholder={resolvedLabel ? String(resolvedLabel) : ""}
        />
      ) : (
        <input
          className={baseStyle}
          type={inputType}
          value={resolvedValue !== undefined ? String(resolvedValue) : ""}
          onChange={handleChange}
          placeholder={resolvedLabel ? String(resolvedLabel) : ""}
        />
      )}
    </div>
  );
}
