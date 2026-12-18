import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { defaultLocale, isLocale, locales } from "@/i18n/config";

/**
 * Locale routing, and the deny-by-default gate for `/admin` (CLAUDE.md §10:
 * admin routes are rejected at the server boundary, never just hidden in
 * the UI). Renamed from `middleware` in Next.js 16 — the runtime is always
 * `nodejs` here and cannot be configured.
 *
 * Every public path is locale-prefixed (`/ar/...`, `/fr/...`, `/en/...`).
 * A request without a prefix is redirected to the visitor's best match.
 */

/** Minimal RFC 9110 Accept-Language parse. Avoids a dependency for ~15 lines. */
function preferredLocale(header: string | null) {
  if (!header) return defaultLocale;

  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      const quality = q ? Number.parseFloat(q.trim().slice(2)) : 1;
      return {
        tag: tag.trim().toLowerCase(),
        quality: Number.isNaN(quality) ? 0 : quality,
      };
    })
    .filter((entry) => entry.tag.length > 0 && entry.quality > 0)
    .sort((a, b) => b.quality - a.quality);

  for (const { tag } of ranked) {
    // Match the base language, so `ar-MR` and `fr-FR` both resolve.
    const base = tag.split("-")[0];
    if (isLocale(base)) return base;
  }

  return defaultLocale;
}

export const proxy = auth((request) => {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (!hasLocale) {
    const locale = preferredLocale(request.headers.get("accept-language"));
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  const isAdminRoute = locales.some((locale) =>
    pathname.startsWith(`/${locale}/admin`),
  );
  if (isAdminRoute && request.auth?.user.role !== "ADMIN") {
    const locale = pathname.split("/")[1];
    const signInUrl = request.nextUrl.clone();
    signInUrl.pathname = `/${locale}/sign-in`;
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const policy = [
    "default-src 'self'",
    "script-src 'self' 'nonce-" +
      nonce +
      "'" +
      (process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
  const headers = new Headers(request.headers);
  headers.set("content-security-policy", policy);
  const response = NextResponse.next({ request: { headers } });
  response.headers.set("Content-Security-Policy", policy);
  return response;
});

export const config = {
  // Skip Next internals, API routes, and anything with a file extension.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
