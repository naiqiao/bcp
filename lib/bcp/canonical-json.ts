/**
 * Deterministic JSON serialization for digests.
 * Sort object keys recursively so the same logical manifest always hashes the same.
 */

export function stableSortKeys(value: unknown): unknown {
  if (value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map(stableSortKeys);
  }
  const obj = value as Record<string, unknown>;
  const out: Record<string, unknown> = {};
  for (const k of Object.keys(obj).sort()) {
    out[k] = stableSortKeys(obj[k]);
  }
  return out;
}

export function canonicalJsonStringify(value: unknown): string {
  return JSON.stringify(stableSortKeys(value));
}
