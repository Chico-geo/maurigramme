/**
 * Web development page content: the interactive browser mockup and the
 * package tiers. No final price exists (client has not supplied rates), so
 * `startingPrice` is optional — when set, the UI shows "يبدأ من" against it;
 * when absent, it shows a quote CTA instead. See ADR-023 for the precedent
 * this follows (service packages) and ADR-026 for this page specifically.
 */

export const websiteTypes = [
  "corporate",
  "ecommerce",
  "portfolio",
  "dashboard",
  "saas",
] as const;

export type WebsiteType = (typeof websiteTypes)[number];

export type WebsiteExample = {
  type: WebsiteType;
  label: string;
  url: string;
  highlights: readonly string[];
};

export const websiteExamples: readonly WebsiteExample[] = [
  {
    type: "corporate",
    label: "موقع تعريفي",
    url: "company.mr",
    highlights: ["صفحة رئيسية وأقسام الخدمات", "نموذج تواصل", "تهيئة أولية لمحركات البحث"],
  },
  {
    type: "ecommerce",
    label: "متجر إلكتروني",
    url: "store.mr",
    highlights: ["كتالوج منتجات", "سلة وصفحة دفع", "إدارة المخزون والطلبات"],
  },
  {
    type: "portfolio",
    label: "معرض أعمال",
    url: "portfolio.mr",
    highlights: ["عرض مشاريع بأسلوب بصري", "صفحات دراسة حالة", "معرض صور وفيديو"],
  },
  {
    type: "dashboard",
    label: "لوحة تحكم",
    url: "app.mr",
    highlights: ["مصادقة وصلاحيات مستخدمين", "جداول ورسوم بيانية", "إدارة بيانات مباشرة"],
  },
  {
    type: "saas",
    label: "منصة SaaS",
    url: "platform.mr",
    highlights: ["اشتراكات وخطط استخدام", "لوحة تحكم للعملاء", "بنية قابلة للتوسّع"],
  },
] as const;

export const webPackageTiers = ["starter", "professional", "business", "custom"] as const;

export type WebPackageTier = (typeof webPackageTiers)[number];

export type WebPackage = {
  tier: WebPackageTier;
  /** MRU, no decimals. Absent = price not yet configured; show a quote CTA. */
  startingPrice?: number;
  features: readonly string[];
};

export const webPackages: readonly WebPackage[] = [
  {
    tier: "starter",
    features: [
      "موقع من صفحة إلى ثلاث صفحات",
      "تصميم متجاوب لكل الشاشات",
      "نموذج تواصل وربط بواتساب",
      "تهيئة أولية لمحركات البحث",
    ],
  },
  {
    tier: "professional",
    features: [
      "موقع متعدد الصفحات بهوية بصرية كاملة",
      "لوحة تحكم لإدارة المحتوى بنفسك",
      "قسم مدونة أو أخبار",
      "دعم متعدد اللغات",
    ],
  },
  {
    tier: "business",
    features: [
      "متجر إلكتروني أو نظام بمنطق أعمال",
      "حسابات مستخدمين وصلاحيات",
      "لوحة تحكم إدارية مخصّصة",
      "تكامل جاهز مع بوابات الدفع",
    ],
  },
  {
    tier: "custom",
    features: [
      "منصة أو نظام مصمّم بالكامل حسب الطلب",
      "بنية تقنية قابلة للتوسّع",
      "تكاملات مع أنظمة خارجية",
      "دعم وتطوير مستمر بعد الإطلاق",
    ],
  },
] as const;
