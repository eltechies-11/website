import type { ServicePageContent } from "./types";

export const saasDevelopment: ServicePageContent = {
  slug: "saas-development",
  title: "SaaS Development",
  seoTitle: "SaaS Development",
  metaDescription:
    "SaaS development for subscription products—user management, permissions, billing integrations, dashboards, and architecture shaped for iteration after launch.",
  eyebrow: "Services",
  h1: "SaaS development for subscription products that can grow",
  intro:
    "Multi-user product foundations for software you sell as a service—accounts, workspaces or tenants, permissions, core workflows, and admin tooling shaped so you can iterate after launch.",
  problems: {
    heading: "Where early SaaS products often get stuck",
    items: [
      "A single-tenant prototype that cannot support selling to multiple organisations cleanly.",
      "Missing roles and permissions once more than one type of user appears.",
      "Billing and subscriptions treated as an afterthought instead of a product surface.",
      "Admin and customer views blurred together, making operations harder as usage grows.",
    ],
  },
  capabilities: {
    heading: "What “SaaS development” includes here",
    items: [
      "Accounts, invites, and user management",
      "Tenants, workspaces, or organisation boundaries at a practical level",
      "Permissions and role-based access for different user types",
      "Core product workflows, dashboards, and admin tooling",
    ],
  },
  deliverables: {
    heading: "What you can expect from an engagement",
    items: [
      "A clear view of who the product serves and how access should work",
      "Foundations that support multi-user use without overbuilding every edge case on day one",
      "Space to add billing and operational tooling as the product matures",
      "An architecture conversation focused on evolution—not buzzwords",
    ],
  },
  sections: [
    {
      id: "user-management",
      heading: "User management and permissions",
      blocks: [
        {
          type: "paragraph",
          text: "Subscription products usually need more than a single login. We help design accounts, invites, roles, and access control that match how your customers and operators actually work.",
        },
        {
          type: "list",
          items: [
            "Sign-up and invite flows appropriate to your go-to-market",
            "Roles that reflect real responsibilities rather than generic labels",
            "Access boundaries between organisations, teams, or workspaces when needed",
          ],
        },
      ],
    },
    {
      id: "billing",
      heading: "Billing and subscriptions",
      blocks: [
        {
          type: "paragraph",
          text: "Billing is often part of a SaaS product surface—plans, renewals, and customer access tied to subscription state. We plan billing integrations during discovery based on your commercial model and the providers that fit your market.",
        },
        {
          type: "paragraph",
          text: "We do not assume a single payment provider. Specific billing or payment integrations are confirmed for your project rather than advertised as a fixed default.",
        },
      ],
    },
    {
      id: "dashboards-admin",
      heading: "Dashboards and admin tooling",
      blocks: [
        {
          type: "paragraph",
          text: "Operators and customers often need different views of the same product. We separate customer-facing product surfaces from admin or operator tooling so each audience gets the controls they need without cluttering the other.",
        },
      ],
    },
    {
      id: "architecture-evolution",
      heading: "Architecture for product evolution",
      blocks: [
        {
          type: "paragraph",
          text: "Multi-tenancy and shared product infrastructure should be discussed in plain language: what is shared, what is isolated, and what must stay flexible as you learn. We avoid over-claiming compliance readiness or enterprise guarantees that have not been agreed for your product.",
        },
        {
          type: "list",
          items: [
            "Tenancy and data boundaries explained in product terms",
            "Room to extend workflows and roles after the first release",
            "Maintainable structure so iteration does not require a rewrite",
          ],
        },
      ],
    },
    {
      id: "mvp-to-saas",
      heading: "From MVP to SaaS",
      blocks: [
        {
          type: "paragraph",
          text: "Some teams should start lean and prove value before investing in full multi-tenant foundations. Others need tenancy and roles early because the business model depends on them. We help you decide when to start focused versus when multi-user SaaS foundations belong in the first release—see also our MVP development service when validation comes first.",
        },
      ],
    },
  ],
  engagementNotes: {
    heading: "How delivery is structured",
    paragraphs: [
      "ELtechies has a core founding team and a tested network of specialist developers engaged according to project requirements. The founding team coordinates SaaS delivery and brings in specialists when product foundations need them.",
      "We do not present ourselves as a large permanent product engineering department on standby. Team shape follows your SaaS roadmap and constraints.",
    ],
  },
  technologies: {
    heading: "Technology choices",
    intro:
      "Auth, hosting, and billing choices are confirmed during discovery for your product and market. We do not publish unverified compliance badges or fixed provider lists that may not apply to your build.",
    items: [],
  },
  faqHeading: {
    title: "Questions teams ask about SaaS products",
    description:
      "Direct answers about SaaS vs custom web apps, billing, tenancy, and post-launch iteration.",
  },
  faqs: [
    {
      question: "How is SaaS development different from a custom web app?",
      answer:
        "A custom web app may serve one organisation’s workflows. SaaS products are typically built to serve multiple customers or organisations, with accounts, access boundaries, and product operations that support subscription use over time.",
    },
    {
      question: "Do you build billing into the product?",
      answer:
        "Billing and subscription flows can be part of the engagement when they are in scope. The specific provider and integration approach are confirmed for your project during planning.",
    },
    {
      question: "What tenancy options do you support?",
      answer:
        "Tenancy needs vary—from simpler shared-product models to clearer organisation or workspace boundaries. We explain options in plain language and recommend an approach that fits your customers and data needs without over-engineering day one.",
    },
    {
      question: "Can you help after launch?",
      answer:
        "Yes. SaaS products usually need iteration after real customers arrive. Follow-on project work or ongoing roadmap support can be planned once the first release is in use.",
    },
  ],
  relatedSlugs: [
    "mvp-development",
    "web-application-development",
    "custom-software-development",
    "ai-development",
    "dedicated-development-team",
  ],
  cta: {
    title: "Discuss your SaaS product",
    description:
      "Tell us about your users, tenancy needs, and what must work in the first release. We’ll help you shape practical SaaS foundations you can grow.",
    buttonLabel: "Discuss your SaaS product",
    buttonHref: "/#contact",
  },
};
