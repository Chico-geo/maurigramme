import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { softwareProducts } from "@/content/software";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";

import { ProductHero } from "@/components/sections/product-hero";
import { ProductDetails } from "@/components/sections/product-details";
import { ProductGallery } from "@/components/sections/product-gallery";
import { ProductPricing } from "@/components/sections/product-pricing";
import { ProductFaq } from "@/components/sections/product-faq";

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    softwareProducts.map((product) => ({ lang: locale, slug: product.slug })),
  );
}

function findProduct(slug: string) {
  return softwareProducts.find((product) => product.slug === slug);
}

export async function generateMetadata(
  props: PageProps<"/[lang]/software/[slug]">,
): Promise<Metadata> {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) return {};
  const product = findProduct(slug);
  if (!product) return {};

  const dict = await getDictionaryFor(locale);
  return {
    title: `${product.name} — ${dict.meta.siteName}`,
    description: product.overview,
  };
}

export default async function ProductPage(props: PageProps<"/[lang]/software/[slug]">) {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) notFound();

  const product = findProduct(slug);
  if (!product) notFound();

  const dict = await getDictionaryFor(locale);

  return (
    <>
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <ProductHero product={product} locale={locale} dict={dict} />
        <ProductDetails product={product} dict={dict} />
        <ProductGallery product={product} dict={dict} />
        <ProductPricing product={product} locale={locale} dict={dict} />
        <ProductFaq product={product} dict={dict} />
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppButton label={dict.cta.whatsapp} />
    </>
  );
}
