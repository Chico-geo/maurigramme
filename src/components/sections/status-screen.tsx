import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { GridField } from "@/components/brand/grid-field";
import { BrandMark } from "@/components/brand/brand-mark";

/**
 * The shared frame for 404 and error pages.
 *
 * Deliberately not a card on an empty page. A dead end is still MAURIGRAMME,
 * so it stands in the same world as the hero and the closing CTA: the same
 * masked grid, the same pooled key light, the same mark. What changes is only
 * the message â€” the visitor should feel they are still inside the site, not
 * looking at the server's own error output.
 *
 * Plain presentational markup with no server-only imports, so the client-side
 * `error.tsx` boundaries can render it too.
 */
export function StatusScreen({
  code,
  title,
  body,
  children,
  footnote,
}: {
  /** Short marker â€” "404", "Error". Set in mono, the site's technical voice. */
  code: string;
  title: string;
  body: string;
  /** Actions. Two at most: one way forward, one way back. */
  children: ReactNode;
  footnote?: ReactNode;
}) {
  return (
    <main
      id="main"
      className="relative isolate flex min-h-[82svh] items-center overflow-hidden"
    >
      <GridField cell={64} />

      {/* The same warm key light as the hero, so the page reads as lit rather
          than merely dark. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 50% 45%, rgb(226 199 154 / 0.10), transparent 70%)",
        }}
      />

      <Container className="relative py-24 text-center">
        <BrandMark className="mx-auto w-12 opacity-60" />

        {/* LTR: "404" is a number, and a status code is not translated. Left
            to bidi resolution it would still render correctly, but pinning it
            keeps it stable next to any Arabic marker we might use instead. */}
        <p
          dir="ltr"
          className="mt-10 font-mono text-2xs uppercase tracking-[0.32em] text-accent-premium"
        >
          {code}
        </p>

        <h1 className="mx-auto mt-6 max-w-2xl text-3xl font-semibold lg:font-medium leading-(--lh-tight) md:text-4xl lg:text-5xl">
          {title}
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-lg text-text-muted">{body}</p>

        <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
          {children}
        </div>

        {footnote && (
          <p className="mt-10 font-mono text-xs text-text-subtle">{footnote}</p>
        )}
      </Container>
    </main>
  );
}
