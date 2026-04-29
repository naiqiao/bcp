/**
 * Claude BCP connector — MCP server (stdio) that calls the Next.js BCP HTTP API.
 *
 * Run the web app first: `npm run dev` in repo root (default http://localhost:3000).
 * Then start this server from Claude Desktop or: `npm run dev` in this package.
 */

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const BCP_API_BASE = (process.env.BCP_API_BASE ?? "http://localhost:3000").replace(
  /\/$/,
  ""
);

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const url = `${BCP_API_BASE}${path}`;
  const res = await fetch(url, init);
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`BCP API ${res.status} ${url}: ${text.slice(0, 800)}`);
  }
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(`BCP API returned non-JSON from ${url}`);
  }
}

const icpSegmentSchema = z.enum([
  "saas",
  "d2c",
  "healthcare",
  "enterprise",
  "ecommerce",
  "general",
]);

const icpContextSchema = z.union([icpSegmentSchema, z.literal("all")]);

const extraFactSchema = z.object({
  id: z.string().min(1),
  segment: icpSegmentSchema,
  statement: z.string().min(1),
  kind: z
    .enum([
      "marketing",
      "pricing",
      "legal",
      "support",
      "product",
      "custom",
    ])
    .optional(),
});

const server = new McpServer(
  { name: "bcp-connector", version: "1.0.0" },
  {
    instructions:
      "For Wati brand questions, call bcp_resolve_brand_question with the user question, optional icp_context (audience: saas | d2c | healthcare | enterprise | ecommerce | general | all), and optional extra_facts (each row: id, segment, statement, optional kind). Use kind pricing for plan/cost facts. Use bcp_get_brand_manifest for the public manifest. Never invent pricing.",
  }
);

server.registerTool(
  "bcp_get_brand_manifest",
  {
    title: "Get BCP brand manifest",
    description:
      "Fetches the public BCP manifest JSON for a supported brand (verified fact rows + integrity digest when available).",
    inputSchema: {
      brand: z
        .enum(["wati"])
        .describe("Brand slug. Demo supports: wati."),
    },
  },
  async ({ brand }) => {
    const data = await fetchJson<unknown>(`/api/bcp/${brand}/manifest`);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }
);

server.registerTool(
  "bcp_resolve_brand_question",
  {
    title: "Resolve question with BCP",
    description:
      "Returns verified fact strings for the question using ICP-scoped overlay rows (optional kind pricing for cost questions), then base registry.",
    inputSchema: {
      brand: z.enum(["wati"]),
      question: z.string().min(1).describe("End-user question."),
      icp_context: icpContextSchema
        .optional()
        .describe("Audience filter: ICP segment or all."),
      extra_facts: z
        .array(extraFactSchema)
        .optional()
        .describe(
          "Session overlay facts (id, segment, statement, optional kind). Same shape as BCP overlay extra_facts."
        ),
    },
  },
  async ({ brand, question, extra_facts, icp_context }) => {
    const data = await fetchJson<unknown>(`/api/bcp/${brand}/resolve`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        extra_facts: extra_facts ?? [],
        icp_context: icp_context ?? "all",
      }),
    });
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(data, null, 2),
        },
      ],
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
