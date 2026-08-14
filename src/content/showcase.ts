import type { Locale } from "@/i18n/config";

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

/**
 * Categories are real — they describe what MAURIGRAMME actually offers.
 *
 * The values are stable slugs, not display text, because they travel in the
 * `?category=` filter URL. Localising the value itself would fork the URL per
 * locale and break any shared link the moment the reader's language differed
 * from the sender's; the label is translated instead.
 */
export const portfolioCategories = [
  "identity",
  "logos",
  "video",
  "graphic-design",
  "websites",
  "motion",
  "technical",
] as const;

export type PortfolioCategory = (typeof portfolioCategories)[number];

export const portfolioCategoryLabels: Record<
  Locale,
  Record<PortfolioCategory, string>
> = {
  ar: {
    identity: "الهوية البصرية",
    logos: "الشعارات",
    video: "الفيديو",
    "graphic-design": "التصميم الجرافيكي",
    websites: "المواقع",
    motion: "الموشن",
    technical: "التقنية",
  },
  fr: {
    identity: "Identité visuelle",
    logos: "Logos",
    video: "Vidéo",
    "graphic-design": "Design graphique",
    websites: "Sites web",
    motion: "Motion",
    technical: "Technique",
  },
  en: {
    identity: "Brand identity",
    logos: "Logos",
    video: "Video",
    "graphic-design": "Graphic design",
    websites: "Websites",
    motion: "Motion",
    technical: "Technical",
  },
};

export type PortfolioItem = {
  slug: string;
  title: string;
  category: PortfolioCategory;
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

export const portfolioItems: readonly PortfolioItem[] = [];

export const portfolioEmptyState: Record<
  Locale,
  { title: string; body: string; cta: string }
> = {
  ar: {
    title: "معرض الأعمال قيد الإعداد",
    body: "نحضّر حالياً دراسات حالة لمشاريع منفّذة. حتى ذلك الحين، تواصل معنا مباشرة لنطلعك على أعمال مناسبة لمجالك.",
    cta: "اطلب عيّنة من أعمالنا",
  },
  fr: {
    title: "Le portfolio est en préparation",
    body: "Nous préparons actuellement des études de cas de projets réalisés. En attendant, écrivez-nous directement et nous vous montrerons des travaux adaptés à votre secteur.",
    cta: "Demander un aperçu de nos travaux",
  },
  en: {
    title: "The portfolio is in preparation",
    body: "We're currently putting together case studies of delivered projects. In the meantime, get in touch and we'll show you work relevant to your field.",
    cta: "Ask to see samples of our work",
  },
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export const testimonials: readonly Testimonial[] = [];

export const testimonialsEmptyState: Record<
  Locale,
  { title: string; body: string }
> = {
  ar: {
    title: "آراء العملاء",
    body: "نفضّل ألا ننشر شهادات قبل أن تكون حقيقية وموثّقة بموافقة أصحابها. هذا القسم سيُملأ بآراء عملاء فعليين فور اكتمال أولى المشاريع.",
  },
  fr: {
    title: "Avis clients",
    body: "Nous préférons ne rien publier tant que les témoignages ne sont pas authentiques et validés par leurs auteurs. Cette section se remplira d'avis de clients réels dès les premiers projets achevés.",
  },
  en: {
    title: "Client feedback",
    body: "We'd rather publish nothing until the testimonials are genuine and approved by the people who gave them. This section will fill with real client feedback as the first projects complete.",
  },
};
