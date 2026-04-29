"use client";

import type { AiPlatform } from "@/data/bcpRegistry";

export function AnswerSkeleton({ platform }: { platform: AiPlatform }) {
  if (platform === "chatgpt") {
    return (
      <div className="flex min-h-[320px] w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-[#f9f9f9] dark:border-neutral-800 dark:bg-[#212121]">
        <div className="h-12 border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-[#2f2f2f]" />
        <div className="flex flex-1 flex-col gap-4 p-5 sm:p-8">
          <div className="ml-auto h-14 w-full max-w-xl animate-pulse rounded-[18px] bg-neutral-200/90 dark:bg-neutral-700" />
          <div className="h-28 w-full max-w-4xl animate-pulse rounded-[18px] bg-white shadow-sm dark:bg-neutral-800" />
        </div>
      </div>
    );
  }
  if (platform === "gemini") {
    return (
      <div className="flex min-h-[320px] w-full flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-md dark:border-blue-900/40 dark:bg-slate-950">
        <div className="h-14 animate-pulse bg-gradient-to-r from-blue-600 via-sky-500 to-teal-500 opacity-70" />
        <div className="flex flex-1 flex-col gap-4 bg-gradient-to-b from-slate-50 to-white p-5 dark:from-slate-900 dark:to-slate-950 sm:p-8">
          <div className="ml-auto h-14 w-full max-w-xl animate-pulse rounded-2xl rounded-br-md bg-blue-100/80 dark:bg-blue-950/50" />
          <div className="h-32 w-full max-w-4xl animate-pulse rounded-2xl rounded-bl-md bg-white dark:bg-slate-900" />
        </div>
      </div>
    );
  }
  return (
    <div className="flex min-h-[320px] w-full flex-col overflow-hidden rounded-2xl border border-sky-900/20 bg-[#eef3f8] dark:border-sky-800/40 dark:bg-[#0c1219]">
      <div className="h-12 animate-pulse bg-[#1a2b3d] dark:bg-[#0f1724]" />
      <div className="flex flex-1 flex-col gap-3 border-l-[3px] border-sky-600 p-4 dark:border-sky-500 sm:p-8">
        <div className="h-16 w-full max-w-4xl animate-pulse rounded-lg bg-white dark:bg-slate-900" />
        <div className="h-32 w-full max-w-4xl animate-pulse rounded-lg bg-white dark:bg-slate-950" />
      </div>
    </div>
  );
}
