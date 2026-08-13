/**
 * Software Hub catalogue. **Empty by design** (ADR-009/ADR-025): no
 * authorised distributor agreement exists yet, so there is nothing legitimate
 * to list. Every field an admin will need is typed here so the marketplace
 * activates the moment a real product is added — no component changes.
 */

export const softwareCategories = [
  "engineering",
  "design",
  "architecture",
  "programming",
  "video-editing",
  "productivity",
  "business",
  "security",
] as const;

export type SoftwareCategory = (typeof softwareCategories)[number];

export const licenseTypes = ["perpetual", "subscription"] as const;

export type LicenseType = (typeof licenseTypes)[number];

export const durations = ["month", "year", "lifetime"] as const;

export type Duration = (typeof durations)[number];

export const availabilityStates = ["in-stock", "made-to-order", "unavailable"] as const;

export type Availability = (typeof availabilityStates)[number];

export const sortOptions = ["relevance", "price-asc", "price-desc", "name"] as const;

export type SortOption = (typeof sortOptions)[number];

export type SoftwareProduct = {
  slug: string;
  name: string;
  /** Path under `/public`, e.g. `/software/logos/x.svg`. */
  logo: string;
  category: SoftwareCategory;
  version: string;
  licenseType: LicenseType;
  duration: Duration;
  /** Smallest currency unit — MRU, no decimals. */
  price: number;
  availability: Availability;
  overview: string;
  features: readonly string[];
  requirements: readonly string[];
  /** Image paths under `/public`. */
  screenshots: readonly string[];
  faq: readonly { question: string; answer: string }[];
};

export const softwareProducts: readonly SoftwareProduct[] = [];

export const softwareEmptyState = {
  title: "متجر البرامج قريباً",
  body: "نعمل على إتاحة تراخيص واشتراكات برمجية أصلية عبر اتفاقيات رسمية مع الموزّعين. لا نبيع نسخاً مقرصنة أو مفاتيح غير قانونية.",
  cta: "أبلغني عند الإطلاق",
} as const;
