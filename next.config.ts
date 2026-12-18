import type { NextConfig } from "next";

// HTML responses receive a fresh script nonce in src/proxy.ts.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
];

const nextConfig: NextConfig = {
  // Framework fingerprinting: `X-Powered-By: Next.js` costs nothing to drop
  // and gives an attacker one fewer free signal about the stack.
  poweredByHeader: false,
  async redirects() {
    return ["ar", "fr", "en"].flatMap((lang) =>
      ["about", "faq", "contact"].map((target) => ({
        source: "/" + lang + "/" + target,
        destination:
          "/" + lang + (target === "contact" ? "/request" : "#" + target),
        permanent: true,
      })),
    );
  },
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
      bodySizeLimit: "3mb",
    },
  },
};

export default nextConfig;
