import type { BrandManifestV1, BcpFactV1, CustomBrandFact } from "@/lib/bcp/types";
import { attachIntegrityDigest } from "@/lib/bcp/digest";
import { bcpRegistry, DEMO_BRAND } from "@/data/bcpRegistry";

function slug(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, "-");
}

function baseFactsFromRegistry(): BcpFactV1[] {
  return bcpRegistry.facts.map((statement, i) => ({
    id: `bcp:${slug(DEMO_BRAND)}:seed:base:${i}`,
    kind: "marketing" as const,
    statement,
    routing: { intent: "general" },
  }));
}

function extraFactsToBcpFacts(extra: CustomBrandFact[]): BcpFactV1[] {
  return extra.map((row) => ({
    id: row.id,
    kind: row.kind ?? "custom",
    statement: row.statement,
    routing: { intent: `icp:${row.segment}` },
  }));
}

/**
 * Full public manifest: shipped base facts + operator overlay rows.
 * Overlay facts are listed first so routing can prefer explicit certified rows.
 */
export function buildBrandManifestV1(
  extraFacts: CustomBrandFact[],
  publishedAt = new Date().toISOString()
): BrandManifestV1 {
  return {
    bcp_manifest_version: "1.0",
    brand: {
      slug: slug(DEMO_BRAND),
      display_name: DEMO_BRAND,
    },
    published_at: publishedAt,
    facts: [...extraFactsToBcpFacts(extraFacts), ...baseFactsFromRegistry()],
  };
}

export async function buildBrandManifestV1WithDigest(
  extraFacts: CustomBrandFact[]
): Promise<BrandManifestV1> {
  const m = buildBrandManifestV1(extraFacts);
  return attachIntegrityDigest(m);
}
