export type ServiceSlug =
  | "custom-software-development"
  | "web-application-development"
  | "mobile-app-development"
  | "saas-development"
  | "mvp-development"
  | "dedicated-development-team"
  | "ai-development"
  | "software-maintenance"
  | "software-testing-qa"
  | "ui-ux-design"
  | "cloud-devops"
  | "desktop-application-development";

export type ServiceSectionBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export type ServiceSection = {
  id: string;
  heading: string;
  /** Optional short lead under the H2 */
  intro?: string;
  blocks: ServiceSectionBlock[];
};

export type ServiceFaqItem = {
  question: string;
  answer: string;
};

export type ServiceCtaContent = {
  title: string;
  description: string;
  buttonLabel: string;
  /** Defaults to /#contact when omitted */
  buttonHref?: string;
};

/** First-release hub card — detail link only when the page exists in the registry */
export type ServicesHubCard = {
  slug: ServiceSlug;
  title: string;
  description: string;
};

export type ServicesHubCapability = {
  title: string;
  description: string;
};

export type ServicesHubContent = {
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  services: {
    eyebrow: string;
    title: string;
    description: string;
    cards: ServicesHubCard[];
  };
  additionalCapabilities: {
    eyebrow: string;
    title: string;
    description: string;
    items: ServicesHubCapability[];
  };
  remoteWork: {
    eyebrow: string;
    title: string;
    description: string;
    points: string[];
  };
  engagement: {
    eyebrow: string;
    title: string;
    description: string;
    options: Array<{ title: string; description: string }>;
  };
  proof: {
    eyebrow: string;
    title: string;
    description: string;
    portfolioLabel: string;
    portfolioHref: string;
  };
  faqs: ServiceFaqItem[];
  faqHeading: {
    title: string;
    description: string;
  };
  cta: ServiceCtaContent;
};

export type ServicePageContent = {
  slug: ServiceSlug;
  /** Short name for cards and related links */
  title: string;
  /** Passed to metadata.title — brand suffix comes from the root layout template */
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** Optional eyebrow above the H1 */
  eyebrow?: string;
  problems?: {
    heading: string;
    items: string[];
  };
  capabilities?: {
    heading: string;
    items: string[];
  };
  deliverables?: {
    heading: string;
    items: string[];
  };
  /** Only include publicly confirmed technologies */
  technologies?: {
    heading: string;
    intro?: string;
    items: string[];
  };
  sections: ServiceSection[];
  engagementNotes: {
    heading: string;
    paragraphs: string[];
  };
  faqs: ServiceFaqItem[];
  /** Optional FAQ section heading; falls back to ServiceFaq defaults when omitted */
  faqHeading?: {
    title: string;
    description: string;
  };
  /** Related service slugs — links render only when that page exists in the registry */
  relatedSlugs: ServiceSlug[];
  cta: ServiceCtaContent;
};
