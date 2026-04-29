import { canonicalJsonStringify } from "@/lib/bcp/canonical-json";
import type { BrandManifestV1 } from "@/lib/bcp/types";

/** Manifest body used for hashing — omit integrity to avoid recursion. */
export function manifestBodyForDigest(m: BrandManifestV1): unknown {
  return {
    bcp_manifest_version: m.bcp_manifest_version,
    brand: m.brand,
    published_at: m.published_at,
    facts: m.facts,
  };
}

function hex(buf: ArrayBuffer): string {
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** SHA-256 over canonical JSON (Web Crypto). Node 19+ also has global crypto.subtle in some setups. */
export async function sha256CanonicalJson(payload: unknown): Promise<string> {
  const bytes = new TextEncoder().encode(canonicalJsonStringify(payload));
  if (typeof crypto === "undefined" || !crypto.subtle) {
    return "";
  }
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return hex(digest);
}

export async function attachIntegrityDigest(
  m: BrandManifestV1
): Promise<BrandManifestV1> {
  const body = manifestBodyForDigest(m);
  const canonical_json_sha256 = await sha256CanonicalJson(body);
  if (!canonical_json_sha256) {
    return m;
  }
  return {
    ...m,
    integrity: {
      ...(m.integrity ?? {}),
      canonical_json_sha256,
    },
  };
}
