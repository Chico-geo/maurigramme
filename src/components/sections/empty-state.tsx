import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

/**
 * Honest empty state.
 *
 * Used where real content does not exist yet (portfolio, software catalogue,
 * testimonials). It says so plainly and offers the next best action, rather
 * than filling the space with invented work or fabricated praise — see
 * ADR-009. The placeholder badge marks it unambiguously in every variant.
 *
 * **Why variants.** Three of these render on the homepage. Rendered
 * identically they stack into the same dashed rectangle three times in one
 * scroll, which reads as an unfinished template rather than a deliberate
 * position. The copy is the same honest copy either way — only the weight
 * changes, so each absence sits correctly in its own section:
 *
 *  - `panel`     — the bordered default. For a page whose main content is the
 *                  absence itself (the standalone catalogue routes).
 *  - `statement` — no box. The absence *is* the argument, set at display
 *                  scale. For the testimonials section, where declining to
 *                  publish is the point being made.
 *  - `quiet`     — a hairline-topped note, start-aligned. For a section that
 *                  already carries a bordered element, where a second panel
 *                  would just be another box.
 */
export function EmptyState({
  title,
  body,
  cta,
  href,
  label,
  variant = "panel",
}: {
  title: string;
  body: string;
  cta?: string;
  href?: string;
  /** Placeholder marker. Omitted when the absence is a result, not a placeholder. */
  label?: string;
  variant?: "panel" | "statement" | "quiet";
}) {
  const action = cta && href && (
    <Button
      asChild
      variant="outline"
      className={variant === "quiet" ? "mt-6" : "mt-8"}
    >
      <Link href={href}>{cta}</Link>
    </Button>
  );

  if (variant === "statement") {
    return (
      <Reveal className="mx-auto max-w-3xl text-center">
        {label && <Badge variant="placeholder">{label}</Badge>}

        {/* Display scale, not card scale: this is the loudest thing in its
            section on purpose. Saying nothing is the position. */}
        <p className="mt-8 text-2xl font-medium leading-(--lh-heading) text-text-primary md:text-3xl">
          {title}
        </p>

        <p className="mx-auto mt-6 max-w-xl text-base text-text-muted">
          {body}
        </p>

        {/* A hairline that stops short of the edges — a closing mark under the
            statement rather than a container around it. */}
        <span
          aria-hidden="true"
          className="mx-auto mt-10 block h-px w-24 bg-accent-premium-deep"
        />

        {action}
      </Reveal>
    );
  }

  if (variant === "quiet") {
    return (
      <Reveal className="max-w-xl border-t border-border-subtle pt-8">
        {label && <Badge variant="placeholder">{label}</Badge>}
        <h3 className="mt-5 text-xl font-semibold">{title}</h3>
        <p className="mt-3 text-base text-text-muted">{body}</p>
        {action}
      </Reveal>
    );
  }

  return (
    <Reveal
      className={cn(
        "rounded-lg border border-dashed border-border-strong bg-surface-raised",
        "px-6 py-14 text-center md:px-12 md:py-20",
      )}
    >
      {label && <Badge variant="placeholder">{label}</Badge>}
      <h3 className="mt-5 text-2xl font-semibold">{title}</h3>
      <p className="mx-auto mt-4 max-w-xl text-base text-text-muted">{body}</p>
      {action}
    </Reveal>
  );
}
