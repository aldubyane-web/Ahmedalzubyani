export type Language = 'ar' | 'en';

export interface AppProject {
  id: string;
  category: 'enterprise' | 'engineering' | 'ai-legal' | 'interactive';
  categoryLabel: Record<Language, string>;
  platformLabel: Record<Language, string>;
  year: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  highlights: Record<Language, string[]>;
  image?: string;
  svgType?: 'barcode' | 'engineer-game';
  detailsUrl?: string;
}

export interface ServiceItem {
  number: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  deliverables: Record<Language, string>;
}

export interface AchievementItem {
  id: string;
  year: string;
  issuer: Record<Language, string>;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  impact: Record<Language, string>;
}

export interface CertificateItem {
  id: string;
  number: string;
  category: 'google-ai' | 'coursera' | 'global-honors' | 'national-credentials';
  issuer: Record<Language, string>;
  title: string | Record<Language, string>;
  description: Record<Language, string>;
  credentialType: Record<Language, string>;
  issuedDate: Record<Language, string>;
  pdfUrl?: string;
  thumbnailUrl?: string;
  verifyUrl?: string;
  credentialCode?: string;
}

export const PORTFOLIO_ASSETS = {
  heroStudio: 'src/assets/images/hero_alchemy_studio_1797426221575.jpg',
  tenderPlatform: 'src/assets/images/app_tender_platform_1797426223696.jpg',
  mukhattati: 'src/assets/images/app_mukhattati_1797426222894.jpg',
  siteInspector: 'src/assets/images/app_site_inspector_1797426224278.jpg',
  legalConsultant: 'src/assets/images/app_legal_consultant_1797426223278.jpg',
  cosmosHorizon: 'src/assets/images/achievement_cosmos_horizon_1797426225964.jpg',
};

export const CONTACT_INFO = {
  email: 'ahmed@alzubyani.com',
  phone: '0556533006',
  phoneInternational: '+966556533006',
  website: 'https://alzubyani.com',
  websiteDisplay: 'alzubyani.com',
  linkedinUrl:
    'https://sa.linkedin.com/in/%D8%A3%D8%AD%D9%85%D8%AF-%D8%A7%D9%84%D8%B0%D8%A8%D9%8A%D8%A7%D9%86%D9%8A-4811863a2/',
  location: {
    ar: 'المدينة المنورة، المملكة العربية السعودية',
    en: 'Madinah, Saudi Arabia',
  },
  socials: [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      handle: 'LinkedIn',
      url: 'https://sa.linkedin.com/in/%D8%A3%D8%AD%D9%85%D8%AF-%D8%A7%D9%84%D8%B0%D8%A8%D9%8A%D8%A7%D9%86%D9%8A-4811863a2/',
    },
    {
      id: 'tiktok',
      name: 'TikTok',
      handle: '@ahmed.alzubyani',
      url: 'https://www.tiktok.com/@ahmed.alzubyani',
    },
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@ahmedalzubyani',
      url: 'https://www.instagram.com/ahmedalzubyani',
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: 'facebook.com/ahmedalzubyani',
      url: 'https://facebook.com/ahmedalzubyani',
    },
    {
      id: 'snapchat',
      name: 'Snapchat',
      handle: '@ahmeddevrooya',
      url: 'https://www.snapchat.com/add/ahmeddevrooya',
    },
  ],
};

export const NAV_LINKS: Array<{ id: string; label: Record<Language, string> }> = [
  { id: 'about', label: { ar: 'نبذة عني', en: 'About' } },
  { id: 'services', label: { ar: 'الخدمات', en: 'Services' } },
  { id: 'apps', label: { ar: 'التطبيقات', en: 'Apps' } },
  { id: 'achievements', label: { ar: 'الإنجازات', en: 'Awards' } },
  { id: 'certificates', label: { ar: 'الشهادات', en: 'Certificates' } },
  { id: 'contact', label: { ar: 'تواصل', en: 'Contact' } },
];

export const HERO_CONTENT = {
  brand: 'AZ Digital Alchemy',
  kicker: {
    ar: 'المدينة المنورة · المملكة العربية السعودية',
    en: 'Madinah · Saudi Arabia',
  },
  name: {
    ar: 'أحمد الذبياني',
    en: 'Ahmed Al-Dhubyani',
  },
  title: {
    ar: 'مطور تطبيقات الويب والجوال ومهندس الأنظمة الرقمية',
    en: 'Web & Mobile App Developer · Digital Systems Architect',
  },
  description: {
    ar: 'في استوديو AZ Digital Alchemy نحوّل التحديات الهندسية والقانونية والتشغيلية المعقدة إلى تطبيقات ويب وجوال دقيقة، تجمع بين فخامة التصميم وقوة الذكاء الاصطناعي.',
    en: 'At AZ Digital Alchemy, complex engineering, legal, and operational challenges are transformed into precision web and mobile applications—uniting refined craft with applied intelligence.',
  },
  primaryCta: {
    ar: 'استكشف التطبيقات',
    en: 'Explore Featured Apps',
  },
  secondaryCta: {
    ar: 'ابدأ مشروعك',
    en: 'Start a Conversation',
  },
  marqueeItems: {
    ar: [
      'مطور تطبيقات الويب والجوال',
      'AZ Digital Alchemy',
      'NASA Galactic Problem Solver 2026',
      'Guinness World Records',
      'المدينة المنورة، المملكة العربية السعودية',
    ],
    en: [
      'Web & Mobile App Developer',
      'AZ Digital Alchemy',
      'NASA Galactic Problem Solver 2026',
      'Guinness World Records',
      'Madinah, Saudi Arabia',
    ],
  },
  counters: [
    {
      id: 'certificates',
      target: 29,
      prefix: '',
      suffix: '',
      label: { ar: 'شهادة ووثيقة معتمدة', en: 'Verified Certificates' },
      sublabel: { ar: 'Google AI ووزارات وتكريمات', en: 'Google AI, Ministries & Global' },
    },
    {
      id: 'apps',
      target: 7,
      prefix: '',
      suffix: '',
      label: { ar: 'تطبيقات ومنصات رائدة', en: 'Flagship Apps & Platforms' },
      sublabel: { ar: 'هندسة وقانون وتجارب تفاعلية', en: 'Enterprise, Field, Legal & Game' },
    },
    {
      id: 'nasa',
      target: 2026,
      prefix: 'NASA ',
      suffix: '',
      label: { ar: 'NASA Galactic Problem Solver', en: 'NASA Galactic Problem Solver' },
      sublabel: { ar: 'تحدي ناسا لتطبيقات الفضاء', en: 'NASA Space Apps Challenge' },
    },
    {
      id: 'guinness',
      target: 14075,
      prefix: '',
      suffix: '',
      label: { ar: 'Guinness World Records', en: 'Guinness World Records' },
      sublabel: { ar: 'أكبر درس فيديو للذكاء الاصطناعي', en: 'Record-Breaking AI Video Lesson' },
    },
  ],
};

export const ABOUT_CONTENT = {
  eyebrow: {
    ar: 'السيرة والمنهجية',
    en: 'Profile & Philosophy',
  },
  heading: {
    ar: 'هندسة برمجية تصنع القيمة من الفكرة الأولى حتى الإطلاق',
    en: 'Engineering digital products from architectural blueprint to live scale',
  },
  paragraphs: {
    ar: [
      'أحمد الذبياني، مطور تطبيقات ويب وجوال ومؤسس علامة AZ Digital Alchemy في المدينة المنورة. أركز على تصميم وتطوير أنظمة عملية تحل مشكلات واقعية في قطاعات المقاولات، المناقصات، التفتيش الميداني، الاستشارات القانونية، والألعاب الهندسية التفاعلية.',
      'أؤمن بأن البرمجيات الاستثنائية لا تكتفي بكتابة الشيفرة، بل تدمج فهمًا عميقًا لاحتياج المستخدم السعودي والعربي مع معمارية عالية الأداء، وواجهات واضحة، وموثوقية تخدم الأعمال على المدى الطويل.',
    ],
    en: [
      'Ahmed Al-Dhubyani is a Web and Mobile Application Developer and founder of AZ Digital Alchemy based in Madinah, Saudi Arabia. His work focuses on building practical, resilient systems for construction, smart tendering, field inspection, legal intelligence, and interactive engineering education.',
      'Every product is engineered with disciplined architecture, measured Arabic/English typography, and verifiable business impact—turning domain complexity into effortless daily workflows.',
    ],
  },
  pillars: [
    {
      title: { ar: 'تطوير شامل للويب والجوال', en: 'Full-Cycle Web & Mobile' },
      detail: {
        ar: 'واجهات React و TypeScript متجاوبة وتطبيقات جوال سريعة متصلة بسحابة آمنة.',
        en: 'Responsive React & TypeScript interfaces paired with native-grade mobile experiences.',
      },
    },
    {
      title: { ar: 'ذكاء اصطناعي تطبيقي', en: 'Applied AI Workflows' },
      detail: {
        ar: 'دمج نماذج التحليل الذكي في تسعير المناقصات ومراجعة العقود وفحص المواقع.',
        en: 'Domain-tuned intelligence for tender pricing, contract review, and automated inspection.',
      },
    },
    {
      title: { ar: 'جودة بمعايير عالمية', en: 'Global Recognition & Rigor' },
      detail: {
        ar: 'خبرة معززة بمشاركات عالمية في تحديات ناسا للابتكار والرقم القياسي في غينيس.',
        en: 'Validated through NASA Space Apps innovation and Guinness World Records AI participation.',
      },
    },
  ],
};

export const SERVICES_CONTENT = {
  eyebrow: {
    ar: 'المهارات والخدمات',
    en: 'Capabilities & Services',
  },
  heading: {
    ar: 'قدرات تقنية متكاملة لبناء منتجات رقمية فارقة',
    en: 'End-to-end engineering capabilities crafted for ambitious products',
  },
  services: [
    {
      number: '01.',
      title: {
        ar: 'تطوير تطبيقات الويب المتقدمة',
        en: 'Full-Stack Web Platforms',
      },
      description: {
        ar: 'تصميم وبناء منصات ويب سريعة وآمنة باستخدام React و Next.js و TypeScript مع دعم كامل للغة العربية (RTL) واللغات المتعددة.',
        en: 'Architecting high-speed web platforms with React, Next.js, and TypeScript featuring native RTL/LTR bilingual foundations.',
      },
      deliverables: {
        ar: 'أنظمة المؤسسات · لوحات التحكم · منصات SaaS',
        en: 'Enterprise Portals · Dashboards · SaaS Systems',
      },
    },
    {
      number: '02.',
      title: {
        ar: 'تطبيقات الجوال والعمل الميداني',
        en: 'Mobile & Field Applications',
      },
      description: {
        ar: 'تطبيقات iOS و Android عالية الاعتمادية للفرق الميدانية، مسح الباركود، التقارير الفورية، والعمل السلس في المواقع الإنشائية.',
        en: 'Reliable iOS and Android apps built for field engineers, barcode tracking, instant reporting, and on-site workflows.',
      },
      deliverables: {
        ar: 'تطبيقات المواقع · تتبع الباركود · مزامنة فورية',
        en: 'Field Apps · Barcode Scanning · Cloud Sync',
      },
    },
    {
      number: '03.',
      title: {
        ar: 'دمج الذكاء الاصطناعي والأتمتة',
        en: 'AI Integration & Automation',
      },
      description: {
        ar: 'توظيف الذكاء الاصطناعي في تحليل المستندات، استخراج الجداول الكمية، الاستشارات القانونية الذكية، وتسريع اتخاذ القرار.',
        en: 'Embedding AI intelligence for document analysis, BOQ extraction, legal advisory, and automated decision workflows.',
      },
      deliverables: {
        ar: 'تحليل العقود · التسعير الذكي · المساعدات المتخصصة',
        en: 'Contract Analysis · Smart Pricing · Domain Agents',
      },
    },
    {
      number: '04.',
      title: {
        ar: 'هندسة الواجهات وتجربة المستخدم',
        en: 'UI/UX Product Architecture',
      },
      description: {
        ar: 'تصميم أنظمة واجهات فاخرة تجمع بين الجاذبية البصرية وسهولة الوصول عبر لوحة المفاتيح والسرعة العالية على جميع الشاشات.',
        en: 'Designing refined interfaces balancing visual authority, keyboard accessibility, WCAG contrast, and responsive precision.',
      },
      deliverables: {
        ar: 'أنظمة التصميم · النماذج التفاعلية · الألعاب التعليمية',
        en: 'Design Systems · Prototypes · Interactive Games',
      },
    },
  ] as ServiceItem[],
  stackTitle: {
    ar: 'المنظومة التقنية الأساسية',
    en: 'Core Engineering Stack',
  },
  stackList: [
    'TypeScript',
    'React & Next.js',
    'React Native / Flutter',
    'Node.js & Express',
    'Tailwind CSS',
    'PostgreSQL & Firebase',
    'Gemini & AI APIs',
    'REST & Real-Time Sync',
  ],
};

export const FEATURED_APPS: AppProject[] = [
  {
    id: 'smart-tender',
    category: 'enterprise',
    categoryLabel: { ar: 'منصة مؤسسية', en: 'Enterprise SaaS' },
    platformLabel: { ar: 'ويب · ذكاء اصطناعي', en: 'Web · Applied AI' },
    year: '2026',
    title: {
      ar: 'منصة تسعير المناقصات الذكية',
      en: 'Smart Tender & Pricing Platform',
    },
    subtitle: {
      ar: 'تحليل جداول الكميات والتسعير التنافسي بدقة عالية',
      en: 'Intelligent BOQ analysis and competitive tender estimation',
    },
    description: {
      ar: 'منصة متكاملة لأتمتة دراسة المناقصات وجداول الكميات (BOQ)، تقارن أسعار الموردين وتقترح هوامش الربح المثالية وتصدر العروض المالية باحترافية.',
      en: 'An enterprise platform automating Bill of Quantities (BOQ) evaluation, vendor quote comparison, margin modeling, and executive bid exports.',
    },
    highlights: {
      ar: [
        'استيراد وتحليل جداول الكميات آليًا خلال ثوانٍ',
        'مقارنة فورية لعروض الموردين والمقاولين الفرعيين',
        'حساب هامش الربح والمخاطر وتوليد تقارير الترسية',
      ],
      en: [
        'Automated BOQ parsing and line-item cost structuring',
        'Real-time supplier bid comparison and variance flags',
        'Margin sensitivity modeling and executive bid generation',
      ],
    },
    image: 'assets/apps/app-tender-platform.jpg',
  },
  {
    id: 'mukhattati',
    category: 'engineering',
    categoryLabel: { ar: 'هندسة وتخطيط', en: 'PropTech & Planning' },
    platformLabel: { ar: 'ويب وجوال · خرائط', en: 'Web & Mobile · Spatial' },
    year: '2025',
    title: {
      ar: 'مخططي — Mukhattati',
      en: 'Mukhattati',
    },
    subtitle: {
      ar: 'رفيق التخطيط الهندسي وإدارة المخططات العمرانية',
      en: 'Architectural planning & spatial blueprint companion',
    },
    description: {
      ar: 'تطبيق ذكي يمكّن المكاتب الهندسية والملاك من استعراض المخططات، حساب المساحات، وتوثيق التعديلات المعمارية بسلاسة من أي جهاز.',
      en: 'A spatial planning application empowering architectural teams and owners to inspect floorplans, calculate areas, and track blueprint revisions seamlessly.',
    },
    highlights: {
      ar: [
        'استعراض تفاعلي للمخططات الهندسية بدقة عالية',
        'توثيق الملاحظات والتعديلات حسب المحاور والأدوار',
        'مشاركة فورية بين المهندس والمالك والمقاول',
      ],
      en: [
        'High-precision interactive floorplan and grid inspection',
        'Layer-based revision notes organized by axis and level',
        'Instant alignment between architects, owners, and contractors',
      ],
    },
    image: 'assets/apps/app-mukhattati.jpg',
  },
  {
    id: 'site-inspector',
    category: 'engineering',
    categoryLabel: { ar: 'تفتيش ميداني', en: 'Field Engineering' },
    platformLabel: { ar: 'جوال · تقارير PDF', en: 'Mobile · PDF Reports' },
    year: '2025',
    title: {
      ar: 'مراقب الموقع — Site Inspector',
      en: 'Site Inspector',
    },
    subtitle: {
      ar: 'جولات التفتيش الهندسي وضبط الجودة في المشاريع',
      en: 'On-site engineering audits and structural quality control',
    },
    description: {
      ar: 'أداة ميدانية لمديري المشاريع والمهندسين المشرفين لالتقاط الملاحظات الإنشائية، إرفاق الصور الموثقة بالإحداثيات، وإصدار تقارير الاستلام الفورية.',
      en: 'A field inspection app enabling supervising engineers to log structural snags, attach geo-tagged photos, and issue instant site audit reports.',
    },
    highlights: {
      ar: [
        'قوائم فحص هندسية مخصصة لمراحل التنفيذ',
        'توثيق بصري للملاحظات مع تحديد المسؤولية والمهلة',
        'تصدير تقارير فنية معتمدة بضغطة زر من الموقع',
      ],
      en: [
        'Stage-specific structural and MEP inspection checklists',
        'Photo evidence annotation with assignee and SLA tracking',
        'One-tap formatted PDF field reports directly from site',
      ],
    },
    image: 'assets/apps/app-site-inspector.jpg',
  },
  {
    id: 'barcode-progress',
    category: 'enterprise',
    categoryLabel: { ar: 'تتبع العمليات', en: 'Operations Tracking' },
    platformLabel: { ar: 'جوال وويب · باركود', en: 'Mobile & Web · Barcode' },
    year: '2025',
    title: {
      ar: 'باركود الإنجاز — Barcode Progress',
      en: 'Barcode Progress',
    },
    subtitle: {
      ar: 'قياس نسب الإنجاز الميداني وتتبع البنود عبر مسح الباركود',
      en: 'Real-time milestone and asset progress via barcode scanning',
    },
    description: {
      ar: 'نظام تتبع ميداني يربط كل عنصر أو وحدة عمل برمز باركود فريد، مما يتيح تحديث نسب الإنجاز الفعلية لحظيًا ومطابقتها مع الجدول الزمني.',
      en: 'An operational tracking system linking every deliverable unit to a unique barcode, enabling instant field scans and live schedule progress reconciliation.',
    },
    highlights: {
      ar: [
        'مسح فوري للباركود ورمز QR عبر كاميرا الجوال',
        'تحديث مباشر لمؤشرات الإنجاز والتوريد في لوحة الإدارة',
        'تقليل الأخطاء الورقية ومطابقة الكميات المنفذة بدقة',
      ],
      en: [
        'Instant mobile camera barcode and QR milestone scanning',
        'Live synchronization with central project progress dashboards',
        'Eliminates manual paperwork and quantity discrepancies',
      ],
    },
    image: 'assets/apps/app-barcode-tracking.jpg',
  },
  {
    id: 'smart-legal',
    category: 'ai-legal',
    categoryLabel: { ar: 'تقنية قانونية', en: 'LegalTech & AI' },
    platformLabel: { ar: 'ويب · ذكاء اصطناعي', en: 'Web · Legal AI' },
    year: '2026',
    title: {
      ar: 'المستشار القانوني الذكي',
      en: 'Smart Legal Consultant',
    },
    subtitle: {
      ar: 'مراجعة العقود وصياغة المذكرات بالأنظمة السعودية',
      en: 'Contract risk analysis and regulatory advisory powered by AI',
    },
    description: {
      ar: 'مساعد قانوني ذكي يدعم اللغة العربية لفحص بنود العقود، رصد الثغرات والمخاطر، واقتراح الصياغات النظامية المتوافقة مع الأنظمة المعمول بها.',
      en: 'An Arabic-first AI legal assistant built to audit contract clauses, surface compliance risks, and draft structured legal memos aligned with local regulations.',
    },
    highlights: {
      ar: [
        'تحليل بنود العقود وكشف المخاطر والالتزامات الخفية',
        'دعم صياغة الإنذارات والمذكرات القانونية المنظمة',
        'فهم دقيق للسياق القانوني العربي ومصطلحاته',
      ],
      en: [
        'Automated clause auditing and hidden liability detection',
        'Structured drafting support for legal notices and memos',
        'High-accuracy Arabic legal terminology comprehension',
      ],
    },
    image: 'assets/apps/app-legal-advisor.jpg',
  },
  {
    id: 'az-engineer-game',
    category: 'interactive',
    categoryLabel: { ar: 'ألعاب هندسية', en: 'Interactive Game' },
    platformLabel: { ar: 'جوال وويب · تفاعلي', en: 'Mobile & Web · Interactive' },
    year: '2025',
    title: {
      ar: 'لعبة المهندس AZ — AZ Engineer Game',
      en: 'AZ Engineer Game',
    },
    subtitle: {
      ar: 'تحديات ذهنية في التصميم الإنشائي وإدارة الموارد',
      en: 'Strategic structural engineering and resource logic challenges',
    },
    description: {
      ar: 'لعبة هندسية تفاعلية تضع اللاعب في مقعد المهندس لحل ألغاز التوازن الإنشائي، إدارة الميزانية الزمنية، واجتياز مراحل متصاعدة التحدي.',
      en: 'An interactive engineering puzzle game placing players in charge of structural balance, budget optimization, and escalating technical challenges.',
    },
    highlights: {
      ar: [
        'مراحل مبنية على مبادئ الهندسة وحل المشكلات',
        'فيزياء متوازنة وتجربة لعب سلسة باللغة العربية والإنجليزية',
        'تصميم بصري أنيق مستوحى من المخططات الهندسية',
      ],
      en: [
        'Levels rooted in real structural logic and problem solving',
        'Smooth bilingual gameplay with responsive touch controls',
        'Architectural blueprint-inspired visual identity',
      ],
    },
    image: 'assets/apps/app-az-engineer-game.jpg',
  },
  {
    id: 'dream-interpretation',
    category: 'interactive',
    categoryLabel: { ar: 'تطبيق تفاعلي', en: 'Interactive App' },
    platformLabel: { ar: 'ويب · ذكاء اصطناعي', en: 'Web · Applied AI' },
    year: '2025',
    title: {
      ar: 'تعبير الرؤيا',
      en: 'Dream Interpretation',
    },
    subtitle: {
      ar: 'تعبير الرؤى والأحلام وفق الكتاب والسنة بخصوصية تامة',
      en: 'Dream interpretation guided by the Quran and Sunnah with full privacy',
    },
    description: {
      ar: 'تطبيق ذكي لتعبير الرؤى والأحلام بالذكاء الاصطناعي وفق الكتاب والسنة، بتجربة عربية كاملة وخصوصية تامة',
      en: 'An AI-powered application for interpreting dreams and visions according to the Quran and Sunnah, featuring a full Arabic experience and complete privacy.',
    },
    highlights: {
      ar: [
        'تعبير الرؤى والأحلام بالذكاء الاصطناعي وفق الكتاب والسنة',
        'تجربة عربية كاملة',
        'خصوصية تامة للمستخدمين',
      ],
      en: [
        'AI-powered dream and vision interpretation according to the Quran and Sunnah',
        'Full Arabic experience',
        'Complete user privacy',
      ],
    },
    image: 'assets/apps/app-dream-interpretation.jpg',
    detailsUrl: 'https://www.alzubyani.com',
  },
];

export const ACHIEVEMENTS_CONTENT = {
  eyebrow: {
    ar: 'الإنجازات والتكريمات العالمية',
    en: 'Global Recognition & Milestones',
  },
  heading: {
    ar: 'حضور سعودي في محافل الابتكار العالمية',
    en: 'Representing Saudi innovation on international stages',
  },
  items: [
    {
      id: 'nasa-2026',
      year: '2026',
      issuer: {
        ar: 'وكالة الفضاء الأمريكية — NASA Space Apps',
        en: 'NASA International Space Apps Challenge',
      },
      title: {
        ar: 'NASA Galactic Problem Solver 2026',
        en: 'NASA Galactic Problem Solver 2026',
      },
      subtitle: {
        ar: 'لقب عالمي في حل التحديات الفضائية والبيانات المفتوحة',
        en: 'Global recognition for solving complex space & open-data challenges',
      },
      description: {
        ar: 'تتويج مستحق بلقب Galactic Problem Solver لعام 2026 من تحدي ناسا لتطبيقات الفضاء، تقديرًا للابتكار التقني وبناء حلول عملية توظف البيانات الفضائية والذكاء الاصطناعي لخدمة الإنسان.',
        en: 'Awarded the prestigious 2026 NASA Galactic Problem Solver title in recognition of technical innovation and building practical open-space data solutions powered by applied AI.',
      },
      impact: {
        ar: 'ابتكار تقني · حلول فضائية · ذكاء اصطناعي',
        en: 'Space Innovation · Open Data · Applied AI',
      },
    },
    {
      id: 'guinness-ai',
      year: 'GWR',
      issuer: {
        ar: 'موسوعة غينيس للأرقام القياسية — Guinness World Records',
        en: 'Guinness World Records Official Achievement',
      },
      title: {
        ar: 'الرقم القياسي العالمي لأكبر درس ذكاء اصطناعي',
        en: 'Guinness World Records AI Lesson',
      },
      subtitle: {
        ar: 'مشاركة رسمية في تسجيل رقم عالمي تاريخي بمجال الذكاء الاصطناعي',
        en: 'Official participant in the record-breaking global AI education milestone',
      },
      description: {
        ar: 'مساهمة فاعلة في الحدث العالمي المسجل بموسوعة غينيس للأرقام القياسية لأكبر درس في الذكاء الاصطناعي، تأكيدًا على الشغف بنشر المعرفة التقنية وتمكين المجتمع بالمهارات المستقبلية.',
        en: 'Official participation in the Guinness World Records title for the largest Artificial Intelligence lesson—reflecting a commitment to advancing AI literacy and community empowerment.',
      },
      impact: {
        ar: 'موسوعة غينيس · تعليم الذكاء الاصطناعي · أثر مجتمعي',
        en: 'World Record · AI Literacy · Community Impact',
      },
    },
  ] as AchievementItem[],
};

export const CONTACT_CONTENT = {
  eyebrow: {
    ar: 'التواصل والروابط الرسمية',
    en: 'Contact & Official Channels',
  },
  heading: {
    ar: 'لنبني مشروعك الرقمي القادم بدقة وفخامة',
    en: 'Let us architect your next digital product together',
  },
  description: {
    ar: 'متاح للاستشارات التقنية، تطوير تطبيقات الويب والجوال، وبناء الأنظمة الذكية المخصصة للشركات ورواد الأعمال في المملكة العربية السعودية وخارجها.',
    en: 'Available for technical advisory, custom web and mobile development, and enterprise AI systems across Saudi Arabia and globally.',
  },
  form: {
    nameLabel: { ar: 'الاسم الكامل', en: 'Full Name' },
    namePlaceholder: { ar: 'مثال: محمد العتيبي', en: 'e.g. Tariq Al-Harbi' },
    emailLabel: { ar: 'البريد الإلكتروني', en: 'Email Address' },
    emailPlaceholder: { ar: 'name@company.com', en: 'name@company.com' },
    subjectLabel: { ar: 'موضوع المشروع', en: 'Project Subject' },
    subjectPlaceholder: { ar: 'تطوير تطبيق جوال / منصة ذكية', en: 'Mobile App / Enterprise Platform' },
    messageLabel: { ar: 'تفاصيل المشروع', en: 'Project Brief' },
    messagePlaceholder: {
      ar: 'شاركني فكرة المشروع والجدول الزمني المتوقع...',
      en: 'Share your project goals, scope, and timeline...',
    },
    submitBtn: { ar: 'إرسال عبر البريد', en: 'Send via Email' },
    copyEmailBtn: { ar: 'نسخ البريد الإلكتروني', en: 'Copy Email Address' },
    copiedNotice: { ar: 'تم نسخ البريد: ahmed@alzubyani.com', en: 'Copied: ahmed@alzubyani.com' },
    sentNotice: {
      ar: 'تم تجهيز رسالتك وفتح تطبيق البريد، كما يمكنك التواصل مباشرة عبر ahmed@alzubyani.com',
      en: 'Your email client has been prepared. You may also reach out directly at ahmed@alzubyani.com',
    },
    validationError: {
      ar: 'يرجى تعبئة الاسم والبريد الإلكتروني وتفاصيل الرسالة بشكل صحيح.',
      en: 'Please fill in your name, a valid email address, and your message.',
    },
  },
};

export const LEGAL_CONTENT = {
  eyebrow: {
    ar: 'الشفافية والامتثال الرقمي',
    en: 'Transparency & Compliance',
  },
  heading: {
    ar: 'سياسة الخصوصية والشروط وإخلاء المسؤولية',
    en: 'Privacy Policy, Terms & Disclosures',
  },
  subtitle: {
    ar: 'آخر تحديث: ديسمبر 2026 · متوافق مع معايير Google AdSense وحماية خصوصية الزوار',
    en: 'Last Updated: December 2026 · Aligned with Google AdSense & Visitor Privacy Standards',
  },
  tabs: [
    { id: 'privacy', label: { ar: 'سياسة الخصوصية', en: 'Privacy Policy' } },
    { id: 'cookies', label: { ar: 'ملفات الارتباط والإعلانات', en: 'Cookies & Advertising' } },
    { id: 'terms', label: { ar: 'شروط الاستخدام وإخلاء المسؤولية', en: 'Terms & Disclaimer' } },
  ] as const,
  sections: {
    privacy: {
      ar: [
        {
          num: '1.',
          title: 'جمع المعلومات واستخدامها',
          body: 'نحترم خصوصية زوار موقع أحمد الذبياني (AZ Digital Alchemy · alzubyani.com). لا يطلب هذا الموقع تسجيل حساب أو جمع بيانات شخصية حساسة عند التصفح العام. عند تواصلك الطوعي عبر البريد الإلكتروني ahmed@alzubyani.com أو نموذج التواصل، تُستخدم البيانات فقط للرد على استفسارك وتقديم الخدمات المطلوبة.',
        },
        {
          num: '2.',
          title: 'ملفات السجل والبيانات التقنية',
          body: 'مثل معظم المواقع الاحترافية، قد تسجل الخوادم بيانات تقنية قياسية غير محددة للهوية مثل نوع المتصفح، إعدادات اللغة، وتوقيت الزيارة لأغراض تحسين الأداء والأمان وتوافق تجربة التصفح العربية والإنجليزية.',
        },
        {
          num: '3.',
          title: 'حماية البيانات وحقوق الزوار',
          body: 'نلتزم بعدم بيع أو تأجير أو مشاركة أي معلومات تواصل خاصة بك مع أطراف ثالثة لأغراض تسويقية، ويمكنك في أي وقت طلب حذف أي مراسلات أو الاستفسار عن سياسة البيانات عبر البريد الرسمي ahmed@alzubyani.com مباشرة.',
        },
      ],
      en: [
        {
          num: '1.',
          title: 'Information Collection & Purpose',
          body: 'We respect the privacy of every visitor to AZ Digital Alchemy (alzubyani.com), the official portfolio of Ahmed Al-Dhubyani. Browsing this site does not require account registration. Any contact information you voluntarily share via email (ahmed@alzubyani.com) or the contact form is used strictly to respond to your inquiry.',
        },
        {
          num: '2.',
          title: 'Technical Logs & Preferences',
          body: 'Standard non-personally-identifiable technical preferences—such as your selected interface language (Arabic/English)—may be stored locally in your browser storage (localStorage) solely to preserve your reading experience across visits.',
        },
        {
          num: '3.',
          title: 'Data Protection & Contact Rights',
          body: 'We never sell, rent, or trade visitor contact information with third parties. For any privacy inquiry or data removal request, please contact ahmed@alzubyani.com directly.',
        },
      ],
    },
    cookies: {
      ar: [
        {
          num: '1.',
          title: 'إعلانات Google AdSense وشركاء الإعلان',
          body: 'قد يستخدم هذا الموقع خدمات عرض الإعلانات مثل Google AdSense، وتستخدم Google بصفتها مورّدًا خارجيًا ملفات تعريف الارتباط (Cookies) لعرض الإعلانات بناءً على زيارات المستخدم السابقة لهذا الموقع أو مواقع أخرى على الإنترنت.',
        },
        {
          num: '2.',
          title: 'التحكم في الإعلانات المخصصة',
          body: 'يمكن للمستخدمين تعطيل استخدام ملفات تعريف الارتباط للإعلانات المخصصة عبر زيارة صفحة إعدادات إعلانات Google على الرابط adssettings.google.com أو عبر إعدادات الخصوصية في المتصفح الخاص بهم.',
        },
        {
          num: '3.',
          title: 'التخزين المحلي لتجربة التصفح',
          body: 'يستخدم الموقع التخزين المحلي (localStorage) لحفظ تفضيل اللغة (العربية أو الإنجليزية) فقط لضمان ثبات اتجاه الصفحة وتسهيل التصفح دون تتبع سلوكي شخصي.',
        },
      ],
      en: [
        {
          num: '1.',
          title: 'Google AdSense & Third-Party Advertising',
          body: 'This website may partner with Google AdSense and authorized advertising networks. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites on the internet.',
        },
        {
          num: '2.',
          title: 'Managing Personalized Ad Preferences',
          body: 'Visitors may opt out of personalized advertising by visiting Google Ads Settings (adssettings.google.com) or by adjusting cookie permissions directly within their web browser settings.',
        },
        {
          num: '3.',
          title: 'Functional Browser Storage',
          body: 'Local browser storage (localStorage) is used exclusively to remember your preferred display language (Arabic RTL or English LTR) and never stores sensitive credentials.',
        },
      ],
    },
    terms: {
      ar: [
        {
          num: '1.',
          title: 'الملكية الفكرية',
          body: 'جميع التصاميم والشعارات والعلامة التجارية AZ Digital Alchemy وأوصاف التطبيقات والمحتوى المرئي المعروض في هذا الموقع مملوكة لأحمد الذبياني، ولا يجوز نسخها أو إعادة نشرها تجاريًا دون إذن خطي مسبق.',
        },
        {
          num: '2.',
          title: 'دقة المعلومات والروابط الخارجية',
          body: 'يحتوي الموقع على روابط لمنصات تواصل اجتماعي ومواقع خارجية. لا نتحمل مسؤولية سياسات الخصوصية أو المحتوى الخاص بتلك المواقع الخارجية، وننصح بمراجعة سياساتها بشكل مستقل.',
        },
        {
          num: '3.',
          title: 'التواصل الرسمي وإخلاء المسؤولية',
          body: 'جميع المعلومات والنماذج التعريفية للتطبيقات تُعرض لأغراض التوثيق المهني والتواصل للأعمال، وللاستفسارات الرسمية أو التعاقدية يرجى التواصل عبر البريد ahmed@alzubyani.com أو الهاتف 0556533006 مباشرة.',
        },
      ],
      en: [
        {
          num: '1.',
          title: 'Intellectual Property',
          body: 'All visual assets, branding for AZ Digital Alchemy, application case descriptions, and editorial copy presented on this site belong to Ahmed Al-Dhubyani and may not be commercially reproduced without prior written consent.',
        },
        {
          num: '2.',
          title: 'External Links & Third-Party Platforms',
          body: 'This portfolio includes links to official social profiles and external domains. We are not responsible for the content or privacy practices of external platforms.',
        },
        {
          num: '3.',
          title: 'Official Business Inquiries',
          body: 'Information presented herein serves professional portfolio and business inquiry purposes. For official contracts or media inquiries, contact ahmed@alzubyani.com or +966 55 653 3006.',
        },
      ],
    },
  },
};

export const CERTIFICATES_CONTENT = {
  eyebrow: {
    ar: 'قسم الشهادات والاعتمادات',
    en: 'Certificates & Credentials',
  },
  heading: {
    ar: 'شهادات مهنية واعتمادات عالمية ووطنية موثقة',
    en: 'Verified professional, national, and global credentials',
  },
  subtitle: {
    ar: 'معرض يضم 29 شهادة ووثيقة معتمدة (30 ملفًا فعليًا؛ حيث تتوفر شهادة غينيس بصيغتي الصورة و PDF) متاحة للمعاينة والتكبير داخل المعرض فقط.',
    en: 'Complete gallery of 29 verified certificates and documents (30 distinct files, with Guinness World Records available in both image and PDF preview) for on-page viewing and enlargement only.',
  },
  filters: [
    { key: 'all' as const, label: { ar: 'الكل (29)', en: 'All (29)' } },
    { key: 'google-ai' as const, label: { ar: 'مسار Google AI (9)', en: 'Google AI (9)' } },
    { key: 'coursera' as const, label: { ar: 'Coursera (5)', en: 'Coursera (5)' } },
    { key: 'global-honors' as const, label: { ar: 'تكريمات عالمية وهاكاثون (6)', en: 'Global & Hackathon (6)' } },
    { key: 'national-credentials' as const, label: { ar: 'شهادات وطنية وتوثيق (9)', en: 'National & Ministry (9)' } },
  ],
  viewAction: {
    ar: 'تكبير الشهادة',
    en: 'Enlarge certificate',
  },
  verifyAction: {
    ar: 'التحقق الرسمي',
    en: 'Verify Credential',
  },
  items: [
    {
      id: 'google-ai-pro',
      number: '01',
      category: 'google-ai',
      issuer: { ar: 'Google Career Certificates · Coursera', en: 'Google Career Certificates · Coursera' },
      title: 'Google AI Professional Certificate',
      description: {
        ar: 'شهادة احترافية متكاملة (8 دورات) في تطبيقات الذكاء الاصطناعي التوليدي وسير العمل المتقدم.',
        en: 'Comprehensive 8-course professional credential in applied generative AI workflows.',
      },
      credentialType: { ar: 'شهادة احترافية', en: 'Professional Certificate' },
      issuedDate: { ar: '14 أغسطس 2026', en: 'Aug 14, 2026' },
      pdfUrl: 'assets/aistudio/Google_AI_Professional_Certificate_74069711.pdf',
      thumbnailUrl: 'assets/certificates/Google_AI_Professional_Certificate_74069711.jpg',
      verifyUrl: 'https://coursera.org/verify/professional-cert/HOVH38QSGJ0L',
    },
    {
      id: 'ai-app-building',
      number: '02',
      category: 'google-ai',
      issuer: { ar: 'Google · Coursera', en: 'Google · Coursera' },
      title: 'AI for App Building',
      description: {
        ar: 'هندسة وتصميم تطبيقات الويب والجوال الذكية بمساعدة نماذج الذكاء الاصطناعي.',
        en: 'Architecting and building intelligent web and mobile apps accelerated by AI.',
      },
      credentialType: { ar: 'شهادة تخصصية', en: 'Course Certificate' },
      issuedDate: { ar: '14 أغسطس 2026', en: 'Aug 14, 2026' },
      pdfUrl: 'assets/aistudio/AI_for_App_Building_04c784bd.pdf',
      thumbnailUrl: 'assets/certificates/AI_for_App_Building_04c784bd.jpg',
      verifyUrl: 'https://coursera.org/verify/5I3QISUSTZ38',
    },
    {
      id: 'ai-app-deployment',
      number: '03',
      category: 'google-ai',
      issuer: { ar: 'Google · Coursera', en: 'Google · Coursera' },
      title: 'AI for App Deployment',
      description: {
        ar: 'نشر وتشغيل التطبيقات الذكية ومراقبة الجودة والأداء في بيئات الإنتاج.',
        en: 'Deploying, scaling, and hardening AI-powered applications in production.',
      },
      credentialType: { ar: 'شهادة تخصصية', en: 'Course Certificate' },
      issuedDate: { ar: '14 أغسطس 2026', en: 'Aug 14, 2026' },
      pdfUrl: 'assets/aistudio/AI_for_App_Deployment_9e28fcab.pdf',
      thumbnailUrl: 'assets/certificates/AI_for_App_Deployment_9e28fcab.jpg',
      verifyUrl: 'https://coursera.org/verify/6B4OCBOEDIWT',
    },
    {
      id: 'ai-brainstorming-planning',
      number: '04',
      category: 'google-ai',
      issuer: { ar: 'Google · Coursera', en: 'Google · Coursera' },
      title: 'AI for Brainstorming and Planning',
      description: {
        ar: 'هيكلة الأفكار الاستراتيجية وبناء خرائط المنتجات التقنية باستخدام الذكاء الاصطناعي.',
        en: 'Structuring strategic ideation and technical product roadmaps with AI workflows.',
      },
      credentialType: { ar: 'شهادة تخصصية', en: 'Course Certificate' },
      issuedDate: { ar: '13 أغسطس 2026', en: 'Aug 13, 2026' },
      pdfUrl: 'assets/aistudio/AI_for_Brainstorming_and_Planning_1844a696.pdf',
      thumbnailUrl: 'assets/certificates/AI_for_Brainstorming_and_Planning_1844a696.jpg',
      verifyUrl: 'https://coursera.org/verify/1A370IKO0IZ9',
    },
    {
      id: 'ai-content-creation',
      number: '05',
      category: 'google-ai',
      issuer: { ar: 'Google · Coursera', en: 'Google · Coursera' },
      title: 'AI for Content Creation',
      description: {
        ar: 'إنتاج المحتوى الرقمي والإبداعي المتعدد الوسائط بمعايير جودة احترافية.',
        en: 'Crafting high-precision digital and multimedia content with generative AI.',
      },
      credentialType: { ar: 'شهادة تخصصية', en: 'Course Certificate' },
      issuedDate: { ar: '13 أغسطس 2026', en: 'Aug 13, 2026' },
      pdfUrl: 'assets/aistudio/AI_for_Content_Creation_16adf8b6.pdf',
      thumbnailUrl: 'assets/certificates/AI_for_Content_Creation_16adf8b6.jpg',
      verifyUrl: 'https://coursera.org/verify/5EWBLRM4LHB0',
    },
    {
      id: 'ai-data-analysis',
      number: '06',
      category: 'google-ai',
      issuer: { ar: 'Google · Coursera', en: 'Google · Coursera' },
      title: 'AI for Data Analysis',
      description: {
        ar: 'تحليل مجموعات البيانات المعقدة واستخلاص المؤشرات والتقارير التنفيذية بدقة.',
        en: 'Analyzing complex datasets and extracting actionable executive metrics with AI.',
      },
      credentialType: { ar: 'شهادة تخصصية', en: 'Course Certificate' },
      issuedDate: { ar: '13 أغسطس 2026', en: 'Aug 13, 2026' },
      pdfUrl: 'assets/aistudio/AI_for_Data_Analysis_8ff8942c.pdf',
      thumbnailUrl: 'assets/certificates/AI_for_Data_Analysis_8ff8942c.jpg',
      verifyUrl: 'https://coursera.org/verify/GR2XYRJUW8EH',
    },
    {
      id: 'ai-research-insights',
      number: '07',
      category: 'google-ai',
      issuer: { ar: 'Google · Coursera', en: 'Google · Coursera' },
      title: 'AI for Research and Insights',
      description: {
        ar: 'توظيف البحث المعزز بالذكاء الاصطناعي لتسريع التحليل وتوليد الرؤى المعمقة.',
        en: 'Synthesizing deep research and market intelligence through structured AI inquiry.',
      },
      credentialType: { ar: 'شهادة تخصصية', en: 'Course Certificate' },
      issuedDate: { ar: '13 أغسطس 2026', en: 'Aug 13, 2026' },
      pdfUrl: 'assets/aistudio/AI_for_Research_and_Insights_101d6eae.pdf',
      thumbnailUrl: 'assets/certificates/AI_for_Research_and_Insights_101d6eae.jpg',
      verifyUrl: 'https://coursera.org/verify/FEQH504R5UJ8',
    },
    {
      id: 'ai-writing-communicating',
      number: '08',
      category: 'google-ai',
      issuer: { ar: 'Google · Coursera', en: 'Google · Coursera' },
      title: 'AI for Writing and Communicating',
      description: {
        ar: 'صياغة المراسلات والوثائق التقنية والتجارية بوضوح واحترافية ثنائية اللغة.',
        en: 'Drafting high-clarity technical documentation and executive communications via AI.',
      },
      credentialType: { ar: 'شهادة تخصصية', en: 'Course Certificate' },
      issuedDate: { ar: '13 أغسطس 2026', en: 'Aug 13, 2026' },
      pdfUrl: 'assets/aistudio/AI_for_Writing_and_Communicating_e8e02185.pdf',
      thumbnailUrl: 'assets/certificates/AI_for_Writing_and_Communicating_e8e02185.jpg',
      verifyUrl: 'https://coursera.org/verify/ST1B2341FAT6',
    },
    {
      id: 'ai-fundamentals',
      number: '09',
      category: 'google-ai',
      issuer: { ar: 'Google · Coursera', en: 'Google · Coursera' },
      title: 'AI Fundamentals',
      description: {
        ar: 'الدورة التأسيسية في أساسيات الذكاء الاصطناعي وهيكلة الأوامر ضمن مسار Google AI.',
        en: 'Foundational course covering core AI concepts and effective prompting within Google AI.',
      },
      credentialType: { ar: 'شهادة تخصصية', en: 'Course Certificate' },
      issuedDate: { ar: '13 أغسطس 2026', en: 'Aug 13, 2026' },
      pdfUrl: 'assets/aistudio/upload_f88649ea.pdf',
      thumbnailUrl: 'assets/certificates/upload_f88649ea.jpg',
      verifyUrl: 'https://coursera.org/verify/5XT8K7WH8DCH',
    },
    {
      id: 'ai-hackathon-featured',
      number: '10',
      category: 'global-honors',
      issuer: { ar: 'KANZ AI · LAU ACE · وزارة الموارد البشرية', en: 'KANZ AI · LAU ACE · HRSD KSA' },
      title: 'AI Training Hackathon Featured Project',
      description: {
        ar: 'تكريم لمشروع تطبيق مراقب الموقع الهندسي كأحد المشاريع المتميزة في هاكاثون الذكاء الاصطناعي.',
        en: 'Featured Project honor for Site Inspector App at the AI Training Hackathon.',
      },
      credentialType: { ar: 'مشروع متميز', en: 'Featured Project' },
      issuedDate: { ar: '15 يوليو 2026', en: 'July 15, 2026' },
      credentialCode: 'KANZ-ATT-46DCF5AB54',
      pdfUrl: 'assets/aistudio/AI_Training_Hackathon___Featured_Project_6d63a2ec.pdf',
      thumbnailUrl: 'assets/certificates/AI_Training_Hackathon___Featured_Project_6d63a2ec.jpg',
    },
    {
      id: 'nasa-galactic-solver',
      number: '11',
      category: 'global-honors',
      issuer: { ar: 'NASA Space Apps Challenge', en: 'NASA Space Apps Challenge' },
      title: 'NASA Galactic Problem Solver',
      description: {
        ar: 'شهادة التقدير الرسمية من تحدي ناسا لتطبيقات الفضاء 2026 لحل تحديات الأرض والفضاء.',
        en: 'Official 2026 NASA Space Apps Challenge certificate for solving Earth and space challenges.',
      },
      credentialType: { ar: 'تكريم عالمي موثق', en: 'Official Global Certificate' },
      issuedDate: { ar: '14–15 نوفمبر 2026', en: 'Nov 14–15, 2026' },
      thumbnailUrl: 'assets/aistudio/144513_2_rmu8_159b1cc5.jpg',
    },
    {
      id: 'guinness-world-records',
      number: '12',
      category: 'global-honors',
      issuer: { ar: 'Guinness World Records · Kanz · وزارة الموارد البشرية', en: 'Guinness World Records · Kanz · HRSD KSA' },
      title: 'Guinness World Records',
      description: {
        ar: 'شهادة حامل الرقم القياسي العالمي لأكبر درس فيديو في الذكاء الاصطناعي (ضمن 14,075 مشاركًا · متوفرة بالصورة و PDF).',
        en: 'Official Record Holder certificate for the largest AI video lesson (14,075 participants · paired JPG & PDF).',
      },
      credentialType: { ar: 'رقم قياسي عالمي', en: 'Record Holder' },
      issuedDate: { ar: '15 يوليو 2026', en: 'July 15, 2026' },
      pdfUrl: 'assets/aistudio/upload-acee10d7_acee10d7.pdf',
      thumbnailUrl: 'assets/aistudio/154912_3_f3mj_bfeb44ec.jpg',
    },
    {
      id: 'manara-ai-hackathon-participation',
      number: '13',
      category: 'global-honors',
      issuer: { ar: 'Manara (منارة)', en: 'Manara' },
      title: {
        ar: 'شهادة مشاركة — هاكاثون الذكاء الاصطناعي بالمدينة المنورة',
        en: 'Almadinah AI Hackathon — Participation Certificate',
      },
      description: {
        ar: 'شهادة مشاركة في هاكاثون الذكاء الاصطناعي بالمدينة المنورة (النسخة الثانية)، صادرة عن منارة لأحمد الذبياني.',
        en: 'Participation certificate for the Almadinah AI Hackathon (2nd Edition), issued by Manara to Ahmed Al-Dhubyani.',
      },
      credentialType: { ar: 'شهادة مشاركة', en: 'Participation Certificate' },
      issuedDate: { ar: '9 ديسمبر 2026', en: 'Dec 9, 2026' },
      thumbnailUrl: 'assets/certificates/Manara_AI_Hackathon_Participation.jpg',
    },
    {
      id: 'mot-ai-applications',
      number: '14',
      category: 'national-credentials',
      issuer: {
        ar: 'وزارة النقل والخدمات اللوجستية · وكالة تنمية القدرات البشرية',
        en: 'Ministry of Transport and Logistic Services · KSA',
      },
      title: {
        ar: 'تطبيقات الذكاء الاصطناعي ومستقبله',
        en: 'AI Applications and Its Future',
      },
      description: {
        ar: 'شهادة إتمام برنامج تدريبي معتمد من وزارة النقل والخدمات اللوجستية.',
        en: 'Training program completion certificate issued by the Ministry of Transport and Logistic Services.',
      },
      credentialType: { ar: 'شهادة إتمام برنامج', en: 'Training Certificate' },
      issuedDate: { ar: '10 أكتوبر 2026', en: 'Oct 10, 2026' },
      pdfUrl: 'assets/aistudio/MOT_mot_005_aa8241d9.pdf',
      thumbnailUrl: 'assets/certificates/MOT_mot_005_aa8241d9.jpg',
    },
    {
      id: 'mot-data-science',
      number: '15',
      category: 'national-credentials',
      issuer: {
        ar: 'وزارة النقل والخدمات اللوجستية · وكالة تنمية القدرات البشرية',
        en: 'Ministry of Transport and Logistic Services · KSA',
      },
      title: {
        ar: 'أساسيات علم البيانات',
        en: 'Data Science Fundamentals',
      },
      description: {
        ar: 'شهادة إتمام برنامج تدريبي في مبادئ وأسس علم البيانات وتحليلها.',
        en: 'Training program completion certificate in foundational data science and analytics.',
      },
      credentialType: { ar: 'شهادة إتمام برنامج', en: 'Training Certificate' },
      issuedDate: { ar: '12 أكتوبر 2026', en: 'Oct 12, 2026' },
      pdfUrl: 'assets/aistudio/MOT_mot_007_0f760126.pdf',
      thumbnailUrl: 'assets/certificates/MOT_mot_007_0f760126.jpg',
    },
    {
      id: 'hrsd-freelancing-practitioner-cert',
      number: '16',
      category: 'national-credentials',
      issuer: {
        ar: 'وزارة الموارد البشرية والتنمية الاجتماعية · العمل الحر',
        en: 'Ministry of Human Resources and Social Development · Freelance KSA',
      },
      title: {
        ar: 'وثيقة ممارس حر — تطوير برامج تطبيقات الجوال',
        en: 'Freelancing Practitioner Certificate — Mobile App Development',
      },
      description: {
        ar: 'شهادة ممارس حر رسمية في فئة الخدمات التخصصية لمهنة تطوير برامج تطبيقات الجوال (رمز الوثيقة FL-115894515).',
        en: 'Official Freelancing Practitioner Certificate in Specialized Services — Mobile App Development (ID: FL-115894515).',
      },
      credentialType: { ar: 'وثيقة ممارس حر', en: 'Practitioner Certificate' },
      issuedDate: { ar: '08 أكتوبر 2026 — 08 أكتوبر 2027', en: '08 October 2026 – 08 October 2027' },
      credentialCode: 'FL-115894515',
      pdfUrl: 'assets/aistudio/upload-618e48b6_618e48b6.pdf',
      thumbnailUrl: 'assets/certificates/upload-618e48b6_618e48b6.jpg',
    },
    {
      id: 'sa-quality-management',
      number: '17',
      category: 'national-credentials',
      issuer: {
        ar: 'وزارة الموارد البشرية والتنمية الاجتماعية · مسرعة المهارات',
        en: 'HRSD KSA · Skills Accelerator',
      },
      title: {
        ar: 'إدارة الجودة في المشاريع الإنشائية',
        en: 'Quality Management in Construction Projects',
      },
      description: {
        ar: 'شهادة حضور برنامج تدريبي معتمد ضمن مبادرة مسرعة المهارات (15 ساعة معتمدة).',
        en: 'Attendance certificate for an accredited Skills Accelerator training program (15 hours).',
      },
      credentialType: { ar: 'شهادة حضور', en: 'Attendance Certificate' },
      issuedDate: { ar: '29 نوفمبر 2026', en: 'Nov 29, 2026' },
      thumbnailUrl: 'assets/certificates/sa-quality.jpg',
    },
    {
      id: 'sa-osha-safety',
      number: '18',
      category: 'national-credentials',
      issuer: {
        ar: 'وزارة الموارد البشرية والتنمية الاجتماعية · مسرعة المهارات',
        en: 'HRSD KSA · Skills Accelerator',
      },
      title: {
        ar: 'السلامة والصحة المهنية بمعايير OSHA في قطاع التشييد والأنشطة العقارية',
        en: 'OSHA Occupational Safety & Health in Construction',
      },
      description: {
        ar: 'شهادة حضور برنامج تدريبي معتمد ضمن مبادرة مسرعة المهارات (15 ساعة معتمدة).',
        en: 'Attendance certificate for an accredited Skills Accelerator training program (15 hours).',
      },
      credentialType: { ar: 'شهادة حضور', en: 'Attendance Certificate' },
      issuedDate: { ar: '29 نوفمبر 2026', en: 'Nov 29, 2026' },
      thumbnailUrl: 'assets/certificates/sa-osha.jpg',
    },
    {
      id: 'sa-data-automation',
      number: '19',
      category: 'national-credentials',
      issuer: {
        ar: 'وزارة الموارد البشرية والتنمية الاجتماعية · مسرعة المهارات',
        en: 'HRSD KSA · Skills Accelerator',
      },
      title: {
        ar: 'أتمتة البيانات وإدارة الإجراءات في المشاريع الإنشائية',
        en: 'Data Automation & Process Management in Construction Projects',
      },
      description: {
        ar: 'شهادة حضور برنامج تدريبي معتمد ضمن مبادرة مسرعة المهارات (15 ساعة معتمدة).',
        en: 'Attendance certificate for an accredited Skills Accelerator training program (15 hours).',
      },
      credentialType: { ar: 'شهادة حضور', en: 'Attendance Certificate' },
      issuedDate: { ar: '30 نوفمبر 2026', en: 'Nov 30, 2026' },
      thumbnailUrl: 'assets/certificates/sa-automation.jpg',
    },
    {
      id: 'sa-ai-construction',
      number: '20',
      category: 'national-credentials',
      issuer: {
        ar: 'وزارة الموارد البشرية والتنمية الاجتماعية · مسرعة المهارات',
        en: 'HRSD KSA · Skills Accelerator',
      },
      title: {
        ar: 'الذكاء الاصطناعي في قطاع التشييد والمقاولات',
        en: 'AI in Construction & Contracting',
      },
      description: {
        ar: 'شهادة حضور برنامج تدريبي معتمد ضمن مبادرة مسرعة المهارات (15 ساعة معتمدة).',
        en: 'Attendance certificate for an accredited Skills Accelerator training program (15 hours).',
      },
      credentialType: { ar: 'شهادة حضور', en: 'Attendance Certificate' },
      issuedDate: { ar: '29 نوفمبر 2026', en: 'Nov 29, 2026' },
      thumbnailUrl: 'assets/certificates/sa-ai.jpg',
    },
    {
      id: 'sa-risk-management',
      number: '21',
      category: 'national-credentials',
      issuer: {
        ar: 'وزارة الموارد البشرية والتنمية الاجتماعية · مسرعة المهارات',
        en: 'HRSD KSA · Skills Accelerator',
      },
      title: {
        ar: 'إدارة المخاطر في المشاريع الإنشائية',
        en: 'Risk Management in Construction Projects',
      },
      description: {
        ar: 'شهادة حضور برنامج تدريبي معتمد ضمن مبادرة مسرعة المهارات (15 ساعة معتمدة).',
        en: 'Attendance certificate for an accredited Skills Accelerator training program (15 hours).',
      },
      credentialType: { ar: 'شهادة حضور', en: 'Attendance Certificate' },
      issuedDate: { ar: '29 نوفمبر 2026', en: 'Nov 29, 2026' },
      thumbnailUrl: 'assets/certificates/sa-risk.jpg',
    },
    {
      id: 'coursera-construction-management-columbia',
      number: '22',
      category: 'coursera',
      issuer: { ar: 'Coursera · Columbia University', en: 'Coursera · Columbia University' },
      title: 'Construction Management Specialization — Columbia University',
      description: {
        ar: 'تخصص متكامل من جامعة كولومبيا عبر Coursera (5 دورات) في إدارة المشاريع الإنشائية.',
        en: '5-course specialization from Columbia University on Coursera covering construction management.',
      },
      credentialType: { ar: 'شهادة تخصص', en: 'Specialization Certificate' },
      issuedDate: { ar: '4 ديسمبر 2026', en: 'Dec 4, 2026' },
      thumbnailUrl: 'assets/certificates/coursera-construction-management-columbia.jpg',
    },
    {
      id: 'coursera-epm-specialization-rice',
      number: '23',
      category: 'coursera',
      issuer: { ar: 'Coursera · Rice University', en: 'Coursera · Rice University' },
      title: 'Engineering Project Management Specialization — Rice University',
      description: {
        ar: 'تخصص إدارة المشاريع الهندسية من جامعة رايس عبر Coursera (3 دورات).',
        en: '3-course specialization from Rice University on Coursera in engineering project management.',
      },
      credentialType: { ar: 'شهادة تخصص', en: 'Specialization Certificate' },
      issuedDate: { ar: '27 نوفمبر 2026', en: 'Nov 27, 2026' },
      thumbnailUrl: 'assets/certificates/coursera-epm-specialization-rice.jpg',
    },
    {
      id: 'coursera-epm-initiating-rice',
      number: '24',
      category: 'coursera',
      issuer: { ar: 'Coursera · Rice University', en: 'Coursera · Rice University' },
      title: 'Engineering Project Management: Initiating and Planning — Rice University',
      description: {
        ar: 'شهادة دورة تدريبية من جامعة رايس عبر Coursera في إطلاق وتخطيط المشاريع الهندسية.',
        en: 'Course certificate from Rice University on Coursera covering initiating and planning.',
      },
      credentialType: { ar: 'شهادة دورة', en: 'Course Certificate' },
      issuedDate: { ar: '11/10/2026', en: '11/10/2026' },
      thumbnailUrl: 'assets/certificates/coursera-epm-initiating-rice.jpg',
    },
    {
      id: 'coursera-epm-scope-rice',
      number: '25',
      category: 'coursera',
      issuer: { ar: 'Coursera · Rice University', en: 'Coursera · Rice University' },
      title: 'Engineering Project Management: Scope, Time and Cost Management — Rice University',
      description: {
        ar: 'شهادة دورة تدريبية من جامعة رايس عبر Coursera في إدارة النطاق والوقت والتكلفة.',
        en: 'Course certificate from Rice University on Coursera covering scope, time, and cost management.',
      },
      credentialType: { ar: 'شهادة دورة', en: 'Course Certificate' },
      issuedDate: { ar: '10/11/2026', en: '10/11/2026' },
      thumbnailUrl: 'assets/certificates/coursera-epm-scope-rice.jpg',
    },
    {
      id: 'coursera-epm-risk-rice',
      number: '26',
      category: 'coursera',
      issuer: { ar: 'Coursera · Rice University', en: 'Coursera · Rice University' },
      title: 'Engineering Project Management: Risk, Quality, Teams, and Procurement — Rice University',
      description: {
        ar: 'شهادة دورة تدريبية من جامعة رايس عبر Coursera في إدارة المخاطر والجودة والفرق والمشتريات.',
        en: 'Course certificate from Rice University on Coursera covering risk, quality, teams, and procurement.',
      },
      credentialType: { ar: 'شهادة دورة', en: 'Course Certificate' },
      issuedDate: { ar: '27 نوفمبر 2026', en: 'Nov 27, 2026' },
      thumbnailUrl: 'assets/certificates/coursera-epm-risk-rice.jpg',
    },
    {
      id: 'icad-best-safety-performer',
      number: '27',
      category: 'global-honors',
      issuer: { ar: 'ICAD', en: 'ICAD' },
      title: {
        ar: 'شهادة تقدير — أفضل أداء سلامة لشهر سبتمبر 2026',
        en: 'ICAD Certificate of Appreciation — Best Safety Performer, September 2026',
      },
      description: {
        ar: 'شهادة تقدير من ICAD لأفضل أداء في مجال السلامة بمشروع توسعة الصالة الثانية بمطار الأمير محمد بن عبدالعزيز الدولي.',
        en: 'Certificate of Appreciation from ICAD for Best Safety Performer at the PMIA Terminal 2 Expansion Project.',
      },
      credentialType: { ar: 'شهادة تقدير', en: 'Certificate of Appreciation' },
      issuedDate: { ar: 'سبتمبر 2026', en: 'September 2026' },
      thumbnailUrl: 'assets/certificates/icad-appreciation.jpg',
    },
    {
      id: 'kaggle-python-coder',
      number: '28',
      category: 'global-honors',
      issuer: { ar: 'Kaggle', en: 'Kaggle' },
      title: 'Kaggle — Python Coder Badge',
      description: {
        ar: 'شارة Python Coder الرسمية الصادرة من منصة Kaggle.',
        en: 'Official Python Coder badge awarded by Kaggle.',
      },
      credentialType: { ar: 'شارة إنجاز', en: 'Badge' },
      issuedDate: { ar: '6 نوفمبر 2026', en: 'Nov 6, 2026' },
      thumbnailUrl: 'assets/certificates/kaggle-python-coder.jpg',
    },
    {
      id: 'maia-membership-card',
      number: '29',
      category: 'national-credentials',
      issuer: { ar: 'MAIA', en: 'MAIA' },
      title: {
        ar: 'بطاقة عضوية MAIA',
        en: 'MAIA Membership Card',
      },
      description: {
        ar: 'بطاقة عضوية موثقة في MAIA (رقم العضوية MAIA-2026-DSJR1X).',
        en: 'Verified MAIA membership card (Member No. MAIA-2026-DSJR1X).',
      },
      credentialType: { ar: 'بطاقة عضوية', en: 'Membership Card' },
      issuedDate: {
        ar: '06 أكتوبر 2026 (سارية حتى 31/12/2026)',
        en: 'Oct 06, 2026 (Valid thru 31/12/2026)',
      },
      credentialCode: 'MAIA-2026-DSJR1X',
      thumbnailUrl: 'assets/certificates/maia-membership-card.jpg',
    },
  ] as CertificateItem[],
};

export interface TimelineMilestone {
  id: string;
  date: Record<Language, string>;
  category: Record<Language, string>;
  title: Record<Language, string>;
  issuer: Record<Language, string>;
  description: Record<Language, string>;
}

export const TIMELINE_CONTENT = {
  eyebrow: {
    ar: 'المسيرة الزمنية الموثقة',
    en: 'Chronological Journey',
  },
  heading: {
    ar: 'محطات الإنجاز والاعتماد خلال عام 2026',
    en: 'Verified 2026 milestones & credentials',
  },
  subtitle: {
    ar: 'تسلسل زمني موثق لأبرز الشهادات، البطولات العالمية، والاعتمادات الوطنية المرفقة.',
    en: 'A documented chronology of global honors, Google AI specialization, and Saudi national credentials.',
  },
  milestones: [
    {
      id: 'milestone-hackathon-gwr',
      date: { ar: '15 يوليو 2026', en: 'July 15, 2026' },
      category: { ar: 'هاكاثون ورقم قياسي عالمي', en: 'Hackathon & World Record' },
      title: {
        ar: 'مشروع متميز في هاكاثون الذكاء الاصطناعي والرقم القياسي في Guinness World Records',
        en: 'AI Training Hackathon Featured Project & Guinness World Records AI Lesson',
      },
      issuer: {
        ar: 'KANZ AI · LAU ACE · Guinness World Records · وزارة الموارد البشرية',
        en: 'KANZ AI · LAU ACE · Guinness World Records · HRSD KSA',
      },
      description: {
        ar: 'اختيار تطبيق مراقب الموقع الهندسي ضمن المشاريع المتميزة في الهاكاثون، والمشاركة في أكبر درس فيديو للذكاء الاصطناعي بحضور 14,075 مشاركًا.',
        en: 'Site Inspector honored as an AI Showcase Featured Project alongside official participation in the 14,075-participant Guinness World Records AI video lesson.',
      },
    },
    {
      id: 'milestone-google-ai',
      date: { ar: '13–14 أغسطس 2026', en: 'August 13–14, 2026' },
      category: { ar: 'اعتماد مهني عالمي', en: 'Professional Specialization' },
      title: {
        ar: 'إتمام المسار الاحترافي Google AI Professional Certificate (9 شهادات)',
        en: 'Completed Google AI Professional Certificate Track (9 Credentials)',
      },
      issuer: {
        ar: 'Google Career Certificates · Coursera',
        en: 'Google Career Certificates · Coursera',
      },
      description: {
        ar: 'استكمال 8 دورات تخصصية والشهادة المهنية الشاملة في بناء ونشر التطبيقات، تحليل البيانات، البحث، وصناعة المحتوى بالذكاء الاصطناعي.',
        en: 'Completed all 8 specialized courses and the full Professional Certificate covering AI app building, deployment, data analysis, research, writing, and content creation.',
      },
    },
    {
      id: 'milestone-freelance',
      date: { ar: '08 أكتوبر 2026', en: 'October 08, 2026' },
      category: { ar: 'توثيق مهني وطني', en: 'National Licensing' },
      title: {
        ar: 'وثيقة ممارس حر — تطوير برامج تطبيقات الجوال',
        en: 'Freelancing Practitioner Certificate — Mobile App Development',
      },
      issuer: {
        ar: 'وزارة الموارد البشرية والتنمية الاجتماعية · العمل الحر',
        en: 'Ministry of Human Resources and Social Development · Freelance KSA',
      },
      description: {
        ar: 'إصدار الوثيقة المعتمدة برمز FL-115894515 في فئة الخدمات التخصصية لمهنة تطوير برامج تطبيقات الجوال، وسارية حتى 08 أكتوبر 2027.',
        en: 'Issued under Authorized Document ID FL-115894515 in Specialized Services — Mobile App Development, valid through October 08, 2027.',
      },
    },
    {
      id: 'milestone-mot',
      date: { ar: '10–12 أكتوبر 2026', en: 'October 10–12, 2026' },
      category: { ar: 'برامج تدريبية وزارية', en: 'Ministry Programs' },
      title: {
        ar: 'اعتمادان تدريبيان من وزارة النقل والخدمات اللوجستية',
        en: 'Ministry of Transport & Logistic Services Training Credentials',
      },
      issuer: {
        ar: 'وزارة النقل والخدمات اللوجستية · وكالة تنمية القدرات البشرية',
        en: 'Ministry of Transport and Logistic Services · KSA',
      },
      description: {
        ar: 'إتمام برنامجي تطبيقات الذكاء الاصطناعي ومستقبله (10 أكتوبر) وأساسيات علم البيانات (12 أكتوبر) بنجاح.',
        en: 'Completed certified training in AI Applications and Its Future (Oct 10) and Data Science Fundamentals (Oct 12).',
      },
    },
    {
      id: 'milestone-nasa',
      date: { ar: '14–15 نوفمبر 2026', en: 'November 14–15, 2026' },
      category: { ar: 'تتويج عالمي', en: 'Global Space Honor' },
      title: {
        ar: 'لقب NASA Galactic Problem Solver 2026',
        en: 'NASA Galactic Problem Solver 2026',
      },
      issuer: {
        ar: 'NASA International Space Apps Challenge',
        en: 'NASA International Space Apps Challenge',
      },
      description: {
        ar: 'الحصول على شهادة التقدير الرسمية من تحدي ناسا لتطبيقات الفضاء لعام 2026 تقديرًا للمساهمة في ابتكار حلول لتحديات الأرض والفضاء.',
        en: 'Awarded the official 2026 NASA Space Apps Challenge certificate recognizing innovative solutions to Earth and space challenges.',
      },
    },
  ] as TimelineMilestone[],
};

export interface UnifiedAccountItem {
  id: string;
  platform: Record<Language, string>;
  label: string | Record<Language, string>;
  copyValue: string;
  href: string;
  external: boolean;
}

export const UNIFIED_ACCOUNTS_CONTENT = {
  eyebrow: {
    ar: 'الحسابات الموحدة',
    en: 'Unified Official Accounts',
  },
  heading: {
    ar: 'جميع القنوات والمنصات الرسمية في مكان واحد',
    en: 'Every verified channel & profile in one unified directory',
  },
  subtitle: {
    ar: '7 قنوات وحسابات رسمية موثقة للتواصل المباشر ومتابعة أحدث التطبيقات والمشاريع، مع نسخ فوري بضغطة واحدة.',
    en: '7 verified official channels & social profiles for direct communication and project updates, with one-click copy support.',
  },
  items: [
    {
      id: 'website',
      platform: { ar: 'الموقع الرسمي', en: 'Official Website' },
      label: 'alzubyani.com',
      copyValue: 'https://alzubyani.com',
      href: 'https://alzubyani.com',
      external: true,
    },
    {
      id: 'email',
      platform: { ar: 'البريد الإلكتروني', en: 'Official Email' },
      label: 'ahmed@alzubyani.com',
      copyValue: 'ahmed@alzubyani.com',
      href: 'mailto:ahmed@alzubyani.com',
      external: false,
    },
    {
      id: 'linkedin',
      platform: { ar: 'الملف المهني · لينكدإن', en: 'Professional Network · LinkedIn' },
      label: { ar: 'لينكدإن · LinkedIn', en: 'LinkedIn' },
      copyValue:
        'https://sa.linkedin.com/in/%D8%A3%D8%AD%D9%85%D8%AF-%D8%A7%D9%84%D8%B0%D8%A8%D9%8A%D8%A7%D9%86%D9%8A-4811863a2/',
      href: 'https://sa.linkedin.com/in/%D8%A3%D8%AD%D9%85%D8%AF-%D8%A7%D9%84%D8%B0%D8%A8%D9%8A%D8%A7%D9%86%D9%8A-4811863a2/',
      external: true,
    },
    {
      id: 'tiktok',
      platform: { ar: 'تيك توك · TikTok', en: 'TikTok' },
      label: '@ahmed.alzubyani',
      copyValue: '@ahmed.alzubyani',
      href: 'https://www.tiktok.com/@ahmed.alzubyani',
      external: true,
    },
    {
      id: 'instagram',
      platform: { ar: 'إنستغرام · Instagram', en: 'Instagram' },
      label: '@ahmedalzubyani',
      copyValue: '@ahmedalzubyani',
      href: 'https://www.instagram.com/ahmedalzubyani',
      external: true,
    },
    {
      id: 'facebook',
      platform: { ar: 'فيسبوك · Facebook', en: 'Facebook' },
      label: 'facebook.com/ahmedalzubyani',
      copyValue: 'https://facebook.com/ahmedalzubyani',
      href: 'https://facebook.com/ahmedalzubyani',
      external: true,
    },
    {
      id: 'snapchat',
      platform: { ar: 'سناب شات · Snapchat', en: 'Snapchat' },
      label: '@ahmeddevrooya',
      copyValue: '@ahmeddevrooya',
      href: 'https://www.snapchat.com/add/ahmeddevrooya',
      external: true,
    },
  ] as UnifiedAccountItem[],
};

