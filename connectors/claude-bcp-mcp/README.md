# Claude BCP connector (MCP)

Stdio MCP server that lets **Claude Desktop** (or any MCP client) call your BCP demo HTTP API:

| Tool | HTTP |
|------|------|
| `bcp_get_brand_manifest` | `GET /api/bcp/{brand}/manifest` |
| `bcp_resolve_brand_question` | `POST /api/bcp/{brand}/resolve` (`extra_facts`: `{ id, topic, statement }[]`) |

## Prerequisite

1. From the **repository root**, start the Next app: `npm run dev` (default `http://localhost:3000`).
2. Install connector deps (once): from root, `npm install`, or `cd connectors/claude-bcp-mcp && npm install`.

## Claude Desktop

Add to your Claude Desktop MCP config (macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "bcp-wati": {
      "command": "node",
      "args": ["/ABSOLUTE/PATH/TO/bcp/connectors/claude-bcp-mcp/dist/server.js"],
      "env": {
        "BCP_API_BASE": "http://localhost:3000"
      }
    }
  }
}
```

Build the connector once so `dist/server.js` exists:

```bash
cd connectors/claude-bcp-mcp && npm run build
```

For development without building, you can use `tsx` instead of `node` if installed globally or via `npx`:

```json
"command": "npx",
"args": ["tsx", "/ABSOLUTE/PATH/TO/bcp/connectors/claude-bcp-mcp/src/server.ts"]
```

Restart Claude Desktop after editing the config.

## Environment

| Variable | Default | Purpose |
|----------|---------|---------|
| `BCP_API_BASE` | `http://localhost:3000` | Origin of the Next.js BCP routes |

## Notes

- The demo API currently supports brand slug **`wati`** only.
- Overlay rows are **topic-tagged** (price, return_policy, product, …): one certified sentence per row. The resolver matches shopper questions to those topics and returns the right statements to every assistant.
