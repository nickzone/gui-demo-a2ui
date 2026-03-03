"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { useChat } from "@ai-sdk/react";
import { Send, Loader2, Sparkles, RotateCcw } from "lucide-react";
import { A2UIProvider, useA2UI } from "./a2ui/provider";
import { AllSurfaces } from "./a2ui/surface";
import type { AppUIMessage } from "@/lib/a2ui/ui-message-types";

const PRESET_PROMPTS = [
  {
    label: "联系表单",
    icon: "📝",
    prompt: "Generate a contact form with name, email, phone fields and a submit button",
  },
  {
    label: "待办清单",
    icon: "✅",
    prompt: "Generate a todo list with 3 sample items, each with a checkbox, and an input field to add new items",
  },
  {
    label: "用户档案",
    icon: "👤",
    prompt: "Generate a user profile card with avatar placeholder, name, title, email, and bio fields with edit capability",
  },
  {
    label: "仪表盘",
    icon: "📊",
    prompt: "Generate a dashboard with tabs for Overview, Analytics, and Settings. Each tab should have relevant content cards with stats",
  },
  {
    label: "执行代码",
    icon: "🐍",
    prompt: "Execute Python code to calculate the first 20 Fibonacci numbers and display the result",
  },
  {
    label: "登录页面",
    icon: "🔐",
    prompt: "Generate a login form with email and password fields, a remember-me checkbox, and login button",
  },
];

function ChatInner() {
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRafRef = useRef<number>(0);
  const { processMessage, dispatch } = useA2UI();

  const { messages, sendMessage, status } = useChat<AppUIMessage>({
    onData: (dataPart) => {
      if (dataPart.type === "data-a2ui") {
        processMessage(dataPart.data);
      }
    },
  });

  const isLoading = status === "streaming" || status === "submitted";

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const isNearBottom =
      container.scrollHeight - container.scrollTop - container.clientHeight < 120;

    if (isNearBottom) {
      cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = requestAnimationFrame(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      });
    }
  }, [messages]);

  const handleSubmit = useCallback(
    (text: string) => {
      if (!text.trim() || isLoading) return;
      sendMessage({ text: text.trim() });
      setInputValue("");
    },
    [isLoading, sendMessage]
  );

  const handlePreset = useCallback(
    (prompt: string) => {
      if (isLoading) return;
      sendMessage({ text: prompt });
    },
    [isLoading, sendMessage]
  );

  const handleAction = useCallback(
    (action: { name: string; context?: Record<string, unknown> }) => {
      sendMessage({
        text: `[User Action] ${action.name}: ${JSON.stringify(action.context ?? {})}`,
      });
    },
    [sendMessage]
  );

  const handleReset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, [dispatch]);

  return (
    <div className="flex flex-col h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Header */}
      <header className="shrink-0 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <Sparkles size={16} className="text-white" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                A2UI Agent Demo
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Google A2UI Protocol &middot; AG-UI &middot; AI SDK v6 &middot; E2B
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
              A2UI v0.9
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
              Next.js 16
            </span>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 overflow-hidden flex">
        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          {/* Chat panel */}
          <div className="flex-1 flex flex-col min-w-0 border-r border-zinc-200 dark:border-zinc-800">
            <div ref={scrollContainerRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 && (
                <div className="flex flex-col items-center justify-center h-full gap-6">
                  <div className="text-center space-y-2">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-linear-to-br from-blue-500/10 to-violet-600/10 dark:from-blue-500/20 dark:to-violet-600/20 flex items-center justify-center">
                      <Sparkles size={28} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                      描述你想要的 UI
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-md">
                      AI Agent 将基于 A2UI 协议，使用原子组件动态生成交互式界面
                    </p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-lg">
                    {PRESET_PROMPTS.map((preset) => (
                      <button
                        key={preset.label}
                        onClick={() => handlePreset(preset.prompt)}
                        disabled={isLoading}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800/50 text-sm text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 hover:border-zinc-300 dark:hover:border-zinc-600 transition-all disabled:opacity-50"
                      >
                        <span>{preset.icon}</span>
                        <span>{preset.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200"
                    }`}
                  >
                    {msg.parts?.map((part, i) => {
                      if (part.type === "text") {
                        return (
                          <div key={`${msg.id}-${i}`} className="whitespace-pre-wrap">
                            {(part as { text: string }).text}
                          </div>
                        );
                      }
                      if (part.type === "data-a2ui") {
                        return (
                          <div
                            key={`${msg.id}-${i}`}
                            className="flex items-center gap-1.5 text-xs opacity-70 mt-1"
                          >
                            <Sparkles size={12} />
                            <span>A2UI 组件已推送 →</span>
                          </div>
                        );
                      }
                      // Tool call parts: show loading / code output
                      const p = part as Record<string, unknown>;
                      const partType = p.type as string | undefined;
                      if (partType?.startsWith("tool-")) {
                        if (p.state === "output-available") {
                          const output = p.output as Record<string, unknown> | undefined;
                          if (output?.stdout !== undefined) {
                            return (
                              <div
                                key={`${msg.id}-${i}`}
                                className="mt-2 p-2 rounded-lg bg-zinc-900 text-green-400 text-xs font-mono whitespace-pre-wrap overflow-x-auto"
                              >
                                {String(output.stdout || output.error || "No output")}
                              </div>
                            );
                          }
                          if (output?.protocol === "a2ui") {
                            return (
                              <div
                                key={`${msg.id}-${i}`}
                                className="flex items-center gap-1.5 text-xs opacity-70 mt-1"
                              >
                                <Sparkles size={12} />
                                <span>已生成 A2UI 界面 →</span>
                              </div>
                            );
                          }
                        }
                        if (p.state === "input-available" || p.state === "input-streaming") {
                          return (
                            <div key={`${msg.id}-${i}`} className="flex items-center gap-1.5 text-xs opacity-60 mt-1">
                              <Loader2 size={12} className="animate-spin" />
                              <span>正在生成...</span>
                            </div>
                          );
                        }
                      }
                      return null;
                    })}
                  </div>
                </div>
              ))}

              {isLoading && messages.length > 0 && messages[messages.length - 1]?.role === "user" && (
                <div className="flex justify-start">
                  <div className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-4 py-2.5">
                    <Loader2 size={16} className="animate-spin text-blue-500" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="shrink-0 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSubmit(inputValue);
                }}
                className="flex gap-2 max-w-3xl mx-auto"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="描述你想要生成的 UI..."
                  disabled={isLoading}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-600 bg-zinc-50 dark:bg-zinc-800 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition-colors disabled:opacity-50 disabled:hover:bg-blue-600 flex items-center gap-1.5"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </div>

          {/* A2UI Preview panel */}
          <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-zinc-900">
            <div className="shrink-0 px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  A2UI 渲染预览
                </span>
              </div>
              <button
                onClick={handleReset}
                className="p-1.5 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="重置预览"
              >
                <RotateCcw size={14} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <A2UIPreview onAction={handleAction} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function A2UIPreview({
  onAction,
}: {
  onAction: (action: { name: string; context?: Record<string, unknown> }) => void;
}) {
  const { state } = useA2UI();
  const hasSurfaces = state.surfaces.size > 0;

  if (!hasSurfaces) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
          <Sparkles size={20} className="text-zinc-400" />
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
            等待 Agent 生成 UI
          </p>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
            A2UI 组件将在此处实时渲染
          </p>
        </div>
      </div>
    );
  }

  return <AllSurfaces onAction={onAction} />;
}

export function Chat() {
  return (
    <A2UIProvider>
      <ChatInner />
    </A2UIProvider>
  );
}
