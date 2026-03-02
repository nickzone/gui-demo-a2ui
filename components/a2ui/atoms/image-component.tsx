"use client";

import { resolveDynamicValue } from "@/lib/a2ui/parser";

interface A2UIImageProps {
  url: unknown;
  alt?: unknown;
  dataModel: Record<string, unknown>;
  scopePath?: string;
}

export function A2UIImage({ url, alt, dataModel, scopePath }: A2UIImageProps) {
  const resolvedUrl = resolveDynamicValue<string>(url, dataModel, scopePath);
  const resolvedAlt = resolveDynamicValue<string>(alt, dataModel, scopePath);

  if (!resolvedUrl) {
    return (
      <div className="w-full h-32 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400">
        No image
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={String(resolvedUrl)}
      alt={resolvedAlt ? String(resolvedAlt) : ""}
      className="rounded-lg max-w-full h-auto object-cover"
    />
  );
}
