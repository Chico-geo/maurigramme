import type { Metadata } from "next";
import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Container } from "@/components/layout/container";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Badge } from "@/components/ui/badge";
import { BrandMark } from "@/components/brand/brand-mark";
import { Hero3D } from "@/components/three/hero-3d";
import { SceneFallback } from "@/components/three/scene-fallback";

/** Internal verification surface for the identity layer. Never indexed. */
export const metadata: Metadata = {
  title: "Brand — MAURIGRAMME",
  robots: { index: false, follow: false },
};

export default async function BrandPage() {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  const dict = await getDictionary();

  return (
    <>
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        {/* The 3D object at hero scale, with copy over it as it will sit. */}
        <section className="relative h-[70vh] min-h-[30rem] w-full">
          <Hero3D className="absolute inset-0" />
          <Container className="pointer-events-none relative flex h-full items-end pb-16">
            <div>
              <Badge variant="placeholder">Internal</Badge>
              <h1 className="mt-4 max-w-2xl text-[length:var(--text-display-sm)] font-semibold lg:font-medium">
                {dict.meta.tagline}
              </h1>
            </div>
          </Container>
        </section>

        <Container>
          <section className="border-t border-border-subtle py-14">
            <h2 className="text-2xs mb-8 font-medium uppercase tracking-[0.18em] text-text-subtle">
              The mark
            </h2>
            <div className="flex flex-wrap items-end gap-12">
              <BrandMark title="MAURIGRAMME" className="w-40" />
              <BrandMark className="w-24" />
              <BrandMark className="w-10" />
              <div className="grid size-24 place-items-center rounded-lg bg-surface-raised">
                <BrandMark className="w-12" />
              </div>
            </div>
          </section>

          <section className="border-t border-border-subtle py-14">
            <h2 className="text-2xs mb-8 font-medium uppercase tracking-[0.18em] text-text-subtle">
              One ink — embossing, watermarks, single-colour print
            </h2>
            <div className="flex flex-wrap items-end gap-12">
              <BrandMark monochrome className="w-24 text-text-primary" />
              <BrandMark monochrome className="w-24 text-accent-premium" />
              <div className="grid size-32 place-items-center rounded-lg bg-bone">
                <BrandMark monochrome className="w-16 text-obsidian" />
              </div>
            </div>
          </section>

          <section className="border-t border-border-subtle py-14">
            <h2 className="text-2xs mb-8 font-medium uppercase tracking-[0.18em] text-text-subtle">
              Static fallback — what reduced-motion and low-power devices get
            </h2>
            <div className="h-96 overflow-hidden rounded-lg border border-border-subtle">
              <SceneFallback />
            </div>
          </section>
        </Container>
      </main>

      <Footer locale={locale} dict={dict} />
    </>
  );
}
