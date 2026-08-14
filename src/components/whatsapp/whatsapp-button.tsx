import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";
import type { WhatsAppContext } from "@/lib/whatsapp";
import { whatsappContextUrl } from "@/lib/whatsapp";
import { Button, type ButtonProps } from "@/components/ui/button";
import { MagneticButton } from "@/components/ui/magnetic-button";

/**
 * The one place a WhatsApp deep link is turned into a styled control.
 * Every CTA that opens WhatsApp — inline, inside a card, in a pricing
 * tier — renders through this instead of hand-rolling `<a target="_blank"
 * rel="noopener noreferrer" href={whatsappLink(...)}>` at each call site.
 */
export function WhatsAppButton({
  context,
  locale,
  children,
  variant,
  size,
  magnetic = false,
  className,
}: {
  context: WhatsAppContext;
  locale: Locale;
  children: ReactNode;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  /** Homepage-style hover pull, used for the higher-emphasis CTAs. */
  magnetic?: boolean;
  className?: string;
}) {
  const Comp = magnetic ? MagneticButton : Button;

  return (
    <Comp asChild variant={variant} size={size} className={className}>
      <a
        href={whatsappContextUrl(context, locale)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    </Comp>
  );
}
