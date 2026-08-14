import type { Locale } from "@/i18n/config";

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

export const websiteExamples: Record<Locale, readonly WebsiteExample[]> = {
  ar: [
    {
      type: "corporate",
      label: "موقع تعريفي",
      url: "company.mr",
      highlights: [
        "صفحة رئيسية وأقسام الخدمات",
        "نموذج تواصل",
        "تهيئة أولية لمحركات البحث",
      ],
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
      highlights: [
        "عرض مشاريع بأسلوب بصري",
        "صفحات دراسة حالة",
        "معرض صور وفيديو",
      ],
    },
    {
      type: "dashboard",
      label: "لوحة تحكم",
      url: "app.mr",
      highlights: [
        "مصادقة وصلاحيات مستخدمين",
        "جداول ورسوم بيانية",
        "إدارة بيانات مباشرة",
      ],
    },
    {
      type: "saas",
      label: "منصة SaaS",
      url: "platform.mr",
      highlights: [
        "اشتراكات وخطط استخدام",
        "لوحة تحكم للعملاء",
        "بنية قابلة للتوسّع",
      ],
    },
  ],
  fr: [
    {
      type: "corporate",
      label: "Site vitrine",
      url: "company.mr",
      highlights: [
        "Page d'accueil et rubriques services",
        "Formulaire de contact",
        "Configuration SEO initiale",
      ],
    },
    {
      type: "ecommerce",
      label: "Boutique en ligne",
      url: "store.mr",
      highlights: [
        "Catalogue produits",
        "Panier et page de paiement",
        "Gestion des stocks et commandes",
      ],
    },
    {
      type: "portfolio",
      label: "Portfolio",
      url: "portfolio.mr",
      highlights: [
        "Présentation visuelle des projets",
        "Pages d'étude de cas",
        "Galerie photo et vidéo",
      ],
    },
    {
      type: "dashboard",
      label: "Tableau de bord",
      url: "app.mr",
      highlights: [
        "Authentification et droits utilisateurs",
        "Tableaux et graphiques",
        "Gestion de données en direct",
      ],
    },
    {
      type: "saas",
      label: "Plateforme SaaS",
      url: "platform.mr",
      highlights: [
        "Abonnements et forfaits d'usage",
        "Espace client",
        "Architecture évolutive",
      ],
    },
  ],
  en: [
    {
      type: "corporate",
      label: "Marketing site",
      url: "company.mr",
      highlights: [
        "Homepage and service sections",
        "Contact form",
        "Initial SEO setup",
      ],
    },
    {
      type: "ecommerce",
      label: "Online store",
      url: "store.mr",
      highlights: [
        "Product catalogue",
        "Cart and checkout",
        "Stock and order management",
      ],
    },
    {
      type: "portfolio",
      label: "Portfolio",
      url: "portfolio.mr",
      highlights: [
        "Visual project showcase",
        "Case study pages",
        "Photo and video gallery",
      ],
    },
    {
      type: "dashboard",
      label: "Dashboard",
      url: "app.mr",
      highlights: [
        "Authentication and user permissions",
        "Tables and charts",
        "Live data management",
      ],
    },
    {
      type: "saas",
      label: "SaaS platform",
      url: "platform.mr",
      highlights: [
        "Subscriptions and usage plans",
        "Customer portal",
        "Scalable architecture",
      ],
    },
  ],
};

export const webPackageTiers = [
  "starter",
  "professional",
  "business",
  "custom",
] as const;

export type WebPackageTier = (typeof webPackageTiers)[number];

export type WebPackage = {
  tier: WebPackageTier;
  /** MRU, no decimals. Absent = price not yet configured; show a quote CTA. */
  startingPrice?: number;
  features: readonly string[];
};

export const webPackages: Record<Locale, readonly WebPackage[]> = {
  ar: [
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
  ],
  fr: [
    {
      tier: "starter",
      features: [
        "Un site de une à trois pages",
        "Design responsive sur tous les écrans",
        "Formulaire de contact et lien WhatsApp",
        "Configuration SEO initiale",
      ],
    },
    {
      tier: "professional",
      features: [
        "Site multi-pages avec identité visuelle complète",
        "Interface d'administration du contenu",
        "Section blog ou actualités",
        "Prise en charge multilingue",
      ],
    },
    {
      tier: "business",
      features: [
        "Boutique en ligne ou système métier",
        "Comptes utilisateurs et droits",
        "Back-office sur mesure",
        "Intégration des passerelles de paiement",
      ],
    },
    {
      tier: "custom",
      features: [
        "Plateforme ou système entièrement sur mesure",
        "Architecture technique évolutive",
        "Intégrations avec des systèmes externes",
        "Support et évolutions après le lancement",
      ],
    },
  ],
  en: [
    {
      tier: "starter",
      features: [
        "A one- to three-page site",
        "Responsive design on every screen",
        "Contact form and WhatsApp link",
        "Initial SEO setup",
      ],
    },
    {
      tier: "professional",
      features: [
        "Multi-page site with a full visual identity",
        "A dashboard to manage content yourself",
        "Blog or news section",
        "Multilingual support",
      ],
    },
    {
      tier: "business",
      features: [
        "Online store or business-logic system",
        "User accounts and permissions",
        "Custom admin dashboard",
        "Payment gateway integration",
      ],
    },
    {
      tier: "custom",
      features: [
        "A platform or system built entirely to order",
        "Scalable technical architecture",
        "Integrations with external systems",
        "Support and development after launch",
      ],
    },
  ],
};
