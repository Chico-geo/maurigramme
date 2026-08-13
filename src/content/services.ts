/**
 * The six service lines. Copy is real Arabic marketing text, written to be
 * specific about deliverables rather than generic about "solutions" — a
 * visitor should be able to tell whether their need is on this list.
 *
 * `icon` is a key, not a component, so content stays free of imports.
 */
export type ServiceIcon =
  | "identity"
  | "video"
  | "web"
  | "ai"
  | "software"
  | "support";

export type Service = {
  slug: string;
  icon: ServiceIcon;
  title: string;
  summary: string;
  deliverables: readonly string[];
};

/**
 * Package tiers are structural, not content: no price has been supplied by
 * the client, and inventing one would misrepresent a real company's rates
 * (ADR-023). Every tier lists the same real deliverables and differs only in
 * framing — scope of engagement, not fabricated feature-gating — with a
 * quote request replacing a number.
 */
export const serviceTiers = ["essential", "professional", "custom"] as const;

export type ServiceTier = (typeof serviceTiers)[number];

export const services: readonly Service[] = [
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
] as const;
