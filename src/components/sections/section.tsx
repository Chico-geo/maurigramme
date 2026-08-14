import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { SectionLabel } from "@/components/motion/animated-text";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/cn";

/** Consistent vertical rhythm. Sections never set their own padding ad hoc. */
export function Section({
  id,
  className,
  children,
  bleed = false,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  /** Skip the container when the section manages its own full-bleed layout. */
  bleed?: boolean;
}) {
  return (
    <section id={id} className={cn("py-20 md:py-28 lg:py-36", className)}>
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}

export function SectionHeader({
  label,
  title,
  body,
  align = "start",
  className,
}: {
  label: string;
  title: string;
  body?: string;
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <Reveal>
        <SectionLabel>{label}</SectionLabel>
      </Reveal>

      {/* A quiet rise, not the hero's word-by-word cascade.
          The cascade is the loudest text device the site has, and it was
          firing on every `h2` â€” roughly ten times on the homepage alone,
          which turns emphasis into wallpaper and makes each section announce
          itself as importantly as the hero. Reserving it for `h1` restores
          the hierarchy: the page opens with a cascade, and every heading
          under it arrives on the same calm rise as the rest of the section.
          Reusing `Reveal` rather than adding a variant also keeps one owner
          for that motion. */}
      <Reveal delay={0.04}>
        <h2 className="mt-5 text-3xl font-semibold md:text-4xl">{title}</h2>
      </Reveal>

      {body && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-lg text-text-muted">{body}</p>
        </Reveal>
      )}
    </div>
  );
}
