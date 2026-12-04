import { botSessionsTable, db } from "@workspace/db";
import { eq } from "drizzle-orm";

export interface BotSession {
  state:
    | "home"
    | "buy:city"
    | "buy:product"
    | "buy:district"
    | "buy:payment"
    | "topup"
    | "opinion"
    | "exchange:waiting"
    | "coupon:waiting";
  selectedCityId?: number;
  selectedCityName?: string;
  selectedProductId?: number;
  selectedProductName?: string;
  selectedProductPrice?: number;
  selectedDistrictId?: number;
  selectedDistrictName?: string;
  lastMessageId?: number;
}

export async function getSession(telegramId: string): Promise<BotSession> {
  const [session] = await db.select().from(botSessionsTable)
    .where(eq(botSessionsTable.telegramId, telegramId));
  return (session?.state as BotSession | undefined) ?? { state: "home" };
}

export async function setSession(telegramId: string, session: BotSession): Promise<void> {
  await db.insert(botSessionsTable).values({ telegramId, state: session })
    .onConflictDoUpdate({ target: botSessionsTable.telegramId, set: { state: session } });
}

export async function resetSession(telegramId: string): Promise<void> {
  await db.delete(botSessionsTable).where(eq(botSessionsTable.telegramId, telegramId));
}
