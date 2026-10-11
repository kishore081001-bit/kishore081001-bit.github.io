"use client";

import { useState, type ReactNode } from "react";
import { PROFILE, PROJECTS } from "@/lib/data";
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
.wbody{position:absolute;left:0;top:0;bottom:0;width:calc(100cqw - 2*96px - 24px);display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:30px;padding:36px 36px 36px 40px;opacity:0;visibility:hidden;transition:opacity .4s var(--ease),visibility 0s .4s}
.pn.is-open .wbody{opacity:1;visibility:visible;transition:opacity .7s var(--ease) .25s,visibility 0s}
.bl{display:flex;flex-direction:column;min-width:0}
.kick{font-family:var(--font-mono);font-size:11.5px;letter-spacing:.05em;text-transform:uppercase;color:var(--mute);display:flex;gap:10px}
.kick b{font-weight:500;color:var(--ink)}
.bl h3{font-size:clamp(28px,3.3vw,50px);font-weight:700;letter-spacing:-.045em;line-height:1;margin-top:16px}
.bl p.d{margin-top:16px;font-size:15.5px;line-height:1.55;color:var(--ink-2);max-width:520px}
.feat{display:grid;grid-template-columns:1fr 1fr;gap:6px 22px;margin-top:20px}
.feat li{position:relative;padding-left:16px;font-size:13.5px;line-height:1.4;color:var(--ink-2)}
.feat li::before{content:"";position:absolute;left:0;top:.5em;width:6px;height:6px;border-radius:50%;background:var(--ink)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto;padding-top:20px}
.tags span{display:inline-flex;align-items:center;height:30px;padding:0 13px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(13,13,13,.16);font-size:12.5px}
.bl .btn{align-self:flex-start;margin-top:16px}
.br{position:relative;min-width:0;border-radius:20px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);overflow:hidden;clip-path:inset(0 0 0 100%);transition:clip-path 1s var(--ease)}
.pn.is-open .br{clip-path:inset(0 0 0 0);transition-delay:.35s}
.ill{position:absolute;top:12px;right:14px;z-index:2;font-family:var(--font-mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--faint)}
/* mini UIs (grayscale, illustrative) */
.mu{position:absolute;inset:34px 18px 18px;display:flex;gap:10px;color:var(--ink)}
.mu .card{background:#fff;border-radius:12px;box-shadow:inset 0 0 0 1px var(--line)}
.msk{display:block;height:8px;border-radius:4px;background:var(--soft)}
.msk.d{background:var(--ink)}
.msk.m{background:#cfccc6}
.mu .mcol{display:flex;flex-direction:column;gap:10px;min-width:0}
.mu .mpad{padding:12px;display:flex;flex-direction:column;gap:8px}
.mpill{display:inline-flex;align-items:center;justify-content:center;height:22px;padding:0 10px;border-radius:999px;font-size:10px;font-weight:500;background:var(--soft);color:var(--ink-2)}
.mpill.dk{background:var(--ink);color:#fff}
.mbars{display:flex;align-items:flex-end;gap:6px;height:70px}
.mbars i{flex:1;border-radius:4px 4px 0 0;background:#cfccc6}
.mbars i:nth-child(3n){background:var(--ink)}
.mrow{display:flex;align-items:center;gap:8px}
.mdot{width:8px;height:8px;border-radius:50%;background:var(--ink)}
.mdot.l{background:#cfccc6}
.mchat{margin-top:auto;display:flex;flex-direction:column;gap:6px}
.mbub{align-self:flex-start;padding:7px 10px;border-radius:12px 12px 12px 3px;background:var(--soft);width:74%}
.mbub.me{align-self:flex-end;border-radius:12px 12px 3px 12px;background:var(--ink);width:56%}
.mwf{border:1.5px dashed #bdbab4;border-radius:10px}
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
 .br{height:230px;clip-path:none}
}
@media (max-width:899px){.pn{overflow:hidden}}
@media (prefers-reduced-motion:reduce){.pn,.br,.wbody,.wbodywrap{transition:none!important}}
`;

function Sk({ w, cls = "" }: { w: string; cls?: string }) {
  return <span className={`msk ${cls}`} style={{ width: w }} />;
}

/** eTRACK+ — invoice list + AI-assisted review with a human decision */
function MockInvoice() {
  return (
    <div className="mu" aria-hidden="true">
      <div className="card mcol mpad" style={{ flex: "0 0 38%" }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="mrow" style={{ opacity: i === 1 ? 1 : 0.55, padding: "6px 8px", borderRadius: 8, background: i === 1 ? "var(--soft)" : "transparent" }}>
            <span className={`mdot ${i === 1 ? "" : "l"}`} />
            <div className="mcol" style={{ gap: 6, flex: 1 }}>
              <Sk w="70%" cls={i === 1 ? "d" : "m"} />
              <Sk w="45%" />
            </div>
          </div>
        ))}
      </div>
      <div className="card mcol mpad" style={{ flex: 1 }}>
        <div className="mrow" style={{ justifyContent: "space-between" }}>
          <Sk w="40%" cls="d" />
          <span className="mpill">AI suggestion</span>
        </div>
        <div className="mwf" style={{ height: 56, marginTop: 4 }} />
        {[0, 1, 2].map((i) => (
          <div key={i} className="mrow" style={{ justifyContent: "space-between" }}>
            <Sk w="34%" />
            <Sk w="22%" cls="m" />
          </div>
        ))}
        <div className="mrow" style={{ marginTop: "auto", gap: 8 }}>
          <span className="mpill dk">Approve</span>
          <span className="mpill">Edit</span>
          <span className="mpill">Flag</span>
        </div>
      </div>
    </div>
  );
}

/** AMC — sidebar, agent setup, monitoring dashboard, chatbot */
function MockConsole() {
  return (
    <div className="mu" aria-hidden="true">
      <div className="card mcol mpad" style={{ flex: "0 0 20%", gap: 12 }}>
        <Sk w="60%" cls="d" />
        {[0, 1, 2, 3, 4].map((i) => (
          <Sk key={i} w={i === 1 ? "90%" : "70%"} cls={i === 1 ? "d" : "m"} />
        ))}
      </div>
      <div className="mcol" style={{ flex: 1 }}>
        <div className="card mpad" style={{ flex: "0 0 auto" }}>
          <div className="mrow" style={{ justifyContent: "space-between" }}>
            <Sk w="36%" cls="d" />
            <span className="mpill">Monitoring</span>
          </div>
          <div className="mbars">
            {[40, 62, 35, 80, 55, 92, 48, 70, 60].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="card mpad" style={{ flex: 1 }}>
          <Sk w="30%" cls="d" />
          {[0, 1].map((i) => (
            <div key={i} className="mrow">
              <span className="mdot" />
              <Sk w="46%" />
              <span className="mpill" style={{ marginLeft: "auto" }}>
                Agent
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="card mpad" style={{ flex: "0 0 24%" }}>
        <Sk w="50%" cls="d" />
        <div className="mchat">
          <span className="mbub">
            <Sk w="90%" />
          </span>
          <span className="mbub me" />
          <span className="mbub">
            <Sk w="70%" />
          </span>
        </div>
      </div>
    </div>
  );
}

/** Client projects — brief → flow → wireframe → hi-fi */
function MockFlow() {
  return (
    <div className="mu" aria-hidden="true" style={{ flexDirection: "column", gap: 12 }}>
      <div className="mrow" style={{ gap: 8, justifyContent: "space-between" }}>
        {["Flow", "Wireframe", "Prototype", "Hi-fi"].map((t, i) => (
          <span key={t} className={`mpill ${i === 3 ? "dk" : ""}`}>
            {t}
          </span>
        ))}
      </div>
      <div className="mrow" style={{ gap: 12, flex: 1, alignItems: "stretch" }}>
        <div className="card mpad mwf" style={{ flex: 1, background: "transparent", boxShadow: "none" }}>
          <div className="mwf" style={{ height: 30 }} />
          <div className="mwf" style={{ height: "38%" }} />
          <div className="mrow" style={{ gap: 6 }}>
            <div className="mwf" style={{ height: 24, flex: 1 }} />
            <div className="mwf" style={{ height: 24, flex: 1 }} />
          </div>
        </div>
        <div className="card mpad" style={{ flex: 1 }}>
          <Sk w="55%" cls="d" />
          <div style={{ height: "38%", borderRadius: 10, background: "linear-gradient(135deg,#d9d7d2,#f1efeb)" }} />
          <div className="mrow" style={{ gap: 6 }}>
            <span className="mpill dk" style={{ flex: 1 }}>
              &nbsp;
            </span>
            <span className="mpill" style={{ flex: 1 }}>
              &nbsp;
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

const MOCKS: Record<string, ReactNode> = {
  etrack: <MockInvoice />,
  amc: <MockConsole />,
  clients: <MockFlow />,
};

export default function Work() {
  const [open, setOpen] = useState(0);

  return (
    <section id="work" className="sec" aria-labelledby="work-h">
      <style>{css}</style>
      <div className="wrap">
        <SectionHead n="03" label="Selected work" lead="Things I've" accent="designed." id="work-h" />
        <div className="wk">
          {PROJECTS.map((p, i) => {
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
                        <a className="btn btn-ghost" href={PROFILE.behance} target="_blank" rel="noopener noreferrer" tabIndex={isOpen ? 0 : -1}>
                          More on Behance ↗
                        </a>
                      </div>
                      <div className="br">
                        <span className="ill">Illustrative UI</span>
                        {MOCKS[p.id]}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
