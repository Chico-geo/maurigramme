import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { AnimatedText, SectionLabel } from "@/components/motion/animated-text";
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

      <AnimatedText
        text={title}
        as="h2"
        className="mt-5 text-3xl font-bold md:text-4xl"
      />

      {body && (
        <Reveal delay={0.1}>
          <p className="mt-5 text-lg text-text-muted">{body}</p>
        </Reveal>
      )}
    </div>
  );
}
