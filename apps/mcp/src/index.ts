import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createDb, oauthAccounts } from "@content-management/db";

const db = createDb();

const server = new McpServer({
  name: "content-management",
  version: "0.1.0",
});

server.tool(
  "list_connected_accounts",
  "List connected YouTube, TikTok, and Instagram accounts",
  async () => {
    const accounts = await db
      .select({
        id: oauthAccounts.id,
        platform: oauthAccounts.platform,
        externalAccountId: oauthAccounts.externalAccountId,
        displayName: oauthAccounts.displayName,
        expiresAt: oauthAccounts.expiresAt,
      })
      .from(oauthAccounts);

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(accounts, null, 2),
        },
      ],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("MCP server error:", err);
  process.exit(1);
});
