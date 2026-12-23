"use client";

import { useState } from "react";
import { FAMILIES, SKILLS, type FamilyId } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import SectionHead, { cv } from "../ui/SectionHead";
import TechLogo, { BRAND, isBrand } from "../ui/TechLogo";

const css = `
.sk-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:clamp(24px,3vw,48px);margin-top:clamp(36px,5vw,64px);align-items:start}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}
.chip{height:38px;padding:0 16px;border-radius:999px;font-size:13.5px;font-weight:500;box-shadow:inset 0 0 0 1px rgba(13,13,13,.18);transition:background .4s var(--ease),color .4s var(--ease),box-shadow .4s var(--ease)}
.chip:hover{box-shadow:inset 0 0 0 1px var(--ink)}
.chip[aria-pressed="true"]{background:var(--ink);color:#fff;box-shadow:none}
.chip small{font-family:var(--font-mono);font-size:10.5px;opacity:.55;margin-left:6px}
.tiles{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:10px}
.tile{position:relative;aspect-ratio:1/1.08;border-radius:16px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);padding:9px 10px 10px;display:flex;flex-direction:column;justify-content:space-between;text-align:left;opacity:0;transform:translateY(14px) scale(.94);transition:opacity .7s var(--ease),transform .7s var(--ease),box-shadow .35s var(--ease),background .35s var(--ease),filter .4s;transition-delay:var(--d,0ms),var(--d,0ms),0ms,0ms,0ms}
.tiles.is-in .tile{opacity:1;transform:none}
.tiles.is-in .tile.dim{opacity:.2;filter:grayscale(1)}
.tile:hover,.tile.is-on{box-shadow:inset 0 0 0 1.5px var(--ink),0 18px 30px -22px rgba(13,13,13,.5);transform:translateY(-3px)!important;transition-delay:0ms}
.tile .z{font-family:var(--font-mono);font-size:10px;color:var(--mute)}
.tile .sym{font-size:clamp(20px,2.3vw,32px);font-weight:700;letter-spacing:-.05em;line-height:1}
.tile .nm{font-size:11px;line-height:1.15;color:var(--ink-2);letter-spacing:-.01em}
.insp{position:sticky;top:96px;border-radius:28px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line),0 40px 60px -40px rgba(13,13,13,.35);padding:26px;min-height:420px;display:flex;flex-direction:column}
.insp .z{font-family:var(--font-mono);font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--mute);display:flex;justify-content:space-between}
.stagebox{position:relative;display:grid;place-items:center;height:190px;margin:10px 0 6px;color:var(--ink)}
.glow{position:absolute;width:190px;height:190px;border-radius:50%;filter:blur(30px);opacity:.2;transition:background .5s var(--ease)}
.logo{position:relative;animation:pop .6s var(--ease) both}
.logo img,.logo svg{display:block;width:150px;height:150px}
@keyframes pop{0%{transform:scale(.6) rotate(-6deg);opacity:0}100%{transform:none;opacity:1}}
.insp h3{font-size:28px;font-weight:700;letter-spacing:-.045em;line-height:1.05}
.insp .fam{font-family:var(--font-mono);font-size:11.5px;letter-spacing:.04em;text-transform:uppercase;color:var(--mute);margin-top:8px}
.insp .used{margin-top:18px;padding-top:16px;border-top:1px solid var(--line);font-size:14px;line-height:1.5;color:var(--ink-2)}
.insp .used b{display:block;font-family:var(--font-mono);font-weight:500;font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--mute);margin-bottom:8px}
.insp .used li{padding:2px 0}
@media (max-width:1099px){.sk-grid{grid-template-columns:minmax(0,1fr)}.insp{position:relative;top:auto;min-height:0}}
@media (max-width:759px){.tiles{grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}.tile{padding:7px 8px}.tile .nm{font-size:10px}}
@media (prefers-reduced-motion:reduce){.tile{opacity:1;transform:none;transition:none}.logo{animation:none}}
`;

const COLS_DESKTOP = 8;

export default function Skills() {
  const [family, setFamily] = useState<FamilyId | "all">("all");
  const [activeId, setActiveId] = useState("figma");
  const [ref, inView] = useInView<HTMLUListElement>({ threshold: 0.1 });
  const active = SKILLS.find((s) => s.id === activeId) ?? SKILLS[0];
  const familyLabel = (id: FamilyId) => FAMILIES.find((f) => f.id === id)?.label ?? "";
  const tint = BRAND[active.id]?.tint;

  return (
    <section id="skills" className="sec" aria-labelledby="skills-h">
      <style>{css}</style>
      <div className="wrap">
        <SectionHead n="02" label="Skills" lead="The periodic table of my" accent="craft." id="skills-h" />
        <p className="rv" style={cv({ "--i": 2, marginTop: 22, maxWidth: 560, color: "var(--mute)", lineHeight: 1.55 })}>
          Every item from the résumé&apos;s Core Competencies and Design &amp; AI Tools lists, as an element. Hover or focus a tile to inspect it.
        </p>

        <div className="sk-grid">
          <div>
            <div className="chips" role="group" aria-label="Filter by family">
              <button className="chip" aria-pressed={family === "all"} onClick={() => setFamily("all")}>
                All<small>{SKILLS.length}</small>
              </button>
              {FAMILIES.map((f) => (
                <button key={f.id} className="chip" aria-pressed={family === f.id} onClick={() => setFamily(f.id)}>
                  {f.label}
                  <small>{SKILLS.filter((s) => s.family === f.id).length}</small>
                </button>
              ))}
            </div>

            <ul ref={ref} className={`tiles ${inView ? "is-in" : ""}`}>
              {SKILLS.map((s, i) => {
                const row = Math.floor(i / COLS_DESKTOP);
                const col = i % COLS_DESKTOP;
                const dim = family !== "all" && s.family !== family;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      className={`tile ${dim ? "dim" : ""} ${activeId === s.id ? "is-on" : ""}`}
                      style={cv({ "--d": `${(row + col) * 40}ms`, width: "100%" })}
                      onMouseEnter={() => setActiveId(s.id)}
                      onFocus={() => setActiveId(s.id)}
                      onClick={() => setActiveId(s.id)}
                      aria-label={`${s.name}, ${familyLabel(s.family)}`}
                      aria-pressed={activeId === s.id}
                    >
                      <span className="z">{String(i + 1).padStart(2, "0")}</span>
                      <span className="sym">{s.symbol}</span>
                      <span className="nm">{s.short}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="insp" aria-live="polite" aria-label="Skill inspector">
            <p className="z">
              <span>No. {String(SKILLS.indexOf(active) + 1).padStart(2, "0")}</span>
              <span>{active.symbol}</span>
            </p>
            <div className="stagebox">
              {tint && <span className="glow" style={{ background: tint }} aria-hidden="true" />}
              <div className="logo" key={active.id}>
                <TechLogo id={active.id} name={active.name} symbol={active.symbol} size={150} decorative />
              </div>
            </div>
            <h3>{active.name}</h3>
            <p className="fam">{familyLabel(active.family)}</p>
            <div className="used">
              {active.usedIn ? (
                <>
                  <b>Mentioned alongside</b>
                  <ul>
                    {active.usedIn.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <>
                  <b>From the résumé</b>
                  {isBrand(active.id) || active.family === "design-tools" || active.family === "ai-tools"
                    ? "Listed under Design & AI Tools."
                    : "Listed under Core Competencies."}
                </>
              )}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
