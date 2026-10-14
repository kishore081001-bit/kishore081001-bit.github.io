"use client";

import { useState } from "react";
import { PROFILE, PROJECTS, PROJECT_GROUPS, type Project } from "@/lib/data";
import SectionHead from "../ui/SectionHead";

const css = `
.wk{display:flex;gap:12px;height:min(78svh,600px);margin-top:clamp(36px,5vw,64px);container-type:inline-size}
.pn{--sp:96px;position:relative;flex:0 0 var(--sp);flex-grow:0;border-radius:28px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;transition:flex-grow .8s var(--ease),box-shadow .6s var(--ease)}
.pn.is-open{flex-grow:1;box-shadow:inset 0 0 0 1px var(--line),0 50px 80px -50px rgba(13,13,13,.45)}
.spine{position:absolute;inset:0;width:var(--sp);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:22px 0;text-align:center;transition:opacity .4s var(--ease),background .4s var(--ease)}
.pn:not(.is-open) .spine:hover{background:rgba(13,13,13,.03)}
.pn.is-open .spine{opacity:0;visibility:hidden;pointer-events:none;transition:opacity .3s,visibility 0s .3s}
.spine .n{font-family:var(--font-mono);font-size:12px;color:var(--mute)}
.spine .t{writing-mode:vertical-rl;transform:rotate(180deg);font-size:19px;font-weight:600;letter-spacing:-.03em;white-space:nowrap;max-height:calc(100% - 120px);overflow:hidden;text-overflow:ellipsis}
.plus{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(13,13,13,.2);font-size:18px;line-height:1;transition:transform .6s var(--ease),background .4s var(--ease),color .4s var(--ease)}
.spine:hover .plus{transform:rotate(90deg);background:var(--ink);color:#fff}
.wbody{position:absolute;left:0;top:0;bottom:0;width:calc(100cqw - (var(--n,3) - 1)*108px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:30px;padding:36px 36px 36px 40px;opacity:0;visibility:hidden;transition:opacity .4s var(--ease),visibility 0s .4s}
.pn.is-open .wbody{opacity:1;visibility:visible;transition:opacity .7s var(--ease) .25s,visibility 0s}
.bl{display:flex;flex-direction:column;min-width:0}
.kick{font-family:var(--font-mono);font-size:11.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--mute);display:flex;gap:10px}
.kick b{font-weight:500;color:var(--ink)}
.bl h3{font-size:clamp(26px,2.7vw,42px);font-weight:700;letter-spacing:-.045em;line-height:1;margin-top:16px}
.bl p.d{margin-top:16px;font-size:15.5px;line-height:1.55;color:var(--ink-2);max-width:520px}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:6px 22px;margin-top:20px}
.feat li{position:relative;padding-left:16px;font-size:13.5px;line-height:1.4;color:var(--ink-2)}
.feat li::before{content:"";position:absolute;left:0;top:.5em;width:6px;height:6px;border-radius:50%;background:var(--ink)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:20px}
.tags span{display:inline-flex;align-items:center;height:30px;padding:0 13px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(13,13,13,.16);font-size:12.5px}
.bl .btn{align-self:flex-start;margin-top:16px}
.br{position:relative;min-width:0;border-radius:20px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;clip-path:inset(0 0 0 100%);transition:clip-path 1s var(--ease)}
.pn.is-open .br{clip-path:inset(0 0 0 0);transition-delay:.35s}
/* stat panel (figures stated in the résumé) */
.grp{margin-top:clamp(36px,5vw,64px)}
.grp + .grp{margin-top:clamp(48px,6vw,88px)}
.grp-h{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid var(--line)}
.grp-h h3{font-size:clamp(20px,2vw,28px);font-weight:700;letter-spacing:-.035em}
.grp-h span{font-family:var(--font-mono);font-size:11.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--mute)}
.grp .wk{margin-top:18px}
.wk-more{margin-top:clamp(32px,4vw,56px);display:flex;justify-content:center}
.stats{text-align:left;align-items:flex-start;position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:clamp(10px,2.4vh,22px);padding:34px clamp(18px,2.4vw,34px)}
.st{width:100%;display:flex;align-items:baseline;gap:14px;padding-bottom:clamp(10px,2.4vh,20px);border-bottom:1px solid var(--line)}
.st:last-child{border-bottom:0;padding-bottom:0}
.st b{font-size:clamp(44px,5.2vw,84px);line-height:.9;font-weight:700;letter-spacing:-.06em;font-variant-numeric:tabular-nums;white-space:nowrap}
.st span{font-family:var(--font-mono);font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--mute);line-height:1.35}
@media (max-width:899px){
 .wk{flex-direction:column;height:auto;gap:10px}
 .pn{flex:none;border-radius:22px}
 .pn.is-open{box-shadow:inset 0 0 0 1px var(--line),0 40px 60px -40px rgba(13,13,13,.4)}
 .spine{position:relative;inset:auto;width:100%;height:76px;flex-direction:row;padding:0 20px;gap:16px}
 .spine .t{writing-mode:horizontal-tb;transform:none;flex:1;text-align:left;font-size:17px;max-height:none;overflow:hidden;text-overflow:ellipsis}
 .pn.is-open .spine{opacity:1;visibility:visible;pointer-events:auto}
 .pn.is-open .spine .plus{transform:rotate(45deg)}
 .wbodywrap{display:grid;grid-template-rows:0fr;transition:grid-template-rows .8s var(--ease)}
 .pn.is-open .wbodywrap{grid-template-rows:1fr}
 .wbodywrap > div{overflow:hidden;min-height:0}
 .wbody{position:relative;width:auto;grid-template-columns:minmax(0,1fr);padding:4px 20px 22px;gap:22px}
 .feat{grid-template-columns:1fr 1fr}
 .br{height:auto;min-height:0;clip-path:none}
 .stats{position:relative;inset:auto;align-items:flex-start;flex-direction:row;flex-wrap:wrap;gap:14px 28px;padding:22px 20px}
 .st{border-bottom:0;padding-bottom:0;flex-direction:column;align-items:flex-start;gap:6px}
 .st b{font-size:48px}
}
@media (max-width:899px){.pn{overflow:hidden}}
@media (prefers-reduced-motion:reduce){.pn,.br,.wbody,.wbodywrap{transition:none!important}}
`;

function Accordion({ items, label }: { items: Project[]; label: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="wk" style={{ "--n": items.length } as React.CSSProperties} role="group" aria-label={label}>
      {items.map((p, i) => {
        const isOpen = open === i;
        return (
          <article key={p.id} className={`pn ${isOpen ? "is-open" : ""}`} onMouseEnter={() => matchMedia("(hover:hover)").matches && window.innerWidth >= 900 && setOpen(i)}>
            <button
              type="button"
              className="spine"
              aria-expanded={isOpen}
              aria-controls={`pn-${p.id}`}
              aria-label={`${p.title}${isOpen ? " (open)" : ""}`}
              onClick={() => setOpen(i)}
              onFocus={() => setOpen(i)}
            >
              <span className="n">{p.index}</span>
              <span className="t">{p.title}</span>
              <span className="plus" aria-hidden="true">
                +
              </span>
            </button>
            <div className="wbodywrap" id={`pn-${p.id}`} role="region" aria-label={p.title}>
              <div>
                <div className="wbody">
                  <div className="bl">
                    <p className="kick">
                      <b>{p.index}</b> {p.kicker}
                    </p>
                    <h3>{p.title}</h3>
                    <p className="d">{p.description}</p>
                    <ul className="feat">
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                    <div className="tags">
                      {p.tags.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="br">
                    <div className="stats">
                      {p.stats.map((s) => (
                        <div className="st" key={s.label}>
                          <b>
                            {s.value}
                            {s.suffix ?? ""}
                          </b>
                          <span>{s.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export default function Work() {
  return (
    <section id="work" className="sec" aria-labelledby="work-h">
      <style>{css}</style>
      <div className="wrap">
        <SectionHead n="03" label="Selected work" lead="Things I've" accent="designed." id="work-h" />
        {PROJECT_GROUPS.map((g) => {
          const items = PROJECTS.filter((p) => p.group === g.id);
          return (
            <div className="grp" key={g.id}>
              <div className="grp-h">
                <h3>{g.label}</h3>
                <span>
                  {String(items.length).padStart(2, "0")} · {g.note}
                </span>
              </div>
              <Accordion items={items} label={g.label} />
            </div>
          );
        })}
        <div className="wk-more">
          <a className="btn btn-primary" href={PROFILE.behance} target="_blank" rel="noopener noreferrer">
            See more work on Behance ↗
          </a>
        </div>
      </div>
    </section>
  );
}
