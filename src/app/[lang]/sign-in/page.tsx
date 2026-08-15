import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionaryFor, type Dictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/layout/container";
import { SignInForm } from "@/components/sections/sign-in-form";

function SignInFormSkeleton({ dict }: { dict: Dictionary }) {
  return (
    <div
      aria-hidden="true"
      className="mx-auto max-w-sm animate-pulse space-y-5"
    >
      <div className="space-y-2">
        <span className="block h-5 w-24 rounded-sm bg-surface-inset text-sm font-medium opacity-0">
          {dict.auth.email}
        </span>
        <div className="h-11 rounded-md bg-surface-inset" />
      </div>
      <div className="space-y-2">
        <span className="block h-5 w-24 rounded-sm bg-surface-inset text-sm font-medium opacity-0">
          {dict.auth.password}
        </span>
        <div className="h-11 rounded-md bg-surface-inset" />
      </div>
      <div className="h-13 rounded-md bg-surface-inset" />
    </div>
  );
}

export async function generateMetadata(
  props: PageProps<"/[lang]/sign-in">,
): Promise<Metadata> {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) return {};
  const dict = await getDictionaryFor(locale);
  return pageMetadata({
    locale,
    path: "/sign-in",
    title: dict.auth.signInTitle,
    description: dict.auth.signInTitle,
    noIndex: true,
  });
}

export default async function SignInPage(props: PageProps<"/[lang]/sign-in">) {
  const { lang: locale } = await props.params;
  if (!isLocale(locale)) notFound();
  const dict = await getDictionaryFor(locale);

  return (
    <main id="main" className="flex min-h-svh items-center py-20">
      <Container width="content">
        <div className="mx-auto max-w-sm text-center">
          <h1 className="text-3xl font-semibold">{dict.auth.signInTitle}</h1>
          <p className="mt-3 text-base text-text-muted">
            {dict.auth.signInSubtitle}
          </p>
        </div>

        <div className="mt-10">
          {/* `useSearchParams()` inside SignInForm opts this subtree out of
              static rendering — Suspense is what makes that a scoped
              bail-out instead of a build failure. The fallback is real UI,
              not blank space: same field heights, so nothing jumps once
              the form mounts. */}
          <Suspense fallback={<SignInFormSkeleton dict={dict} />}>
            <SignInForm dict={dict} locale={locale} />
          </Suspense>
        </div>
      </Container>
    </main>
  );
}
