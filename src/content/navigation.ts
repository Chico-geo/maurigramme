import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Navigation is data, not markup, so the same source drives the desktop bar,
 * the mobile drawer and the footer — and so a route rename is a one-line
 * change. `key` indexes the dictionary; `href` is locale-relative.
 */
export const primaryNav = [
  { key: "home", href: "" },
  { key: "services", href: "/services" },
  { key: "portfolio", href: "/portfolio" },
  { key: "software", href: "/software" },
  { key: "webDevelopment", href: "/web-development" },
  { key: "about", href: "/about" },
  { key: "faq", href: "/faq" },
  { key: "contact", href: "/contact" },
] as const satisfies ReadonlyArray<{
  key: keyof Dictionary["nav"];
  href: string;
}>;

export type NavItem = (typeof primaryNav)[number];
