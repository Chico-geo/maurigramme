/**
 * Portfolio, software catalogue and testimonials.
 *
 * **All three are unpopulated by design.** No real project work, authorised
 * software catalogue or client testimonial has been supplied (ADR-009), and
 * inventing them would put fabricated social proof on a real company's site.
 *
 * The components below render an honest empty state from these flags. When
 * real content arrives, fill the arrays and the empty states disappear on
 * their own — no component changes needed.
 */

export type PortfolioItem = {
  slug: string;
  title: string;
  category: string;
  /** Layout weight in the editorial grid. */
  span: "wide" | "tall" | "standard";
  /** Matches `Service["slug"]`, for cross-linking from a service page. */
  service?: string;
  caseStudy?: {
    challenge: string;
    solution: string;
    process: string;
    result: string;
    /** Image paths, relative to `/public`. */
    gallery: readonly string[];
  };
};

/** Categories are real — they describe what MAURIGRAMME actually offers. */
export const portfolioCategories = [
  "الهوية البصرية",
  "الشعارات",
  "الفيديو",
  "التصميم الجرافيكي",
  "المواقع",
  "الموشن",
  "التقنية",
] as const;

export const portfolioItems: readonly PortfolioItem[] = [];

export const portfolioEmptyState = {
  title: "معرض الأعمال قيد الإعداد",
  body: "نحضّر حالياً دراسات حالة لمشاريع منفّذة. حتى ذلك الحين، تواصل معنا مباشرة لنطلعك على أعمال مناسبة لمجالك.",
  cta: "اطلب عيّنة من أعمالنا",
} as const;

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export const testimonials: readonly Testimonial[] = [];

export const testimonialsEmptyState = {
  title: "آراء العملاء",
  body: "نفضّل ألا ننشر شهادات قبل أن تكون حقيقية وموثّقة بموافقة أصحابها. هذا القسم سيُملأ بآراء عملاء فعليين فور اكتمال أولى المشاريع.",
} as const;

/**
 * The web development showcase mock browser. These are illustrative page
 * *types* we build, not claims about delivered sites.
 */
export const webShowcase = [
  { label: "موقع تعريفي", url: "company.mr" },
  { label: "متجر إلكتروني", url: "store.mr" },
  { label: "لوحة تحكم", url: "app.mr" },
] as const;
