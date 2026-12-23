import type { ReactElement } from "react";

/** Real brand marks (official colours). Sources + licences: public/logos/LICENSE-*.txt */
export const BRAND: Record<string, { src: string; tint: string }> = {
  figma: { src: "/logos/figma.svg", tint: "#a259ff" },
  figmamake: { src: "/logos/figma.svg", tint: "#a259ff" },
  sketch: { src: "/logos/sketch.svg", tint: "#f7b500" },
  photoshop: { src: "/logos/photoshop.svg", tint: "#31a8ff" },
  illustrator: { src: "/logos/illustrator.svg", tint: "#ff9a00" },
  premierepro: { src: "/logos/premierepro.svg", tint: "#9999ff" },
  claude: { src: "/logos/claude.svg", tint: "#d97757" },
};

const L = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Thin line icons for the concept skills (48×48 grid). */
export const CONCEPT: Record<string, ReactElement> = {
  "product-design": (
    <g {...L}>
      <path d="M24 6 39 14.5v17L24 40 9 31.5v-17z" />
      <path d="M9 14.5 24 23l15-8.5M24 23v17" />
    </g>
  ),
  "ux-ui": (
    <g {...L}>
      <rect x="7" y="9" width="34" height="30" rx="4" />
      <path d="M7 17h34" />
      <rect x="12" y="22" width="10" height="11" rx="2" />
      <path d="M27 23h9M27 28h9M27 33h5" />
    </g>
  ),
  interaction: (
    <g {...L}>
      <path d="M17 11 33 24l-7.5 1.6L29 33l-4 1.8-3.6-7.6L16 32z" />
      <path d="M12 21a13 13 0 0 1 4-8M8 24a17 17 0 0 1 3-10" />
    </g>
  ),
  prototyping: (
    <g {...L}>
      <rect x="7" y="9" width="14" height="11" rx="2" strokeDasharray="2.5 3" />
      <rect x="27" y="9" width="14" height="11" rx="2" />
      <rect x="7" y="28" width="34" height="11" rx="2" />
      <path d="M21 14.5h6M34 20v8" />
    </g>
  ),
  rapid: (
    <g {...L}>
      <path d="M27 6 12 26h11l-2 16 15-21H25z" />
    </g>
  ),
  responsive: (
    <g {...L}>
      <rect x="6" y="11" width="27" height="19" rx="2.5" />
      <path d="M14 37h11M19.5 30v7" />
      <rect x="31" y="20" width="11" height="19" rx="2.5" />
    </g>
  ),
  ucd: (
    <g {...L}>
      <circle cx="24" cy="19" r="6" />
      <path d="M12.5 38c0-7 5-11 11.5-11s11.5 4 11.5 11" />
      <circle cx="24" cy="24" r="19" strokeDasharray="2 3.5" />
    </g>
  ),
  stories: (
    <g {...L}>
      <rect x="11" y="6" width="26" height="36" rx="3" />
      <path d="M17 15h14M17 21h14M17 27h8" />
      <path d="m26 34 3 3 5-6" />
    </g>
  ),
  journey: (
    <g {...L}>
      <path d="M5 33c6-15 10 4 17-6s12 3 21-11" />
      <circle cx="5" cy="33" r="2" />
      <circle cx="22" cy="27" r="2" />
      <circle cx="43" cy="16" r="2" />
    </g>
  ),
  ia: (
    <g {...L}>
      <rect x="17" y="6" width="14" height="9" rx="2" />
      <rect x="4" y="33" width="12" height="9" rx="2" />
      <rect x="18" y="33" width="12" height="9" rx="2" />
      <rect x="32" y="33" width="12" height="9" rx="2" />
      <path d="M24 15v8M10 33v-6h28v6M24 23v10" />
    </g>
  ),
  flows: (
    <g {...L}>
      <rect x="5" y="19" width="11" height="10" rx="2" />
      <path d="M16 24h5" />
      <path d="m27 14 7 10-7 10-7-10z" />
      <path d="M34 24h3" />
      <circle cx="41" cy="24" r="3" />
    </g>
  ),
  research: (
    <g {...L}>
      <circle cx="21" cy="21" r="11" />
      <path d="m29 29 12 12M16 21h10M21 16v10" />
    </g>
  ),
  empathy: (
    <g {...L}>
      <circle cx="24" cy="24" r="5" />
      <path d="M24 6v8M24 34v8M6 24h8M34 24h8" />
      <circle cx="24" cy="24" r="17" strokeDasharray="2 3.5" />
    </g>
  ),
  usability: (
    <g {...L}>
      <rect x="6" y="9" width="36" height="26" rx="3" />
      <path d="m17 22 5 5 9-10M16 41h16" />
    </g>
  ),
  analysis: (
    <g {...L}>
      <path d="M7 41V7M7 41h34" />
      <path d="m13 31 8-9 6 5 12-15" />
      <circle cx="39" cy="12" r="2" />
    </g>
  ),
  wireframing: (
    <g {...L}>
      <rect x="7" y="7" width="34" height="34" rx="3" strokeDasharray="3 3" />
      <path d="M7 17h34M19 17v24" />
    </g>
  ),
  designsystems: (
    <g {...L}>
      <rect x="6" y="6" width="15" height="15" rx="3" />
      <rect x="27" y="6" width="15" height="15" rx="7.5" />
      <rect x="6" y="27" width="15" height="15" rx="7.5" />
      <path d="m34.5 27 7.5 15H27z" />
    </g>
  ),
  saas: (
    <g {...L}>
      <path d="M14 36a9 9 0 0 1-1-17.9A11 11 0 0 1 34 15a9 9 0 0 1 1 18" />
      <path d="M14 36h21" />
    </g>
  ),
  aiux: (
    <g {...L}>
      <rect x="9" y="9" width="30" height="30" rx="5" />
      <path d="M24 17c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.6-.7 6.3-2.4 7-7z" />
    </g>
  ),
  handoff: (
    <g {...L}>
      <path d="m16 14-9 10 9 10M32 14l9 10-9 10M27 10l-6 28" />
    </g>
  ),
  stakeholder: (
    <g {...L}>
      <circle cx="18" cy="24" r="11" />
      <circle cx="30" cy="24" r="11" />
    </g>
  ),
  calendar: (
    <g {...L}>
      <rect x="8" y="10" width="32" height="30" rx="4" />
      <path d="M8 19h32M17 6v8M31 6v8M16 27h4M24 27h4M16 33h4" />
    </g>
  ),
  layers: (
    <g {...L}>
      <path d="m24 7 18 9-18 9-18-9z" />
      <path d="m6 24 18 9 18-9M6 32l18 9 18-9" />
    </g>
  ),
  screens: (
    <g {...L}>
      <rect x="5" y="12" width="24" height="17" rx="2.5" />
      <rect x="21" y="19" width="22" height="17" rx="2.5" fill="var(--card, #fff)" />
      <path d="M26 25h12M26 30h7" />
    </g>
  ),
  users: (
    <g {...L}>
      <circle cx="17" cy="18" r="5" />
      <circle cx="33" cy="20" r="4" />
      <path d="M7 38c0-6 4.5-10 10-10s10 4 10 10M29 29c5-1 11 2 12 9" />
    </g>
  ),
  spark: (
    <g {...L}>
      <path d="M24 6c1 9 4 12 14 13-10 1-13 4-14 13-1-9-4-12-14-13 10-1 13-4 14-13z" />
      <path d="M36 32c.4 3.5 1.5 4.6 5 5-3.5.4-4.6 1.5-5 5-.4-3.5-1.5-4.6-5-5 3.5-.4 4.6-1.5 5-5z" />
    </g>
  ),
};

export function isBrand(id: string): boolean {
  return id in BRAND;
}

/** Brand logo, concept line icon, or — when a tool has no open-licensed mark — a neutral monogram. */
export default function TechLogo({
  id,
  name,
  symbol,
  size = 48,
  decorative = false,
}: {
  id: string;
  name: string;
  symbol?: string;
  size?: number;
  decorative?: boolean;
}) {
  const brand = BRAND[id];
  if (brand) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={brand.src} alt={decorative ? "" : `${name} logo`} width={size} height={size} loading="lazy" decoding="async" draggable={false} />
    );
  }
  const concept = CONCEPT[id];
  const a11y = decorative ? { "aria-hidden": true } : { role: "img", "aria-label": name };
  if (concept) {
    return (
      <svg viewBox="0 0 48 48" width={size} height={size} {...a11y}>
        {concept}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} {...a11y}>
      <rect x="6" y="6" width="36" height="36" rx="9" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <text x="24" y="30" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="15" fontWeight="500" fill="currentColor">
        {symbol ?? name.slice(0, 2)}
      </text>
    </svg>
  );
}
