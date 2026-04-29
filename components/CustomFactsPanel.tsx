"use client";

import type { CustomBrandFact } from "@/data/bcpRegistry";
import { Plus, Trash2 } from "lucide-react";
import { useCallback, useState } from "react";

type CustomFactsPanelProps = {
  facts: CustomBrandFact[];
  onChange: (next: CustomBrandFact[]) => void;
  disabled?: boolean;
};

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
  const [triggersRaw, setTriggersRaw] = useState("");
  const [statement, setStatement] = useState("");

  const addFact = useCallback(() => {
    const triggers = triggersRaw
      .split(/[,，;；\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const line = statement.trim();
    if (!triggers.length || !line) return;
    onChange([
      ...facts,
      { id: newId(), triggers, statement: line },
    ]);
    setTriggersRaw("");
    setStatement("");
  }, [facts, onChange, statement, triggersRaw]);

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
          Add official fields such as pricing or regions. When the user’s
          question contains a trigger (e.g.{" "}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            price
          </span>{" "}
          or{" "}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            pricing
          </span>
          ), assistants below pull{" "}
          <span className="font-medium text-slate-800 dark:text-slate-200">
            only
          </span>{" "}
          these verified lines—no guessing.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
            Triggers (comma-separated)
          </label>
          <input
            type="text"
            value={triggersRaw}
            disabled={disabled}
            onChange={(e) => setTriggersRaw(e.target.value)}
            placeholder="price, pricing, plan"
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none ring-slate-400/30 placeholder:text-slate-400 focus:ring-2 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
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
                  Triggers:{" "}
                  <span className="font-normal text-slate-600 dark:text-slate-400">
                    {f.triggers.join(", ")}
                  </span>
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
