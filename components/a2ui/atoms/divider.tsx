"use client";

interface A2UIDividerProps {
  axis?: string;
}

export function A2UIDivider({ axis }: A2UIDividerProps) {
  if (axis === "vertical") {
    return <div className="w-px self-stretch bg-zinc-200 dark:bg-zinc-700" />;
  }
  return <hr className="border-zinc-200 dark:border-zinc-700 my-2" />;
}
