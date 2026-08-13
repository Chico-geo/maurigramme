/**
 * Single source for company-level facts. Anything that appears in more than
 * one place — the WhatsApp number, the CTA destinations — lives here so it is
 * changed once.
 */
export const site = {
  name: "MAURIGRAMME",
  whatsappNumber: "22232402012",
} as const;

/**
 * Builds a wa.me link with a prefilled message.
 *
 * The context string is what makes this useful: a visitor arriving from the
 * branding card should not have to explain which service they meant.
 */
export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: "السلام عليكم، أريد الاستفسار عن خدمات MAURIGRAMME.",
  startProject: "السلام عليكم، أرغب في بدء مشروع رقمي مع MAURIGRAMME.",
  service: (name: string) =>
    `السلام عليكم، أريد الاستفسار عن خدمة ${name} من MAURIGRAMME.`,
  softwareInquiry: (name: string) =>
    `السلام عليكم، أريد الاستفسار عن برنامج ${name} من متجر MAURIGRAMME.`,
  softwarePurchase: (name: string) =>
    `السلام عليكم، أرغب في شراء ترخيص ${name} من متجر MAURIGRAMME.`,
} as const;
