import type { Locale } from "@/i18n/config";
import { whatsappContextUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/whatsapp/whatsapp-icon";

/**
 * Floating WhatsApp contact, present on every page.
 *
 * Anchored to the inline-**start** edge so it never collides with the toast
 * stack, which sits at inline-end. Sized 56px — comfortably past the 44px
 * touch minimum, since this is the primary contact route for most visitors.
 */
export function WhatsAppFloatingButton({
  label,
  locale,
}: {
  label: string;
  locale: Locale;
}) {
  return (
    <a
      href={whatsappContextUrl({ type: "general" }, locale)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="mg-chat group fixed bottom-5 start-5 z-(--z-sticky) hidden xl:grid size-14 place-items-center rounded-pill bg-accent-technical text-text-on-accent shadow-[0_10px_30px_-8px_rgb(24_168_121/0.5)] transition-transform duration-(--duration-fast) ease-(--ease-out-soft) hover:scale-105 active:scale-95 motion-reduce:transition-none motion-reduce:hover:scale-100"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
