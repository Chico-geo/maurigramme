import type { ButtonProps } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";
import { WhatsAppIcon } from "@/components/whatsapp/whatsapp-icon";
import type { Locale } from "@/i18n/config";

/**
 * The recurring "talk to us about this service" CTA — service hero, service
 * closing CTA, package tiers, related-work handoff on a portfolio case
 * study. Distinct from the generic `WhatsAppButton`: it always carries the
 * WhatsApp mark next to the label and always resolves through the
 * `service` context, so a service name can never reach this CTA without
 * being folded into the prefilled message.
 */
export function WhatsAppServiceCTA({
  serviceName,
  locale,
  label,
  variant = "primary",
  size = "lg",
  magnetic = true,
  className,
}: {
  serviceName: string;
  locale: Locale;
  label: string;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  magnetic?: boolean;
  className?: string;
}) {
  return (
    <WhatsAppButton
      locale={locale}
      context={{ type: "service", name: serviceName }}
      variant={variant}
      size={size}
      magnetic={magnetic}
      className={className}
    >
      <WhatsAppIcon className="size-4" />
      {label}
    </WhatsAppButton>
  );
}
