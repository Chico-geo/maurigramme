import type { Locale } from "@/i18n/config";

/**
 * Copy for the homepage sections, in all three locales.
 *
 * Arabic is the source and the design baseline; French and English are
 * translations of it, not separate messages. Where a phrase does not carry
 * over literally it is rewritten to say the same thing naturally in the target
 * language — a stiff literal translation reads worse than no translation.
 *
 * Nothing here is a claim about clients, results or metrics (ADR-009). It is
 * all first-person description of how the company works, which is the client's
 * own copy to make.
 */

export const hero: Record<
  Locale,
  {
    headline: string;
    subtitle: string;
    cta: string;
    secondaryCta: string;
    scrollHint: string;
  }
> = {
  ar: {
    headline: "نحوّل أفكارك الرقمية إلى واقع",
    subtitle:
      "تصميم، مونتاج، تطوير مواقع، حلول رقمية وبرامج احترافية — كل ما يحتاجه مشروعك الرقمي في مكان واحد.",
    cta: "اكتشف خدماتنا",
    secondaryCta: "ابدأ مشروعك",
    scrollHint: "مرّر للأسفل",
  },
  fr: {
    headline: "Nous transformons vos idées numériques en réalité",
    subtitle:
      "Design, montage, développement web, solutions numériques et logiciels professionnels — tout ce dont votre projet a besoin, au même endroit.",
    cta: "Découvrir nos services",
    secondaryCta: "Démarrer votre projet",
    scrollHint: "Faites défiler",
  },
  en: {
    headline: "We turn your digital ideas into reality",
    subtitle:
      "Design, video, web development, digital solutions and professional software — everything your project needs, in one place.",
    cta: "Explore our services",
    secondaryCta: "Start your project",
    scrollHint: "Scroll",
  },
};

/**
 * The hero's glass cascade.
 *
 * Three, not six: the panels are a composition, and the full list already has
 * its own section directly below. These are the company's three practices in
 * their shortest honest form — the panels have to mean something, or they are
 * decoration (CLAUDE.md §6).
 */
export const heroPanels: Record<
  Locale,
  ReadonlyArray<{ index: string; label: string }>
> = {
  ar: [
    { index: "01", label: "التصميم" },
    { index: "02", label: "التطوير" },
    { index: "03", label: "الحلول الرقمية" },
  ],
  fr: [
    { index: "01", label: "Design" },
    { index: "02", label: "Développement" },
    { index: "03", label: "Solutions numériques" },
  ],
  en: [
    { index: "01", label: "Design" },
    { index: "02", label: "Development" },
    { index: "03", label: "Digital solutions" },
  ],
};

export const trustIndicators: Record<
  Locale,
  ReadonlyArray<{ title: string; body: string }>
> = {
  ar: [
    { title: "إبداع", body: "أفكار بصرية أصيلة لا قوالب جاهزة." },
    { title: "تقنية", body: "بناء متين وأداء سريع على كل جهاز." },
    { title: "احتراف", body: "مواعيد واضحة وتسليم بلا مفاجآت." },
    { title: "دعم مباشر", body: "تواصل سريع معنا قبل المشروع وبعده." },
  ],
  fr: [
    {
      title: "Créativité",
      body: "Des idées visuelles originales, jamais des gabarits.",
    },
    {
      title: "Technique",
      body: "Une base solide et rapide sur chaque appareil.",
    },
    {
      title: "Rigueur",
      body: "Des délais clairs et une livraison sans surprise.",
    },
    {
      title: "Suivi direct",
      body: "Un échange rapide avant et après le projet.",
    },
  ],
  en: [
    {
      title: "Creative",
      body: "Original visual thinking, never off-the-shelf templates.",
    },
    { title: "Technical", body: "Built solidly, and fast on every device." },
    {
      title: "Dependable",
      body: "Clear deadlines and delivery without surprises.",
    },
    {
      title: "Direct support",
      body: "A fast line to us, before and after the project.",
    },
  ],
};

export const processSteps: Record<
  Locale,
  ReadonlyArray<{ number: string; title: string; body: string }>
> = {
  ar: [
    {
      number: "01",
      title: "الفكرة",
      body: "نستمع لهدفك وجمهورك، ونحوّل ما تريده إلى نطاق عمل مكتوب وواضح.",
    },
    {
      number: "02",
      title: "التخطيط",
      body: "نرسم البنية والمحتوى والجدول الزمني قبل أن نرسم أي واجهة.",
    },
    {
      number: "03",
      title: "التصميم",
      body: "نبني الهوية والواجهات ونراجعها معك حتى تستقر على شكل نهائي.",
    },
    {
      number: "04",
      title: "التنفيذ",
      body: "نطوّر ونختبر على مختلف الأجهزة والمتصفحات ونضبط الأداء.",
    },
    {
      number: "05",
      title: "التسليم",
      body: "نسلّم المشروع كاملاً مع شرح للاستخدام ودعم بعد الإطلاق.",
    },
  ],
  fr: [
    {
      number: "01",
      title: "L'idée",
      body: "Nous écoutons votre objectif et votre public, et traduisons vos attentes en un périmètre écrit et clair.",
    },
    {
      number: "02",
      title: "La planification",
      body: "Nous définissons la structure, le contenu et le calendrier avant de dessiner la moindre interface.",
    },
    {
      number: "03",
      title: "Le design",
      body: "Nous construisons l'identité et les écrans, puis les révisons avec vous jusqu'à la forme définitive.",
    },
    {
      number: "04",
      title: "La réalisation",
      body: "Nous développons, testons sur les différents appareils et navigateurs, et réglons les performances.",
    },
    {
      number: "05",
      title: "La livraison",
      body: "Nous livrons le projet complet, avec sa prise en main et un accompagnement après la mise en ligne.",
    },
  ],
  en: [
    {
      number: "01",
      title: "The idea",
      body: "We listen to your goal and your audience, and turn what you want into a written, unambiguous scope.",
    },
    {
      number: "02",
      title: "Planning",
      body: "We map the structure, the content and the timeline before drawing a single interface.",
    },
    {
      number: "03",
      title: "Design",
      body: "We build the identity and the screens, then review them with you until the form settles.",
    },
    {
      number: "04",
      title: "Build",
      body: "We develop, test across devices and browsers, and tune the performance.",
    },
    {
      number: "05",
      title: "Delivery",
      body: "We hand over the finished project, with a walkthrough and support after launch.",
    },
  ],
};

/**
 * `label` stays Latin and untranslated in every locale — it is a typographic
 * device in the layout, not a sentence to be read.
 */
export const pillars: Record<
  Locale,
  ReadonlyArray<{ key: string; label: string; title: string; body: string }>
> = {
  ar: [
    {
      key: "creative",
      label: "CREATIVE",
      title: "إبداع له سبب",
      body: "كل قرار بصري نتّخذه يخدم رسالة أو وظيفة. لا زخرفة لمجرد الزخرفة، ولا تصميم يشبه غيره لأن ذلك أسهل.",
    },
    {
      key: "technical",
      label: "TECHNICAL",
      title: "تنفيذ تقني متين",
      body: "نكتب كوداً نظيفاً ونقيس الأداء وسهولة الوصول، لأن الموقع الجميل الذي يتأخّر في التحميل موقع فاشل.",
    },
    {
      key: "reliable",
      label: "RELIABLE",
      title: "التزام يمكن الاعتماد عليه",
      body: "نطاق عمل واضح، تواصل مباشر، ومواعيد نلتزم بها. تعرف دائماً أين وصل مشروعك.",
    },
  ],
  fr: [
    {
      key: "creative",
      label: "CREATIVE",
      title: "Une créativité motivée",
      body: "Chaque décision visuelle sert un message ou une fonction. Pas d'ornement gratuit, et pas de design qui ressemble à tous les autres parce que c'est plus simple.",
    },
    {
      key: "technical",
      label: "TECHNICAL",
      title: "Une exécution technique solide",
      body: "Nous écrivons du code propre et mesurons les performances et l'accessibilité : un beau site qui met du temps à charger est un site raté.",
    },
    {
      key: "reliable",
      label: "RELIABLE",
      title: "Un engagement sur lequel compter",
      body: "Un périmètre clair, un échange direct, des délais tenus. Vous savez toujours où en est votre projet.",
    },
  ],
  en: [
    {
      key: "creative",
      label: "CREATIVE",
      title: "Creative with a reason",
      body: "Every visual decision serves a message or a function. No ornament for its own sake, and no design that looks like everyone else's because that was easier.",
    },
    {
      key: "technical",
      label: "TECHNICAL",
      title: "Solid technical execution",
      body: "We write clean code and measure performance and accessibility, because a beautiful site that loads slowly is a failed one.",
    },
    {
      key: "reliable",
      label: "RELIABLE",
      title: "Commitment you can rely on",
      body: "A clear scope, direct contact, and deadlines we keep. You always know where your project stands.",
    },
  ],
};

export const about: Record<
  Locale,
  { label: string; headline: string; body: readonly string[] }
> = {
  ar: {
    label: "من نحن",
    headline: "نحن لا نقدّم خدمة فقط، بل نبني قيمة.",
    body: [
      "MAURIGRAMME شركة رقمية موريتانية تجمع الإبداع والتقنية في مكان واحد. بدأنا من قناعة بسيطة: أن المشاريع المحلية تستحق عملاً بمستوى عالمي، لا نسخة مخفّضة منه.",
      "نعمل مع أصحاب المشاريع والمؤسسات على بناء حضور رقمي يخدم أهدافهم فعلاً — من الهوية البصرية إلى الموقع والأنظمة التي تدير العمل من الخلف.",
    ],
  },
  fr: {
    label: "Qui nous sommes",
    headline:
      "Nous ne rendons pas seulement un service, nous construisons de la valeur.",
    body: [
      "MAURIGRAMME est une entreprise numérique mauritanienne qui réunit la création et la technique au même endroit. Nous sommes partis d'une conviction simple : les projets locaux méritent un travail de niveau international, pas une version au rabais.",
      "Nous accompagnons porteurs de projets et organisations dans la construction d'une présence numérique qui sert réellement leurs objectifs — de l'identité visuelle au site et aux systèmes qui font tourner l'activité en coulisses.",
    ],
  },
  en: {
    label: "Who we are",
    headline: "We don't just deliver a service — we build value.",
    body: [
      "MAURIGRAMME is a Mauritanian digital company bringing creative and technical work together in one place. We started from a simple conviction: local projects deserve work of international standard, not a reduced version of it.",
      "We work with founders and organisations to build a digital presence that genuinely serves their goals — from visual identity through to the site and the systems running the business behind it.",
    ],
  },
};

/**
 * Section headings that were previously hardcoded inside their components.
 *
 * They belong here for the same reason the rest of this file does: a component
 * with an Arabic string baked into its JSX cannot render in French, and the
 * directory contract puts content in `src/content/` precisely so swapping it
 * never means editing a component (CLAUDE.md §4).
 */
export const sections: Record<
  Locale,
  {
    services: { title: string; body: string };
    portfolio: { title: string; body: string };
    process: { label: string; title: string; body: string };
    why: { label: string; title: string };
    testimonials: { label: string; title: string; badge: string };
    placeholderBadge: string;
    comingSoonBadge: string;
    webDevelopment: readonly string[];
  }
> = {
  ar: {
    services: {
      title: "ست خدمات تغطي مشروعك من الفكرة إلى الإطلاق",
      body: "لا تحتاج إلى التعامل مع أكثر من جهة. كل ما يخص حضورك الرقمي تجده هنا، بمعايير واحدة وفريق واحد.",
    },
    portfolio: {
      title: "أعمال نصنعها لتُرى، لا لتُحشى في معرض",
      body: "نشتغل على الهوية والفيديو والمواقع والموشن. كل مشروع يبدأ من سؤال واحد: ما الذي يجب أن يشعر به من يراه؟",
    },
    process: {
      label: "كيف نعمل",
      title: "خمس مراحل واضحة، بلا مفاجآت",
      body: "تعرف من البداية أين وصل مشروعك وما الخطوة التالية. لا صندوق أسود ولا انتظار بلا تفسير.",
    },
    why: { label: "لماذا نحن", title: "ثلاث ركائز نُحاسَب عليها" },
    testimonials: {
      label: "آراء العملاء",
      title: "نفضّل الصمت على شهادة غير حقيقية",
      badge: "لم تُنشر بعد",
    },
    placeholderBadge: "قيد الإعداد",
    comingSoonBadge: "قريباً",
    webDevelopment: [
      "أداء مضبوط ومقاس بمعايير Core Web Vitals",
      "تصميم يبدأ من الهاتف ويتوسّع للشاشات الكبيرة",
      "دعم كامل للعربية واتجاه الكتابة من اليمين",
      "لوحة تحكم تديرها بنفسك دون خبرة تقنية",
    ],
  },
  fr: {
    services: {
      title: "Six services qui couvrent votre projet, de l'idée au lancement",
      body: "Pas besoin de traiter avec plusieurs prestataires. Tout ce qui touche à votre présence numérique se trouve ici, avec les mêmes exigences et une seule équipe.",
    },
    portfolio: {
      title:
        "Des réalisations faites pour être vues, pas pour remplir une galerie",
      body: "Nous travaillons l'identité, la vidéo, les sites et le motion. Chaque projet part d'une seule question : que doit ressentir celui qui le regarde ?",
    },
    process: {
      label: "Notre méthode",
      title: "Cinq étapes claires, sans surprise",
      body: "Vous savez dès le départ où en est votre projet et quelle est la prochaine étape. Pas de boîte noire, pas d'attente sans explication.",
    },
    why: {
      label: "Pourquoi nous",
      title: "Trois engagements dont nous répondons",
    },
    testimonials: {
      label: "Avis clients",
      title: "Nous préférons le silence à un témoignage inventé",
      badge: "Pas encore publié",
    },
    placeholderBadge: "En préparation",
    comingSoonBadge: "Bientôt",
    webDevelopment: [
      "Des performances réglées et mesurées selon les Core Web Vitals",
      "Un design pensé pour le mobile d'abord, étendu aux grands écrans",
      "Une prise en charge complète de l'arabe et de l'écriture de droite à gauche",
      "Un tableau de bord que vous gérez vous-même, sans compétence technique",
    ],
  },
  en: {
    services: {
      title: "Six services covering your project from idea to launch",
      body: "No need to deal with several suppliers. Everything touching your digital presence is here, held to one standard by one team.",
    },
    portfolio: {
      title: "Work made to be seen, not to fill a gallery",
      body: "We work across identity, video, websites and motion. Every project starts from one question: what should the person looking at it feel?",
    },
    process: {
      label: "How we work",
      title: "Five clear stages, no surprises",
      body: "You know from the start where your project stands and what comes next. No black box, and no waiting without explanation.",
    },
    why: { label: "Why us", title: "Three commitments we're held to" },
    testimonials: {
      label: "Client feedback",
      title: "We'd rather stay silent than publish an invented testimonial",
      badge: "Not yet published",
    },
    placeholderBadge: "In preparation",
    comingSoonBadge: "Coming soon",
    webDevelopment: [
      "Performance tuned and measured against Core Web Vitals",
      "Designed mobile-first, then scaled up to large screens",
      "Full support for Arabic and right-to-left reading",
      "A dashboard you run yourself, with no technical background",
    ],
  },
};

export const faqHeading: Record<Locale, { title: string; body: string }> = {
  ar: {
    title: "أسئلة تُطرح علينا كثيراً",
    body: "لم تجد سؤالك؟ راسلنا مباشرة على واتساب ونجيبك في وقت قصير.",
  },
  fr: {
    title: "Les questions qu'on nous pose souvent",
    body: "Votre question n'y figure pas ? Écrivez-nous directement sur WhatsApp, nous répondons rapidement.",
  },
  en: {
    title: "Questions we get a lot",
    body: "Not seeing your question? Message us directly on WhatsApp and we'll get back to you quickly.",
  },
};

export const faq: Record<
  Locale,
  ReadonlyArray<{ question: string; answer: string }>
> = {
  ar: [
    {
      question: "كم يستغرق تنفيذ المشروع؟",
      answer:
        "يعتمد على حجم المشروع ونطاقه. الهوية البصرية تستغرق عادة من أسبوع إلى ثلاثة أسابيع، والموقع التعريفي من أسبوعين إلى ستة. نحدّد لك جدولاً زمنياً دقيقاً قبل بدء العمل، لا بعده.",
    },
    {
      question: "كيف تتم عملية الدفع؟",
      answer:
        "نتفق على المبلغ الإجمالي قبل البدء، ويُقسَّم عادة إلى دفعة أولى عند الانطلاق ودفعة عند التسليم. نوفّر التحويل البنكي والدفع المحلي، ونصدر لك فاتورة بكل عملية.",
    },
    {
      question: "هل أحصل على ملفات المشروع المفتوحة؟",
      answer:
        "نعم. تسلّم لك ملفات العمل النهائية وحقوق استخدامها كاملة عند اكتمال الدفع. المشروع ملكك، ولا نحتفظ بأي قيد يمنعك من تطويره لاحقاً مع أي جهة.",
    },
    {
      question: "هل تقدّمون الدعم بعد التسليم؟",
      answer:
        "نعم. كل مشروع يشمل فترة دعم مجانية لمعالجة أي ملاحظة أو خلل تقني، ويمكن تمديدها باتفاق دعم شهري إذا رغبت في متابعة مستمرة.",
    },
    {
      question: "هل تعملون مع عملاء خارج موريتانيا؟",
      answer:
        "نعم، نعمل عن بُعد مع عملاء في المنطقة وخارجها. التواصل يتم عبر واتساب والبريد الإلكتروني، والاجتماعات عبر الإنترنت حسب ما يناسبك.",
    },
    {
      question: "ما الذي تحتاجونه مني للبدء؟",
      answer:
        "فكرة واضحة عمّا تريده ولو بشكل مبدئي، وأي مواد جاهزة لديك مثل النصوص أو الصور أو الشعار الحالي. الباقي نصل إليه معاً في مرحلة الفكرة.",
    },
  ],
  fr: [
    {
      question: "Combien de temps prend un projet ?",
      answer:
        "Cela dépend de son ampleur et de son périmètre. Une identité visuelle demande généralement d'une à trois semaines, un site vitrine de deux à six. Nous fixons un calendrier précis avant de commencer, pas après.",
    },
    {
      question: "Comment se déroule le paiement ?",
      answer:
        "Le montant total est convenu avant le démarrage, et se répartit habituellement entre un acompte au lancement et un solde à la livraison. Nous acceptons le virement bancaire et le paiement local, et émettons une facture pour chaque règlement.",
    },
    {
      question: "Est-ce que je récupère les fichiers sources ?",
      answer:
        "Oui. Les fichiers de travail définitifs et l'intégralité des droits d'utilisation vous sont remis une fois le paiement finalisé. Le projet vous appartient : rien ne vous empêche de le faire évoluer plus tard avec qui vous voulez.",
    },
    {
      question: "Assurez-vous un suivi après la livraison ?",
      answer:
        "Oui. Chaque projet inclut une période de support gratuite pour traiter toute remarque ou anomalie technique, prolongeable par un contrat de maintenance mensuel si vous souhaitez un suivi continu.",
    },
    {
      question: "Travaillez-vous avec des clients hors de Mauritanie ?",
      answer:
        "Oui, nous travaillons à distance avec des clients dans la région et au-delà. Les échanges se font par WhatsApp et par e-mail, et les réunions en ligne selon ce qui vous convient.",
    },
    {
      question: "De quoi avez-vous besoin de ma part pour démarrer ?",
      answer:
        "Une idée claire de ce que vous voulez, même préliminaire, et les éléments déjà en votre possession : textes, images, logo actuel. Le reste, nous le construisons ensemble à l'étape de l'idée.",
    },
  ],
  en: [
    {
      question: "How long does a project take?",
      answer:
        "It depends on the size and scope. A visual identity usually takes one to three weeks, a brochure site two to six. We set out a precise timeline before the work starts, not after.",
    },
    {
      question: "How does payment work?",
      answer:
        "We agree the total before starting, normally split between a deposit at kickoff and a balance on delivery. We accept bank transfer and local payment, and issue an invoice for every transaction.",
    },
    {
      question: "Do I get the source files?",
      answer:
        "Yes. The final working files and full usage rights are handed over once payment completes. The project is yours — we keep no restriction that would stop you developing it later with anyone you choose.",
    },
    {
      question: "Do you provide support after delivery?",
      answer:
        "Yes. Every project includes a free support period for any feedback or technical fault, extendable with a monthly support agreement if you want ongoing cover.",
    },
    {
      question: "Do you work with clients outside Mauritania?",
      answer:
        "Yes, we work remotely with clients in the region and beyond. Contact runs through WhatsApp and email, with online meetings to suit you.",
    },
    {
      question: "What do you need from me to start?",
      answer:
        "A clear idea of what you want, even a rough one, plus any material you already have — copy, images, an existing logo. We work out the rest together at the idea stage.",
    },
  ],
};

export const finalCta: Record<
  Locale,
  { headline: string; body: string; primary: string; whatsapp: string }
> = {
  ar: {
    headline: "جاهز لتحويل فكرتك إلى واقع؟",
    body: "أخبرنا بما تريد بناءه، ونعود إليك بخطة واضحة وسعر محدّد.",
    primary: "ابدأ مشروعك",
    whatsapp: "تواصل عبر واتساب",
  },
  fr: {
    headline: "Prêt à transformer votre idée en réalité ?",
    body: "Dites-nous ce que vous voulez construire, et nous revenons vers vous avec un plan clair et un prix ferme.",
    primary: "Démarrer votre projet",
    whatsapp: "Écrire sur WhatsApp",
  },
  en: {
    headline: "Ready to turn your idea into reality?",
    body: "Tell us what you want to build, and we'll come back with a clear plan and a firm price.",
    primary: "Start your project",
    whatsapp: "Message us on WhatsApp",
  },
};
