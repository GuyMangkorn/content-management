# Content Management

Monorepo for managing content publishing and analytics across **YouTube**, **TikTok**, and **Instagram**, with a shared database and an **MCP server** for AI agent access.

## Workspace Structure

```text
├── apps/
│   ├── web/        # Next.js (App Router) — UI + legal & platform verification pages
│   ├── api/        # Hono (Node/TS) — OAuth callbacks & platform API server
│   └── mcp/        # MCP Server (stdio) — exposes tools to AI agents
└── packages/
    └── db/         # SQLite + Drizzle ORM shared schema & client
```

## Getting Started

1. Copy environment template and fill in your credentials:
   ```bash
   cp .env.example .env
   ```

2. Install dependencies:
   ```bash
   pnpm install
   ```

3. Push the SQLite schema:
   ```bash
   mkdir -p data
   pnpm db:push
   ```

4. Run development servers:
   ```bash
   pnpm dev
   ```
   - Web: `http://localhost:3000`
   - API: `http://localhost:4000/health`

## Legal & Platform Verification Pages

Served by `apps/web` for Google Cloud (YouTube), TikTok Developer, and Meta (Instagram) app verification:

- `/` — App homepage (links directly to legal pages)
- `/terms` — Terms of Service
- `/privacy` — Privacy Policy (includes Google API Services Limited Use disclosure)
- `/data-deletion` — User Data Deletion instructions (required by Meta)

> For TikTok URL/domain verification files, place the verification file inside `apps/web/public/`.

## MCP Server

Build and run the MCP server over `stdio`:

```bash
pnpm build
node apps/mcp/dist/index.js
```

Example MCP client config:

```json
{
  "mcpServers": {
    "content-management": {
      "command": "node",
      "args": ["/absolute/path/to/content-management/apps/mcp/dist/index.js"],
      "env": {
        "DATABASE_URL": "file:/absolute/path/to/content-management/data/local.db"
      }
    }
  }
}
```

## Scripts

- `pnpm dev` — Run all dev servers via Turborepo
- `pnpm build` — Build all packages and apps
- `pnpm typecheck` — Typecheck all packages and apps
- `pnpm db:push` — Push Drizzle schema to local SQLite DB
- `pnpm db:generate` — Generate Drizzle SQL migrations
