import type { CSSProperties } from "react";

export const cv = (vars: Record<string, string | number>) => vars as CSSProperties;

/** Mono index + label above a bold heading that ends in one serif-italic word. */
export default function SectionHead({
  n,
  label,
  lead,
  accent,
  id,
}: {
  n: string;
  label: string;
  lead: string;
  accent: string;
  id?: string;
}) {
  return (
    <header>
      <p className="tag rv">
        <b>{n}</b> — {label}
      </p>
      <h2 className="h2" id={id}>
        <span className="rv-mask" style={cv({ "--i": 1 })}>
          <span className="ln">
            {lead} <em className="acc">{accent}</em>
          </span>
        </span>
      </h2>
    </header>
  );
}
