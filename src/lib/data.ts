/**
 * Single source of truth for every piece of content on the site.
 * Everything below is taken from the latest Kishore_Resume.pdf (Dec 2026)
 * (including the hyperlinks embedded in the PDF). Nothing here is invented.
 * Components only read from this file.
 */

export const PROFILE = {
  name: "Kishore Saravanan",
  firstName: "Kishore",
  initials: "KS",
  role: "UX/UI Designer",
  altRole: "Product Designer",
  /** The résumé's role line. */
  headline: "UX Designer | Product Designer | UI/UX Designer",
  /** The résumé's one-line tagline under the name. */
  toolsLine: "3+ years of experience across enterprise SaaS, AI-powered platforms and complex operational workflows.",
  email: "kishore081001@gmail.com",
  phone: "+91 735 835 9526",
  phoneHref: "tel:+917358359526",
  location: "Chennai, India",
  /** Verbatim from the résumé's "Professional Summary". */
  resumeSummary:
    "UX and Product Designer with 3+ years of experience across enterprise SaaS, AI-powered platforms and complex operational workflows. Experienced in translating user needs and business requirements into information architecture, user flows, interaction design and production-ready interfaces. Applied research, usability testing and iterative refinement on client projects; contributed to ongoing UX enhancements and AI-related requirements for in-house products. Experience spans energy, solar, aquaculture, risk assessment and AI operations.",
  /** First sentence of the summary — used for the page description. */
  summaryLead:
    "UX and Product Designer with 3+ years of experience across enterprise SaaS, AI-powered platforms and complex operational workflows.",
  /** One more line, verbatim from the DNV experience paragraph. */
  extraLine:
    "For client projects, used research, UX analysis, usability testing and feedback to refine complex workflows; for in-house products, focused on research-informed UX analysis, strategy and iterative enhancements.",
  /** A short paraphrase of the résumé's own wording. */
  quote: "From requirements to production delivery.",
  linkedin: "https://linkedin.com/in/kishore-s-80ab9824b/",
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
/* Skills — "Core Competencies" + "Design and AI Tools" of the résumé.  */
/* ------------------------------------------------------------------ */

export type FamilyId = "research" | "craft" | "delivery" | "design-tools" | "ai-tools";

export const FAMILIES: { id: FamilyId; label: string }[] = [
  { id: "research", label: "Research & strategy" },
  { id: "craft", label: "Design craft" },
  { id: "delivery", label: "Product & delivery" },
  { id: "design-tools", label: "Design tools" },
  { id: "ai-tools", label: "AI-assisted" },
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
  // Core competencies
  { id: "research", name: "UX Research", short: "UX research", symbol: "Ur", family: "research", usedIn: ["DNV client projects"] },
  { id: "empathy", name: "Empathy Mapping", short: "Empathy", symbol: "Em", family: "research", usedIn: ["Akerbla"] },
  { id: "usability", name: "Usability Testing", short: "Usability", symbol: "Ut", family: "research", usedIn: ["DNV client projects"] },
  {
    id: "analysis",
    name: "UX Analysis & Strategy",
    short: "UX strategy",
    symbol: "As",
    family: "research",
    usedIn: ["DNV in-house products"],
  },
  { id: "ia", name: "Information Architecture", short: "Info arch.", symbol: "Ia", family: "research", usedIn: ["Akerbla"] },
  {
    id: "flows",
    name: "User Journeys & Flows",
    short: "User flows",
    symbol: "Uf",
    family: "research",
    usedIn: ["Smart-PHA", "eTRACK+"],
  },
  { id: "interaction", name: "Interaction Design", short: "Interaction", symbol: "Ix", family: "craft", usedIn: ["Smart-PHA", "eTRACK+"] },
  { id: "wireframing", name: "Wireframing", short: "Wireframing", symbol: "Wf", family: "craft" },
  { id: "prototyping", name: "Prototyping", short: "Prototyping", symbol: "Pt", family: "craft" },
  { id: "designsystems", name: "Design Systems", short: "Design sys.", symbol: "Ds", family: "craft" },
  { id: "saas", name: "Enterprise SaaS", short: "Ent. SaaS", symbol: "Ss", family: "delivery" },
  { id: "aiux", name: "AI Product UX", short: "AI product UX", symbol: "Ax", family: "delivery", usedIn: ["AMC", "eTRACK+", "DRM"] },
  {
    id: "stakeholder",
    name: "Stakeholder Collaboration",
    short: "Stakeholders",
    symbol: "Sc",
    family: "delivery",
    usedIn: ["DNV — with business analysts, stakeholders and engineers"],
  },
  { id: "handoff", name: "Developer Handoff", short: "Handoff", symbol: "Dh", family: "delivery", usedIn: ["eTRACK+"] },
  // Design tools
  {
    id: "figma",
    name: "Figma",
    short: "Figma",
    symbol: "Fi",
    family: "design-tools",
    usedIn: ["DNV — requirements through Figma design and handoff", "IESO"],
  },
  { id: "sketch", name: "Sketch", short: "Sketch", symbol: "Sk", family: "design-tools" },
  { id: "uxpin", name: "UXPin", short: "UXPin", symbol: "Up", family: "design-tools" },
  { id: "photoshop", name: "Adobe Photoshop", short: "Photoshop", symbol: "Ps", family: "design-tools" },
  { id: "illustrator", name: "Illustrator", short: "Illustrator", symbol: "Ai", family: "design-tools" },
  { id: "indesign", name: "InDesign", short: "InDesign", symbol: "Id", family: "design-tools" },
  { id: "premierepro", name: "Premiere Pro", short: "Premiere", symbol: "Pr", family: "design-tools" },
  // AI-assisted
  { id: "figmamake", name: "Figma Make", short: "Figma Make", symbol: "Fm", family: "ai-tools" },
  { id: "claude", name: "Claude", short: "Claude", symbol: "Cl", family: "ai-tools" },
  { id: "kiro", name: "Kiro", short: "Kiro", symbol: "Ki", family: "ai-tools" },
  { id: "magicpatterns", name: "Magic Patterns", short: "Magic Pat.", symbol: "Mp", family: "ai-tools" },
  { id: "chatgpt", name: "ChatGPT", short: "ChatGPT", symbol: "Cg", family: "ai-tools" },
  { id: "copilot", name: "Microsoft Copilot", short: "Copilot", symbol: "Co", family: "ai-tools" },
];

/* ------------------------------------------------------------------ */
/* Work — "Selected Project Experience" + "Additional Project           */
/* Experience" of the résumé, wording verbatim.                          */
/* ------------------------------------------------------------------ */

export interface ProjectStat {
  value: number;
  suffix?: string;
  label: string;
}

export interface Project {
  id: string;
  group: "selected" | "additional";
  /** number within its group */
  index: string;
  title: string;
  kicker: string;
  /** paragraphs, verbatim from the résumé */
  paragraphs: string[];
  tags: string[];
  stats: ProjectStat[];
}

export const PROJECT_GROUPS = [
  { id: "selected", label: "Selected projects" },
  { id: "additional", label: "Additional projects" },
] as const;

export const PROJECTS: Project[] = [
  {
    id: "smartpha",
    group: "selected",
    index: "01",
    title: "Smart-PHA",
    kicker: "Enterprise risk-assessment platform",
    paragraphs: [
      "Independently designed 180+ screens within four months, translating complex risk-assessment requirements into structured user flows and implementation-ready interfaces.",
      "Built risk matrix configuration, severity/likelihood/detectability settings, worksheet customization and support-request experiences from scratch, organizing technical workflows into consistent interaction patterns.",
    ],
    tags: ["Risk assessment", "User flows", "Interaction patterns"],
    stats: [
      { value: 180, suffix: "+", label: "Screens" },
      { value: 4, label: "Months" },
    ],
  },
  {
    id: "amc",
    group: "selected",
    index: "02",
    title: "AMC — Acumen Management Console",
    kicker: "Enterprise AI agent management",
    paragraphs: [
      "Independently designed 50+ screens in two months for AI agent management, monitoring and operational workflows; designs were implemented in the product.",
      "Designed persona-driven Sessions, Traces and Dashboard experiences with issue prioritization, filtering, performance visibility and contextual navigation to support investigation of AI activity.",
    ],
    tags: ["AI agents", "Monitoring", "Dashboards"],
    stats: [
      { value: 50, suffix: "+", label: "Screens" },
      { value: 2, label: "Months" },
    ],
  },
  {
    id: "akerbla",
    group: "selected",
    index: "03",
    title: "Akerbla",
    kicker: "Aquaculture and ocean health · Norway-based project",
    paragraphs: [
      "Independently designed 100+ screens in four months for a multi-site aquaculture portal; project completed and approved by the client.",
      "Used empathy mapping, qualitative UX exploration and information architecture to shape a centralized My Sites dashboard, site-status indicators, map view, filtering, alerts and direct access to reports.",
      "Created reusable components and a consistent visual hierarchy to support site monitoring, navigation and operational information discovery.",
    ],
    tags: ["Aquaculture", "Norway", "Reusable components"],
    stats: [
      { value: 100, suffix: "+", label: "Screens" },
      { value: 4, label: "Months" },
    ],
  },
  {
    id: "etrack",
    group: "selected",
    index: "04",
    title: "eTRACK+",
    kicker: "Enterprise utility application-processing product",
    paragraphs: [
      "Delivered 30+ enhancements, 12+ AI-related requirements and two major design revamps, contributing to usability improvements across complex application-processing workflows.",
      "Translated business requirements into user flows and interaction patterns for existing product features, with emphasis on navigation clarity, interface consistency and development handoff.",
    ],
    tags: ["Utilities", "AI-related", "Developer handoff"],
    stats: [
      { value: 30, suffix: "+", label: "Enhancements" },
      { value: 12, suffix: "+", label: "AI-related requirements" },
      { value: 2, label: "Major design revamps" },
    ],
  },
  {
    id: "oncore",
    group: "additional",
    index: "01",
    title: "ONCORE",
    kicker: "Solar application",
    paragraphs: [
      "Independently designed 150+ high-fidelity UI screens in two months, translating functional requirements into consistent interfaces and supporting client handover.",
    ],
    tags: ["Solar", "High-fidelity UI", "Client handover"],
    stats: [
      { value: 150, suffix: "+", label: "Screens" },
      { value: 2, label: "Months" },
    ],
  },
  {
    id: "drm",
    group: "additional",
    index: "02",
    title: "DRM",
    kicker: "Document extraction and management · In-house product",
    paragraphs: [
      "Contributed 20+ requirements and one major design revamp for an OCR-based document extraction and management platform connected with eTRACK+. Designed interfaces supporting document-processing and review workflows, including AI-related enhancements.",
    ],
    tags: ["OCR", "Document management", "AI-related"],
    stats: [
      { value: 20, suffix: "+", label: "Requirements" },
      { value: 1, label: "Major design revamp" },
    ],
  },
  {
    id: "etrm",
    group: "additional",
    index: "03",
    title: "eTRM",
    kicker: "Solar measure calculation and review · In-house product",
    paragraphs: [
      "Delivered 20+ feature enhancements for a measure calculation and review application, including AI Studio-related workflows; organized calculation and review information into clear, usable interfaces.",
    ],
    tags: ["Solar", "Calculation & review", "AI Studio"],
    stats: [{ value: 20, suffix: "+", label: "Feature enhancements" }],
  },
  {
    id: "ieso",
    group: "additional",
    index: "04",
    title: "IESO",
    kicker: "Client project",
    paragraphs: ["Independently delivered 10+ screens in two weeks, translating short-term requirements into Figma interface designs."],
    tags: ["Client project", "Figma", "Short-term"],
    stats: [
      { value: 10, suffix: "+", label: "Screens" },
      { value: 2, label: "Weeks" },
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
    title: "Advanced UX/UI Program",
    place: "Aspira Design",
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    kind: "Experience",
    period: "Jan 2023 – Jul 2024",
    title: "Digital Marketing / Web Designing Executive",
    place: "Fusion De Nova · Chennai, India",
    text: "Designed conversion-oriented websites and supported digital marketing initiatives aligned with business objectives and user experience.",
  },
  {
    kind: "Experience",
    period: "Aug 2024 – Present",
    title: "UX/UI Designer",
    place: "DNV · Chennai, India",
    points: [
      "Worked across 6 in-house products and 5 client projects, collaborating with business analysts, stakeholders and engineers from requirements analysis through Figma design, handoff and production delivery.",
      "For client projects, used research, UX analysis, usability testing and feedback to refine complex workflows; for in-house products, focused on research-informed UX analysis, strategy and iterative enhancements.",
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
    caption: "Across enterprise SaaS, AI-powered platforms and complex operational workflows.",
    detail: "UX and Product Designer",
  },
  {
    icon: "layers",
    value: 6,
    label: "In-house products",
    caption: "Worked with business analysts, stakeholders and engineers.",
    detail: "DNV · Chennai",
  },
  {
    icon: "users",
    value: 5,
    label: "Client projects",
    caption: "From requirements analysis through Figma design, handoff and production delivery.",
    detail: "DNV · Chennai",
  },
  {
    icon: "screens",
    value: 180,
    suffix: "+",
    label: "Screens for Smart-PHA",
    caption: "Independently designed within four months.",
    detail: "Enterprise risk-assessment platform",
  },
  {
    icon: "screens",
    value: 150,
    suffix: "+",
    label: "ONCORE screens",
    caption: "High-fidelity UI, designed in two months.",
    detail: "Solar application",
  },
  {
    icon: "screens",
    value: 100,
    suffix: "+",
    label: "Akerbla screens",
    caption: "Multi-site aquaculture portal, in four months.",
    detail: "Completed and approved by the client",
  },
  {
    icon: "spark",
    value: 30,
    suffix: "+",
    label: "eTRACK+ enhancements",
    caption: "Plus 12+ AI-related requirements and two major design revamps.",
    detail: "Enterprise utility application-processing product",
  },
];
