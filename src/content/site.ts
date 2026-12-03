export const siteConfig = {
  name: "ELtechies",
  legalName: "ELtechies",
  tagline: "Two minds. One vision. Infinite possibilities.",
  domain: "eltechies.com",
  url: "https://eltechies.com",
  emails: {
    sales: "sales@eltechies.com",
    career: "careers@eltechies.com",
  },
  phones: [
    {
      label: "Enquiry",
      display: "+91 82003 70741",
      tel: "+918200370741",
      whatsapp: "918200370741",
    },
    {
      label: "Enquiry",
      display: "+91 81602 37836",
      tel: "+918160237836",
      whatsapp: "918160237836",
    },
  ],
  location: {
    streetAddress:
      "D/301, Titanium City Center - Corporate Offices, 100 Feet Anand Nagar Road, Jodhpur Village",
    city: "Ahmedabad",
    region: "Gujarat",
    postalCode: "380015",
    country: "IN",
    display:
      "D/301, Titanium City Center - Corporate Offices, 100 Feet Anand Nagar Road, Jodhpur Village, Ahmedabad, Gujarat 380015, India",
  },
  description:
    "ELtechies builds custom software, web applications, mobile apps, SaaS products, and MVPs for startups and growing businesses. Talk to our team about your next build.",
  shortDescription:
    "Custom software, web apps, mobile products, SaaS, and MVPs for startups and growing businesses.",
  seoTitle: "ELtechies | Custom Software, Web & Mobile App Development",
  assets: {
    logo: "/images/logo-mark.webp",
    logoLight: "/images/logo-mark-light.webp",
    heroBanner: "/images/hero-banner.webp",
    heroBannerLight: "/images/hero-banner-light.webp",
    ogImage: "/images/og-default.jpg",
  },
  nav: [
    { label: "Home", href: "/#home" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/#about" },
    { label: "Careers", href: "/careers" },
    { label: "Contact", href: "/#contact" },
  ],
  hero: {
    eyebrow: "Custom Software · Web · Mobile · SaaS · MVP",
    headline:
      "Custom software, web apps, and mobile products built for real business workflows.",
    support:
      "We help startups and growing companies design, build, and launch custom software, web applications, mobile apps, SaaS products, and MVPs—with clear communication and dependable delivery.",
    primaryCta: { label: "Discuss your project", href: "/#contact" },
    secondaryCta: { label: "View Portfolio", href: "/portfolio" },
  },
  services: [
    {
      id: "custom-software",
      title: "Custom Software Development",
      description:
        "Purpose-built systems for your operations—internal tools, portals, and workflows that match how your team actually works.",
      icon: "code" as const,
      // Detail page shipped in Phase 3C Stages 1–2
      href: "/services/custom-software-development",
      ctaLabel: "View this service →",
    },
    {
      id: "web-application",
      title: "Web Application Development",
      description:
        "Web platforms and business applications with clear architecture, maintainable code, and interfaces built around real tasks.",
      icon: "globe" as const,
      href: "/services/web-application-development",
      ctaLabel: "View this service →",
    },
    {
      id: "mobile-app",
      title: "Mobile App Development",
      description:
        "iOS and Android apps focused on performance and usable flows—from customer-facing products to role-based team tools.",
      icon: "smartphone" as const,
      href: "/services/mobile-app-development",
      ctaLabel: "View this service →",
    },
    {
      id: "saas",
      title: "SaaS Development",
      description:
        "Multi-user product foundations—accounts, core workflows, and admin tooling—shaped for software you can iterate on after launch.",
      icon: "layers" as const,
      href: "/services/saas-development",
      ctaLabel: "View this service →",
    },
    {
      id: "ai",
      title: "AI Development",
      description:
        "Practical AI features where they reduce manual work or improve decisions—integrated into products only when the value is clear.",
      icon: "cpu" as const,
      href: "/services/ai-development",
      ctaLabel: "View this service →",
    },
    {
      id: "cloud-devops",
      title: "Cloud & DevOps",
      description:
        "Environments, deployments, and release tooling that keep shipping predictable as your product grows.",
      icon: "cloud" as const,
      // No dedicated detail page in this release — keep Contact CTA
    },
    {
      id: "mvp",
      title: "MVP Development",
      description:
        "Focused first versions that test your idea with real users—scoped tightly so you can learn, refine, and expand with confidence.",
      icon: "rocket" as const,
      href: "/services/mvp-development",
      ctaLabel: "View this service →",
    },
  ],
  work: {
    eyebrow: "Portfolio",
    title: "Live products we've designed and shipped.",
    description:
      "A short preview of real apps and websites in market—open any project for the live site or store listing, or browse the full portfolio.",
    homeCta: { label: "View full portfolio", href: "/portfolio" },
    pageTitle: "Products we've designed and shipped.",
    pageSupport:
      "Browse live apps and websites we've built—open any project for the website or store listing.",
    projects: [
      {
        id: "racquet-heroes",
        title: "Racquet Heroes",
        category: "Mobile App · Website",
        summary:
          "An all-in-one scoring and tournament platform for badminton, tennis, pickleball, padel, table tennis, and squash—live score sharing, custom draws, scheduling, and match analytics.",
        image: "/images/portfolio/racquet-heroes-phones.jpg",
        imageAlt:
          "Racquet Heroes app screens for live scoring, tournaments, custom draws, and match analytics",
        wide: true,
        links: [
          { label: "Website", href: "https://racquetheroes.com/" },
          {
            label: "Google Play",
            href: "https://play.google.com/store/apps/details?id=com.racquetheroes.racquetheroes",
          },
          {
            label: "App Store",
            href: "https://apps.apple.com/us/app/racquet-heroes-score-share/id6473603119",
          },
        ],
      },
      {
        id: "intrsting",
        title: "Intrsting",
        category: "Mobile App · Website",
        summary:
          "A social connection platform built for intentional meetups—replacing endless swipes with real conversations, scheduling, and purpose-led matching.",
        image: "/images/portfolio/intrsting-web.jpg",
        imageAlt:
          "Intrsting website hero with yellow brand backdrop and connection messaging",
        links: [
          { label: "Website", href: "https://intrsting.com/" },
          {
            label: "Google Play",
            href: "https://play.google.com/store/apps/details?id=com.app.intrsting",
          },
        ],
      },
      {
        id: "soothify",
        title: "Soothify",
        category: "Mobile App · Website",
        summary:
          "Daily affirmations, manifestation journeys, and guided audio tracks that help people rewire limiting beliefs and build calmer, more intentional routines.",
        image: "/images/portfolio/soothify-web.jpg",
        imageAlt:
          "Soothify marketing site with app mockups and download calls to action",
        links: [
          { label: "Website", href: "https://soothify.app/" },
          {
            label: "Google Play",
            href: "https://play.google.com/store/apps/details?id=com.soothify.app",
          },
        ],
      },
      {
        id: "inspire-idp",
        title: "Inspire IDP",
        category: "Mobile App",
        summary:
          "An individual development companion for athletes and coaches—SMART goals, progress tracking, role-based workflows, and focused skill improvement.",
        image: "/images/portfolio/inspireidp-phones.jpg",
        imageAlt:
          "Inspire IDP app screens showing goals, progress charts, and athlete-coach roles",
        wide: true,
        links: [
          {
            label: "Google Play",
            href: "https://play.google.com/store/apps/details?id=com.inspireidp.app",
          },
        ],
      },
    ],
  },
  about: {
    eyebrow: "About ELtechies",
    title: "A software development company for product and business teams.",
    paragraphs: [
      "ELtechies designs and builds custom software, web applications, mobile apps, SaaS products, and MVPs. We work with startups and growing companies that need clear requirements, careful engineering, and straightforward communication.",
      "Based in Ahmedabad, Gujarat, we help teams turn product ideas into dependable digital systems—preferring solutions that stay understandable and maintainable after launch.",
    ],
    mission:
      "To turn ambitious ideas into dependable software through craft, clarity, and long-term thinking.",
  },
  approach: {
    eyebrow: "Why work with us",
    title: "How we approach every engagement.",
    items: [
      {
        title: "Workflows before code",
        description:
          "We start by understanding how your team works—goals, constraints, and day-to-day tasks—so the product fits the business, not the other way around.",
      },
      {
        title: "Clear milestones",
        description:
          "Scope, priorities, and next steps are agreed in plain language, with regular demos so you always know what is shipping and why.",
      },
      {
        title: "Maintainable architecture",
        description:
          "We favor readable structure and sensible defaults so the software remains workable as features grow and teams change.",
      },
      {
        title: "Practical AI when it helps",
        description:
          "We add AI features only where they reduce manual work or improve decisions—not as decoration for the roadmap.",
      },
    ],
  },
  process: {
    eyebrow: "Process",
    title: "A simple path from idea to release.",
    description: "Four clear stages—so you always know where we are and what’s next.",
    steps: [
      {
        number: "01",
        title: "Understand",
        description:
          "We learn your goals, constraints, and users before writing a line of code.",
        icon: "search" as const,
      },
      {
        number: "02",
        title: "Plan",
        description:
          "Scope, milestones, and technical direction are agreed in plain language.",
        icon: "map" as const,
      },
      {
        number: "03",
        title: "Build",
        description:
          "We ship in focused iterations with regular demos and feedback loops.",
        icon: "code" as const,
      },
      {
        number: "04",
        title: "Launch & support",
        description:
          "We help you release confidently and stay available for what comes after.",
        icon: "rocket" as const,
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Common questions before you get in touch.",
    description:
      "Short answers to help you decide whether to start a project conversation.",
    items: [
      {
        question: "What types of software projects does ELtechies develop?",
        answer:
          "We develop custom software, web applications, mobile apps, SaaS products, MVPs, and related cloud or DevOps work that supports those products.",
      },
      {
        question: "Do you develop SaaS products and MVPs?",
        answer:
          "Yes. SaaS development and MVP development are core services—whether you need a focused first release or a multi-user product foundation you can iterate on.",
      },
      {
        question: "How does a software development engagement begin?",
        answer:
          "Share a short note about your goals, required functionality, timeline, and constraints. We review the enquiry and reply with practical next steps for discussion.",
      },
      {
        question: "Can businesses outside India discuss projects with ELtechies?",
        answer:
          "Yes. You can contact us from outside India to discuss a software project. We communicate in English and coordinate by email, phone, or WhatsApp.",
      },
      {
        question: "What information should I share before discussing a project?",
        answer:
          "The more context you can share, the better: project goals, key features, users or roles involved, timeline expectations, and any technical or business constraints you already know.",
      },
    ],
  },
  cta: {
    title: "Ready to discuss your software project?",
    description:
      "Tell us what you want to build. We’ll reply with clear next steps for a project conversation.",
    button: { label: "Discuss your project", href: "/#contact" },
  },
  contact: {
    eyebrow: "Contact",
    title: "Tell us what you’re building.",
    description:
      "Share your project goals, required functionality, timeline expectations, and any constraints we should know. Our sales team will reply as soon as we can.",
    email: "sales@eltechies.com",
  },
  careers: {
    eyebrow: "Careers",
    title: "Build with us.",
    description:
      "We’re a lean IT startup. Right now we’re hiring hungry closers who want flexibility and uncapped earning potential.",
    email: "careers@eltechies.com",
    pageTitle: "Careers at ELtechies",
    pageSupport:
      "Browse open roles and apply with your resume. We’re transparent about how each role works—including pay model and expectations.",
    roleOptions: [
      {
        value: "BDE (Freelance) — Commission-based",
        label: "BDE (Freelance) — Commission-based",
      },
      {
        value: "Other / General application",
        label: "Other / General application",
      },
    ],
    openings: [
      {
        id: "bde-freelance",
        title: "Business Development Executive (BDE)",
        type: "Freelance",
        compensation: "Commission-based (no fixed / upfront salary)",
        location: "Remote-friendly · Ahmedabad, Gujarat",
        commitment: "Flexible hours",
        summary:
          "Help ELtechies win web, mobile, and custom software projects. You own outreach, discovery conversations, and closing—while we deliver the work.",
        description: [
          "ELtechies is looking for a freelance Business Development Executive to bring in qualified leads and close software projects. This is not a salaried role.",
          "You work on a commission-based model with flexible hours—ideal if you’re self-driven, comfortable with sales conversations, and want earnings tied to results rather than a fixed monthly paycheck.",
          "There is no upfront / fixed salary. Compensation is performance-linked commission on closed business, agreed clearly before you start.",
        ],
        responsibilities: [
          "Identify and reach out to startups and businesses that need web, app, or custom software work",
          "Run discovery calls, understand requirements, and qualify opportunities",
          "Coordinate with the ELtechies team on proposals and next steps",
          "Follow up professionally and help close deals",
        ],
        idealFor: [
          "People with sales / BDE / client-facing experience (fresher hustlers welcome if you’re coachable)",
          "Strong communication in English / Hindi / Gujarati",
          "Comfortable working freelance with flexible timing",
          "Motivated by commission and ownership, not a fixed salary",
        ],
        applyRoleValue: "BDE (Freelance) — Commission-based",
      },
    ],
  },
  footer: {
    blurb:
      "ELtechies builds custom software, web apps, mobile products, SaaS, and MVPs with clarity and care.",
  },
} as const;

export type SiteConfig = typeof siteConfig;
export type ServiceIcon = (typeof siteConfig.services)[number]["icon"];
export type InquiryType = "sales" | "career";
