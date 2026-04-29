export type {
  BcpBrandRefV1,
  BcpFactKind,
  BcpFactV1,
  BcpManifestVersion,
  BcpOverlayV1,
  BrandManifestV1,
  CustomBrandFact,
  FactTopic,
} from "@/lib/bcp/types";
export { FACT_TOPIC_LABELS, FACT_TOPICS } from "@/lib/bcp/types";

export {
  classifyCertifiedStatement,
  inferTopicsFromQuestion,
  questionWantsPriceFact,
} from "@/lib/bcp/certified-topics";

export { canonicalJsonStringify, stableSortKeys } from "@/lib/bcp/canonical-json";
export {
  attachIntegrityDigest,
  manifestBodyForDigest,
  sha256CanonicalJson,
} from "@/lib/bcp/digest";
export {
  BcpFactV1Schema,
  BcpOverlayV1Schema,
  BrandManifestV1Schema,
  CustomBrandFactSchema,
  parseBrandManifestV1,
  parseBcpOverlayV1,
} from "@/lib/bcp/schema";
export {
  buildBrandManifestV1,
  buildBrandManifestV1WithDigest,
} from "@/lib/bcp/build-manifest";
export {
  clearOverlayStorage,
  DEFAULT_EXTRA_FACTS,
  loadOverlay,
  saveOverlay,
} from "@/lib/bcp/storage/overlay-local";
export { brandSlugFromName, isDemoBrandSupported } from "@/lib/bcp/api-brand";
