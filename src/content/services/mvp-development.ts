import type { ServicePageContent } from "./types";

export const mvpDevelopment: ServicePageContent = {
  slug: "mvp-development",
  title: "MVP Development",
  seoTitle: "MVP Development",
  metaDescription:
    "MVP development from idea validation and feature prioritisation through design, build, testing, launch, and iteration—scoped tightly for real-user learning.",
  eyebrow: "Services",
  h1: "MVP development to test your idea with a focused first release",
  intro:
    "A first version scoped tightly enough to learn from real users—without overbuilding. We help you frame the problem, prioritise features, plan, design, build, test, launch, and decide what to do next.",
  problems: {
    heading: "Why MVP efforts often miss the point",
    items: [
      "Building too much before learning whether the core idea works.",
      "No clear prioritisation—everything feels equally urgent.",
      "Throwaway prototypes that cannot be extended once interest appears.",
      "Launch treated as the finish line instead of the start of learning.",
    ],
  },
  capabilities: {
    heading: "What an MVP engagement can cover",
    items: [
      "Idea validation and problem framing",
      "Feature prioritisation into must / later / out of scope",
      "Product planning with honest constraints and success signals",
      "Design, development, testing, launch, and a plan for iteration",
    ],
  },
  deliverables: {
    heading: "What you can expect",
    items: [
      "A shared definition of what the first release must prove",
      "A deliberately small scope that still serves real users",
      "A foundation you can extend if the idea earns the next investment",
      "Clear next steps after launch based on what you learn",
    ],
  },
  sections: [
    {
      id: "validation",
      heading: "Idea validation and problem framing",
      blocks: [
        {
          type: "paragraph",
          text: "An MVP is useful when it answers a real question. We start by clarifying the problem, the users, and what must be true for the first release to teach you something worth knowing.",
        },
        {
          type: "list",
          items: [
            "Who the first users are and what job they need done",
            "Which assumption the MVP is meant to test",
            "What “enough” looks like for a first release",
          ],
        },
      ],
    },
    {
      id: "prioritisation",
      heading: "Feature prioritisation",
      blocks: [
        {
          type: "paragraph",
          text: "Most ideas contain more features than a first release can support well. We separate must-have capabilities from later enhancements and explicit out-of-scope items so the build stays focused.",
        },
        {
          type: "list",
          items: [
            "Must: required to test the core idea with real users",
            "Later: valuable, but not required for the first learning cycle",
            "Out of scope: deferred so it does not dilute the MVP",
          ],
        },
      ],
    },
    {
      id: "planning",
      heading: "Product planning",
      blocks: [
        {
          type: "paragraph",
          text: "Planning covers success signals, constraints, and a delivery shape you can actually review. We stay honest about timeline pressure—we do not publish fixed “X-week MVP” promises that ignore your context.",
        },
      ],
    },
    {
      id: "design",
      heading: "Design",
      blocks: [
        {
          type: "paragraph",
          text: "Design for an MVP prioritises key flows over polish. We focus on the screens and steps users need to complete the core job, so development starts from clarity rather than decoration.",
        },
      ],
    },
    {
      id: "development",
      heading: "Development",
      blocks: [
        {
          type: "paragraph",
          text: "We aim for a production-minded foundation—not disposable junk—while keeping scope tight. The goal is software you can put in front of users and extend if the idea earns further investment.",
        },
      ],
    },
    {
      id: "testing",
      heading: "Testing",
      blocks: [
        {
          type: "paragraph",
          text: "Before launch, we focus quality effort on the paths that matter for first users: the core flows, obvious failure points, and the experience you are counting on to learn from.",
        },
      ],
    },
    {
      id: "launch",
      heading: "Launch",
      blocks: [
        {
          type: "paragraph",
          text: "Launch may mean a web release, store submission, or a controlled rollout to a first user group—depending on the product. We plan the launch path that matches how you intend to learn.",
        },
      ],
    },
    {
      id: "iteration",
      heading: "Iteration after launch",
      blocks: [
        {
          type: "paragraph",
          text: "An MVP’s value shows up after people use it. We help you interpret what you learned and decide the next slice—whether that is a follow-on project, a move toward a fuller SaaS or mobile product, or ongoing roadmap support.",
        },
      ],
    },
  ],
  engagementNotes: {
    heading: "How delivery is structured",
    paragraphs: [
      "ELtechies has a core founding team and a tested network of specialist developers engaged according to project requirements. The founding team coordinates MVP delivery and involves specialists when the product needs them.",
      "Scope stays deliberate. We do not invent guaranteed delivery windows or pricing bands that have not been agreed for your project.",
    ],
  },
  technologies: {
    heading: "Technology choices",
    intro:
      "Technology is chosen to support learning quickly while leaving room to extend. Specific stacks are confirmed during discovery for your product shape—web, mobile, or both.",
    items: [],
  },
  faqHeading: {
    title: "Questions teams ask before an MVP",
    description:
      "Direct answers about scope, flexibility, web vs mobile first, and what happens after launch.",
  },
  faqs: [
    {
      question: "How small should an MVP be?",
      answer:
        "Small enough to ship and learn, large enough to serve the core job for first users. If a feature does not help test the main assumption, it usually belongs later.",
    },
    {
      question: "Do you work from a fixed scope or a flexible backlog?",
      answer:
        "We start with a clear must-have scope for the first release. Some flexibility is normal as discovery reveals constraints, but the point of an MVP is controlled focus—not an open-ended build.",
    },
    {
      question: "Should we start on web or mobile?",
      answer:
        "It depends on where your users are and what you need to learn first. Many products validate on one channel before expanding; we help you choose based on audience and constraints.",
    },
    {
      question: "What happens after launch?",
      answer:
        "You review real usage and decide the next investment—improve the MVP, expand platforms, move toward a fuller product, or pause. We can support that next phase when you are ready.",
    },
  ],
  relatedSlugs: [
    "saas-development",
    "mobile-app-development",
    "web-application-development",
    "dedicated-development-team",
  ],
  cta: {
    title: "Discuss your MVP",
    description:
      "Share the idea, the users, and what you need to learn first. We’ll help you shape a focused first release without overbuilding.",
    buttonLabel: "Discuss your MVP",
    buttonHref: "/#contact",
  },
};
