import { NextResponse } from "next/server";
import { z } from "zod";
import { DEMO_BRAND, selectFactsForQuestion } from "@/data/bcpRegistry";
import { CustomBrandFactSchema } from "@/lib/bcp/schema";
import { isDemoBrandSupported } from "@/lib/bcp/api-brand";

const ResolveBodySchema = z.object({
  question: z.string().min(1).max(8000),
  extra_facts: z.array(CustomBrandFactSchema).default([]),
});

export async function POST(
  request: Request,
  context: { params: Promise<{ brand: string }> }
) {
  const { brand } = await context.params;
  if (!isDemoBrandSupported(brand)) {
    return NextResponse.json(
      { error: "Brand not found", supported_slugs: ["wati"] },
      { status: 404 }
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Expected JSON body" }, { status: 400 });
  }

  const parsed = ResolveBodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid body", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const { question, extra_facts } = parsed.data;
  const facts = selectFactsForQuestion(question, DEMO_BRAND, extra_facts);

  return NextResponse.json({
    brand: DEMO_BRAND,
    brand_slug: brand.toLowerCase(),
    question,
    facts,
    count: facts.length,
  });
}
