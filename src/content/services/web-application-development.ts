import type { ServicePageContent } from "./types";

export const webApplicationDevelopment: ServicePageContent = {
  slug: "web-application-development",
  title: "Web Application Development",
  seoTitle: "Web Application Development",
  metaDescription:
    "Web application development for business platforms, portals, and dashboards—clear architecture, maintainable code, and interfaces built around real tasks.",
  eyebrow: "Services",
  h1: "Web application development for business platforms and tools",
  intro:
    "Browser-based products and internal tools that go beyond a marketing website—platforms, portals, and operational applications with clear structure, maintainable code, and interfaces shaped around real work.",
  problems: {
    heading: "When a brochure site or fragile prototype is not enough",
    items: [
      "A marketing website cannot support logins, roles, workflows, or ongoing product work.",
      "Early prototypes become hard to extend once real users and data arrive.",
      "Architecture choices are unclear, so every new feature feels risky.",
      "Task-heavy screens are designed like landing pages instead of tools people use every day.",
    ],
  },
  capabilities: {
    heading: "Types of web applications we build",
    items: [
      "Customer or partner portals with accounts and clear access",
      "Internal operational apps that replace spreadsheet-driven processes",
      "Dashboards and reporting views tied to real business data",
      "Business platforms that combine workflows, records, and team collaboration",
    ],
  },
  deliverables: {
    heading: "What a focused web app engagement can include",
    items: [
      "A shared understanding of users, tasks, and must-have flows",
      "Foundations such as authentication, roles, and a sensible data model",
      "Interfaces organised around the jobs people need to complete",
      "A maintainable structure so the product can grow after the first release",
    ],
  },
  sections: [
    {
      id: "web-app-vs-website",
      heading: "Web applications vs brochure websites",
      intro:
        "A website primarily informs and converts visitors. A web application helps people sign in, complete tasks, manage records, and return to work over time.",
      blocks: [
        {
          type: "paragraph",
          text: "If your product needs accounts, permissions, ongoing data, or multi-step workflows in the browser, you are usually in web application territory—even when marketing pages sit alongside it.",
        },
        {
          type: "list",
          items: [
            "Websites: content, brand, and enquiry paths",
            "Web apps: authenticated work, operational state, and product iteration",
            "Many products need both—but they should not be planned as the same kind of build",
          ],
        },
      ],
    },
    {
      id: "foundations",
      heading: "Product foundations",
      blocks: [
        {
          type: "paragraph",
          text: "Solid web applications start with foundations that match how people will actually use the product—not with a pile of disconnected screens.",
        },
        {
          type: "list",
          items: [
            "Authentication and session handling appropriate to the product",
            "Roles and permissions that reflect real team responsibilities",
            "Data models shaped around the records and relationships that matter",
            "APIs and integrations planned when systems need to exchange information",
          ],
        },
      ],
    },
    {
      id: "task-ux",
      heading: "UX for task-heavy interfaces",
      blocks: [
        {
          type: "paragraph",
          text: "Operational interfaces succeed when they reduce friction for recurring tasks. We prioritise clarity of flow, sensible defaults, and layouts that stay understandable as features grow—without turning every screen into a marketing layout.",
        },
      ],
    },
    {
      id: "delivery",
      heading: "Delivery and collaboration",
      blocks: [
        {
          type: "paragraph",
          text: "We work remotely with clients in India and internationally. Discovery, demos, and progress updates stay in plain language so you can review working software and adjust priorities as you learn.",
        },
        {
          type: "list",
          items: [
            "Agree the first useful slice before expanding scope",
            "Review progress through regular demos",
            "Keep architecture decisions understandable for the people who will maintain the product",
          ],
        },
      ],
    },
  ],
  engagementNotes: {
    heading: "How delivery is structured",
    paragraphs: [
      "ELtechies has a core founding team and a tested network of specialist developers engaged according to project requirements. The founding team coordinates delivery and brings in suitable specialists when a web application needs them.",
      "We do not operate as a large permanent in-house bench. Team composition follows the size and shape of your web product work.",
    ],
  },
  technologies: {
    heading: "Technology choices",
    intro:
      "We select the web stack during discovery based on your product needs, constraints, and how the application will be maintained. Specific frameworks and platforms are confirmed per project before they become part of your build plan.",
    items: [],
  },
  faqHeading: {
    title: "Questions teams ask about web applications",
    description:
      "Direct answers about websites vs web apps, extending an MVP, PWAs, and remote collaboration.",
  },
  faqs: [
    {
      question: "How is a web application different from a website?",
      answer:
        "A website is mainly for content and conversion. A web application supports ongoing work in the browser—accounts, roles, workflows, and data that change as people use the product.",
    },
    {
      question: "Can you rebuild or extend an early MVP?",
      answer:
        "Yes. Depending on the codebase and goals, we can help harden, extend, or reshape an early web MVP after reviewing what already exists and what you need next.",
    },
    {
      question: "Do you build progressive web apps (PWAs)?",
      answer:
        "PWA patterns can be discussed when they fit the product. Whether a PWA is the right approach depends on your users, offline needs, and distribution goals—we confirm suitability during discovery rather than assuming every web app should be a PWA.",
    },
    {
      question: "Do you work with clients outside India?",
      answer:
        "Yes. We work remotely with clients in India and internationally, with meetings and updates arranged to support collaboration across time zones.",
    },
  ],
  relatedSlugs: [
    "custom-software-development",
    "saas-development",
    "mvp-development",
    "mobile-app-development",
  ],
  cta: {
    title: "Discuss your web application",
    description:
      "Tell us about the users, tasks, and systems behind your next browser-based product. We’ll help you clarify scope for a focused first release.",
    buttonLabel: "Discuss your web application",
    buttonHref: "/#contact",
  },
};
