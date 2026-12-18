import type { Dictionary } from "@/i18n/dictionaries";
import type { RequestInput } from "@/lib/validate-request";
import { services } from "@/content/services";

/**
 * The only "submission" channel that exists today (ADR-026): every validated
 * field is folded into one prefilled WhatsApp message so nothing typed is
 * lost in the handoff. The file itself cannot travel through a `wa.me` link
 * — the success state tells the requester to attach it manually.
 */
export function buildRequestMessage(
  data: RequestInput,
  dict: Dictionary,
  fileName: string | null,
): string {
  const service = services.ar.find((s) => s.slug === data.service);

  const lines = [
    "السلام عليكم، أرغب في تقديم طلب مشروع جديد عبر MAURIGRAMME:",
    "",
    `${dict.request.fields.fullName}: ${data.fullName}`,
    `${dict.request.fields.email}: ${data.email}`,
    `${dict.request.fields.phone}: ${data.phone}`,
    `${dict.request.fields.service}: ${service?.title ?? data.service}`,
    `${dict.request.fields.projectType}: ${data.projectType === "service" || data.projectType === "other" ? dict.request[data.projectType] : dict.webDevelopment.types[data.projectType]}`,
    `${dict.request.fields.budget}: ${dict.request.budgetRanges[data.budget]}`,
    `${dict.request.fields.deadline}: ${dict.request.deadlineOptions[data.deadline]}`,
    `${dict.request.fields.description}: ${data.description}`,
  ];

  if (fileName) {
    lines.push("", `📎 ${fileName}`);
  }

  return lines.join("\n");
}
