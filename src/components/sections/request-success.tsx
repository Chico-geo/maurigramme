import { CheckCircle2 } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp/whatsapp-button";
import type { Locale } from "@/i18n/config";

export function RequestSuccess({
  dict,
  locale,
  receipt,
  fileName,
  onReset,
}: {
  dict: Dictionary;
  locale: Locale;
  receipt: string;
  fileName: string | null;
  onReset: () => void;
}) {
  return (
    <Reveal className="mx-auto max-w-lg rounded-lg border border-border-subtle bg-surface-raised p-8 text-center md:p-12">
      <span className="mx-auto grid size-16 place-items-center rounded-pill bg-status-success/12">
        <CheckCircle2
          aria-hidden="true"
          className="size-8 text-status-success"
        />
      </span>

      <h2 tabIndex={-1} ref={el => {el?.focus()}} className="mt-6 text-2xl font-semibold">
        {dict.request.success.title}
      </h2>
      <p className="mx-auto mt-4 max-w-md text-base text-text-muted">
        {dict.request.success.body}<br /><bdi className="break-all">{receipt}</bdi>
      </p>

      {fileName && (
        <p className="mt-5 inline-flex items-center gap-2 rounded-md border border-border-subtle bg-surface-base px-3 py-2 text-sm text-text-muted">
          📎 {fileName}
        </p>
      )}

      <div className="mt-8 flex flex-col items-center gap-3">
        <WhatsAppButton
          locale={locale}
          context={{ type: "general" }}
          size="lg"
          magnetic
          className="w-full sm:w-auto"
        >
          {dict.request.success.whatsappCta}
        </WhatsAppButton>

        <Button variant="ghost" size="sm" onClick={onReset}>
          {dict.request.success.newRequest}
        </Button>
      </div>
    </Reveal>
  );
}
