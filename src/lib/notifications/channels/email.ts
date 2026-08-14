import type { NotificationChannel } from "@/lib/notifications/types";

/**
 * Documented adapter, not a live integration — no transactional email
 * provider has been contracted (same gap ADR-026 already named: password
 * reset is blocked on it too). The shape is real: a real implementation
 * sends through that provider's API in `send`, keyed off the same
 * `NotificationEvent`/payload every other channel already receives.
 *
 * Never throws — a missing integration must not block `notify()`'s other
 * channels or the caller that triggered the event. Logs in development
 * only, so a misconfigured production deployment stays quiet rather than
 * spamming logs for an integration that was never meant to exist yet.
 */
export const emailChannel: NotificationChannel = {
  id: "EMAIL",

  async send(event, payload) {
    if (process.env.NODE_ENV === "development") {
      console.info(`[notifications] EMAIL channel not configured — would send "${event}"`, payload);
    }
  },
};
