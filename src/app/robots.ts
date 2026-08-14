import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/**
 * `/sign-in` is deliberately **not** disallowed here — it's already
 * `noindex` via its own metadata (`src/app/[lang]/sign-in/page.tsx`), and
 * a page needs to stay crawlable for a search engine to see and honor
 * that `noindex`. `/admin` and `/api` have no such mechanism to respect
 * (API responses aren't HTML, and admin is auth-gated regardless), so
 * blocking the crawl outright is correct for those.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/*/admin", "/api"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
