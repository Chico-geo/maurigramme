import { BrandMark } from "@/components/brand/brand-mark";
import { cn } from "@/lib/cn";

/**
 * The horizontal lockup: mark, then name.
 *
 * The name is always Latin and always uppercase — the brand is never
 * translated or transliterated, including inside Arabic copy. `dir="ltr"` on
 * the whole lockup keeps the mark on the reading-start side and stops the
 * bidi algorithm reordering it against adjacent Arabic punctuation. This is
 * one of the few places direction is pinned rather than logical: a logo is a
 * fixed artefact, not a piece of flowing text.
 *
 * The name is set in **one** colour. It used to split "Mauri" / "gramme"
 * across two, which was doing the mark's job before there was a mark — now
 * that the two-tone M sits beside it, colouring the text as well gives the
 * lockup four colour changes in eleven letters and reads as fussy. The brand
 * sheet sets the name in a single ink for the same reason.
 */
export function Wordmark({
  className,
  /** Name only — for contexts too tight for the mark, like a dense footer. */
  markless = false,
}: {
  className?: string;
  markless?: boolean;
}) {
  return (
    <span
      dir="ltr"
      // `text-lg` is the default size and the anchor for the mark's `em`
      // sizing; callers override it with a single class.
      className={cn("inline-flex items-center gap-2.5 text-lg", className)}
    >
      {/* Sized in `em` so the mark tracks the name's font-size wherever the
          lockup is scaled, instead of needing a matching override each time. */}
      {!markless && <BrandMark className="h-[1.55em] w-[1.55em] shrink-0" />}

      <span className="font-latin font-extrabold uppercase tracking-[0.14em] text-text-primary">
        Maurigramme
      </span>
    </span>
  );
}
