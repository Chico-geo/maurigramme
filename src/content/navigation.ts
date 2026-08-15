import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Navigation is data, not markup, so the same source drives the desktop bar,
 * the mobile drawer and the footer — and so a route rename is a one-line
 * change. `key` indexes the dictionary; `href` is locale-relative.
 */
/**
 * The last three are homepage anchors, not routes.
 *
 * They pointed at `/about`, `/faq` and `/contact`, none of which exist — three
 * of eight primary links 404'd, in the navbar, the drawer and the footer, on
 * every page, in all three locales. The content itself was never missing: the
 * homepage already carries `#about` and `#faq` sections, and the closing CTA
 * is the contact block (it now carries `id="contact"`).
 *
 * Anchors rather than new pages, deliberately. Stub pages would duplicate
 * content that already exists and split its ranking signal for no gain. If
 * About or FAQ ever earn standalone depth, promote them then — a route is
 * cheap to add and the nav entry does not change shape.
 */
export const primaryNav = [
  { key: "home", href: "" },
  { key: "services", href: "/services" },
  { key: "portfolio", href: "/portfolio" },
  { key: "software", href: "/software" },
  { key: "webDevelopment", href: "/web-development" },
  { key: "about", href: "/#about" },
  { key: "faq", href: "/#faq" },
  { key: "contact", href: "/#contact" },
] as const satisfies ReadonlyArray<{
  key: keyof Dictionary["nav"];
  href: string;
}>;

export type NavItem = (typeof primaryNav)[number];
