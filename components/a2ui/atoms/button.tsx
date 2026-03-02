"use client";

interface A2UIButtonProps {
  variant?: string;
  action?: {
    event?: { name: string; context?: Record<string, unknown> };
    functionCall?: { call: string; args?: Record<string, unknown> };
  };
  onAction?: (action: { name: string; context?: Record<string, unknown> }) => void;
  children: React.ReactNode;
}

const variantStyles: Record<string, string> = {
  primary:
    "bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-colors shadow-sm",
  secondary:
    "bg-zinc-200 dark:bg-zinc-700 hover:bg-zinc-300 dark:hover:bg-zinc-600 text-zinc-900 dark:text-zinc-100 font-medium px-4 py-2 rounded-lg transition-colors",
  text: "text-blue-600 dark:text-blue-400 hover:underline px-4 py-2 transition-colors",
};

export function A2UIButton({ variant, action, onAction, children }: A2UIButtonProps) {
  const style = variantStyles[variant ?? "primary"] ?? variantStyles.primary;

  const handleClick = () => {
    if (action?.event && onAction) {
      onAction({ name: action.event.name, context: action.event.context });
    }
  };

  return (
    <button className={style} onClick={handleClick} type="button">
      {children}
    </button>
  );
}
