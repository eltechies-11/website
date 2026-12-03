import type { ServicesHubContent } from "./types";

/**
 * Services overview (/services) content — Phase 3B §4.0 + Phase 3C Stage 3.
 * Detail links are resolved at render time from the live service registry so
 * unpublished first-release pages never become 404s from the hub.
 */
export const servicesHub: ServicesHubContent = {
  seoTitle: "Software Development Services",
  metaDescription:
    "Explore ELtechies software development services—custom software, web and mobile apps, SaaS, MVPs, dedicated teams, and AI—then discuss your project with our team.",
  eyebrow: "Services",
  h1: "Software development services for startups and growing businesses",
  intro:
    "ELtechies helps founders, product owners, and business teams design and build custom software, web applications, mobile apps, SaaS products, MVPs, and related capabilities. We work remotely with clients in India and internationally. Delivery is coordinated by our founding team, with suitable developers and specialists engaged according to project requirements—not a large permanent in-house bench.",
  services: {
    eyebrow: "Capabilities",
    title: "What we help you build",
    description:
      "Browse the services we focus on for product and business teams. Open a published service page for deeper detail, or contact us if you are still deciding which path fits.",
    cards: [
      {
        slug: "custom-software-development",
        title: "Custom Software Development",
        description:
          "Purpose-built systems for your operations—internal tools, portals, and workflows shaped around how your team actually works.",
      },
      {
        slug: "web-application-development",
        title: "Web Application Development",
        description:
          "Web platforms, portals, and business applications with clear architecture, maintainable code, and interfaces built around real tasks.",
      },
      {
        slug: "mobile-app-development",
        title: "Mobile App Development",
        description:
          "iOS and Android apps focused on performance and usable flows—from customer-facing products to role-based team tools.",
      },
      {
        slug: "saas-development",
        title: "SaaS Development",
        description:
          "Multi-user product foundations—accounts, permissions, core workflows, and admin tooling shaped for software you can iterate on after launch.",
      },
      {
        slug: "mvp-development",
        title: "MVP Development",
        description:
          "Focused first versions that test your idea with real users—scoped tightly so you can learn, refine, and expand with confidence.",
      },
      {
        slug: "dedicated-development-team",
        title: "Dedicated Development Teams",
        description:
          "Ongoing product support structured around your roadmap, with the founding team coordinating suitable developers and specialists as requirements evolve.",
      },
      {
        slug: "ai-development",
        title: "AI Development",
        description:
          "Practical AI features where they reduce manual work or improve decisions—integrated into products only when the value is clear.",
      },
    ],
  },
  additionalCapabilities: {
    eyebrow: "Also available",
    title: "Additional capabilities",
    description:
      "These offerings are part of how we support product teams. Dedicated SEO landing pages for them are not part of this first release.",
    items: [
      {
        title: "Cloud & DevOps",
        description:
          "Environments, deployments, and release tooling scoped to your product. Availability and depth depend on individual project requirements.",
      },
      {
        title: "Desktop Application Development",
        description:
          "Workstation-first applications when a desktop workflow is the right fit—available as a standalone engagement or bundled with a broader build.",
      },
    ],
  },
  remoteWork: {
    eyebrow: "How we work",
    title: "How we work remotely",
    description:
      "We collaborate with Indian and international clients through clear remote processes—so geography does not get in the way of a focused engagement.",
    points: [
      "Requirements and discovery conversations happen remotely, with written alignment on goals and constraints.",
      "Meetings and progress updates are scheduled to support collaboration across time zones.",
      "Delivery stays coordinated by the founding team, bringing in specialists when the work needs them.",
      "You always know the next step—scope, priorities, and demos stay in plain language.",
    ],
  },
  engagement: {
    eyebrow: "Engagement",
    title: "Engagement options",
    description:
      "Most conversations start with a clear problem and constraints. From there we recommend a path that fits how you want to build.",
    options: [
      {
        title: "Project builds",
        description:
          "A defined scope for a custom system, web or mobile product, SaaS foundation, MVP, or related capability—delivered in focused phases with regular demos.",
      },
      {
        title: "Dedicated roadmap support",
        description:
          "Ongoing development support structured around your product roadmap, coordinated by the founding team with suitable specialists as needs change.",
      },
    ],
  },
  proof: {
    eyebrow: "Proof",
    title: "See work we have shipped",
    description:
      "Browse live apps and websites we have designed and launched—useful context before a project conversation.",
    portfolioLabel: "View portfolio",
    portfolioHref: "/portfolio",
  },
  faqHeading: {
    title: "Common questions before you explore a service",
    description:
      "Short answers about remote work, how our team is structured, and how to start if you are unsure which service fits.",
  },
  faqs: [
    {
      question: "Do you work with clients outside India?",
      answer:
        "Yes. You can contact us from outside India to discuss a software project. We communicate in English and coordinate remotely across time zones by email, phone, or WhatsApp.",
    },
    {
      question: "Are all developers permanent employees of ELtechies?",
      answer:
        "No. ELtechies has a core founding team that coordinates delivery and engages suitable developers and specialists according to project requirements—not a large permanent in-house bench of idle developers.",
    },
    {
      question: "Where do I start if I’m unsure which service I need?",
      answer:
        "Share your goals, required functionality, timeline expectations, and constraints. We review the enquiry and recommend a practical path—whether that is a focused project, an MVP, ongoing roadmap support, or another fit.",
    },
  ],
  cta: {
    title: "Discuss your project",
    description:
      "Tell us what you want to build. We’ll reply with clear next steps for a project conversation.",
    buttonLabel: "Discuss your project",
    buttonHref: "/#contact",
  },
};
