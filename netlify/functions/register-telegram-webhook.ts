import type { DeploySucceededEvent } from "@netlify/functions";

export default {
  async deploySucceeded({ deploy }: DeploySucceededEvent) {
    if (deploy.context !== "production" || !deploy.publishedAt) return;

    const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
    const secret = process.env.TELEGRAM_WEBHOOK_SECRET?.trim();
    if (!token || !secret) throw new Error("Telegram webhook configuration is missing");

    const webhook = new URL("/api/telegram/webhook", deploy.sslUrl);
    const probe = await fetch(webhook, {
      method: "POST",
      signal: AbortSignal.timeout(8_000),
    });
    if (probe.status !== 401 || (await probe.json()).error !== "Invalid webhook secret") {
      throw new Error("The production Telegram webhook endpoint is not ready");
    }

    const response = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: webhook.href,
        secret_token: secret,
        allowed_updates: ["message", "callback_query"],
      }),
      signal: AbortSignal.timeout(8_000),
    }).catch(() => {
      throw new Error("Telegram webhook registration request failed");
    });

    if (!response.ok || !(await response.json()).ok) {
      throw new Error(`Telegram webhook registration failed (${response.status})`);
    }
  },
};
