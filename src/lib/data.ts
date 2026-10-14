/**
 * Single source of truth for every piece of content on the site.
 * Everything below is taken from the updated Kishores_UX_UI_Designer_Resume.pdf
 * (including the hyperlinks embedded in the PDF). Nothing here is invented.
 * Components only read from this file.
 */

export const PROFILE = {
  name: "Kishore S",
  firstName: "Kishore",
  initials: "KS",
  role: "UX UI Designer",
  altRole: "Product Designer",
  headline: "3+ Years Experience | Enterprise SaaS & AI Product Design | 0→1 Design | Complex Workflow Design",
  toolsLine: "Figma | Prototyping | Design Systems | Human-in-the-Loop AI",
  email: "kishore081001@gmail.com",
  phone: "+91 735 835 9526",
  phoneHref: "tel:+917358359526",
  location: "Chennai, India",
  /** Verbatim from the résumé's "Professional Summary". */
  resumeSummary:
    "UX/UI & Product Designer with 3+ years of experience in enterprise SaaS, AI-powered solutions, and digital products across Energy, Solar, Aquaculture, E-commerce, and Banking. Skilled in end-to-end UX design, user flows, wireframing, and high-fidelity Figma prototyping. Contributed to 6 in-house products, 5 client projects, and 6 independent projects, leveraging AI tools to streamline workflows and deliver user-focused designs within deadlines.",
  /** First sentence of the summary — used for the page description. */
  summaryLead:
    "UX/UI & Product Designer with 3+ years of experience in enterprise SaaS, AI-powered solutions, and digital products across Energy, Solar, Aquaculture, E-commerce, and Banking.",
  /** One more line, from the ANB Systems experience paragraph. */
  extraLine:
    "Managed end-to-end UX/UI design, from requirement gathering and user flows to Figma UI design, developer handoff, and production delivery.",
  /** A short paraphrase of the summary's own wording. */
  quote: "From requirements to production delivery.",
  linkedin: "https://www.linkedin.com/in/kishore-s-80ab9824b/",
  behance: "https://www.behance.net/kishores39",
  languages: [
    { name: "English", level: "Speak, Read, Write" },
    { name: "Tamil", level: "Speak, Read, Write" },
    { name: "Hindi", level: "Speak" },
  ],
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
    usedIn: ["Smart-PHA", "ONCORE", "Akerbla"],
  },
  {
    id: "stakeholder",
    name: "Stakeholder Collaboration",
    short: "Stakeholders",
    symbol: "Sc",
    family: "research",
    usedIn: ["ANB Systems — with BAs, stakeholders, and developers"],
  },
  // Design tools
  {
    id: "figma",
    name: "Figma",
    short: "Figma",
    symbol: "Fi",
    family: "design-tools",
    usedIn: ["eTRACK+", "eTRM", "Smart-PHA", "ONCORE", "IESO", "Akerbla", "AMC"],
  },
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
/* Work — "Inhouse Products" and "Client Projects" of the résumé.       */
/* ------------------------------------------------------------------ */

export interface ProjectStat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Project {
  id: string;
  group: "inhouse" | "client";
  /** number within its group */
  index: string;
  title: string;
  kicker: string;
  /** verbatim from the résumé */
  description: string;
  features: string[];
  tags: string[];
  stats: ProjectStat[];
}

export const PROJECT_GROUPS = [
  { id: "inhouse", label: "In-house products", note: "ANB Systems a DNV Company" },
  { id: "client", label: "Client projects", note: "Independently designed" },
] as const;

export const PROJECTS: Project[] = [
  {
    id: "etrack",
    group: "inhouse",
    index: "01",
    title: "eTRACK+",
    kicker: "In-house product",
    description:
      "Worked on a core product that automates utility application processing. Delivered 30+ enhancements, 12+ AI-related requirements, and 2 major design revamps. Focused on usability improvements, translating BA requirements into UX solutions and Figma UI designs through production release.",
    features: ["Utility application processing", "Usability improvements", "BA requirements into UX solutions", "Figma UI designs", "AI-related requirements", "Through production release"],
    tags: ["Utilities", "AI-related", "Figma UI"],
    stats: [
      { value: 30, suffix: "+", label: "Enhancements" },
      { value: 12, suffix: "+", label: "AI-related requirements" },
      { value: 2, label: "Major design revamps" },
    ],
  },
  {
    id: "drm",
    group: "inhouse",
    index: "02",
    title: "DRM",
    kicker: "In-house product",
    description:
      "Contributed to a document management platform with OCR-based extraction and processing. Delivered 20+ requirements and 1 major design revamp, including AI-related enhancements. Worked with stakeholders to understand client needs and deliver UX/UI improvements through development sprints.",
    features: ["Document management platform", "OCR-based extraction and processing", "AI-related enhancements", "Stakeholder collaboration", "UX/UI improvements", "Development sprints"],
    tags: ["Document management", "OCR", "AI-related"],
    stats: [
      { value: 20, suffix: "+", label: "Requirements" },
      { value: 1, label: "Major design revamp" },
    ],
  },
  {
    id: "etrm",
    group: "inhouse",
    index: "03",
    title: "eTRM",
    kicker: "In-house product",
    description:
      "Worked on a specialised solar meter calculation application, delivering 20+ feature enhancements across development sprints. Translated business requirements into user flows and Figma UI designs, focusing on usability and effective implementation of new features.",
    features: ["Solar meter calculation", "Feature enhancements", "Business requirements into user flows", "Figma UI designs", "Usability focus", "Development sprints"],
    tags: ["Solar", "Meter calculation", "Figma UI"],
    stats: [{ value: 20, suffix: "+", label: "Feature enhancements" }],
  },
  {
    id: "smartpha",
    group: "client",
    index: "01",
    title: "Smart-PHA",
    kicker: "Client project · DNV",
    description:
      "Independently designed 180+ screens from scratch within 4 months for DNV's Smart-PHA project. Managed the UX process, translated requirements into user flows and high-fidelity Figma designs, and collaborated with the project team through production release.",
    features: ["Designed from scratch", "Managed the UX process", "User flows", "High-fidelity Figma designs", "Project team collaboration", "Through production release"],
    tags: ["DNV", "User flows", "Hi-fi Figma"],
    stats: [
      { value: 180, suffix: "+", label: "Screens" },
      { value: 4, label: "Months" },
    ],
  },
  {
    id: "oncore",
    group: "client",
    index: "02",
    title: "ONCORE",
    kicker: "Client project · Solar",
    description:
      "Independently delivered 150+ screens within 2 months for a client-driven solar application. Translated requirements into structured UX flows and high-fidelity Figma UI designs, managing the design work from initial requirements through client handover.",
    features: ["Client-driven solar application", "Structured UX flows", "High-fidelity Figma UI", "Initial requirements", "Client handover"],
    tags: ["Solar", "UX flows", "Hi-fi Figma"],
    stats: [
      { value: 150, suffix: "+", label: "Screens" },
      { value: 2, label: "Months" },
    ],
  },
  {
    id: "ieso",
    group: "client",
    index: "03",
    title: "IESO",
    kicker: "Client project · Short-term",
    description:
      "Completed 10+ screens within 2 weeks for a short-term client project. Analysed requirements, developed UX solutions, and created Figma UI designs, delivering the agreed scope independently and on time.",
    features: ["Analysed requirements", "Developed UX solutions", "Figma UI designs", "Agreed scope", "Delivered on time"],
    tags: ["Short-term", "UX solutions", "Figma UI"],
    stats: [
      { value: 10, suffix: "+", label: "Screens" },
      { value: 2, label: "Weeks" },
    ],
  },
  {
    id: "akerbla",
    group: "client",
    index: "04",
    title: "Akerbla",
    kicker: "Client project · Aquaculture & Ocean Health",
    description:
      "Independently designed 100+ screens within 4 months for a Norway-based fish inventory and management application. Translated domain-specific requirements into UX flows and Figma UI designs, collaborating with developers during implementation and handover.",
    features: ["Norway-based client", "Fish inventory and management", "Domain-specific requirements", "UX flows", "Figma UI designs", "Developer handover"],
    tags: ["Aquaculture", "Ocean Health", "UX flows"],
    stats: [
      { value: 100, suffix: "+", label: "Screens" },
      { value: 4, label: "Months" },
    ],
  },
  {
    id: "amc",
    group: "client",
    index: "05",
    title: "AMC — Acumen Management Console",
    kicker: "Client project · DNV",
    description:
      "Independently designed 50+ screens within 2 months for DNV's AI agent management platform. Designed workflows for creating, managing, monitoring, and enhancing AI agents, delivering Figma UI designs through sprint-based execution.",
    features: ["AI agent management platform", "Creating and managing agents", "Monitoring and enhancing agents", "Figma UI designs", "Sprint-based execution"],
    tags: ["DNV", "AI agents", "Workflows"],
    stats: [
      { value: 50, suffix: "+", label: "Screens" },
      { value: 2, label: "Months" },
    ],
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
      "Worked across 6 in-house products and 5 client projects spanning Energy, Solar, Aquaculture, SaaS, and AI.",
      "Managed end-to-end UX/UI design, from requirement gathering and user flows to Figma UI design, developer handoff, and production delivery.",
      "Collaborated with BAs, stakeholders, and developers to deliver sprint-based requirements, using AI tools to improve design efficiency.",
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
    caption: "In enterprise SaaS, AI-powered solutions, and digital products.",
    detail: "UX/UI & Product Designer",
  },
  {
    icon: "layers",
    value: 6,
    label: "In-house products",
    caption: "Spanning Energy, Solar, Aquaculture, SaaS, and AI.",
    detail: "ANB Systems a DNV Company",
  },
  {
    icon: "users",
    value: 5,
    label: "Client projects",
    caption: "Smart-PHA, ONCORE, IESO, Akerbla and AMC.",
    detail: "Independently designed",
  },
  {
    icon: "spark",
    value: 6,
    label: "Independent projects",
    caption: "Alongside in-house products and client projects.",
    detail: "Leveraging AI tools to streamline workflows",
  },
  {
    icon: "screens",
    value: 180,
    suffix: "+",
    label: "Screens for Smart-PHA",
    caption: "Designed from scratch within 4 months.",
    detail: "DNV's Smart-PHA project",
  },
  {
    icon: "layers",
    value: 30,
    suffix: "+",
    label: "eTRACK+ enhancements",
    caption: "Plus 12+ AI-related requirements and 2 major design revamps.",
    detail: "In-house product",
  },
];
