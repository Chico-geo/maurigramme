import type { NotificationChannel } from "@/lib/notifications/types";

/**
 * Documented adapter for outbound WhatsApp notifications (the WhatsApp
 * Business Platform API, distinct from the `wa.me` deep links in
 * `src/lib/whatsapp.ts`, which only ever open a chat the *customer*
 * initiates). No Business API account exists yet, so this cannot send on
 * its own — the team's actual WhatsApp communication today is manual,
 * driven by the deep links a customer clicks, not this channel.
 *
 * Never throws, matching `email.ts` — see that file's doc comment for why.
 */
export const whatsappChannel: NotificationChannel = {
  id: "WHATSAPP",

  async send(event, payload) {
    if (process.env.NODE_ENV === "development") {
      console.info(`[notifications] WHATSAPP channel not configured — would send "${event}"`, payload);
    }
  },
};
