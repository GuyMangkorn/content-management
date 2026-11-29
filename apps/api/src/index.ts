import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { createDb, oauthAccounts } from "@content-management/db";

const app = new Hono();
const db = createDb();

app.get("/health", (c) => c.json({ status: "ok" }));

app.get("/accounts", async (c) => {
  const rows = await db
    .select({
      id: oauthAccounts.id,
      platform: oauthAccounts.platform,
      externalAccountId: oauthAccounts.externalAccountId,
      displayName: oauthAccounts.displayName,
      expiresAt: oauthAccounts.expiresAt,
      updatedAt: oauthAccounts.updatedAt,
    })
    .from(oauthAccounts);

  return c.json({ accounts: rows });
});

app.get("/oauth/:platform/callback", (c) => {
  const platform = c.req.param("platform");
  return c.json(
    {
      error: "not_implemented",
      message: `OAuth callback for '${platform}' is not implemented yet.`,
    },
    501,
  );
});

const port = Number(process.env.API_PORT ?? 4000);

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`API listening on http://localhost:${info.port}`);
});
