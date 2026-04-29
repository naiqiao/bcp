import { NextResponse } from "next/server";
import { buildBrandManifestV1WithDigest } from "@/lib/bcp/build-manifest";
import { isDemoBrandSupported } from "@/lib/bcp/api-brand";

export async function GET(
  _request: Request,
  context: { params: Promise<{ brand: string }> }
) {
  const { brand } = await context.params;
  if (!isDemoBrandSupported(brand)) {
    return NextResponse.json(
      { error: "Brand not found", supported_slugs: ["wati"] },
      { status: 404 }
    );
  }

  const manifest = await buildBrandManifestV1WithDigest([]);
  return NextResponse.json(manifest, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
