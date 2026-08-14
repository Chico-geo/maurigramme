import { whatsappLink, whatsappMessages } from "@/content/site";
import type { Locale } from "@/i18n/config";

/**
 * Every WhatsApp deep link in the app resolves through one of these
 * contexts instead of a component reaching into `whatsappMessages`
 * directly — new call sites cannot forget to pass a name/order number the
 * message template needs, and there is exactly one place that maps a
 * context to a message.
 */
export type WhatsAppContext =
  | { type: "general" }
  | { type: "startProject" }
  | { type: "service"; name: string }
  | { type: "softwareInquiry"; name: string }
  | { type: "softwarePurchase"; name: string }
  | { type: "orderSupport"; orderNumber: string }
  /** Escape hatch for messages assembled from many fields (e.g. `/request`'s multi-field recap) rather than a single name. */
  | { type: "raw"; message: string };

export function whatsappContextUrl(
  context: WhatsAppContext,
  locale: Locale,
): string {
  const messages = whatsappMessages[locale];
  switch (context.type) {
    case "general":
      return whatsappLink(messages.general);
    case "startProject":
      return whatsappLink(messages.startProject);
    case "service":
      return whatsappLink(messages.service(context.name));
    case "softwareInquiry":
      return whatsappLink(messages.softwareInquiry(context.name));
    case "softwarePurchase":
      return whatsappLink(messages.softwarePurchase(context.name));
    case "orderSupport":
      return whatsappLink(messages.orderSupport(context.orderNumber));
    case "raw":
      return whatsappLink(context.message);
  }
}
