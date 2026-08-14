import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionaryFor } from "@/i18n/dictionaries";
import { softwareProducts } from "@/content/software";
import { pageMetadata } from "@/lib/seo";
import { productSchema, breadcrumbSchema } from "@/lib/structured-data";

import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloatingButton } from "@/components/whatsapp/whatsapp-floating-button";
import { SmoothScroll } from "@/components/motion/smooth-scroll";
import { Container } from "@/components/layout/container";
import { Breadcrumbs } from "@/components/sections/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";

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

  return pageMetadata({
    locale,
    path: `/software/${product.slug}`,
    title: product.name,
    description: product.overview,
  });
}

export default async function ProductPage(
  props: PageProps<"/[lang]/software/[slug]">,
) {
  const { lang: locale, slug } = await props.params;
  if (!isLocale(locale)) notFound();

  const product = findProduct(slug);
  if (!product) notFound();

  const dict = await getDictionaryFor(locale);

  return (
    <>
      <JsonLd data={productSchema({ product, locale })} />
      <JsonLd
        data={breadcrumbSchema([
          { name: dict.nav.home, path: `/${locale}` },
          { name: dict.nav.software, path: `/${locale}/software` },
          { name: product.name, path: `/${locale}/software/${product.slug}` },
        ])}
      />
      <SmoothScroll />
      <Navbar locale={locale} dict={dict} />

      <main id="main">
        <Container className="pt-8">
          <Breadcrumbs
            items={[
              { label: dict.nav.home, href: `/${locale}` },
              { label: dict.nav.software, href: `/${locale}/software` },
              { label: product.name },
            ]}
          />
        </Container>
        <ProductHero product={product} locale={locale} dict={dict} />
        <ProductDetails product={product} dict={dict} />
        <ProductGallery product={product} dict={dict} />
        <ProductPricing product={product} locale={locale} dict={dict} />
        <ProductFaq product={product} dict={dict} />
      </main>

      <Footer locale={locale} dict={dict} />
      <WhatsAppFloatingButton label={dict.cta.whatsapp} locale={locale} />
    </>
  );
}
