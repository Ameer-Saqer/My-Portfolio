// Single source of truth for portfolio content.
// Localized fields use { en, ar }. Plain strings are shown as-is in both languages.
//
// HONESTY RULE: every statement here must be something Ameer has confirmed.
// Case-study fields left as null are hidden on the page until real content is added.

export const profile = {
  name: { en: "Ameer Saqer", ar: "أمير صقر" },
  brand: "AMEER",
  title: { en: "Web Designer & Developer", ar: "مصمّم ومطوّر مواقع" },
  email: "ameer.saqer05@gmail.com",
  phone: "+972 59 216 1058",
  whatsapp: "https://wa.me/972592161058",
  web3formsKey: "0887af14-27e1-4eae-a12a-00ceaba9c584",
  about: {
    en: "I'm Ameer Saqer, a UI/UX designer and front-end developer from Gaza and a final-year Software Development student at the Islamic University of Gaza. I work on both sides of the gap between the Figma file and the browser: I design the interface, then build it in React and Tailwind. I founded Kafeeli, a sponsorship platform for orphans, and I co-mentor 40 trainees in TAQAT's CodeMap front-end program.",
    ar: "أنا أمير صقر، مصمّم واجهات وتجربة مستخدم ومطوّر واجهات أمامية من غزة، وطالب في السنة الأخيرة بتخصص تطوير البرمجيات في الجامعة الإسلامية بغزة. أعمل على جانبَي المسافة بين ملف Figma والمتصفح: أصمّم الواجهة ثم أبنيها بنفسي باستخدام React وTailwind. أسّست منصة «كفيلي» لكفالة الأيتام، وأشارك في إرشاد 40 متدرّباً ضمن برنامج CodeMap للواجهات الأمامية في TAQAT.",
  },
  // Approach copy for the About section
  approach: [
    {
      en: "I believe a great website is more than a collection of attractive screens.",
      ar: "أؤمن أن الموقع الاحترافي ليس مجرد تصميم جميل أو مجموعة من الأكواد،",
    },
    {
      en: "It should communicate clearly, solve real problems, and create an experience that feels natural to use.",
      ar: "بل تجربة رقمية واضحة تخدم هدف المشروع وتسهّل على العميل الوصول إلى ما يحتاجه.",
    },
    {
      en: "My approach combines UI/UX thinking, visual design, and front-end development to turn ideas into meaningful digital experiences.",
      ar: "أجمع في عملي بين التفكير في تجربة المستخدم، والتصميم البصري، وتطوير الواجهات الأمامية، لأحوّل الأفكار إلى تجارب رقمية ذات معنى.",
    },
  ],
  socials: {
    github: "https://github.com/Ameer-Saqer",
    linkedin: "https://www.linkedin.com/in/ameer-saqer",
    instagram: "https://instagram.com/ameer_saqer_",
    instagramHandle: "@ameer_saqer_",
    facebook: "https://www.facebook.com/ameer.saqer.16/",
    whatsapp: "https://wa.me/972592161058",
  },
  cv: "/Ameer-Saqer-CV.pdf",
};

// Confirmed by Ameer (Dec 2026).
export const stats = [
  { value: 2, suffix: "+", label: { en: "Years of experience", ar: "سنوات من الخبرة" } },
  { value: 10, suffix: "+", label: { en: "Projects built", ar: "مشروعاً منفّذاً" } },
  { value: 40, suffix: "", label: { en: "Trainees mentored", ar: "متدرّباً تحت إرشادي" } },
];

// Project "kind" decides the honesty badge shown on cards and case studies.
export const projectKinds = {
  client: { en: "Client website", ar: "موقع لعميل" },
  product: { en: "Own product · Founder", ar: "منتج خاص · مؤسّس" },
  company: { en: "Company website", ar: "موقع لشركة" },
  concept: { en: "Concept project", ar: "مشروع مفاهيمي" },
  personal: { en: "Personal project", ar: "مشروع شخصي" },
};

/*
 * Link status flags:
 *   liveDown / repoDown = true hides the link everywhere.
 *   The GitHub Pages sites currently 404 because ameer-saqer.github.io redirects to
 *   www.ameer-saqer.me (this portfolio). Remove the flag once each site is re-hosted.
 */
export const projects = [
  {
    id: "01",
    slug: "level-up",
    featured: true,
    kind: "client",
    title: { en: "Level Up — Barber Shop", ar: "Level Up — صالون حلاقة" },
    shortTitle: { en: "Level Up", ar: "Level Up" },
    category: { en: "Barbershop · Jacksonville Beach, FL", ar: "صالون حلاقة · جاكسونفيل بيتش، فلوريدا" },
    year: "2026",
    role: {
      en: "Design & front-end development (UI/UX design and full build)",
      ar: "التصميم وتطوير الواجهات الأمامية (تصميم UI/UX والبناء الكامل)",
    },
    description: {
      en: "A website for a barbershop that presents its services and pricing, location and opening hours, with a clear “Book now” call to action.",
      ar: "موقع لصالون حلاقة يعرض خدماته وأسعاره، وموقعه وساعات عمله، مع دعوة واضحة لـ«احجز الآن».",
    },
    image: "/projects/level-up-hero.webp",
    imageAlt: { en: "Level Up Barber Shop website homepage", ar: "الصفحة الرئيسية لموقع صالون Level Up" },
    techStack: ["React", "Tailwind CSS"],
    live: "https://level-up-babershop.vercel.app",
    repo: "",
    caseStudy: {
      overview: {
        en: "Level Up is a barbershop in Jacksonville Beach, Florida. I designed and built its website, which presents the shop's services and pricing, location and opening hours, with a clear “Book now” call to action.",
        ar: "Level Up صالون حلاقة في جاكسونفيل بيتش بولاية فلوريدا. صمّمتُ موقعه وبنيته، وهو يعرض خدمات الصالون وأسعاره، وموقعه وساعات عمله، مع دعوة واضحة لـ«احجز الآن».",
      },
      goal: null,
      whatIDid: {
        en: "I handled the website end to end: the UI/UX design and the full front-end build in React and Tailwind CSS — services and pricing, location and opening hours, and the “Book now” call to action.",
        ar: "تولّيتُ الموقع من البداية إلى النهاية: تصميم الواجهات وتجربة المستخدم UI/UX، والبناء الكامل للواجهة الأمامية بـReact وTailwind CSS — الخدمات والأسعار، الموقع وساعات العمل، ودعوة «احجز الآن».",
      },
      design: null,
      uiux: null,
      development: null,
      outcome: null, // no results or numbers — do not add
      screens: [
        { src: "/projects/level-up.webp", w: 1280, h: 4884, caption: { en: "Homepage", ar: "الصفحة الرئيسية" } },
        { src: "/projects/level-up-mobile-hero.webp", w: 720, h: 1357, device: "mobile", caption: { en: "Hero", ar: "الواجهة الرئيسية" } },
        { src: "/projects/level-up-mobile-services.webp", w: 720, h: 1345, device: "mobile", caption: { en: "Services & pricing", ar: "الخدمات والأسعار" } },
        { src: "/projects/level-up-mobile-about.webp", w: 720, h: 1351, device: "mobile", caption: { en: "About", ar: "من نحن" } },
      ],
    },
  },
  {
    id: "02",
    slug: "kafeeli",
    featured: true,
    kind: "product",
    title: { en: "Kafeeli — Sponsorship Platform", ar: "كفيلي — منصة كفالة" },
    shortTitle: { en: "Kafeeli", ar: "كفيلي" },
    category: { en: "Web platform", ar: "منصة ويب" },
    year: "2026",
    role: {
      en: "Founder · UI/UX design · Front-end development",
      ar: "مؤسّس · تصميم UI/UX · تطوير الواجهات الأمامية",
    },
    description: {
      en: "A platform that connects sponsors with orphans and tracks every payment. 80-screen Figma flow, built in React with full Arabic RTL. Presented at CodeMap Innovation Hackathon 2026.",
      ar: "منصة تربط الكفلاء بالأيتام وتتابع كل دفعة. رحلة من 80 شاشة في Figma، مبنيّة بـReact مع دعم كامل للعربية RTL. عُرضت في هاكاثون CodeMap للابتكار 2026.",
    },
    image: "/projects/kafeeli-orgs-hero.webp",
    imageAlt: { en: "Kafeeli landing page for organizations", ar: "الصفحة التعريفية لمنصة كفيلي للمؤسسات" },
    techStack: ["Figma", "React", "Tailwind CSS", "JavaScript"],
    live: "https://kafeeli-frontend.vercel.app/landing-page",
    repo: "",
    caseStudy: {
      overview: {
        en: "Kafeeli is a sponsorship platform that connects sponsors with orphans and tracks every payment. I founded the project, designed the full sponsor journey in Figma, and I'm building the front-end in React with full Arabic RTL support.",
        ar: "كفيلي منصة كفالة تربط الكفلاء بالأيتام وتتابع كل دفعة. أسّستُ المشروع، وصمّمتُ رحلة الكفيل كاملةً في Figma، وأبني الواجهة الأمامية بـReact مع دعم كامل للعربية RTL.",
      },
      goal: {
        en: "Bring sponsors and orphans together in one place, and make every sponsorship payment trackable.",
        ar: "جمع الكفلاء والأيتام في مكان واحد، وجعل كل دفعة كفالة قابلة للمتابعة.",
      },
      whatIDid: {
        en: "I founded Kafeeli and handle both design and front-end: I designed the full sponsor journey in Figma (80 screens) and I'm building the landing pages and the sponsor dashboard in React and Tailwind CSS, with full Arabic RTL.",
        ar: "أسّستُ كفيلي وأتولّى التصميم والواجهة الأمامية معاً: صمّمتُ رحلة الكفيل كاملةً في Figma (80 شاشة)، وأبني الصفحات التعريفية ولوحة تحكم الكفيل بـReact وTailwind CSS مع دعم كامل للعربية RTL.",
      },
      design: {
        en: "I designed the full sponsor journey in Figma as an 80-screen flow — public pages for organizations, how it works, about and contact, through to the sponsor dashboard.",
        ar: "صمّمتُ رحلة الكفيل كاملةً في Figma من خلال 80 شاشة — من الصفحات التعريفية للمؤسسات، وطريقة العمل، ومن نحن، وتواصل معنا، وصولاً إلى لوحة تحكم الكفيل.",
      },
      uiux: {
        en: "Arabic-first and right-to-left throughout. The sponsor dashboard is organized around a profile, account settings and side navigation.",
        ar: "الواجهة عربية أولاً ومن اليمين إلى اليسار في كل الشاشات، ولوحة تحكم الكفيل منظّمة حول الملف الشخصي وإعدادات الحساب والتنقّل الجانبي.",
      },
      development: {
        en: "Built in React and Tailwind CSS with full Arabic RTL support, and a responsive dashboard layout.",
        ar: "مبنيّة بـReact وTailwind CSS مع دعم كامل للعربية RTL، ولوحة تحكم بتصميم متجاوب.",
      },
      outcome: {
        en: "Presented at the CodeMap Innovation Hackathon 2026. The landing page and sponsor dashboard are live.",
        ar: "عُرضت المنصة في هاكاثون CodeMap للابتكار 2026، والصفحة التعريفية ولوحة تحكم الكفيل متاحتان على الإنترنت.",
      },
      screens: [
        { src: "/projects/kafeeli-orgs.webp", w: 1280, h: 4672, caption: { en: "For organizations", ar: "للمؤسسات" } },
        { src: "/projects/kafeeli-how.webp", w: 1280, h: 5946, caption: { en: "How it works", ar: "كيف تعمل كفيلي؟" } },
        { src: "/projects/kafeeli-about.webp", w: 1280, h: 4813, caption: { en: "About", ar: "من نحن" } },
        { src: "/projects/kafeeli-contact.webp", w: 1280, h: 3042, caption: { en: "Contact", ar: "تواصل معنا" } },
        { src: "/projects/kafeeli-dashboard.webp", w: 1280, h: 666, caption: { en: "Sponsor dashboard", ar: "لوحة تحكم الكفيل" } },
        { src: "/projects/kafeeli-mobile-hero.webp", w: 720, h: 1343, device: "mobile", caption: { en: "For organizations", ar: "للمؤسسات" } },
        { src: "/projects/kafeeli-mobile-about.webp", w: 720, h: 1350, device: "mobile", caption: { en: "About", ar: "من نحن" } },
      ],
    },
  },
  {
    id: "03",
    slug: "ocean",
    featured: true,
    kind: "company",
    title: { en: "Ocean — IT Services Company", ar: "Ocean — شركة خدمات تقنية" },
    shortTitle: { en: "Ocean", ar: "Ocean" },
    category: { en: "IT services · 8 pages", ar: "خدمات تقنية · 8 صفحات" },
    year: "2024",
    role: {
      en: "Front-end development (design provided by the company)",
      ar: "تطوير الواجهات الأمامية (التصميم مقدّم من الشركة)",
    },
    description: {
      en: "Turned a company's UI/UX file into an 8-page responsive website: services, projects, blog, contact and a custom 404.",
      ar: "حوّلتُ ملف UI/UX الخاص بشركة إلى موقع متجاوب من 8 صفحات: الخدمات، المشاريع، المدونة، التواصل، وصفحة 404 مخصّصة.",
    },
    image: "/projects/ocean-card.webp",
    imageAlt: { en: "Ocean website shown on desktop and mobile", ar: "موقع Ocean على شاشة الحاسوب والجوال" },
    techStack: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    live: "https://ameer-saqer.github.io/Ocean/",
    liveDown: true,
    repo: "https://github.com/Ameer-Saqer/Ocean",
    caseStudy: {
      overview: {
        en: "Ocean is an IT services company. I took the company's UI/UX design file and turned it into a complete, responsive 8-page website.",
        ar: "Ocean شركة خدمات تقنية. استلمتُ ملف تصميم UI/UX الخاص بالشركة وحوّلته إلى موقع متكامل ومتجاوب من 8 صفحات.",
      },
      goal: {
        en: "Bring the company's approved design to the web as a full website covering services, projects, blog and contact.",
        ar: "نقل التصميم المعتمد للشركة إلى موقع كامل على الإنترنت يغطي الخدمات والمشاريع والمدونة والتواصل.",
      },
      whatIDid: {
        en: "I built the front-end: I took the company's UI/UX design file and developed it into eight responsive pages — services, projects, blog, contact and a custom 404 — then tested them across browsers.",
        ar: "بنيتُ الواجهة الأمامية: استلمتُ ملف تصميم UI/UX الخاص بالشركة وطوّرته إلى ثماني صفحات متجاوبة — الخدمات، المشاريع، المدونة، التواصل، وصفحة 404 مخصّصة — ثم اختبرتُها على متصفحات مختلفة.",
      },
      design: {
        en: "The visual design was provided by the company as a UI/UX file. My job was to translate it faithfully into the browser.",
        ar: "التصميم البصري مقدّم من الشركة كملف UI/UX، وكانت مهمّتي نقله بدقة إلى المتصفح.",
      },
      uiux: null, // design not by Ameer
      development: {
        en: "Built with HTML, CSS, Bootstrap and JavaScript — eight pages including services, projects, blog, contact and a custom 404 page — and tested across browsers.",
        ar: "بنيتُه باستخدام HTML وCSS وBootstrap وJavaScript — ثماني صفحات تشمل الخدمات والمشاريع والمدونة والتواصل وصفحة 404 مخصّصة — واختبرتُه على متصفحات مختلفة.",
      },
      outcome: {
        en: "A complete, responsive 8-page company website, built from the company's own design file.",
        ar: "موقع شركة متكامل ومتجاوب من 8 صفحات، مبنيّ من ملف التصميم الخاص بالشركة.",
      },
      screens: [
        { src: "/projects/ocean.webp", w: 1280, h: 1280, caption: { en: "Desktop & mobile", ar: "الحاسوب والجوال" }, contain: true },
      ],
    },
    isMockup: true,
  },
  {
    id: "04",
    slug: "bakery",
    featured: false, // moved to "More projects" when Level Up was added; case study still live
    kind: "concept",
    title: { en: "Bakery — “Freshly Baked”", ar: "مخبز — Freshly Baked" },
    shortTitle: { en: "Freshly Baked", ar: "Freshly Baked" },
    category: { en: "Small-business website", ar: "موقع لنشاط تجاري صغير" },
    year: "2026",
    role: {
      en: "Front-end development (built from an existing design)",
      ar: "تطوير الواجهات الأمامية (مبنيّ من تصميم جاهز)",
    },
    description: {
      en: "A concept website for a bakery: warm and appetising, with menu, gallery and visit sections.",
      ar: "موقع مفاهيمي لمخبز بطابع دافئ وشهيّ، يضم قائمة المنتجات ومعرض الصور وقسم الزيارة.",
    },
    image: "/projects/bakery-card.webp",
    imageAlt: { en: "Freshly Baked bakery website homepage", ar: "الصفحة الرئيسية لموقع مخبز Freshly Baked" },
    techStack: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    live: "https://ameer-saqer.github.io/Bakery/",
    liveDown: true,
    repo: "https://github.com/Ameer-Saqer/Bakery",
    // Ameer is making this repo public (returned 404 on 2026-12-03).
    caseStudy: {
      overview: {
        en: "A concept website for a local bakery, showing how a small food business can present its products and invite customers in.",
        ar: "موقع مفاهيمي لمخبز محلي، يوضّح كيف يمكن لنشاط غذائي صغير أن يعرض منتجاته ويدعو العملاء لزيارته.",
      },
      goal: {
        en: "Give a bakery a warm, appetising online presence where customers can browse the menu, see the gallery and find where to visit.",
        ar: "منح المخبز حضوراً دافئاً وشهيّاً على الإنترنت، يتصفّح فيه العملاء القائمة ويشاهدون المعرض ويعرفون مكان الزيارة.",
      },
      whatIDid: {
        en: "I built the front-end from an existing design: the menu, gallery and visit sections, using HTML, CSS, Bootstrap and JavaScript.",
        ar: "بنيتُ الواجهة الأمامية من تصميم جاهز: أقسام القائمة والمعرض والزيارة، باستخدام HTML وCSS وBootstrap وJavaScript.",
      },
      design: null, // not designed by Ameer — do not add
      uiux: null, // not designed by Ameer — do not add
      development: {
        en: "Built with HTML, CSS, Bootstrap and JavaScript.",
        ar: "مبنيّ باستخدام HTML وCSS وBootstrap وJavaScript.",
      },
      outcome: null, // no results yet — do not add
      screens: [
        { src: "/projects/bakery.webp", w: 1280, h: 2728, caption: { en: "Homepage", ar: "الصفحة الرئيسية" } },
      ],
    },
    isTall: true,
  },
  {
    id: "05",
    slug: "kafeeli-dashboard",
    kind: "product",
    title: { en: "Kafeeli — Sponsor Dashboard", ar: "كفيلي — لوحة تحكم الكفيل" },
    category: { en: "Web app", ar: "تطبيق ويب" },
    year: "2026",
    description: {
      en: "Responsive RTL dashboard for sponsors: profile, account settings and side navigation.",
      ar: "لوحة تحكم متجاوبة بالعربية RTL للكفلاء: الملف الشخصي، إعدادات الحساب، والتنقّل الجانبي.",
    },
    image: "/projects/kafeeli-dashboard-card.webp",
    imageAlt: { en: "Kafeeli sponsor dashboard", ar: "لوحة تحكم الكفيل في كفيلي" },
    techStack: ["React", "Tailwind CSS", "JavaScript"],
    live: "https://kafeeli-frontend.vercel.app",
    repo: "",
    caseLink: "kafeeli",
  },
  {
    id: "06",
    slug: "ramadan-challenge",
    kind: "personal",
    title: { en: "Ramadan Challenge", ar: "تحدّي رمضان" },
    category: { en: "Web app", ar: "تطبيق ويب" },
    year: "2026",
    description: {
      en: "30-day Arabic challenge app: a new challenge every day, with points, levels, streaks and progress tracking.",
      ar: "تطبيق تحدّيات عربي لمدة 30 يوماً: تحدٍّ جديد كل يوم، مع نقاط ومستويات وأيام متتالية ومتابعة للتقدّم.",
    },
    image: "/projects/ramadan-card.webp",
    imageAlt: { en: "Ramadan Challenge app screen", ar: "واجهة تطبيق تحدّي رمضان" },
    techStack: ["HTML5", "CSS3", "JavaScript"],
    live: "https://ameer-saqer.github.io/Ramadan-Challenge/",
    liveDown: true,
    repo: "https://github.com/Ameer-Saqer/Ramadan-Challenge",
    isTall: true,
  },
  {
    id: "07",
    slug: "autoverse",
    kind: "concept",
    title: { en: "AutoVerse — Car Rental", ar: "AutoVerse — تأجير سيارات" },
    category: { en: "Landing page", ar: "صفحة هبوط" },
    year: "2025",
    description: {
      en: "Concept car rental landing page with services, fleet gallery, reviews and map sections.",
      ar: "صفحة هبوط مفاهيمية لتأجير السيارات، تضم الخدمات ومعرض السيارات والتقييمات والخريطة.",
    },
    image: "/projects/auto-card.webp",
    imageAlt: { en: "AutoVerse car rental landing page", ar: "صفحة هبوط AutoVerse لتأجير السيارات" },
    techStack: ["HTML5", "CSS3", "Bootstrap", "JavaScript"],
    live: "https://ameer-saqer.github.io/AutoVerse/",
    liveDown: true,
    repo: "https://github.com/Ameer-Saqer/AutoVerse",
    isMockup: true,
  },
  // TODO: Currency Converter (USD ⇄ ILS) — add once uploaded, with /projects/converter.webp
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
// Every project with a case study gets a /work/:slug page (featured first)
export const caseStudyProjects = [...featuredProjects, ...otherProjects].filter((p) => p.caseStudy);

export const getLiveUrl = (p) => (p.live && !p.liveDown ? p.live : "");
export const getRepoUrl = (p) => (p.repo && !p.repoDown ? p.repo : "");

// Services — only what Ameer has confirmed he offers.
export const services = {
  main: {
    index: "01",
    title: { en: "Complete Website Design & Development", ar: "تصميم وتطوير المواقع المتكاملة" },
    description: {
      en: "From planning and design to development, I build complete websites tailored to your business goals and customer needs.",
      ar: "تصميم وتطوير مواقع متكاملة، من التخطيط والتصميم إلى التنفيذ، بما يناسب طبيعة مشروعك واحتياجات عملائك.",
    },
    includes: [
      { en: "Planning the structure & user journey", ar: "تخطيط هيكل الموقع ورحلة المستخدم" },
      { en: "UI/UX & visual design", ar: "تصميم الواجهات وتجربة المستخدم والهوية البصرية" },
      { en: "Responsive front-end development", ar: "تطوير واجهات أمامية متجاوبة" },
      { en: "Arabic (RTL) & English interfaces", ar: "واجهات بالعربية (RTL) والإنجليزية" },
      { en: "Testing & refinement before delivery", ar: "الاختبار والتحسين قبل التسليم" },
    ],
  },
  supporting: [
    {
      index: "02",
      title: { en: "UI/UX Design", ar: "تصميم الواجهات وتجربة المستخدم" },
      description: {
        en: "Clear, intuitive interfaces designed to make digital experiences easier to understand and use.",
        ar: "واجهات واضحة وسهلة الاستخدام، مصمّمة لتجعل التجربة الرقمية أسهل في الفهم والاستخدام.",
      },
      includes: [
        { en: "User flows & wireframes", ar: "رحلة المستخدم والمخططات الأولية" },
        { en: "High-fidelity UI in Figma", ar: "تصميم واجهات كاملة على فيجما" },
        { en: "Clickable prototypes", ar: "نماذج تفاعلية قابلة للتجربة" },
      ],
    },
    {
      index: "03",
      title: { en: "Front-End Development", ar: "تطوير الواجهات الأمامية" },
      description: {
        en: "Responsive, polished, and interactive interfaces built with attention to detail.",
        ar: "واجهات متجاوبة ومتقنة وتفاعلية، مبنيّة باهتمام بأدق التفاصيل.",
      },
      includes: [
        { en: "Responsive React + Tailwind", ar: "واجهات متجاوبة بـ React وTailwind" },
        { en: "Arabic (RTL) & English", ar: "دعم كامل للعربي والإنجليزي" },
        { en: "Animations & performance polish", ar: "حركات سلسة وأداء سريع" },
      ],
    },
  ],
};

// How I Work — 4 stages
export const processSteps = [
  {
    index: "01",
    title: { en: "Discover", ar: "الاكتشاف" },
    desc: {
      en: "Understand the business, its audience, objectives, and requirements.",
      ar: "فهم طبيعة عملك وجمهورك وأهدافك ومتطلباتك.",
    },
  },
  {
    index: "02",
    title: { en: "Plan & Design", ar: "التخطيط والتصميم" },
    desc: {
      en: "Define the structure, user journey, and visual direction.",
      ar: "تحديد هيكل الموقع ورحلة المستخدم والاتجاه البصري.",
    },
  },
  {
    index: "03",
    title: { en: "Develop", ar: "التطوير" },
    desc: {
      en: "Transform the approved design into a responsive website.",
      ar: "تحويل التصميم المعتمد إلى موقع متجاوب يعمل على مختلف الشاشات.",
    },
  },
  {
    index: "04",
    title: { en: "Test & Refine", ar: "الاختبار والتحسين" },
    desc: {
      en: "Review the experience, test functionality, and refine the final details before delivery.",
      ar: "مراجعة التجربة واختبار الوظائف وصقل التفاصيل الأخيرة قبل التسليم.",
    },
  },
];

// Honest stack based on user skills
export const toolsList = [
  "Figma",
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Bootstrap",
  "Git",
  "GitHub",
];

export const creativeToolkitPills = [
  "Figma → React",
  { en: "Arabic RTL Interfaces", ar: "واجهات عربية RTL" },
  "HTML & CSS",
  "JavaScript (ES6+)",
  "React",
  "Tailwind CSS",
  "Bootstrap",
  { en: "Responsive Design", ar: "تصميم متجاوب" },
  "Git & GitHub",
];

// Education & training
export const educationItems = [
  {
    title: { en: "B.Sc. Software Development", ar: "بكالوريوس تطوير البرمجيات" },
    sub: { en: "Islamic University of Gaza", ar: "الجامعة الإسلامية بغزة" },
    year: "2022 — 2027",
  },
  {
    title: { en: "UI/UX & Front-End Track", ar: "مسار UI/UX والواجهات الأمامية" },
    sub: "TAQAT",
    year: "2026",
  },
  {
    title: { en: "Web Development Training", ar: "تدريب تطوير الويب" },
    sub: "Sprints",
    year: "2026",
  },
];

// Certificates (url = public verification link). ai: true → teal accent (AI-related only).
export const achievements = [
  { id: "01", title: "Building with the Claude API", sub: "Anthropic", year: "2026", url: "https://verify.skilljar.com/c/qvg2a4gqk9br", ai: true },
  { id: "02", title: "Claude Code 101", sub: "Anthropic", year: "2026", url: "https://verify.skilljar.com/c/bs84n2iqcke7", ai: true },
  { id: "03", title: "AI Fluency: Framework & Foundations", sub: "Anthropic", year: "2026", url: "https://verify.skilljar.com/c/8w97k45zvmrj", ai: true },
  { id: "04", title: "Claude 101", sub: "Anthropic", year: "2026", url: "https://verify.skilljar.com/c/7i7n4nud2e5b", ai: true },
  { id: "05", title: "Web Development", sub: "Sprints", year: "2026" },
  { id: "06", title: "Full JavaScript", sub: "Satr Educational Platform", year: "2025" },
  { id: "07", title: "Front-End Development", sub: "Canadian Board of Training", year: "2025" },
  { id: "08", title: "ICDL", sub: "Canadian Board of Training", year: "2024" },
  { id: "09", title: "Graphic Design", sub: "Tech Box", year: "2023" },
];

// The Journey items
export const journeyItems = [
  {
    period: { en: "SEP 2026 — NOW", ar: "سبتمبر 2026 — الآن" },
    role: { en: "Co-Mentor", ar: "مرشد مشارك" },
    subtitle: { en: "TAQAT · CodeMap Front-End Program", ar: "TAQAT · برنامج CodeMap للواجهات الأمامية" },
    description: {
      en: "Supporting 40 trainees through weekly tasks, code reviews and one-on-one follow-up, and helping them ship a first working product.",
      ar: "أدعم 40 متدرّباً من خلال المهام الأسبوعية ومراجعة الأكواد والمتابعة الفردية، وأساعدهم على إطلاق أول منتج يعمل.",
    },
  },
  {
    period: { en: "MAY 2026 — NOW", ar: "مايو 2026 — الآن" },
    role: { en: "Founder · UI/UX & Front-End", ar: "مؤسّس · UI/UX وواجهات أمامية" },
    subtitle: { en: "Kafeeli", ar: "كفيلي" },
    description: {
      en: "Designed the full sponsor journey in Figma (80 screens) and building the front-end in React with full Arabic RTL. Presented at CodeMap Innovation Hackathon 2026.",
      ar: "صمّمتُ رحلة الكفيل كاملةً في Figma (80 شاشة)، وأبني الواجهة الأمامية بـReact مع دعم كامل للعربية RTL. عُرضت المنصة في هاكاثون CodeMap للابتكار 2026.",
    },
  },
  {
    period: { en: "APR — JUN 2026", ar: "أبريل — يونيو 2026" },
    role: { en: "UI/UX & Front-End Intern", ar: "متدرّب UI/UX وواجهات أمامية" },
    subtitle: "TAQAT",
    description: {
      en: "Designed and prototyped interfaces in Figma, then built them as responsive React pages alongside developers.",
      ar: "صمّمتُ واجهات ونماذج أولية في Figma، ثم بنيتُها كصفحات React متجاوبة إلى جانب فريق المطوّرين.",
    },
  },
  {
    period: "2025",
    role: { en: "Front-End Intern", ar: "متدرّب واجهات أمامية" },
    subtitle: "Shifra",
    description: {
      en: "Built and improved front-end pages with HTML, CSS and JavaScript as part of a development team.",
      ar: "بنيتُ صفحات واجهات أمامية وحسّنتها باستخدام HTML وCSS وJavaScript ضمن فريق تطوير.",
    },
  },
  {
    period: "2024",
    role: { en: "Front-End Developer", ar: "مطوّر واجهات أمامية" },
    subtitle: "Ocean",
    description: {
      en: "Took the company's UI/UX file and turned it into a responsive 8-page website, tested across browsers.",
      ar: "حوّلتُ ملف UI/UX الخاص بالشركة إلى موقع متجاوب من 8 صفحات، واختبرتُه على متصفحات مختلفة.",
    },
  },
];

// Current focus (Right Now)
export const currentFocus = [
  { label: { en: "Currently learning", ar: "أتعلّم حالياً" }, value: "TypeScript & Next.js" },
  { label: { en: "Open to", ar: "متاح لـ" }, value: { en: "Remote roles & freelance projects", ar: "وظائف عن بُعد ومشاريع مستقلة" } },
  { label: { en: "Based in", ar: "المقرّ" }, value: { en: "Gaza, Palestine · GMT+2", ar: "غزة، فلسطين · GMT+2" } },
];
