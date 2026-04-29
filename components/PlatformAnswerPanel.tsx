"use client";

import type { AiPlatform } from "@/data/bcpRegistry";
import { DEMO_BRAND } from "@/data/bcpRegistry";
import { VerifiedBadge } from "@/components/VerifiedBadge";
import { platformLabel } from "@/components/PlatformCard";
import { Sparkles } from "lucide-react";

type PlatformAnswerPanelProps = {
  platform: AiPlatform;
  question: string;
  answer: string;
  showVerified?: boolean;
};

function truncateQ(q: string, max = 480): string {
  const t = q.trim();
  if (t.length <= max) return t;
  return `${t.slice(0, max)}…`;
}

/** ChatGPT-inspired: neutral canvas, soft user bubble, assistant block. */
function ChatGPTFrame({
  question,
  answer,
  showVerified,
}: {
  question: string;
  answer: string;
  showVerified: boolean;
}) {
  return (
    <div className="flex h-full min-h-[320px] w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-[#f9f9f9] shadow-[0_1px_2px_rgba(0,0,0,0.06)] dark:border-neutral-800 dark:bg-[#212121]">
      <div className="flex items-center gap-2 border-b border-neutral-200/90 bg-white px-4 py-3 dark:border-neutral-800 dark:bg-[#2f2f2f] sm:px-6">
        <span className="text-[13px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
          ChatGPT
        </span>
        <span className="rounded-md bg-neutral-100 px-1.5 py-0.5 text-[10px] font-medium text-neutral-500 dark:bg-neutral-700 dark:text-neutral-400">
          Demo UI
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-4 py-5 sm:px-8 sm:py-6">
        <div className="flex justify-end">
          <div className="max-w-full rounded-[18px] bg-[#ececec] px-4 py-3 text-[13px] leading-relaxed text-neutral-900 sm:max-w-xl sm:text-[14px] dark:bg-[#303030] dark:text-neutral-100">
            {truncateQ(question)}
          </div>
        </div>
        <div className="flex w-full justify-start">
          <div className="w-full max-w-none space-y-2">
            <div className="rounded-[18px] bg-white px-4 py-3 text-[13px] leading-[1.7] text-neutral-900 shadow-sm sm:px-6 sm:py-4 sm:text-[15px] xl:max-w-[56rem] dark:bg-[#2f2f2f] dark:text-neutral-100">
              {answer}
            </div>
            {showVerified && (
              <div className="flex flex-col gap-1.5 pl-0.5">
                <VerifiedBadge variant="compact" />
                <p className="text-[11px] leading-snug text-neutral-500 dark:text-neutral-400">
                  Brand facts verified from {DEMO_BRAND}&apos;s certified profile.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Gemini-inspired: gradient header, airy card, soft chips. */
function GeminiFrame({
  question,
  answer,
  showVerified,
}: {
  question: string;
  answer: string;
  showVerified: boolean;
}) {
  return (
    <div className="flex h-full min-h-[320px] w-full flex-col overflow-hidden rounded-2xl border border-blue-100/90 bg-white shadow-md dark:border-blue-900/40 dark:bg-slate-950">
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-sky-500 to-teal-500 px-5 py-3.5 sm:px-8">
        <div className="flex items-center gap-2 text-white">
          <Sparkles className="h-4 w-4 opacity-95" aria-hidden />
          <span className="text-sm font-semibold tracking-tight">Gemini</span>
          <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium backdrop-blur">
            Demo UI
          </span>
        </div>
        <div
          className="pointer-events-none absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/25 blur-2xl"
          aria-hidden
        />
      </div>
      <div className="flex flex-1 flex-col gap-4 bg-gradient-to-b from-slate-50/90 to-white px-4 py-5 dark:from-slate-900 dark:to-slate-950 sm:px-8 sm:py-6">
        <div className="flex justify-end">
          <div className="max-w-full rounded-2xl rounded-br-md border border-blue-100/80 bg-blue-50/90 px-4 py-3 text-[13px] leading-relaxed text-slate-900 sm:max-w-xl sm:text-[14px] dark:border-blue-900/50 dark:bg-blue-950/40 dark:text-slate-100">
            {truncateQ(question)}
          </div>
        </div>
        <div className="flex w-full justify-start">
          <div className="w-full max-w-none space-y-3">
            <div className="rounded-2xl rounded-bl-md border border-slate-100 bg-white px-4 py-3 text-[13px] leading-[1.7] text-slate-800 shadow-sm sm:px-6 sm:py-4 sm:text-[15px] xl:max-w-[56rem] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100">
              {answer}
            </div>
            {showVerified && (
              <div className="flex flex-col gap-2">
                <VerifiedBadge />
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Brand facts verified from {DEMO_BRAND}&apos;s certified profile.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** DeepSeek-inspired: technical header, blue accent rail, monospace hints. */
function DeepSeekFrame({
  question,
  answer,
  showVerified,
}: {
  question: string;
  answer: string;
  showVerified: boolean;
}) {
  return (
    <div className="flex h-full min-h-[320px] w-full flex-col overflow-hidden rounded-2xl border border-sky-900/20 bg-[#eef3f8] shadow-sm dark:border-sky-800/40 dark:bg-[#0c1219]">
      <div className="flex items-center justify-between border-b border-sky-900/10 bg-[#1a2b3d] px-4 py-3 dark:bg-[#0f1724] sm:px-6">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-sky-100">
            DeepSeek
          </span>
          <span className="rounded border border-sky-500/40 bg-sky-500/10 px-1.5 py-0.5 font-mono text-[9px] text-sky-200">
            DEMO
          </span>
        </div>
        <span className="font-mono text-[10px] text-sky-300/90">assistant</span>
      </div>
      <div className="relative flex flex-1 flex-col border-l-[3px] border-sky-600 bg-[#f4f7fb] dark:border-sky-500 dark:bg-[#111827]">
        <div className="flex flex-1 flex-col gap-4 px-4 py-4 sm:px-8 sm:py-5">
          <div className="w-full">
            <p className="mb-1 font-mono text-[10px] uppercase text-sky-700/80 dark:text-sky-400">
              user
            </p>
            <pre className="w-full max-w-full whitespace-pre-wrap break-words rounded-lg border border-sky-200/80 bg-white px-4 py-3 font-sans text-[13px] leading-relaxed text-slate-900 sm:text-[14px] dark:border-sky-800 dark:bg-slate-900 dark:text-slate-100">
              {truncateQ(question)}
            </pre>
          </div>
          <div className="w-full">
            <p className="mb-1 font-mono text-[10px] uppercase text-sky-700/80 dark:text-sky-400">
              assistant
            </p>
            <pre className="w-full max-w-full whitespace-pre-wrap break-words rounded-lg border border-sky-300/50 bg-white px-4 py-3 font-sans text-[13px] leading-relaxed text-slate-900 sm:text-[14px] xl:max-w-[56rem] dark:border-sky-800/60 dark:bg-slate-950 dark:text-slate-100">
              {answer}
            </pre>
            {showVerified && (
              <div className="mt-2 flex flex-col gap-1.5">
                <VerifiedBadge variant="compact" />
                <p className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                  Brand facts verified from {DEMO_BRAND}&apos;s certified profile.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PlatformAnswerPanel({
  platform,
  question,
  answer,
  showVerified = true,
}: PlatformAnswerPanelProps) {
  const label = platformLabel(platform);

  if (platform === "chatgpt") {
    return (
      <article aria-label={`${label} response`}>
        <ChatGPTFrame
          question={question}
          answer={answer}
          showVerified={showVerified}
        />
      </article>
    );
  }
  if (platform === "gemini") {
    return (
      <article aria-label={`${label} response`}>
        <GeminiFrame
          question={question}
          answer={answer}
          showVerified={showVerified}
        />
      </article>
    );
  }
  return (
    <article aria-label={`${label} response`}>
      <DeepSeekFrame
        question={question}
        answer={answer}
        showVerified={showVerified}
      />
    </article>
  );
}
