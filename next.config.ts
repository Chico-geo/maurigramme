import type { NextConfig } from "next";

/**
 * Baseline security headers (docs/security-audit.md) — Next.js sets none of
 * these by default. `script-src`/`style-src` still allow `'unsafe-inline'`:
 * Next's own hydration bootstrap and this app's inline `style={{...}}` usage
 * (gradients, motion transforms) both need it, and there is no nonce
 * plumbing wired through the proxy yet to tighten it further. The other
 * directives (`frame-ancestors`, `object-src`, `base-uri`, `form-action`)
 * carry real value regardless — clickjacking and base-tag/form-hijack
 * protection don't depend on script-src being strict.
 *
 * `'unsafe-eval'` is added in development only: React's dev-mode debugging
 * (reconstructing stack traces) uses `eval()`, production React never does
 * — confirmed live (a strict dev CSP throws a console error on every page).
 * Shipping it to production would be the actual security regression.
 */
const isProduction = process.env.NODE_ENV === "production";

const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isProduction ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Content-Security-Policy", value: csp },
];

const nextConfig: NextConfig = {
  // Framework fingerprinting: `X-Powered-By: Next.js` costs nothing to drop
  // and gives an attacker one fewer free signal about the stack.
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  experimental: {
    // Required for `app/global-not-found.tsx`. Next's own docs name this
    // app's exact shape as the case for it: "your root layout is defined
    // using top-level dynamic segments (e.g. `app/[country]/layout.tsx`),
    // which makes composing a consistent 404 page harder". Because the root
    // layout here is `app/[lang]/layout.tsx`, `[lang]/not-found.tsx` only
    // catches `notFound()` thrown *inside* a matched segment — a URL that
    // matches no route at all never reaches a layout, and fell through to
    // Next's unstyled default 404.
    globalNotFound: true,
    serverActions: {
      // `/request`'s attachment allows up to 10 MB (src/content/request.ts);
      // Next's own default cap is 1 MB and would silently reject anything
      // above that regardless of what our own validation allows. A few MB
      // of headroom covers multipart boundary/field overhead on top of the
      // file itself.
      bodySizeLimit: "11mb",
    },
  },
};

export default nextConfig;
