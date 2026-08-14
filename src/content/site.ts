import type { Locale } from "@/i18n/config";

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

type WhatsAppMessages = {
  general: string;
  startProject: string;
  service: (name: string) => string;
  softwareInquiry: (name: string) => string;
  softwarePurchase: (name: string) => string;
  orderSupport: (orderNumber: string) => string;
};

/**
 * Prefilled WhatsApp messages, per locale.
 *
 * These are written *by the visitor*, not to them — the deep link drops the
 * text into their own outbox. Sending an English reader a prefilled Arabic
 * sentence with an English service name spliced into the middle of it makes
 * them send a message they cannot read, which is worse than no prefill at
 * all. The company reads all three.
 */
export const whatsappMessages: Record<Locale, WhatsAppMessages> = {
  ar: {
    general: "السلام عليكم، أريد الاستفسار عن خدمات MAURIGRAMME.",
    startProject: "السلام عليكم، أرغب في بدء مشروع رقمي مع MAURIGRAMME.",
    service: (name) =>
      `السلام عليكم، أريد الاستفسار عن خدمة ${name} من MAURIGRAMME.`,
    softwareInquiry: (name) =>
      `السلام عليكم، أريد الاستفسار عن برنامج ${name} من متجر MAURIGRAMME.`,
    softwarePurchase: (name) =>
      `السلام عليكم، أرغب في شراء ترخيص ${name} من متجر MAURIGRAMME.`,
    orderSupport: (orderNumber) =>
      `السلام عليكم، أحتاج مساعدة بخصوص الطلب رقم ${orderNumber}.`,
  },
  fr: {
    general:
      "Bonjour, je souhaite en savoir plus sur les services de MAURIGRAMME.",
    startProject:
      "Bonjour, je souhaite démarrer un projet numérique avec MAURIGRAMME.",
    service: (name) =>
      `Bonjour, je souhaite des renseignements sur le service ${name} de MAURIGRAMME.`,
    softwareInquiry: (name) =>
      `Bonjour, je souhaite des renseignements sur le logiciel ${name} de la boutique MAURIGRAMME.`,
    softwarePurchase: (name) =>
      `Bonjour, je souhaite acheter une licence ${name} sur la boutique MAURIGRAMME.`,
    orderSupport: (orderNumber) =>
      `Bonjour, j'ai besoin d'aide concernant la commande n° ${orderNumber}.`,
  },
  en: {
    general: "Hello, I'd like to know more about MAURIGRAMME's services.",
    startProject:
      "Hello, I'd like to start a digital project with MAURIGRAMME.",
    service: (name) =>
      `Hello, I'd like to ask about the ${name} service from MAURIGRAMME.`,
    softwareInquiry: (name) =>
      `Hello, I'd like to ask about ${name} in the MAURIGRAMME software store.`,
    softwarePurchase: (name) =>
      `Hello, I'd like to buy a ${name} licence from the MAURIGRAMME software store.`,
    orderSupport: (orderNumber) =>
      `Hello, I need help with order number ${orderNumber}.`,
  },
};
