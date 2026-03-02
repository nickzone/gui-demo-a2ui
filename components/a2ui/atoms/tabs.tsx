"use client";

import { useState } from "react";
import { resolveDynamicValue } from "@/lib/a2ui/parser";

interface TabItemDef {
  title: unknown;
  child: string;
}

interface A2UITabsProps {
  tabItems: TabItemDef[];
  dataModel: Record<string, unknown>;
  scopePath?: string;
  renderChild: (childId: string) => React.ReactNode;
}

export function A2UITabs({ tabItems, dataModel, scopePath, renderChild }: A2UITabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!tabItems || tabItems.length === 0) return null;

  return (
    <div className="flex flex-col gap-0">
      <div className="flex border-b border-zinc-200 dark:border-zinc-700">
        {tabItems.map((item, idx) => {
          const title = resolveDynamicValue<string>(item.title, dataModel, scopePath);
          return (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              type="button"
              className={`px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px ${
                idx === activeIndex
                  ? "border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400"
                  : "border-transparent text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
              }`}
            >
              {title ? String(title) : `Tab ${idx + 1}`}
            </button>
          );
        })}
      </div>
      <div className="pt-4">
        {tabItems[activeIndex] && renderChild(tabItems[activeIndex].child)}
      </div>
    </div>
  );
}
