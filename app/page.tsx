"use client";

import { useCallback, useEffect, useState } from "react";
import { AnswerSkeleton } from "@/components/AnswerSkeleton";
import { BCPFlowDiagram } from "@/components/BCPFlowDiagram";
import { CustomFactsPanel } from "@/components/CustomFactsPanel";
import { DemoQuestionBox } from "@/components/DemoQuestionBox";
import { PlatformAnswerPanel } from "@/components/PlatformAnswerPanel";
import { PlatformCard } from "@/components/PlatformCard";
import {
  DEFAULT_DEMO_QUESTION,
  DEMO_BRAND,
  type AiPlatform,
  type CustomBrandFact,
  type IcpContext,
  generatePlatformAnswer,
  selectFactsForQuestion,
} from "@/data/bcpRegistry";
import { ICP_SEGMENT_LABELS, ICP_SEGMENTS } from "@/lib/bcp/types";
import {
  DEFAULT_EXTRA_FACTS,
  loadOverlay,
  saveOverlay,
} from "@/lib/bcp/storage/overlay-local";
import { Loader2, Shield } from "lucide-react";

const PLATFORMS: AiPlatform[] = ["chatgpt", "gemini", "deepseek"];

export default function HomePage() {
  const [question, setQuestion] = useState(DEFAULT_DEMO_QUESTION);
  const [customFacts, setCustomFacts] =
    useState<CustomBrandFact[]>(DEFAULT_EXTRA_FACTS);
  const [canPersist, setCanPersist] = useState(false);

  useEffect(() => {
    setCustomFacts(loadOverlay());
    const id = requestAnimationFrame(() => setCanPersist(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!canPersist) return;
    const id = window.setTimeout(() => saveOverlay(customFacts), 450);
    return () => window.clearTimeout(id);
  }, [customFacts, canPersist]);
  const [loading, setLoading] = useState(false);
  const [answers, setAnswers] = useState<Record<AiPlatform, string> | null>(
    null
  );
  const [answerGeneration, setAnswerGeneration] = useState(0);
  const [lastAskedQuestion, setLastAskedQuestion] = useState("");
  const [icpContext, setIcpContext] = useState<IcpContext>("saas");

  const runDemo = useCallback(() => {
    const q = question.trim() || DEFAULT_DEMO_QUESTION;
    setQuestion(q);
    setLastAskedQuestion(q);
    setLoading(true);
    setAnswers(null);

    window.setTimeout(() => {
      const facts = selectFactsForQuestion(q, DEMO_BRAND, customFacts, icpContext);
      const next: Record<AiPlatform, string> = {
        chatgpt: generatePlatformAnswer("chatgpt", q, facts),
        gemini: generatePlatformAnswer("gemini", q, facts),
        deepseek: generatePlatformAnswer("deepseek", q, facts),
      };
      setAnswers(next);
      setAnswerGeneration((n) => n + 1);
      setLoading(false);
    }, 600);
  }, [question, customFacts, icpContext]);

  return (
    <div className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(59,130,246,0.15),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 top-40 h-72 w-72 rounded-full bg-violet-400/10 blur-3xl dark:bg-violet-500/10"
        aria-hidden
      />

      <main className="relative mx-auto max-w-[min(100%,88rem)] px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        {/* Hero */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm backdrop-blur dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300">
            <Shield className="h-3.5 w-3.5 text-emerald-600" aria-hidden />
            Brand Certified Protocol
          </div>
          <h1 className="font-display text-balance text-4xl font-normal italic tracking-tight text-slate-900 sm:text-5xl dark:text-white">
            BCP Demo: Verified Brand Answers for AI Platforms
          </h1>
          <p className="mt-5 text-balance text-lg text-slate-600 dark:text-slate-400">
            See how AI platforms answer questions about {DEMO_BRAND} using
            BCP-verified brand facts.
          </p>
        </header>

        {/* How it works */}
        <section className="mx-auto mt-16 max-w-3xl">
          <h2 className="text-center font-display text-2xl italic text-slate-900 dark:text-white">
            How BCP works
          </h2>
          <p className="mt-4 text-center text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Before an assistant answers questions about a participating brand, it
            checks a certified profile of official facts. You see a simple
            verified badge—not raw proofs or technical payloads—so teams and
            customers can trust what was said.
          </p>
          <div className="mt-8">
            <BCPFlowDiagram />
          </div>
        </section>

        {/* Interactive demo */}
        <section className="mx-auto mt-20 max-w-[min(100%,88rem)]">
          <div className="text-center">
            <h2 className="font-display text-2xl italic text-slate-900 dark:text-white">
              Try the demo
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Supported AI platforms
            </p>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            {PLATFORMS.map((p) => (
              <PlatformCard key={p} platform={p} variant="static" />
            ))}
          </div>

          <div className="mt-10 space-y-6">
            <CustomFactsPanel
              facts={customFacts}
              onChange={setCustomFacts}
              disabled={loading}
            />

            <div className="rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-xl shadow-slate-200/40 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-none sm:p-8">
              <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="icp-context"
                    className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300"
                  >
                    Audience (ICP) for this run
                  </label>
                  <select
                    id="icp-context"
                    value={icpContext}
                    disabled={loading}
                    onChange={(e) =>
                      setIcpContext(e.target.value as IcpContext)
                    }
                    className="w-full max-w-md rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-slate-400/30 focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                  >
                    <option value="all">All ICPs (merge overlay rows)</option>
                    {ICP_SEGMENTS.map((s) => (
                      <option key={s} value={s}>
                        {ICP_SEGMENT_LABELS[s]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <DemoQuestionBox
                value={question}
                onChange={setQuestion}
                disabled={loading}
              />
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                Tip: choose{" "}
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  SaaS
                </span>{" "}
                as audience, then try{" "}
                <button
                  type="button"
                  className="font-medium text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  onClick={() =>
                    setQuestion(
                      "How much does Wati cost, and how should I pick a plan?"
                    )
                  }
                >
                  this pricing question
                </button>{" "}
                — answers use the certified row with kind{" "}
                <span className="font-medium text-slate-700 dark:text-slate-200">
                  Pricing
                </span>{" "}
                for that ICP.
              </p>
              <div className="mt-4 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Edit the question, then send it to all three platform styles at
                  once.
                </p>
                <button
                  type="button"
                  onClick={runDemo}
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                      Asking…
                    </>
                  ) : (
                    "Ask AI Platforms"
                  )}
                </button>
              </div>
            </div>
          </div>

          {(loading || answers) && (
            <div className="mt-10">
              <h3 className="mb-4 text-center text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Responses
              </h3>
              <div className="flex flex-col gap-10">
                {PLATFORMS.map((p) =>
                  loading ? (
                    <AnswerSkeleton key={p} platform={p} />
                  ) : answers ? (
                    <PlatformAnswerPanel
                      key={`${p}-${answerGeneration}`}
                      platform={p}
                      question={lastAskedQuestion || question}
                      answer={answers[p]}
                    />
                  ) : null
                )}
              </div>
            </div>
          )}
        </section>

        <footer className="mx-auto mt-20 max-w-2xl border-t border-slate-200 pt-8 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
          BCP is a demo protocol concept for verified brand facts in AI answers.
        </footer>
      </main>
    </div>
  );
}
