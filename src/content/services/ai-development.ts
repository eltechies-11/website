import type { ServicePageContent } from "./types";

export const aiDevelopment: ServicePageContent = {
  slug: "ai-development",
  title: "AI Development",
  seoTitle: "AI Development",
  metaDescription:
    "Practical AI and ML development—Python-based features and integrations where they reduce manual work or improve decisions. Discuss suitability with ELtechies.",
  eyebrow: "Services",
  h1: "Practical AI and ML development for real product needs",
  intro:
    "AI features and machine-learning-assisted workflows where they clearly help—reducing manual work or improving decisions—integrated into products with care. We stay conservative: if AI is not the right fit, we will say so.",
  problems: {
    heading: "Where AI initiatives often go wrong",
    items: [
      "Demo-ware that looks impressive but does not survive real data or real users.",
      "Unclear data readiness—teams ask for AI before the inputs are usable.",
      "Broad “AI transformation” promises that ignore product and operational constraints.",
      "Features that automate judgment without a plan for human review or failure cases.",
    ],
  },
  capabilities: {
    heading: "What we can support",
    items: [
      "Practical AI feature integration into existing or new products",
      "Python-based ML-assisted workflows where the use case is clear",
      "Automation assists that reduce repetitive manual steps",
      "Suitability discussions before committing to a build",
    ],
  },
  deliverables: {
    heading: "What a careful engagement aims for",
    items: [
      "A clear statement of the job AI is supposed to help with",
      "An integration approach that fits your product workflows",
      "Evaluation criteria for whether the feature is actually useful",
      "Honest boundaries about what is in or out of scope for your situation",
    ],
  },
  technologies: {
    heading: "Technology focus",
    intro:
      "Our confirmed public focus for AI/ML work is Python-based development, with specialists engaged as needed. Specific libraries, APIs, or providers are confirmed per project—we do not claim partnerships or advertise unverified capability lists.",
    items: ["Python"],
  },
  sections: [
    {
      id: "where-ai-helps",
      heading: "Where AI helps (and where it doesn’t)",
      blocks: [
        {
          type: "paragraph",
          text: "AI is useful when it improves a concrete workflow—classification, assistance, summarisation of known inputs, or decision support with clear human oversight. It is a poor fit when the problem is unclear, the data is unavailable, or the product mainly needs ordinary software engineering.",
        },
        {
          type: "list",
          items: [
            "Fit: repetitive work, assistive features, or decision support with measurable usefulness",
            "Non-fit: undefined “AI strategy,” missing data, or problems better solved with rules and UX",
            "We recommend ordinary product engineering when that is the honest answer",
          ],
        },
      ],
    },
    {
      id: "python-specialists",
      heading: "Python and specialist delivery",
      blocks: [
        {
          type: "paragraph",
          text: "AI/ML work is delivered with Python at the centre of our confirmed capability set, coordinated by the founding team and supported by specialists when the feature requires them. We do not invent broader lab capabilities on this page.",
        },
      ],
    },
    {
      id: "integration",
      heading: "Integration into existing products",
      blocks: [
        {
          type: "paragraph",
          text: "Most useful AI work lives inside a product: APIs, workflows, permissions, and places where a human can review or override outputs. We plan integration around those realities rather than treating a model demo as the deliverable.",
        },
        {
          type: "list",
          items: [
            "Where the feature sits in the user journey",
            "How outputs are presented and corrected",
            "How the feature fails safely when inputs are poor",
          ],
        },
      ],
    },
    {
      id: "evaluation",
      heading: "Evaluation and responsibility",
      blocks: [
        {
          type: "paragraph",
          text: "We prefer small, evaluable steps—prove usefulness on real examples before expanding. We avoid “autonomous enterprise AI” language and keep responsibility clear: AI assists the product; it does not replace ownership of outcomes.",
        },
      ],
    },
  ],
  engagementNotes: {
    heading: "How delivery is structured",
    paragraphs: [
      "ELtechies has a core founding team and a tested network of specialists engaged according to project requirements. AI features are coordinated the same way as our other product work—scoped carefully, without a large permanent research bench narrative.",
      "Data handling expectations are discussed for your project. High-level privacy and access concerns are part of discovery; detailed compliance claims are not invented here.",
    ],
  },
  faqHeading: {
    title: "Questions teams ask about AI features",
    description:
      "Direct answers about suitability, LLM integrations, data handling, and proofs of concept.",
  },
  faqs: [
    {
      question: "Do you train custom foundation models?",
      answer:
        "Training custom foundation models is not a standard offering we advertise. We focus on practical features and integrations where suitability is clear. If your problem needs a different approach, we will say so during discussion rather than over-promise.",
    },
    {
      question: "Can you integrate with LLM APIs?",
      answer:
        "LLM API integrations can be discussed when they fit the product and constraints. Specific providers and implementation details are confirmed per project—we do not claim exclusive partnerships.",
    },
    {
      question: "How do you handle data privacy at a high level?",
      answer:
        "Data access, retention, and handling expectations are part of discovery for any AI feature. We keep statements practical and project-specific rather than publishing blanket compliance claims.",
    },
    {
      question: "Do you start with a proof of concept?",
      answer:
        "Often yes. A small proof of usefulness on real examples is usually wiser than a large production build when the value of AI is still being tested.",
    },
  ],
  relatedSlugs: [
    "custom-software-development",
    "saas-development",
    "web-application-development",
    "dedicated-development-team",
  ],
  cta: {
    title: "Discuss an AI feature",
    description:
      "Tell us the workflow you want to improve and what data you have. We’ll help you decide whether a practical AI or ML feature is the right next step.",
    buttonLabel: "Discuss an AI feature",
    buttonHref: "/#contact",
  },
};
