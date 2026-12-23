export interface ProjectItem {
  id: string;
  index: string;
  year: string;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  image: string;
  imageAlt: string;
  stack: string[];
  architectureHighlights: string[];
  problem: string;
  solution: string;
  githubUrl: string;
  liveUrl?: string;
}

export interface ExpertiseCategory {
  index: string;
  title: string;
  tags: string[];
  summary: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  badge?: string;
  responsibilities: string[];
  contributions: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  gpaNote: string;
  coursework: string[];
}

export interface PhilosophyItem {
  number: string;
  label: string;
  detail: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    brandMark: "Atif.",
    name: "Atif Zafar",
    greeting: "Hello, I’m Atif Zafar",
    leftHeading: "ATIF ZAFAR",
    heroWordmark: "SOFTWARE ENGINEER",
    heroTags: "Hello, I’m Atif Zafar",
    availabilityBadge: "OPEN FOR PROJECTS",
    heroLine1: "FULL-STACK",
    heroLine2: "ENGINEER+",
    title: "Full-Stack Software Engineer",
    heroBio:
      "Full-Stack Software Engineer building production web and mobile products across React, Next.js, Node.js, PostgreSQL, and React Native.",
    heroRightStatement:
      "Architecture, APIs and refined interfaces working together to ship reliable software.",
    portraitImage: "/images/navbar-avatar.jpg",
    portraitAlt: "Avatar of Atif Zafar, Full-Stack Software Engineer",
    email: "atifzafar596@gmail.com",
    phone: "(+92) 3067157546",
    location: "Lahore, Pakistan",
    github: "https://github.com/AtifZafar596",
    linkedin: "https://www.linkedin.com/in/atif-zafar-3644a0271",
    previousPortfolio: "https://atif-dev-911.vercel.app/",
    resumePath: "/resume.pdf",
    resumeFilename: "Atif-Zafar-Full-Stack-Software-Engineer-Resume.pdf",
    year: "2026",
  },

  navigation: [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
  ],

  deckCards: [
    {
      id: "deck-1",
      title: "VibeShare",
      image: "/images/project-vibeshare.jpg",
      alt: "VibeShare cross-platform social music mobile application",
      href: "#projects",
    },
    {
      id: "deck-2",
      title: "Aazz Family",
      image: "/images/project-aazz.jpg",
      alt: "Aazz Family bespoke custom apparel storefront interface",
      href: "#projects",
    },
    {
      id: "deck-3",
      title: "Chitral Organic Mission",
      image: "/images/project-com.jpg",
      alt: "Chitral Organic Mission web interface",
      href: "#projects",
    },
    {
      id: "deck-4",
      title: "Rosimosi Core",
      image: "/images/project-rosimosi.jpg",
      alt: "Rosimosi subscription and MRR analytics interface",
      href: "#projects",
    },
    {
      id: "deck-5",
      title: "Kordis Suite",
      image: "/images/project-kordis.jpg",
      alt: "Kordis dark-mode financial spreadsheet and formula grid",
      href: "#projects",
    },
  ],

  coreTechnologies: [
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "PostgreSQL",
    "React Native",
  ],

  expertise: [
    {
      index: "[01]",
      title: "Frontend",
      tags: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "React Native",
        "Vue.js",
      ],
      summary:
        "Building responsive web and cross-platform mobile interfaces with clean state management, formula-driven financial tools, and accessible UI systems.",
    },
    {
      index: "[02]",
      title: "Backend",
      tags: ["Node.js", "Express.js", "REST APIs", "Flask", "FastAPI"],
      summary:
        "Architecting scalable server pipelines, subscription validation backends, webhook handlers, and authenticated multi-role REST APIs.",
    },
    {
      index: "[03]",
      title: "Database",
      tags: ["PostgreSQL", "Prisma", "SQL", "MongoDB", "Firebase / Firestore"],
      summary:
        "Designing relational and document schemas for multi-tenant SaaS systems, double-entry financial ledgers, and high-volume receipt persistence.",
    },
    {
      index: "[04]",
      title: "Tools & Infrastructure",
      tags: [
        "Git",
        "GitHub",
        "Linux",
        "Docker",
        "Stripe & RevenueCat",
        "Deployment & Server Management",
      ],
      summary:
        "Managing versioned workflows, containerized environments, Linux server administration, and production billing integrations across Apple, Google, and Stripe.",
    },
  ] as ExpertiseCategory[],

  projects: [
    {
      id: "chitral-organic-mission",
      index: "01",
      year: "2026",
      name: "Chitral Organic Mission",
      category: "Bilingual Organic Marketplace & Community Platform",
      tagline: "Organic agriculture marketplace connecting local Chitral farmers with buyers.",
      summary:
        "Chitral Organic Mission (COM) is a full-stack e-commerce and farmer verification platform connecting 77+ chemical-free growers across Upper and Lower Chitral directly with buyers.",
      image: "/images/project-com.jpg",
      imageAlt:
        "Chitral Organic Mission web application interface on a stone pedestal",
      stack: [
        "Next.js",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Tailwind CSS",
        "PM2",
      ],
      problem:
        "Local organic farmers across Upper and Lower Chitral lacked a dedicated digital marketplace to verify chemical-free produce, book orders, and sell directly to customers.",
      solution:
        "Built a bilingual (English & Urdu) Next.js + Node.js/Express e-commerce platform backed by MongoDB and PM2 process management—combining produce ordering, PGS farmer verification, and community voting.",
      architectureHighlights: [
        "Farmer onboarding, PGS verification workflows, and produce booking pipelines for local growers.",
        "Bilingual English & Urdu UI experience tailored for both rural farmers and urban buyers.",
        "Express.js + MongoDB backend with order management, stories, and knowledge center modules.",
        "Production Linux deployment managed reliably with PM2 process supervision.",
      ],
      githubUrl: "https://github.com/AtifZafar596/ChitralOrganicMission",
      liveUrl: "https://www.chitralorganicmission.org/",
    },
    {
      id: "aazz-family",
      index: "02",
      year: "2025",
      name: "Aazz Family",
      category: "Luxury Custom Apparel E-Commerce",
      tagline: "Bespoke custom apparel storefront for personal & company monograms.",
      summary:
        "A luxury custom-apparel platform enabling individuals and founders to turn personal marks or company logos into made-to-order hoodies, shirts, scarves, and footwear.",
      image: "/images/project-aazz.jpg",
      imageAlt:
        "Aazz Family bespoke custom apparel storefront displayed on a smartphone over dark slate",
      stack: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Tailwind CSS",
        "REST APIs",
      ],
      problem:
        "Customers seeking private, custom-branded luxury garments needed an intuitive digital studio to explore collections, submit custom monogram orders, and book private consultations.",
      solution:
        "Engineered a refined editorial e-commerce experience with responsive product showcases, custom order flows, private consultation scheduling, and worldwide delivery support.",
      architectureHighlights: [
        "Editorial luxury storefront highlighting bespoke hoodies, shirts, scarves, and custom footwear.",
        "Custom collection inquiry and private consultation booking flows built for high-touch personalization.",
        "Responsive Next.js + Tailwind CSS architecture tuned for crisp typography and fast mobile browsing.",
      ],
      githubUrl: "https://github.com/AtifZafar596",
      liveUrl: "https://aazzfamily.com/",
    },
    {
      id: "rosimosi",
      index: "03",
      year: "2024",
      name: "Rosimosi Subscription Core",
      category: "High-Scale Mobile Backend · 20+ Apps",
      tagline: "Unified subscription & receipt validation backend across 1M+ download apps.",
      summary:
        "Engineered the Node.js subscription backend powering 20+ mobile apps across Apple App Store, Google Play, Amazon, and Stripe—later migrating validation to RevenueCat.",
      image: "/images/project-rosimosi.jpg",
      imageAlt:
        "Rosimosi subscription and MRR analytics interface displayed on a matte black smartphone",
      stack: [
        "Node.js",
        "EJS",
        "Stripe",
        "RevenueCat",
        "Apple Pay",
        "Google Play Billing",
      ],
      problem:
        "Managing in-app subscriptions across 20+ consumer mobile applications (each exceeding 1M downloads) caused brittle cron-based receipt polling across Apple, Google, Amazon, and Stripe.",
      solution:
        "Built unified Node.js billing endpoints persisting verified purchase receipts, then architected a clean migration to RevenueCat webhooks to streamline validation and eliminate cron overhead.",
      architectureHighlights: [
        "Supported subscription billing across Apple App Store, Google Play, Amazon Appstore, and Stripe.",
        "Persisted normalized transaction and receipt states for reliable entitlement verification at 1M+ app download scale.",
        "Migrated legacy cron-job receipt polling to event-driven RevenueCat validation pipelines.",
      ],
      githubUrl: "https://github.com/AtifZafar596",
    },
    {
      id: "kordis",
      index: "04",
      year: "2024",
      name: "Kordis Financial Suite",
      category: "Enterprise Web App · Financial Grid",
      tagline: "Interactive financial spreadsheet module & internal operations platform.",
      summary:
        "Built core frontend modules over a year for Kordis, highlighted by an Excel-grade financial spreadsheet module supporting live formulas, cell styling, and import/export.",
      image: "/images/project-kordis.jpg",
      imageAlt:
        "Kordis dark-mode financial spreadsheet and formula grid on a workstation laptop",
      stack: ["React", "JavaScript", "Laravel", "REST APIs", "Financial UI"],
      problem:
        "Internal finance teams needed spreadsheet-level formula calculation, formatting, and file portability directly inside their web platform without switching to desktop tools.",
      solution:
        "Developed a custom React spreadsheet module tailored for financial workflows—supporting formula evaluation, dynamic styling rules, and structured data import/export backed by Laravel APIs.",
      architectureHighlights: [
        "Engineered an interactive Excel-like financial grid with formula parsing and cell styling.",
        "Implemented structured spreadsheet import and export workflows integrated with backend records.",
        "Delivered responsive, modular React architecture across multiple internal platform modules.",
      ],
      githubUrl: "https://github.com/AtifZafar596",
    },
    {
      id: "vibeshare",
      index: "05",
      year: "2024",
      name: "VibeShare",
      category: "Cross-Platform Mobile · iOS & Android",
      tagline: "Social music discovery app with multi-platform sync & AI filtering.",
      summary:
        "Completed end-to-end Android & iOS social music app integrating Spotify, Apple Music, and Amazon Music with AI-driven filtering and direct playlist saving.",
      image: "/images/project-vibeshare.jpg",
      imageAlt:
        "VibeShare cross-platform social music mobile application floating above a concrete plinth",
      stack: [
        "React Native",
        "Node.js",
        "Spotify API",
        "Apple Music",
        "AI Commands",
      ],
      problem:
        "Music listeners split across Spotify, Apple Music, and Amazon Music lacked a unified social feed to share playlists, see live friend activity, and save tracks cross-platform.",
      solution:
        "Delivered the complete cross-platform React Native mobile app and Node.js backend within 3 months—integrating major streaming APIs alongside AI-driven personalized playlist filtering.",
      architectureHighlights: [
        "Cross-platform iOS & Android client built solo in React Native with fluid social feed interactions.",
        "Integrated Spotify, Apple Music, and Amazon Music with direct one-tap playlist saving.",
        "Implemented AI-driven command filtering for personalized music discovery.",
      ],
      githubUrl: "https://github.com/AtifZafar596",
    },
    {
      id: "rialto",
      index: "06",
      year: "2024",
      name: "Rialto Vendor Analytics",
      category: "Full-Stack Next.js · Data Ingestion",
      tagline: "Vendor CSV ingestion, validation & chart analytics platform.",
      summary:
        "Full-stack Next.js platform enabling multi-vendor CSV ingestion via OneSchema, automated database refinement, NextAuth authentication, and live analytics charts.",
      image: "/images/project-rialto.jpg",
      imageAlt:
        "Rialto vendor CSV analytics and performance dashboard on a minimalist studio monitor",
      stack: [
        "Next.js",
        "NextAuth",
        "OneSchema",
        "Firebase",
        "Firestore",
        "API Routes",
      ],
      problem:
        "Operations teams handling diverse vendor spreadsheets faced inconsistent CSV formats, manual validation errors, and delayed reporting.",
      solution:
        "Built both Next.js frontend and API routes integrating OneSchema for structured CSV validation, NextAuth for vendor authentication, and Firebase/Firestore for real-time storage and charting.",
      architectureHighlights: [
        "Automated CSV schema validation and data normalization pipeline powered by OneSchema.",
        "Role-scoped vendor authentication implemented cleanly with NextAuth.",
        "Interactive data visualization turning uploaded vendor records into actionable charts.",
      ],
      githubUrl: "https://github.com/AtifZafar596",
    },
  ] as ProjectItem[],

  experience: [
    {
      id: "tags-solutions",
      role: "Software Engineer",
      company: "Tags Solutions",
      period: "03/2024 – Present",
      location: "Lahore, Pakistan",
      badge: "Rising Star of the Quarter",
      responsibilities: [
        "Worked as an Associate Software Engineer and Full-Stack Developer (MERN Stack) across multiple production client and internal projects.",
        "Engineered frontend interfaces using React.js, React Native, Next.js, and Vue.js alongside backend APIs in Node.js with exposure to Flask and FastAPI.",
      ],
      contributions: [
        "Honored with the 'Rising Star of the Quarter' award for engineering dedication, reliability, and consistent team delivery.",
        "Delivered full-stack web and mobile features across multi-framework production codebases.",
      ],
    },
    {
      id: "vtech-valencia",
      role: "Junior Developer",
      company: "VTech Valencia",
      period: "06/2023 – 02/2024",
      location: "Valencia, Lahore",
      responsibilities: [
        "Designed and built complete React Native mobile applications from UI screens through client-side business logic.",
        "Implemented REST API integrations, state flows, and user authentication systems.",
      ],
      contributions: [
        "Shipped end-to-end mobile application modules covering authentication and live backend data synchronization.",
      ],
    },
    {
      id: "cabify-panel",
      role: "Intern (Remote)",
      company: "Cabify Panel Team",
      period: "2 Months",
      location: "Remote",
      responsibilities: [
        "Contributed to the development of React Native UI design components and core application screens.",
        "Collaborated closely with engineers to refine code quality, suggest UI improvements, and integrate product features.",
      ],
      contributions: [
        "Implemented reusable UI components and production screens while refining overall application usability.",
      ],
    },
  ] as ExperienceItem[],

  education: {
    degree: "Bachelor of Science in Computer Science (BSCS)",
    institution: "COMSATS University Islamabad, Lahore Campus",
    period: "02/2019 – 02/2023",
    location: "Lahore, Pakistan",
    gpaNote: "Web Technologies (MERN Stack): 88/100 · 3.7 GPA",
    coursework: [
      "Web Technologies (MERN Stack)",
      "Mobile Application Development",
      "Data Structures & Algorithms (DSA)",
      "Programming Fundamentals (C/C++)",
    ],
  } as EducationItem,

  philosophy: {
    headingLine1: "ENGINEERING",
    headingLine2: "PRINCIPLES",
    items: [
      {
        number: "01",
        label: "Real-World Problems",
        detail:
          "From 1M+ download subscription backends to cooperative financial ledgers, every system starts with the real workflow.",
      },
      {
        number: "02",
        label: "Maintainable Code",
        detail:
          "Explicit TypeScript types, clean module boundaries, and readable logic outlast clever shortcuts.",
      },
      {
        number: "03",
        label: "Complete Lifecycle",
        detail:
          "Full ownership from PostgreSQL schema design and Node.js APIs to React/Next.js UI and Docker/Linux delivery.",
      },
      {
        number: "04",
        label: "Scale & Reliability",
        detail:
          "Transactional data safety, event-driven billing pipelines, and fast interfaces built for steady production load.",
      },
    ] as PhilosophyItem[],
  },

  aboutFaq: {
    intro:
      "I’m Atif Zafar, a Full-Stack Software Engineer and COMSATS BSCS graduate based in Lahore. Across agency engineering at Tags Solutions and end-to-end freelance delivery—including 20+ high-scale mobile subscription backends, custom financial spreadsheets, and multi-tenant SaaS platforms—I build complete software from database schema to polished interface.",
    items: [
      {
        question: "How do you approach building a full-stack product from scratch?",
        answer:
          "I start by modeling core domain entities and transactional boundaries in PostgreSQL + Prisma or MongoDB, define clean REST API contracts in Node.js/Express or Next.js, and build a crisp, responsive React or React Native interface on top.",
      },
      {
        question: "What scale and production systems have you worked on?",
        answer:
          "I architected Node.js and RevenueCat subscription validation backends powering 20+ mobile apps with over 1M downloads each (Rosimosi), built custom Excel-grade financial grid modules (Kordis), and delivered multi-tenant SaaS and cooperative ledger architectures.",
      },
      {
        question: "What is your deployment and infrastructure workflow?",
        answer:
          "I work comfortably across Git/GitHub, Linux servers, Docker containerization, Stripe & RevenueCat billing pipelines, and production hosting environments like Vercel and self-managed VPS setups.",
      },
      {
        question: "Are you available for full-time roles or product collaborations?",
        answer:
          "Yes—I am open to Full-Stack Software Engineer roles and select product engineering engagements globally (remote or Lahore-based). Reach out via atifzafar596@gmail.com or download my resume below.",
      },
    ] as FaqItem[],
  },
} as const;
