Behavioral guidelines to reduce common LLM coding mistakes. Merge with project-specific instructions as needed.

**Tradeoff:** These guidelines bias toward caution over speed. For trivial tasks, use judgment.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before implementing:
- State your assumptions explicitly. If uncertain, ask.
- If multiple interpretations exist, present them - don't pick silently.
- If a simpler approach exists, say so. Push back when warranted.
- If something is unclear, stop. Name what's confusing. Ask.

## 2. Simplicity First

**Minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstractions for single-use code.
- No "flexibility" or "configurability" that wasn't requested.
- No error handling for impossible scenarios.
- If you write 200 lines and it could be 50, rewrite it.

Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

When editing existing code:
- Don't "improve" adjacent code, comments, or formatting.
- Don't refactor things that aren't broken.
- Match existing style, even if you'd do it differently.
- If you notice unrelated dead code, mention it - don't delete it.

When your changes create orphans:
- Remove imports/variables/functions that YOUR changes made unused.
- Don't remove pre-existing dead code unless asked.

The test: Every changed line should trace directly to the user's request.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Transform tasks into verifiable goals:
- "Add validation" → "Write tests for invalid inputs, then make them pass"
- "Fix the bug" → "Write a test that reproduces it, then make it pass"
- "Refactor X" → "Ensure tests pass before and after"

For multi-step tasks, state a brief plan:
```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
```

Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.

---

**These guidelines are working if:** fewer unnecessary changes in diffs, fewer rewrites due to overcomplication, and clarifying questions come before implementation rather than after mistakes.

---

## Project Context & Conventions

Unified content publishing and analytics hub for **YouTube** (Google OAuth, YouTube Data API v3, YouTube Analytics API), **TikTok** (TikTok Developer Login Kit & Content Posting API), and **Instagram** (Meta Developer Instagram Graph API), with an MCP server for AI agents.

### Package Boundaries

- `apps/web` — Next.js App Router UI and public platform-verification pages (`/`, `/terms`, `/privacy`, `/data-deletion`, plus `public/` for domain verification files).
- `apps/api` — Hono (Node/TS) server for OAuth callbacks (`/oauth/:platform/callback`) and platform API routes.
- `apps/mcp` — `stdio` MCP server exposing tools to AI agents.
- `packages/db` — Shared SQLite + Drizzle ORM (`@libsql/client`) schema and client (`@content-management/db`).

Keep shared platform logic and DB access in workspace `packages/*` so `apps/api` and `apps/mcp` reuse the same implementation rather than duplicating calls.

### Technical & Security Invariants

- **Module resolution:** `packages/db`, `apps/api`, and `apps/mcp` use ESM with `NodeNext` — use `.js` extensions on relative imports in TypeScript source files.
- **Token handling:** Keep `accessToken` and `refreshToken` strictly server-side. Explicitly select non-secret columns in API responses and MCP tool outputs.
- **Platform verification:** Keep `/`, `/terms`, `/privacy` (including the Google API Services Limited Use disclosure), `/data-deletion`, and verification files in `apps/web/public/` publicly accessible without authentication.
- **Database changes:** Update `packages/db/src/schema.ts` as the single source of truth, then run `pnpm db:push` (or `pnpm db:generate` for migrations).

### Verification & Pointers

- Run `pnpm build && pnpm typecheck` from the repo root before finishing code changes.
- Read [README.md](README.md) for local setup, database commands, and MCP client configuration.
- Read [.env.example](.env.example) for required environment variables and OAuth redirect URIs.

