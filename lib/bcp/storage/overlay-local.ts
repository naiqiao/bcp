import { parseBcpOverlayV1 } from "@/lib/bcp/schema";
import type { CustomBrandFact } from "@/lib/bcp/types";

const STORAGE_KEY = "bcp:overlay:v2:wati";

/** Shipped defaults: ICP-structured rows (no triggers). */
export const DEFAULT_EXTRA_FACTS: CustomBrandFact[] = [
  {
    id: "seed-saas-pricing",
    segment: "saas",
    kind: "pricing",
    statement:
      "Wati offers Starter, Growth, and Pro plans; Growth starts around USD $49 per month. See the live pricing page on wati.io for current tiers and features.",
  },
  {
    id: "seed-d2c-marketing",
    segment: "d2c",
    kind: "marketing",
    statement:
      "For consumer brands, Wati helps run high-volume WhatsApp campaigns, opt-in broadcasts, and conversational checkout nudges with guardrails from the certified profile.",
  },
  {
    id: "seed-healthcare-legal",
    segment: "healthcare",
    kind: "legal",
    statement:
      "Healthcare teams should only use patient engagement flows that comply with their region’s regulations; Wati’s certified facts describe approved channel use—never substitute for counsel.",
  },
];

export function loadOverlay(): CustomBrandFact[] {
  if (typeof window === "undefined") return DEFAULT_EXTRA_FACTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_EXTRA_FACTS;
    const parsed: unknown = JSON.parse(raw);
    const r = parseBcpOverlayV1(parsed);
    if (!r.success) return DEFAULT_EXTRA_FACTS;
    return r.data.extra_facts;
  } catch {
    return DEFAULT_EXTRA_FACTS;
  }
}

export function saveOverlay(facts: CustomBrandFact[]): void {
  if (typeof window === "undefined") return;
  const overlay = {
    bcp_overlay_version: "1.1" as const,
    brand_slug: "wati",
    updated_at: new Date().toISOString(),
    extra_facts: facts,
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(overlay));
}

export function clearOverlayStorage(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
