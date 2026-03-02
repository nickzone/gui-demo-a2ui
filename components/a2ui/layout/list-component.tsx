"use client";

interface A2UIListProps {
  children: React.ReactNode;
}

export function A2UIList({ children }: A2UIListProps) {
  return (
    <div className="flex flex-col divide-y divide-zinc-200 dark:divide-zinc-700">
      {children}
    </div>
  );
}
