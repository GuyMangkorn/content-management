import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const oauthAccounts = sqliteTable("oauth_accounts", {
  id: text("id").primaryKey(),
  platform: text("platform", { enum: ["youtube", "tiktok", "instagram"] }).notNull(),
  externalAccountId: text("external_account_id").notNull(),
  displayName: text("display_name"),
  accessToken: text("access_token").notNull(),
  refreshToken: text("refresh_token"),
  scopes: text("scopes"),
  expiresAt: integer("expires_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" })
    .notNull()
    .$defaultFn(() => new Date()),
});

export type OAuthAccount = typeof oauthAccounts.$inferSelect;
export type NewOAuthAccount = typeof oauthAccounts.$inferInsert;
