import { z } from "zod";

const BcpFactKindSchema = z.enum([
  "marketing",
  "pricing",
  "legal",
  "support",
  "product",
  "custom",
]);

const IcpSegmentSchema = z.enum([
  "saas",
  "d2c",
  "healthcare",
  "enterprise",
  "ecommerce",
  "general",
]);

export const BcpFactV1Schema = z.object({
  id: z.string().min(1),
  kind: BcpFactKindSchema,
  statement: z.string().min(1),
  i18n: z
    .record(
      z.string(),
      z.object({
        statement: z.string().min(1),
      })
    )
    .optional(),
  routing: z
    .object({
      triggers: z.array(z.string()).optional(),
      intent: z.string().optional(),
    })
    .optional(),
  effective_from: z.string().optional(),
  retired_at: z.string().nullable().optional(),
});

export const BrandManifestV1Schema = z.object({
  bcp_manifest_version: z.literal("1.0"),
  brand: z.object({
    slug: z.string().min(1),
    display_name: z.string().min(1),
    org_id: z.string().optional(),
  }),
  published_at: z.string().min(1),
  facts: z.array(BcpFactV1Schema),
  integrity: z
    .object({
      canonical_json_sha256: z.string().min(1),
      signature_alg: z.enum(["ed25519", "es256", "rs256"]).optional(),
      key_id: z.string().optional(),
      signature: z.string().optional(),
    })
    .optional(),
});

export const CustomBrandFactSchema = z.object({
  id: z.string().min(1),
  segment: IcpSegmentSchema,
  statement: z.string().min(1),
  kind: BcpFactKindSchema.optional(),
});

export const IcpContextSchema = z.union([IcpSegmentSchema, z.literal("all")]);

export const BcpOverlayV1Schema = z.object({
  bcp_overlay_version: z.literal("1.1"),
  brand_slug: z.string().min(1),
  updated_at: z.string().min(1),
  extra_facts: z.array(CustomBrandFactSchema),
});

export function parseBrandManifestV1(raw: unknown) {
  return BrandManifestV1Schema.safeParse(raw);
}

export function parseBcpOverlayV1(raw: unknown) {
  return BcpOverlayV1Schema.safeParse(raw);
}
