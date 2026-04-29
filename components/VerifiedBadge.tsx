"use client";

import { BadgeCheck } from "lucide-react";

type VerifiedBadgeProps = {
  animate?: boolean;
  className?: string;
  /** compact = smaller pill for inside chat footers */
  variant?: "default" | "compact";
};

export function VerifiedBadge({
  animate = true,
  className = "",
  variant = "default",
}: VerifiedBadgeProps) {
  const isCompact = variant === "compact";

  return (
    <div
      className={`inline-flex items-center gap-1.5 rounded-full border font-semibold text-emerald-800 shadow-sm dark:text-emerald-200 ${
        isCompact
          ? "border-emerald-200/70 bg-emerald-50/90 px-2 py-0.5 text-[10px] dark:border-emerald-800/50 dark:bg-emerald-950/60"
          : "border-emerald-200/80 bg-emerald-50 px-2.5 py-1 text-xs dark:border-emerald-800/60 dark:bg-emerald-950/50"
      } ${animate ? "animate-verified-pop" : ""} ${className}`}
    >
      <BadgeCheck
        className={`shrink-0 text-emerald-600 dark:text-emerald-400 ${
          isCompact ? "h-3 w-3" : "h-4 w-4"
        }`}
        strokeWidth={2.25}
        aria-hidden
      />
      <span>Verified by BCP</span>
    </div>
  );
}
