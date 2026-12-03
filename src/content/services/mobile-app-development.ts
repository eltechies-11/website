import type { ServicePageContent } from "./types";

export const mobileAppDevelopment: ServicePageContent = {
  slug: "mobile-app-development",
  title: "Mobile App Development",
  seoTitle: "Mobile App Development",
  metaDescription:
    "Mobile app development for iOS and Android—Native Android, Native iOS, Flutter, and React Native—focused on performance and usable flows. Talk to ELtechies.",
  eyebrow: "Services",
  h1: "Mobile app development for iOS and Android",
  intro:
    "Customer-facing and role-based mobile products for iOS and Android—built with a stack that fits your goals, not a one-size-fits-all default. We work across Native Android, Native iOS, Flutter, and React Native.",
  problems: {
    heading: "Common mobile product challenges",
    items: [
      "Choosing native vs cross-platform without a clear decision framework",
      "Building for store release without a plan for testing, listing, and updates",
      "Overbuilding a first version before validating the core mobile experience",
      "Flows that look polished in mockups but feel awkward on a phone in daily use",
    ],
  },
  capabilities: {
    heading: "What mobile engagements can cover",
    items: [
      "Customer-facing iOS and Android products",
      "Role-based team tools used in the field or on the go",
      "Stack recommendation across native and cross-platform options",
      "Design, build, test, and release support shaped to your first launch goals",
    ],
  },
  deliverables: {
    heading: "What you can expect from an engagement",
    items: [
      "Clarity on which approach fits your product, timeline, and constraints",
      "Focused flows for the jobs users need to complete on mobile",
      "A build path that considers store submission and post-launch iteration",
      "Coordination by the founding team with specialists as the work requires",
    ],
  },
  technologies: {
    heading: "Mobile approaches we support",
    intro:
      "These are the mobile approaches we work with. The right choice depends on product goals, timeline, team skills, and platform requirements—confirmed during discovery.",
    items: [
      "Native Android",
      "Native iOS",
      "Flutter",
      "React Native",
    ],
  },
  sections: [
    {
      id: "native-android",
      heading: "Native Android development",
      intro:
        "Native Android is often a strong fit when you need deep platform integration, Android-first behaviour, or long-term investment in the Android ecosystem.",
      blocks: [
        {
          type: "list",
          items: [
            "Best when Android-specific capabilities or performance characteristics matter",
            "Useful when your primary audience or operational workflow is Android-first",
            "Platform considerations and release paths are planned as part of discovery",
          ],
        },
      ],
    },
    {
      id: "native-ios",
      heading: "Native iOS development",
      intro:
        "Native iOS is often the right path when App Store expectations, iOS-first users, or platform-specific capabilities are central to the product.",
      blocks: [
        {
          type: "list",
          items: [
            "Best when iOS-specific behaviour or integrations matter",
            "Supports a clear App Store release path discussed at a practical, high level",
            "Chosen when investing in the iOS platform is part of the product strategy",
          ],
        },
      ],
    },
    {
      id: "flutter",
      heading: "Flutter development",
      intro:
        "Flutter can help teams share a codebase across iOS and Android when a consistent experience and efficient delivery across both stores are priorities.",
      blocks: [
        {
          type: "list",
          items: [
            "Shared UI and logic can reduce duplicated work across platforms",
            "Trade-offs appear when you need highly platform-specific native behaviour",
            "A good candidate when both stores matter early and the product fits a shared approach",
          ],
        },
      ],
    },
    {
      id: "react-native",
      heading: "React Native development",
      intro:
        "React Native can suit teams that want a shared mobile codebase with a JavaScript/TypeScript-oriented development model and the ability to reach both iOS and Android.",
      blocks: [
        {
          type: "list",
          items: [
            "Shared codebase benefits when product surface area is similar on both platforms",
            "Trade-offs appear when native modules or platform-specific UX dominate the roadmap",
            "Chosen based on product fit and team constraints—not as a default for every app",
          ],
        },
      ],
    },
    {
      id: "stack-recommendation",
      heading: "How we recommend a stack",
      blocks: [
        {
          type: "paragraph",
          text: "We do not push one dogma. Stack recommendation starts from product goals, users, timeline pressure, maintenance expectations, and any platform-specific needs—then we recommend Native Android, Native iOS, Flutter, or React Native accordingly.",
        },
      ],
    },
    {
      id: "design-build-release",
      heading: "Design, build, test, and release",
      blocks: [
        {
          type: "paragraph",
          text: "Mobile products need usable flows, a focused build, sensible testing before users see the app, and a clear path to store release when that is part of the plan. We keep those stages practical and scoped to what your first launch actually requires.",
        },
        {
          type: "list",
          items: [
            "Prioritise key mobile flows before polishing secondary screens",
            "Build in focused slices you can review on real devices",
            "Test the paths that matter before launch",
            "Plan store submission and post-launch updates as part of the conversation—not as an afterthought",
          ],
        },
      ],
    },
  ],
  engagementNotes: {
    heading: "How delivery is structured",
    paragraphs: [
      "ELtechies has a core founding team and a tested network of specialist developers engaged according to project requirements. The founding team coordinates delivery and involves suitable mobile specialists when the stack and product need them.",
      "We do not claim a large permanent mobile bench waiting idle. Team composition follows your app’s requirements.",
    ],
  },
  faqHeading: {
    title: "Questions teams ask about mobile apps",
    description:
      "Direct answers about stack choice, store submission, single-platform MVPs, and post-launch work.",
  },
  faqs: [
    {
      question: "How do you choose between native, Flutter, and React Native?",
      answer:
        "We look at product goals, platform needs, timeline, and how the app will be maintained. Native Android or Native iOS can be the better fit for platform-specific depth; Flutter or React Native can help when a shared codebase across iOS and Android is a priority.",
    },
    {
      question: "Do you submit apps to the App Store and Google Play?",
      answer:
        "Yes—store submission can be part of the engagement when launch on those stores is in scope. We discuss listing requirements, release preparation, and responsibilities during planning.",
    },
    {
      question: "Can an MVP start on one platform?",
      answer:
        "Yes. Many products validate on one platform first, then expand. We help you decide whether a single-platform start or a dual-store approach fits your learning goals and constraints.",
    },
    {
      question: "What happens after launch?",
      answer:
        "Post-launch work—fixes, improvements, and further releases—can be planned as follow-on project work or ongoing support, depending on what you need next.",
    },
  ],
  relatedSlugs: [
    "mvp-development",
    "web-application-development",
    "custom-software-development",
    "saas-development",
  ],
  cta: {
    title: "Discuss your mobile app",
    description:
      "Tell us about your users, platforms, and launch goals. We’ll help you choose a sensible approach across Native Android, Native iOS, Flutter, or React Native.",
    buttonLabel: "Discuss your mobile app",
    buttonHref: "/#contact",
  },
};
