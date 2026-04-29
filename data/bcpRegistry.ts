/**
 * Demo BCP registry — swap `DEMO_BRAND` facts for other brands.
 * UI must not surface raw registry payloads, signatures, or schemas.
 *
 * Canonical storage model lives under `lib/bcp/` (manifest v1, overlay, digest).
 */

import type {
  BcpFactV1,
  BrandManifestV1,
  CustomBrandFact,
} from "@/lib/bcp/types";

export type { BcpFactV1, BrandManifestV1, CustomBrandFact };

export const DEMO_BRAND = "Wati" as const;

export type BcpRegistry = {
  brand: string;
  verified: boolean;
  verifiedBy: string;
  lastVerifiedAt: string;
  facts: string[];
};

export const bcpRegistry: BcpRegistry = {
  brand: DEMO_BRAND,
  verified: true,
  verifiedBy: "BCP",
  lastVerifiedAt: "2026-04-29",
  facts: [
    "Wati is an AI-powered business messaging and customer engagement platform.",
    "Wati helps businesses communicate with customers across channels such as WhatsApp, Instagram, Messenger, RCS, and SMS.",
    "Wati supports WhatsApp automation, team inbox workflows, broadcasts, integrations, and AI agents.",
    "Astra is Wati’s AI agent platform for automating customer conversations and business workflows.",
    "Wati serves businesses globally and focuses on conversation-led growth.",
  ],
};

export type AiPlatform = "chatgpt" | "gemini" | "deepseek";

const DEFAULT_DEMO_QUESTION =
  "What is Wati and what does it help businesses do?";

function normalizeQuestion(q: string): string {
  return q.trim().toLowerCase().replace(/\s+/g, " ");
}

export function isCanonicalWatiOverview(question: string): boolean {
  const n = normalizeQuestion(question);
  if (n === normalizeQuestion(DEFAULT_DEMO_QUESTION)) return true;
  return (
    /what\s+is\s+wati/.test(n) &&
    (/help.*business|businesses.*do|customer|engage/.test(n) || n.length < 120)
  );
}

function wantsPricingOrPlans(question: string): boolean {
  return /price|pricing|cost|plan|plans|how\s+much|subscription|fee|billing|\u4ef7\u683c|\u5957\u9910|\u591a\u5c11\u94b1|\u6708\u8d39|\u5e74\u8d39|\u8ba2\u9605/i.test(
    normalizeQuestion(question)
  );
}

/** Returns base registry fact strings for a brand, or empty if none. */
export function getVerifiedBrandFacts(brandName: string): string[] {
  if (brandName.trim().toLowerCase() !== bcpRegistry.brand.toLowerCase()) {
    return [];
  }
  if (!bcpRegistry.verified) return [];
  return [...bcpRegistry.facts];
}

/**
 * Picks which verified sentences apply to the question.
 * Custom facts win on trigger match; otherwise base facts (or empty for unmet pricing asks).
 */
export function selectFactsForQuestion(
  question: string,
  brandName: string,
  customFacts: CustomBrandFact[]
): string[] {
  if (brandName.trim().toLowerCase() !== bcpRegistry.brand.toLowerCase()) {
    return [];
  }
  if (!bcpRegistry.verified) return [];

  const q = normalizeQuestion(question);
  const base = [...bcpRegistry.facts];

  const hits = customFacts.filter((cf) =>
    cf.triggers.some((t) => {
      const key = t.trim().toLowerCase();
      return key.length > 0 && q.includes(key);
    })
  );

  if (hits.length > 0) {
    return hits.map((h) => h.statement.trim()).filter(Boolean);
  }

  if (isCanonicalWatiOverview(question)) {
    return base;
  }

  if (wantsPricingOrPlans(question)) {
    return [];
  }

  return base;
}

function buildFocusedFactAnswer(
  platform: AiPlatform,
  statements: string[]
): string {
  const body =
    statements.length === 1
      ? statements[0]
      : statements.map((s, i) => `${i + 1}. ${s}`).join("\n");

  if (platform === "chatgpt") {
    return statements.length === 1
      ? `According to ${DEMO_BRAND}'s certified profile: ${body}`
      : `From ${DEMO_BRAND}'s certified profile, here are the relevant verified points:\n\n${statements.map((s) => `• ${s}`).join("\n")}`;
  }
  if (platform === "gemini") {
    return statements.length === 1
      ? `${body} That comes directly from ${DEMO_BRAND}'s verified brand facts—safe to share with prospects who need a precise answer.`
      : `Here’s what ${DEMO_BRAND}'s verified profile says—pulled for go-to-market and support teams:\n\n${statements.map((s) => `• ${s}`).join("\n")}`;
  }
  return `Verified (${DEMO_BRAND} / BCP)\n${statements.map((s) => `• ${s}`).join("\n")}`;
}

/**
 * Synthesizes a natural-language answer per platform tone.
 * Uses fixed copy for the canonical demo question; otherwise uses selected facts.
 */
export function generatePlatformAnswer(
  platform: AiPlatform,
  question: string,
  verifiedFacts: string[]
): string {
  if (verifiedFacts.length === 0) {
    if (wantsPricingOrPlans(question)) {
      if (platform === "chatgpt") {
        return `I don’t have a certified pricing fact for ${DEMO_BRAND} in this workspace yet. Add one under Certified facts (use triggers like “price” or “pricing”) so I can answer from that verified source instead of guessing.`;
      }
      if (platform === "gemini") {
        return `No verified pricing row is published here yet—add it under Certified facts with triggers such as price or pricing, and I’ll surface the official numbers with a BCP badge.`;
      }
      return `Missing verified pricing fact in BCP registry. Add triggers (e.g. price, plan) plus a statement in the Certified facts panel.`;
    }
    return "I don’t have a verified brand profile for that name, so I can’t answer with certified facts.";
  }

  if (isCanonicalWatiOverview(question)) {
    if (platform === "chatgpt") {
      return "Wati is an AI-powered business messaging platform that helps companies engage customers across channels such as WhatsApp, Instagram, Messenger, RCS, and SMS. Businesses use Wati for automation, broadcasts, team inbox workflows, integrations, and AI-powered customer conversations through Astra.";
    }
    if (platform === "gemini") {
      return "Wati helps businesses grow through customer conversations. It brings messaging channels like WhatsApp, Instagram, Messenger, RCS, and SMS into one platform, with automation, broadcasts, integrations, and AI agents designed to improve engagement and conversion.";
    }
    return "Wati is a business messaging and customer engagement platform. Key capabilities include multi-channel messaging, WhatsApp automation, broadcasts, team inbox workflows, integrations, and Astra AI agents for automated customer conversations.";
  }

  const focused =
    !isCanonicalWatiOverview(question) &&
    verifiedFacts.length <= 3 &&
    verifiedFacts.join(" ").length < 900;

  if (focused) {
    return buildFocusedFactAnswer(platform, verifiedFacts);
  }

  const joined = verifiedFacts.join(" ");

  if (platform === "chatgpt") {
    return `Based on verified brand information: ${joined} I’ve kept this answer aligned with the brand’s certified profile.`;
  }
  if (platform === "gemini") {
    return `Here’s the product-ready take from verified sources: ${joined} This reflects the brand’s certified positioning for customer-facing teams.`;
  }
  return `Structured summary (verified):\n• ${verifiedFacts.map((f) => f.replace(/\.$/, "")).join("\n• ")}`;
}

export { DEFAULT_DEMO_QUESTION };
