import { cn } from "@/lib/cn";

/**
 * Typographic wordmark. Deliberately not a logo file — no brand mark has been
 * supplied yet (ADR-009), and a placeholder graphic would be worse than
 * confident type.
 *
 * Always Latin and always uppercase: the brand name is never translated or
 * transliterated, including inside Arabic copy. `dir="ltr"` keeps it from
 * being reordered by the bidi algorithm when adjacent to Arabic punctuation.
 */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      dir="ltr"
      className={cn(
        "font-latin text-lg font-extrabold uppercase tracking-[0.14em] text-text-primary",
        className,
      )}
    >
      Mauri
      <span className="text-accent-premium">gramme</span>
    </span>
  );
}
