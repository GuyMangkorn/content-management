import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema.js";

export function createDb(url = process.env.DATABASE_URL ?? "file:./data/local.db") {
  const client = createClient({ url });
  return drizzle(client, { schema });
}

export * from "./schema.js";
