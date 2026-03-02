"use client";

import { resolveDynamicValue } from "@/lib/a2ui/parser";

interface ChoiceOption {
  label: unknown;
  value: string;
}

interface A2UIChoicePickerProps {
  variant?: string;
  options: ChoiceOption[];
  value?: unknown;
  dataModel: Record<string, unknown>;
  scopePath?: string;
  onLocalChange?: (path: string, value: unknown) => void;
}

export function A2UIChoicePicker({
  variant,
  options,
  value,
  dataModel,
  scopePath,
  onLocalChange,
}: A2UIChoicePickerProps) {
  const resolvedValue = resolveDynamicValue<string | string[]>(value, dataModel, scopePath);
  const selectedValues = Array.isArray(resolvedValue)
    ? resolvedValue
    : resolvedValue
      ? [resolvedValue]
      : [];

  const isMutuallyExclusive = variant !== "multiSelect";

  const handleSelect = (optionValue: string) => {
    if (
      value &&
      typeof value === "object" &&
      "path" in (value as Record<string, unknown>) &&
      onLocalChange
    ) {
      const path = (value as { path: string }).path;
      if (isMutuallyExclusive) {
        onLocalChange(path, [optionValue]);
      } else {
        const newValues = selectedValues.includes(optionValue)
          ? selectedValues.filter((v) => v !== optionValue)
          : [...selectedValues, optionValue];
        onLocalChange(path, newValues);
      }
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const label = resolveDynamicValue<string>(opt.label, dataModel, scopePath);
        const isSelected = selectedValues.includes(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => handleSelect(opt.value)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              isSelected
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-600"
            }`}
          >
            {label ? String(label) : opt.value}
          </button>
        );
      })}
    </div>
  );
}
