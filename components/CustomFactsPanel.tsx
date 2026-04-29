"use client";

import type { CustomBrandFact, IcpSegment } from "@/data/bcpRegistry";
import {
  ICP_SEGMENT_LABELS,
  ICP_SEGMENTS,
} from "@/lib/bcp/types";
import { Plus, Trash2 } from "lucide-react";
import { useCallback, useState } from "react";

type CustomFactsPanelProps = {
  facts: CustomBrandFact[];
  onChange: (next: CustomBrandFact[]) => void;
  disabled?: boolean;
};

const KIND_OPTIONS = [
  { value: "" as const, label: "Auto (custom)" },
  { value: "marketing" as const, label: "Marketing" },
  { value: "pricing" as const, label: "Pricing" },
  { value: "legal" as const, label: "Legal" },
  { value: "support" as const, label: "Support" },
  { value: "product" as const, label: "Product" },
] as const;

function newId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `cf-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function CustomFactsPanel({
  facts,
  onChange,
  disabled = false,
}: CustomFactsPanelProps) {
  const [segment, setSegment] = useState<IcpSegment>("saas");
  const [kind, setKind] = useState<string>("");
  const [statement, setStatement] = useState("");

  const addFact = useCallback(() => {
    const line = statement.trim();
    if (!line) return;
    const row: CustomBrandFact = {
      id: newId(),
      segment,
      statement: line,
    };
    if (kind && kind !== "") {
      row.kind = kind as CustomBrandFact["kind"];
    }
    onChange([...facts, row]);
    setStatement("");
  }, [facts, kind, onChange, segment, statement]);

  const remove = useCallback(
    (id: string) => {
      onChange(facts.filter((f) => f.id !== id));
    },
    [facts, onChange]
  );

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-slate-50/80 p-5 dark:border-slate-700 dark:bg-slate-950/50">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
          Certified facts (BCP)
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          Structure facts by ICP (ideal customer profile)—for example SaaS, D2C,
          or Healthcare. The demo uses the selected audience below to decide
          which rows apply. Use{" "}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            Pricing
          </span>{" "}
          as the row kind when the fact is about plans or cost.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            ICP / audience
          </label>
          <select
            value={segment}
            disabled={disabled}
            onChange={(e) => setSegment(e.target.value as IcpSegment)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-slate-400/30 focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          >
            {ICP_SEGMENTS.map((s) => (
              <option key={s} value={s}>
                {ICP_SEGMENT_LABELS[s]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Row kind
          </label>
          <select
            value={kind}
            disabled={disabled}
            onChange={(e) => setKind(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-slate-400/30 focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          >
            {KIND_OPTIONS.map((o) => (
              <option
                key={o.value === "" ? "auto" : o.value}
                value={o.value === "" ? "" : o.value}
              >
                {o.label}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Verified statement
          </label>
          <textarea
            rows={2}
            value={statement}
            disabled={disabled}
            onChange={(e) => setStatement(e.target.value)}
            placeholder="One clear sentence teams are allowed to quote."
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-slate-400/30 placeholder:text-slate-400 focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={disabled}
          onClick={addFact}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden />
          Add to certified profile
        </button>
      </div>

      {facts.length > 0 && (
        <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-4 dark:border-slate-700">
          {facts.map((f) => (
            <li
              key={f.id}
              className="flex gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-slate-600 dark:bg-slate-900"
            >
              <div className="min-w-0 flex-1">
                <p className="font-medium text-slate-700 dark:text-slate-300">
                  <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {ICP_SEGMENT_LABELS[f.segment]}
                  </span>
                  {f.kind ? (
                    <span className="ml-2 rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
                      {f.kind}
                    </span>
                  ) : null}
                </p>
                <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">
                  {f.statement}
                </p>
              </div>
              <button
                type="button"
                disabled={disabled}
                onClick={() => remove(f.id)}
                className="shrink-0 self-start rounded-lg p-1.5 text-slate-400 transition hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                aria-label="Remove fact"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
