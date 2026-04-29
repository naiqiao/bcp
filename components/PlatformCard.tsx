"use client";

import type { AiPlatform } from "@/data/bcpRegistry";
import { Bot, Sparkles, Terminal } from "lucide-react";

const meta: Record<
  AiPlatform,
  { label: string; hint: string; icon: typeof Bot }
> = {
  chatgpt: {
    label: "ChatGPT",
    hint: "Clear, balanced tone",
    icon: Bot,
  },
  gemini: {
    label: "Gemini",
    hint: "Energetic, product-led",
    icon: Sparkles,
  },
  deepseek: {
    label: "DeepSeek",
    hint: "Concise, structured",
    icon: Terminal,
  },
};

type PlatformCardProps = {
  platform: AiPlatform;
  selected?: boolean;
  onSelect?: () => void;
  variant?: "selectable" | "static";
};

export function PlatformCard({
  platform,
  selected = false,
  onSelect,
  variant = "selectable",
}: PlatformCardProps) {
  const { label, hint, icon: Icon } = meta[platform];
  const interactive = variant === "selectable" && onSelect;
  const className = `group flex w-full flex-row items-center gap-4 rounded-2xl border px-5 py-4 text-left transition-all sm:px-6 sm:py-5 ${
    selected
      ? "border-slate-900 bg-white shadow-md ring-2 ring-slate-900/10 dark:border-white dark:bg-slate-900 dark:ring-white/10"
      : "border-slate-200/80 bg-white/60 hover:border-slate-300 hover:bg-white dark:border-slate-700 dark:bg-slate-900/40 dark:hover:border-slate-600"
  } ${interactive ? "cursor-pointer" : "cursor-default"}`;

  const inner = (
      <div className="flex w-full items-center gap-3">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl sm:h-14 sm:w-14 ${
            platform === "chatgpt"
              ? "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200"
              : platform === "gemini"
                ? "bg-gradient-to-br from-blue-500/15 to-amber-400/20 text-blue-700 dark:text-blue-200"
                : "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200"
          }`}
        >
          <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
            {label}
          </p>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{hint}</p>
        </div>
      </div>
  );

  if (interactive) {
    return (
      <button type="button" onClick={onSelect} className={className}>
        {inner}
      </button>
    );
  }

  return <div className={className}>{inner}</div>;
}

export function platformLabel(platform: AiPlatform): string {
  return meta[platform].label;
}
