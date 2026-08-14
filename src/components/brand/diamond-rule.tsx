/**
 * The brand's eyebrow marker: the mark's diamond, then a short rule.
 *
 * A bare hairline before a small-caps label is the most generic device on the
 * web. The diamond is the one piece of geometry that belongs only to this
 * identity, so threading it through every eyebrow is what makes the page look
 * like its own logo rather than like a template. It is also the only
 * structural role emerald plays in the layout — the mark is half emerald, and
 * without this the colour would appear almost nowhere outside it.
 *
 * Purely decorative, so it is always `aria-hidden`: the label beside it
 * carries the meaning.
 *
 * Flex order follows the writing direction, so the diamond leads the rule in
 * LTR and trails it in RTL — the marker stays on the reading side with no
 * direction-specific CSS.
 */
export function DiamondRule() {
  return (
    <span aria-hidden="true" className="flex items-center gap-1.5">
      <span className="size-1.5 rotate-45 bg-accent-technical" />
      <span className="h-px w-5 bg-accent-premium-deep" />
    </span>
  );
}
