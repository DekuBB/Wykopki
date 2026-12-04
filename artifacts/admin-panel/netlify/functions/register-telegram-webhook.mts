import { getRequiredSecret } from "../../../api-server/src/lib/security";
import { setWebhook } from "../../../api-server/src/lib/telegram";

export default {
  async deploySucceeded(event: {
    deploy: { context: string; publishedAt: string | null; sslUrl: string };
  }) {
    if (event.deploy.context !== "production" || !event.deploy.publishedAt) return;

    const token = getRequiredSecret("TELEGRAM_BOT_TOKEN");
    const secret = getRequiredSecret("TELEGRAM_WEBHOOK_SECRET");
    if (!token || !secret) {
      throw new Error("Telegram webhook credentials are not configured");
    }

    const webhook = new URL("/api/telegram/webhook", event.deploy.sslUrl);
    if (webhook.protocol !== "https:") throw new Error("Telegram webhook requires HTTPS");

    const result = await setWebhook(token, webhook.href, secret) as { ok: boolean };
    if (!result.ok) throw new Error("Telegram rejected the production webhook");
  },
};
