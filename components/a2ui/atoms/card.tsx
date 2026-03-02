"use client";

interface A2UICardProps {
  children: React.ReactNode;
}

export function A2UICard({ children }: A2UICardProps) {
  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 p-6 shadow-sm">
      {children}
    </div>
  );
}
