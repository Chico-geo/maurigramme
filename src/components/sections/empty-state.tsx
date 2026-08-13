import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

/**
 * Honest empty state.
 *
 * Used where real content does not exist yet (portfolio, software catalogue,
 * testimonials). It says so plainly and offers the next best action, rather
 * than filling the space with invented work or fabricated praise — see
 * ADR-009. The dashed placeholder badge marks it unambiguously.
 */
export function EmptyState({
  title,
  body,
  cta,
  href,
  label = "قيد الإعداد",
}: {
  title: string;
  body: string;
  cta?: string;
  href?: string;
  label?: string;
}) {
  return (
    <Reveal className="rounded-lg border border-dashed border-border-strong bg-surface-raised px-6 py-14 text-center md:px-12 md:py-20">
      <Badge variant="placeholder">{label}</Badge>
      <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
      <p className="mx-auto mt-4 max-w-xl text-base text-text-muted">{body}</p>

      {cta && href && (
        <Button asChild variant="outline" className="mt-8">
          <Link href={href}>{cta}</Link>
        </Button>
      )}
    </Reveal>
  );
}
