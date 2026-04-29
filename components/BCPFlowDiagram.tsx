import {
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  MessageCircleQuestion,
  ShieldCheck,
} from "lucide-react";

const steps = [
  { key: "q", label: "User question", icon: MessageCircleQuestion },
  { key: "ai", label: "AI platform", icon: Bot },
  { key: "bcp", label: "BCP verification", icon: ShieldCheck },
  { key: "out", label: "Verified answer", icon: CheckCircle2 },
] as const;

export function BCPFlowDiagram() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-slate-50 to-white p-6 dark:border-slate-700 dark:from-slate-900/80 dark:to-slate-950">
      <p className="mb-4 text-center text-sm font-medium text-slate-700 dark:text-slate-300">
        How an answer becomes verified
      </p>
      <div className="flex flex-col items-center gap-1 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-1">
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={s.key} className="flex flex-col items-center sm:flex-row sm:items-center">
              <div className="flex min-w-[7.5rem] flex-col items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-center shadow-sm dark:border-slate-600 dark:bg-slate-900">
                <Icon
                  className="h-5 w-5 text-slate-600 dark:text-slate-300"
                  aria-hidden
                />
                <span className="text-[11px] font-medium leading-tight text-slate-700 dark:text-slate-200">
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <>
                  <ArrowDown
                    className="my-1 h-4 w-4 shrink-0 text-slate-400 sm:hidden"
                    aria-hidden
                  />
                  <ArrowRight
                    className="mx-1 hidden h-4 w-4 shrink-0 text-slate-400 sm:block"
                    aria-hidden
                  />
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
