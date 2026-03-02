"use client";

import { resolveDynamicValue } from "@/lib/a2ui/parser";

interface A2UITextProps {
  text: unknown;
  variant?: string;
  dataModel: Record<string, unknown>;
  scopePath?: string;
}

const variantStyles: Record<string, string> = {
  h1: "text-3xl font-bold tracking-tight",
  h2: "text-2xl font-semibold tracking-tight",
  h3: "text-xl font-semibold",
  h4: "text-lg font-medium",
  h5: "text-base font-medium",
  caption: "text-sm text-muted-foreground",
  body: "text-base",
};

export function A2UIText({ text, variant, dataModel, scopePath }: A2UITextProps) {
  const resolved = resolveDynamicValue<string>(text, dataModel, scopePath);
  const displayText = resolved !== undefined ? String(resolved) : "";
  const style = variantStyles[variant ?? "body"] ?? variantStyles.body;

  if (displayText.startsWith("# ")) {
    return <h1 className={variantStyles.h1}>{displayText.slice(2)}</h1>;
  }
  if (displayText.startsWith("## ")) {
    return <h2 className={variantStyles.h2}>{displayText.slice(3)}</h2>;
  }

  if (variant === "h1") return <h1 className={style}>{displayText}</h1>;
  if (variant === "h2") return <h2 className={style}>{displayText}</h2>;
  if (variant === "h3") return <h3 className={style}>{displayText}</h3>;
  if (variant === "h4") return <h4 className={style}>{displayText}</h4>;
  if (variant === "h5") return <h5 className={style}>{displayText}</h5>;
  return <p className={style}>{displayText}</p>;
}
