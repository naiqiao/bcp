/**
 * BCP storage model — v1
 *
 * Recommended interchange format: UTF-8 JSON (`application/json`).
 * Production hardening typically adds:
 * - `content_digest` (SHA-256 over a canonical serialization of the body)
 * - detached JWS / COSE / Sigstore over that digest (algorithm + key id outside the payload)
 *
 * Do not expose private keys or raw signature material in end-user chat UIs;
 * assistants only consume the verified fact rows after verification at the edge.
 */

export type BcpManifestVersion = "1.0";

export const ICP_SEGMENTS = [
  "saas",
  "d2c",
  "healthcare",
  "enterprise",
  "ecommerce",
  "general",
] as const;

export type IcpSegment = (typeof ICP_SEGMENTS)[number];

export type IcpContext = IcpSegment | "all";

export const ICP_SEGMENT_LABELS: Record<IcpSegment, string> = {
  saas: "SaaS",
  d2c: "D2C",
  healthcare: "Healthcare",
  enterprise: "Enterprise",
  ecommerce: "E-commerce",
  general: "General / other",
};

export type BcpFactKind =
  | "marketing"
  | "pricing"
  | "legal"
  | "support"
  | "product"
  | "custom";

/** One certified sentence (or locale-specific variants). */
export type BcpFactV1 = {
  id: string;
  kind: BcpFactKind;
  /** Default/canonical wording (e.g. en). */
  statement: string;
  /** Optional locale → statement for the same fact id. */
  i18n?: Record<string, { statement: string }>;
  routing?: {
    triggers?: string[];
    /** e.g. `icp:saas` for overlay facts keyed by ICP. */
    intent?: string;
  };
  /** ISO 8601 — fact valid on/after this instant. */
  effective_from?: string;
  retired_at?: string | null;
};

export type BcpBrandRefV1 = {
  slug: string;
  display_name: string;
  /** Optional stable org id in your directory. */
  org_id?: string;
};

/** Public manifest distributed to AI runtimes (after optional signing). */
export type BrandManifestV1 = {
  bcp_manifest_version: BcpManifestVersion;
  brand: BcpBrandRefV1;
  published_at: string;
  facts: BcpFactV1[];
  /**
   * Integrity block is optional in dev; in prod attach digest + signature
   * over the canonical bytes of the manifest body (excluding this object).
   */
  integrity?: {
    canonical_json_sha256: string;
    signature_alg?: "ed25519" | "es256" | "rs256";
    key_id?: string;
    /** Base64 or detached JWS compact — verify out-of-band with JWKS / CDN. */
    signature?: string;
  };
};

/** Smaller blob for browser / operator edits (overlay on top of shipped base manifest). */
export type BcpOverlayV1 = {
  bcp_overlay_version: "1.1";
  brand_slug: string;
  updated_at: string;
  extra_facts: CustomBrandFact[];
};

/**
 * One certified fact row in the overlay — keyed by ICP / audience segment (no triggers).
 */
export type CustomBrandFact = {
  id: string;
  segment: IcpSegment;
  statement: string;
  /** Optional row type; use `pricing` so pricing-style questions resolve to this row. */
  kind?: BcpFactKind;
};
