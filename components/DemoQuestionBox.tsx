"use client";

type DemoQuestionBoxProps = {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
};

export function DemoQuestionBox({
  value,
  onChange,
  disabled = false,
}: DemoQuestionBoxProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <label htmlFor="demo-question" className="sr-only">
        Sample question
      </label>
      <textarea
        id="demo-question"
        rows={3}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ask about the demo brand…"
        className="w-full resize-none rounded-xl bg-transparent px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-0 disabled:opacity-60 dark:text-slate-100 dark:placeholder:text-slate-500"
      />
    </div>
  );
}
