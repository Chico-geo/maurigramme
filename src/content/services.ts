import type { Locale } from "@/i18n/config";

/**
 * The six service lines, in all three locales. Copy is written to be specific
 * about deliverables rather than generic about "solutions" — a visitor should
 * be able to tell whether their need is on this list.
 *
 * `icon` is a key, not a component, so content stays free of imports.
 *
 * Slugs are locale-invariant: `/fr/services/brand-identity` and
 * `/ar/services/brand-identity` are the same service, and translating the URL
 * would fork the sitemap and break every existing link. `serviceSlugs` exists
 * so the sitemap and the server-side request validator can work from the list
 * without picking an arbitrary locale to read it out of.
 */
export type ServiceIcon =
  "identity" | "video" | "web" | "ai" | "software" | "support";

export type Service = {
  slug: string;
  icon: ServiceIcon;
  title: string;
  summary: string;
  deliverables: readonly string[];
};

export const serviceSlugs = [
  "brand-identity",
  "content-production",
  "web-development",
  "ai-solutions",
  "software",
  "technical-services",
] as const;

/**
 * Package tiers are structural, not content: no price has been supplied by
 * the client, and inventing one would misrepresent a real company's rates
 * (ADR-023). Every tier lists the same real deliverables and differs only in
 * framing — scope of engagement, not fabricated feature-gating — with a
 * quote request replacing a number.
 */
export const serviceTiers = ["essential", "professional", "custom"] as const;

export type ServiceTier = (typeof serviceTiers)[number];

export const services: Record<Locale, readonly Service[]> = {
  ar: [
    {
      slug: "brand-identity",
      icon: "identity",
      title: "الهوية البصرية والتصميم",
      summary:
        "نبني هوية بصرية متكاملة تجعل علامتك مميّزة وسهلة التذكّر، من الشعار حتى أصغر تفصيل في تطبيقاتها.",
      deliverables: [
        "تصميم الشعار",
        "دليل الهوية البصرية",
        "المطبوعات والتغليف",
        "تصاميم وسائل التواصل",
      ],
    },
    {
      slug: "content-production",
      icon: "video",
      title: "المونتاج وصناعة المحتوى",
      summary:
        "نحوّل موادك الخام إلى محتوى مرئي يشدّ الانتباه في الثواني الأولى ويخدم هدفك التسويقي.",
      deliverables: [
        "مونتاج الفيديو",
        "المؤثرات والموشن جرافيك",
        "الإعلانات القصيرة",
        "المحتوى الاجتماعي",
      ],
    },
    {
      slug: "web-development",
      icon: "web",
      title: "تطوير المواقع",
      summary:
        "مواقع سريعة وآمنة تعمل بإتقان على كل الشاشات، مبنية لتظهر في نتائج البحث لا لتكون مجرد واجهة.",
      deliverables: [
        "المواقع التعريفية",
        "المتاجر الإلكترونية",
        "لوحات التحكم",
        "تحسين الأداء وSEO",
      ],
    },
    {
      slug: "ai-solutions",
      icon: "ai",
      title: "الحلول الرقمية والذكاء الاصطناعي",
      summary:
        "نوظّف الأتمتة والذكاء الاصطناعي لاختصار العمل المتكرّر وتحويل بياناتك إلى قرارات أوضح.",
      deliverables: [
        "أتمتة العمليات",
        "المساعدات الذكية",
        "تحليل البيانات",
        "الربط مع الأنظمة",
      ],
    },
    {
      slug: "software",
      icon: "software",
      title: "البرامج والحلول البرمجية",
      summary:
        "أنظمة مصمّمة على مقاس عملك، مع تراخيص واشتراكات برمجية موثوقة لكل ما يحتاجه فريقك.",
      deliverables: [
        "أنظمة إدارة مخصّصة",
        "تراخيص واشتراكات أصلية",
        "التطبيقات الداخلية",
        "الصيانة والتحديث",
      ],
    },
    {
      slug: "technical-services",
      icon: "support",
      title: "الخدمات التقنية المخصّصة",
      summary:
        "دعم تقني مباشر لما لا يدخل في قالب جاهز: استشارة، إصلاح، تهيئة، أو مهمّة تقنية محدّدة.",
      deliverables: [
        "الاستشارات التقنية",
        "الاستضافة والنطاقات",
        "إصلاح الأعطال",
        "الدعم المستمر",
      ],
    },
  ],
  fr: [
    {
      slug: "brand-identity",
      icon: "identity",
      title: "Identité visuelle et design",
      summary:
        "Nous construisons une identité visuelle complète qui rend votre marque distinctive et mémorable, du logo au plus petit détail de ses applications.",
      deliverables: [
        "Création de logo",
        "Charte graphique",
        "Imprimés et packaging",
        "Visuels pour les réseaux sociaux",
      ],
    },
    {
      slug: "content-production",
      icon: "video",
      title: "Montage et production de contenu",
      summary:
        "Nous transformons vos rushes en contenu visuel qui capte l'attention dès les premières secondes et sert votre objectif marketing.",
      deliverables: [
        "Montage vidéo",
        "Effets et motion design",
        "Publicités courtes",
        "Contenu pour les réseaux sociaux",
      ],
    },
    {
      slug: "web-development",
      icon: "web",
      title: "Développement web",
      summary:
        "Des sites rapides et sécurisés, impeccables sur tous les écrans, conçus pour apparaître dans les résultats de recherche et pas seulement pour faire joli.",
      deliverables: [
        "Sites vitrines",
        "Boutiques en ligne",
        "Tableaux de bord",
        "Optimisation des performances et SEO",
      ],
    },
    {
      slug: "ai-solutions",
      icon: "ai",
      title: "Solutions numériques et intelligence artificielle",
      summary:
        "Nous mettons l'automatisation et l'IA au service de vos tâches répétitives et transformons vos données en décisions plus nettes.",
      deliverables: [
        "Automatisation des processus",
        "Assistants intelligents",
        "Analyse de données",
        "Intégration avec vos systèmes",
      ],
    },
    {
      slug: "software",
      icon: "software",
      title: "Logiciels et solutions applicatives",
      summary:
        "Des systèmes taillés pour votre activité, avec des licences et abonnements logiciels fiables pour tout ce dont votre équipe a besoin.",
      deliverables: [
        "Systèmes de gestion sur mesure",
        "Licences et abonnements originaux",
        "Applications internes",
        "Maintenance et mises à jour",
      ],
    },
    {
      slug: "technical-services",
      icon: "support",
      title: "Services techniques sur mesure",
      summary:
        "Un appui technique direct pour ce qui n'entre dans aucune case : conseil, dépannage, configuration ou mission technique ponctuelle.",
      deliverables: [
        "Conseil technique",
        "Hébergement et noms de domaine",
        "Résolution de pannes",
        "Support continu",
      ],
    },
  ],
  en: [
    {
      slug: "brand-identity",
      icon: "identity",
      title: "Brand identity and design",
      summary:
        "We build a complete visual identity that makes your brand distinctive and easy to remember, from the logo to the smallest detail of how it is applied.",
      deliverables: [
        "Logo design",
        "Brand guidelines",
        "Print and packaging",
        "Social media assets",
      ],
    },
    {
      slug: "content-production",
      icon: "video",
      title: "Editing and content production",
      summary:
        "We turn your raw footage into visual content that holds attention in the first few seconds and serves your marketing goal.",
      deliverables: [
        "Video editing",
        "Effects and motion graphics",
        "Short-form ads",
        "Social content",
      ],
    },
    {
      slug: "web-development",
      icon: "web",
      title: "Web development",
      summary:
        "Fast, secure sites that work properly on every screen, built to show up in search results rather than just to look like a website.",
      deliverables: [
        "Marketing sites",
        "Online stores",
        "Dashboards",
        "Performance and SEO",
      ],
    },
    {
      slug: "ai-solutions",
      icon: "ai",
      title: "Digital solutions and AI",
      summary:
        "We put automation and AI to work on the repetitive parts of the job, and turn your data into clearer decisions.",
      deliverables: [
        "Process automation",
        "Intelligent assistants",
        "Data analysis",
        "Systems integration",
      ],
    },
    {
      slug: "software",
      icon: "software",
      title: "Software and applications",
      summary:
        "Systems built to the shape of your business, with trustworthy software licences and subscriptions for everything your team needs.",
      deliverables: [
        "Custom management systems",
        "Genuine licences and subscriptions",
        "Internal applications",
        "Maintenance and updates",
      ],
    },
    {
      slug: "technical-services",
      icon: "support",
      title: "Bespoke technical services",
      summary:
        "Direct technical help for whatever does not fit a package: advice, repair, setup, or a specific one-off technical job.",
      deliverables: [
        "Technical consulting",
        "Hosting and domains",
        "Fault resolution",
        "Ongoing support",
      ],
    },
  ],
};
