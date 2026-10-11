/**
 * Single source of truth for every piece of content on the site.
 * Everything below is taken from Kishores_UX_UI_Designer_Resume.pdf
 * (including the hyperlinks embedded in the PDF). Nothing here is invented.
 * Components only read from this file.
 */

export const PROFILE = {
  name: "Kishore S",
  firstName: "Kishore",
  initials: "KS",
  role: "UX UI Designer",
  altRole: "Product Designer",
  headline: "Enterprise SaaS & AI Product Design | 0→1 Design | Complex Workflow Design",
  toolsLine: "Figma | Prototyping | Design Systems | Human-in-the-Loop AI",
  email: "kishore081001@gmail.com",
  phone: "+91 735 835 9526",
  phoneHref: "tel:+917358359526",
  location: "Chennai, India",
  /** Verbatim from the résumé's "Professional Summary". */
  resumeSummary:
    "Product Designer with 3+ years of experience across UX/UI, web design, and digital products, including 2+ years focused on enterprise SaaS and AI-powered product experiences. Skilled in translating user stories into complex user flows, high-fidelity interfaces, and developer-ready systems. Experienced in owning 0→1 design workflows as a sole designer, cross-functional engineering handoffs, and human-in-the-loop AI designs.",
  /** One more line, verbatim from the first ANB Systems bullet. */
  extraLine:
    "Directly collaborate with PMs, Business Analysts, and engineering teams to transform system requirements into polished components.",
  /** A short paraphrase of the summary's own wording. */
  quote: "From user stories to developer-ready systems.",
  linkedin: "https://www.linkedin.com/in/kishore-s-80ab9824b/",
  behance: "https://www.behance.net/kishores39/projects",
  resume: "/Kishore_S_Resume.pdf",
} as const;

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "highlights", label: "Highlights" },
  { id: "contact", label: "Contact" },
] as const;

/* ------------------------------------------------------------------ */
/* Skills — "Expertise" + "Design & AI Tools" sections of the résumé.   */
/* ------------------------------------------------------------------ */

export type FamilyId = "product" | "research" | "design-tools" | "ai-tools";

export const FAMILIES: { id: FamilyId; label: string }[] = [
  { id: "product", label: "Product design" },
  { id: "research", label: "Research & flow" },
  { id: "design-tools", label: "Design tools" },
  { id: "ai-tools", label: "AI tools" },
];

export interface Skill {
  /** key for the line icon (concepts) or brand logo (tools) */
  id: string;
  name: string;
  /** shorter label for the tile */
  short: string;
  symbol: string;
  family: FamilyId;
  /** where the résumé itself ties this skill to a piece of work */
  usedIn?: string[];
}

export const SKILLS: Skill[] = [
  // Expertise
  { id: "product-design", name: "Product Design", short: "Product", symbol: "Pd", family: "product" },
  { id: "ux-ui", name: "UX/UI Design", short: "UX/UI", symbol: "Ux", family: "product" },
  { id: "interaction", name: "Interaction Design", short: "Interaction", symbol: "Ix", family: "product" },
  {
    id: "prototyping",
    name: "Prototyping & Wireframing",
    short: "Prototyping",
    symbol: "Pw",
    family: "product",
    usedIn: ["Accumen Management Console", "Akerbla, IESO & Oncor"],
  },
  { id: "rapid", name: "Rapid Prototyping", short: "Rapid proto", symbol: "Rp", family: "product" },
  { id: "responsive", name: "Responsive Design", short: "Responsive", symbol: "Rd", family: "product" },
  { id: "ucd", name: "User Centred Design", short: "User centred", symbol: "Uc", family: "research" },
  { id: "stories", name: "Use Case And User Story", short: "User story", symbol: "Us", family: "research" },
  { id: "journey", name: "User Journey Mapping", short: "Journeys", symbol: "Uj", family: "research" },
  { id: "ia", name: "Information Architecture", short: "Info arch.", symbol: "Ia", family: "research" },
  {
    id: "flows",
    name: "User Flows",
    short: "User flows",
    symbol: "Uf",
    family: "research",
    usedIn: ["Akerbla, IESO & Oncor"],
  },
  {
    id: "stakeholder",
    name: "Stakeholder Collaboration",
    short: "Stakeholders",
    symbol: "Sc",
    family: "research",
    usedIn: ["ANB Systems — with PMs, Business Analysts and engineering"],
  },
  // Design tools
  { id: "figma", name: "Figma", short: "Figma", symbol: "Fi", family: "design-tools" },
  { id: "sketch", name: "Sketch", short: "Sketch", symbol: "Sk", family: "design-tools" },
  { id: "uxpin", name: "UXPin", short: "UXPin", symbol: "Up", family: "design-tools" },
  { id: "photoshop", name: "Photoshop", short: "Photoshop", symbol: "Ps", family: "design-tools" },
  { id: "illustrator", name: "Illustrator", short: "Illustrator", symbol: "Ai", family: "design-tools" },
  { id: "indesign", name: "InDesign", short: "InDesign", symbol: "Id", family: "design-tools" },
  { id: "premierepro", name: "Premiere Pro", short: "Premiere", symbol: "Pr", family: "design-tools" },
  // AI tools
  { id: "figmamake", name: "Figma Make", short: "Figma Make", symbol: "Fm", family: "ai-tools" },
  { id: "claude", name: "Claude", short: "Claude", symbol: "Cl", family: "ai-tools" },
  { id: "kiro", name: "Kiro", short: "Kiro", symbol: "Ki", family: "ai-tools" },
  { id: "magicpatterns", name: "Magic Patterns", short: "Magic Pat.", symbol: "Mp", family: "ai-tools" },
  { id: "chatgpt", name: "ChatGPT", short: "ChatGPT", symbol: "Cg", family: "ai-tools" },
  { id: "copiolet", name: "Copiolet", short: "Copiolet", symbol: "Co", family: "ai-tools" },
];

/* ------------------------------------------------------------------ */
/* Work — "Selected Initiatives" and "Client Projects".                 */
/* ------------------------------------------------------------------ */

export interface Project {
  id: "etrack" | "amc" | "clients";
  index: string;
  title: string;
  kicker: string;
  description: string;
  features: string[];
  tags: string[];
}

export const PROJECTS: Project[] = [
  {
    id: "etrack",
    index: "01",
    title: "eTRACK+ — AI Invoice Review",
    kicker: "Selected initiative · ANB Systems",
    description:
      "Architected a custom human-in-the-loop workflow using AI Agent support to accelerate manual audit verification processes.",
    features: [
      "Human-in-the-loop workflow",
      "AI Agent support",
      "Manual audit verification",
      "Accelerated verification",
      "Enterprise SaaS",
      "Complex workflow design",
    ],
    tags: ["Human-in-the-Loop AI", "AI Agent", "Enterprise SaaS"],
  },
  {
    id: "amc",
    index: "02",
    title: "Accumen Management Console (AMC)",
    kicker: "Selected initiative · ANB Systems",
    description:
      "Led end-to-end UX/UI design as sole contributor. Designed and prototyped 30+ production-ready screens covering agent setup, monitoring dashboard, and an integrated system chatbot.",
    features: [
      "End-to-end UX/UI design",
      "Sole contributor",
      "30+ production-ready screens",
      "Agent setup",
      "Monitoring dashboard",
      "Integrated system chatbot",
    ],
    tags: ["0→1 Design", "Dashboard", "AI Agent"],
  },
  {
    id: "clients",
    index: "03",
    title: "Client Projects — Akerbla, IESO & Oncor",
    kicker: "Client work · ANB Systems",
    description:
      "Independently delivered UX/UI solutions from scratch, translating client requirements and user stories into user flows, wireframes, prototypes, and high-fidelity interfaces.",
    features: [
      "User flows",
      "Wireframes",
      "Prototypes",
      "High-fidelity interfaces",
      "Clarify requirements",
      "Present design concepts",
      "Gather feedback",
      "Drive design decisions",
    ],
    tags: ["Akerbla", "IESO", "Oncor"],
  },
];

/* ------------------------------------------------------------------ */
/* Education + experience                                               */
/* ------------------------------------------------------------------ */

export interface TimelineItem {
  kind: "Education" | "Experience";
  period: string;
  title: string;
  place: string;
  text?: string;
  points?: string[];
}

export const EDUCATION: TimelineItem[] = [
  {
    kind: "Education",
    period: "2019 – 2022",
    title: "BCA in Computer Applications",
    place: "SRM Arts and Science College",
  },
  {
    kind: "Education",
    period: "2023 – 2024",
    title: "Advance UX UI Program",
    place: "Aspira Design",
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    kind: "Experience",
    period: "Jan 2023 – July 2024",
    title: "Digital Marketing / Web Designing Executive",
    place: "Fusion De Nova · Chennai",
    text: "Lead digital marketing and web design initiatives, combining creative design with data-driven strategies to enhance brand presence and user experience. Managed multi-channel campaigns focused on engagement and ROI, and designed conversion-driven websites aligned with business goals.",
  },
  {
    kind: "Experience",
    period: "Aug 2024 – Present",
    title: "UX/UI Designer",
    place: "ANB Systems a DNV Company · Chennai",
    points: [
      "Design end-to-end UX/UI experiences for high-scale enterprise SaaS products and complex customer platforms.",
      "Directly collaborate with PMs, Business Analysts, and engineering teams to transform system requirements into polished components.",
      "Enhance mature, data-dense client projects across energy, utilities, aquaculture, and AI-agent automation systems.",
    ],
  },
];

/** Education + experience merged into one path, in chronological order. */
export const TIMELINE: TimelineItem[] = [EDUCATION[0], EXPERIENCE[0], EDUCATION[1], EXPERIENCE[1]];

/* ------------------------------------------------------------------ */
/* Highlights — only figures stated in the résumé.                      */
/* ------------------------------------------------------------------ */

export interface Highlight {
  icon: "calendar" | "layers" | "screens" | "users" | "spark";
  /** numeric part counted up; omitted for non-numeric text such as "0→1" */
  value?: number;
  suffix?: string;
  text?: string;
  label: string;
  caption: string;
  detail: string;
}

export const HIGHLIGHTS: Highlight[] = [
  {
    icon: "calendar",
    value: 3,
    suffix: "+",
    label: "Years of experience",
    caption: "Across UX/UI, web design, and digital products.",
    detail: "Product Designer",
  },
  {
    icon: "layers",
    value: 2,
    suffix: "+",
    label: "Years in enterprise SaaS & AI",
    caption: "Enterprise SaaS and AI-powered product experiences.",
    detail: "ANB Systems a DNV Company",
  },
  {
    icon: "screens",
    value: 30,
    suffix: "+",
    label: "Production-ready screens",
    caption: "Designed and prototyped for the Accumen Management Console.",
    detail: "Sole contributor, end to end",
  },
  {
    icon: "users",
    value: 3,
    label: "Client projects",
    caption: "Akerbla, IESO & Oncor.",
    detail: "Independently delivered, from scratch",
  },
  {
    icon: "spark",
    text: "0→1",
    label: "Design workflows owned",
    caption: "As a sole designer, with cross-functional engineering handoffs.",
    detail: "Human-in-the-loop AI designs",
  },
];
