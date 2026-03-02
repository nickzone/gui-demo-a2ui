"use client";

import { useState, useCallback } from "react";

interface A2UIModalProps {
  entryPointChild: React.ReactNode;
  contentChild: React.ReactNode;
}

export function A2UIModal({ entryPointChild, contentChild }: A2UIModalProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = useCallback(() => setIsOpen(true), []);
  const handleClose = useCallback(() => setIsOpen(false), []);

  return (
    <>
      <div onClick={handleOpen} className="cursor-pointer inline-block">
        {entryPointChild}
      </div>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />
          <div className="relative z-10 w-full max-w-lg mx-4 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 p-6 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={handleClose}
              type="button"
              className="absolute top-3 right-3 p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors"
            >
              ✕
            </button>
            {contentChild}
          </div>
        </div>
      )}
    </>
  );
}
