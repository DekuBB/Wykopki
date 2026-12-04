import { jsonb, pgTable, text } from "drizzle-orm/pg-core";

export const botSessionsTable = pgTable("bot_sessions", {
  telegramId: text("telegram_id").primaryKey(),
  state: jsonb("state").notNull(),
});
