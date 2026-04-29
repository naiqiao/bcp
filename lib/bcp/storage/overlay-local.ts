import { parseBcpOverlayV1 } from "@/lib/bcp/schema";
import type { CustomBrandFact } from "@/lib/bcp/types";

const STORAGE_KEY = "bcp:overlay:v3:wati";

/** Shipped defaults: auto-classified topics from one sentence each. */
export const DEFAULT_EXTRA_FACTS: CustomBrandFact[] = [
  {
    id: "seed-price",
    topic: "price",
    statement:
      "Wati offers Starter, Growth, and Pro plans; Growth starts around USD $49 per month. See the live pricing page on wati.io for current tiers and features.",
  },
  {
    id: "seed-return",
    topic: "return_policy",
    statement:
      "Paid subscriptions can be cancelled any time; pro-rated refunds for annual prepay follow the policy published on wati.io/legal at the time of purchase.",
  },
  {
    id: "seed-product",
    topic: "product",
    statement:
      "Wati unifies WhatsApp, Instagram, Messenger, RCS, and SMS with automation, broadcasts, team inbox, integrations, and Astra AI agents for conversation-led growth.",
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
    bcp_overlay_version: "1.2" as const,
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
