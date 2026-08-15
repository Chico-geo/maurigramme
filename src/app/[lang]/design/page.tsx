import type { Metadata } from "next";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardBody, CardTitle } from "@/components/ui/card";
import { GlassCard } from "@/components/ui/glass-card";
import {
  AccordionContent,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  TabsContent,
  TabsList,
  TabsRoot,
  TabsTrigger,
} from "@/components/ui/tabs";
import { InteractiveDemo } from "./interactive-demo";

/** Internal verification surface for the design system. Never indexed. */
export const metadata: Metadata = {
  title: "Design system — MAURIGRAMME",
  robots: { index: false, follow: false },
};

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t border-border-subtle py-14">
      <h2 className="text-2xs mb-8 font-medium uppercase tracking-[0.18em] text-text-subtle">
        {title}
      </h2>
      {children}
    </section>
  );
}

const surfaces = [
  ["surface-base", "bg-surface-base"],
  ["surface-raised", "bg-surface-raised"],
  ["surface-overlay", "bg-surface-overlay"],
  ["surface-inset", "bg-surface-inset"],
] as const;

const accents = [
  ["accent-premium-bright", "bg-accent-premium-bright", "12.3:1"],
  ["accent-premium", "bg-accent-premium", "8.9:1"],
  ["accent-premium-deep", "bg-accent-premium-deep", "6.2:1"],
  ["accent-technical", "bg-accent-technical", "6.6:1"],
  [
    "accent-technical-deep",
    "bg-accent-technical-deep",
    "3.1:1 — structural only",
  ],
] as const;

const typeScale = [
  ["text-6xl", "text-6xl", "Hero"],
  ["text-4xl", "text-4xl", "Page title"],
  ["text-3xl", "text-3xl", "Section title"],
  ["text-xl", "text-xl", "Card title"],
  ["text-base", "text-base", "Body"],
  ["text-sm", "text-sm", "Helper"],
] as const;

const motionTiers = [
  ["Fast", "--duration-fast", "180ms", "hover, focus, toggle"],
  ["Normal", "--duration-normal", "380ms", "reveals, cards, accordions"],
  ["Slow", "--duration-slow", "700ms", "hero entrance, section change"],
  ["Cinematic", "--duration-cinematic", "1000ms", "full-screen transitions"],
] as const;

export default async function DesignSystemPage() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary();

  return (
    <>
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <Container>
          <div className="py-14">
            <Badge variant="placeholder">Internal</Badge>
            <h1 className="mt-4 text-4xl font-semibold">
              MAURIGRAMME design system
            </h1>
            <p className="mt-3 max-w-prose text-lg text-text-muted">
              Every token and primitive, rendered. Switch locale to verify RTL.
            </p>
          </div>

          <Section title="Surfaces">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {surfaces.map(([name, bg]) => (
                <div
                  key={name}
                  className={`${bg} rounded-md border border-border-subtle p-6`}
                >
                  <span className="font-mono text-xs text-text-muted">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Accents — contrast on surface-inset">
            <div className="flex flex-col gap-3">
              {accents.map(([name, bg, ratio]) => (
                <div key={name} className="flex items-center gap-4">
                  <div className={`${bg} size-12 shrink-0 rounded-md`} />
                  <div>
                    <div className="font-mono text-sm text-text-primary">
                      {name}
                    </div>
                    <div className="text-sm text-text-subtle">{ratio}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Type scale">
            <div className="flex flex-col gap-5">
              {typeScale.map(([token, cls, role]) => (
                <div
                  key={token}
                  className="flex flex-wrap items-baseline gap-x-6 gap-y-1"
                >
                  <span className="w-28 shrink-0 font-mono text-xs text-text-subtle">
                    {token}
                  </span>
                  <span className={`${cls} font-semibold`}>
                    {dict.meta.tagline}
                  </span>
                  <span className="text-sm text-text-subtle">{role}</span>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Buttons">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="technical">Technical</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
          </Section>

          <Section title="Badges">
            <div className="flex flex-wrap gap-2">
              <Badge>Neutral</Badge>
              <Badge variant="premium">Premium</Badge>
              <Badge variant="technical">Technical</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="placeholder">Placeholder</Badge>
            </div>
          </Section>

          <Section title="Cards">
            <div className="grid gap-4 md:grid-cols-3">
              <Card variant="raised">
                <CardTitle>Raised</CardTitle>
                <CardBody>Default surface for content blocks.</CardBody>
              </Card>
              <Card variant="outlined" interactive>
                <CardTitle>Outlined, interactive</CardTitle>
                <CardBody>Hover to see the border pick up the accent.</CardBody>
              </Card>
              <GlassCard>
                <CardTitle>Glass</CardTitle>
                <CardBody>Reserved for panels over moving content.</CardBody>
              </GlassCard>
            </div>
          </Section>

          <Section title="Tabs">
            <TabsRoot defaultValue="one">
              <TabsList>
                <TabsTrigger value="one">First</TabsTrigger>
                <TabsTrigger value="two">Second</TabsTrigger>
                <TabsTrigger value="three">Third</TabsTrigger>
              </TabsList>
              <TabsContent value="one">
                <p className="text-text-muted">
                  Arrow keys follow the reading direction.
                </p>
              </TabsContent>
              <TabsContent value="two">
                <p className="text-text-muted">Second panel.</p>
              </TabsContent>
              <TabsContent value="three">
                <p className="text-text-muted">Third panel.</p>
              </TabsContent>
            </TabsRoot>
          </Section>

          <Section title="Accordion">
            <AccordionRoot type="single" collapsible>
              {["First", "Second", "Third"].map((label, i) => (
                <AccordionItem key={label} value={`item-${i}`}>
                  <AccordionTrigger>{label} question</AccordionTrigger>
                  <AccordionContent>
                    Height animates to the measured panel height rather than a
                    guessed max-height.
                  </AccordionContent>
                </AccordionItem>
              ))}
            </AccordionRoot>
          </Section>

          <Section title="Overlays, forms, feedback">
            <InteractiveDemo closeLabel={dict.common.close} />
          </Section>

          <Section title="Motion tiers">
            <div className="grid gap-3 sm:grid-cols-2">
              {motionTiers.map(([name, token, value, use]) => (
                <div
                  key={name}
                  className="group cursor-pointer rounded-md border border-border-subtle p-4"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-text-primary">
                      {name}
                    </span>
                    <span className="font-mono text-xs text-text-subtle">
                      {value}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-text-subtle">{use}</p>
                  <div
                    className="mt-3 h-1 w-8 rounded-pill bg-accent-premium transition-[width] ease-(--ease-out-expo) group-hover:w-full"
                    style={{ transitionDuration: `var(${token})` }}
                  />
                </div>
              ))}
            </div>
          </Section>
        </Container>
      </main>

      <Footer locale={locale} dict={dict} />
    </>
  );
}
