/**
 * Demo-only: turn one free-text sentence into a topic bucket, and map user
 * questions to topics. Replace with an LLM or rules engine in production.
 */

export const FACT_TOPICS = [
  "price",
  "return_policy",
  "shipping",
  "warranty",
  "product",
  "support",
  "legal",
  "compliance",
  "general",
] as const;

export type FactTopic = (typeof FACT_TOPICS)[number];

export const FACT_TOPIC_LABELS: Record<FactTopic, string> = {
  price: "Price",
  return_policy: "Return policy",
  shipping: "Shipping",
  warranty: "Warranty",
  product: "Product",
  support: "Support",
  legal: "Legal",
  compliance: "Compliance",
  general: "General",
};

function norm(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

/** Classify a single certified sentence into one topic (first match wins). */
export function classifyCertifiedStatement(text: string): FactTopic {
  const s = norm(text);

  if (
    /\b(refund|return policy|return window|exchange|money[- ]?back|store credit)\b/.test(
      s
    )
  ) {
    return "return_policy";
  }
  if (
    /\b(\$|€|£|usd|eur|price|pricing|plan|plans|subscription|cost|fee|fees|billing|per month|per year|\/mo|\/yr)\b/.test(
      s
    )
  ) {
    return "price";
  }
  if (/\b(ship|shipping|delivery|fulfillment|carrier|tracking)\b/.test(s)) {
    return "shipping";
  }
  if (/\b(warranty|guarantee|defect|repair coverage)\b/.test(s)) {
    return "warranty";
  }
  if (
    /\b(hipaa|gdpr|compliance|regulated|regulation|phi|consent)\b/.test(s)
  ) {
    return "compliance";
  }
  if (/\b(terms of service|tos|liability|indemnif|subpoena|counsel)\b/.test(s)) {
    return "legal";
  }
  if (
    /\b(support|help desk|ticket|sla|response time|contact us)\b/.test(s)
  ) {
    return "support";
  }
  if (
    /\b(integration|api|webhook|feature|works with|channel|whatsapp|inbox|broadcast)\b/.test(
      s
    )
  ) {
    return "product";
  }

  return "general";
}

/** Map a shopper question to one or more topics (empty = rely on base registry only). */
export function inferTopicsFromQuestion(question: string): FactTopic[] {
  const n = norm(question);
  const out = new Set<FactTopic>();

  if (
    /\b(price|pricing|cost|plan|plans|how much|subscription|fee|fees|billing)\b/.test(
      n
    )
  ) {
    out.add("price");
  }
  if (/\b(return|refund|exchange|money[- ]?back)\b/.test(n)) {
    out.add("return_policy");
  }
  if (/\b(ship|shipping|deliver|delivery|tracking)\b/.test(n)) {
    out.add("shipping");
  }
  if (/\b(warranty|guarantee|defect)\b/.test(n)) {
    out.add("warranty");
  }
  if (/\b(hipaa|gdpr|compliance|regulated)\b/.test(n)) {
    out.add("compliance");
  }
  if (/\b(legal|terms|liability|lawsuit)\b/.test(n)) {
    out.add("legal");
  }
  if (/\b(support|help desk|ticket|contact)\b/.test(n)) {
    out.add("support");
  }
  if (
    /\b(integration|api|feature|how does|work with|channel|whatsapp)\b/.test(n)
  ) {
    out.add("product");
  }

  return [...out];
}

export function questionWantsPriceFact(question: string): boolean {
  return inferTopicsFromQuestion(question).includes("price");
}
