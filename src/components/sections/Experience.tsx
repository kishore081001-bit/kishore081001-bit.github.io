"use client";

import { useEffect, useRef, useState } from "react";
import { TIMELINE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";
import SectionHead, { cv } from "../ui/SectionHead";

const css = `
.ex-wrap{--yr:150px;position:relative;margin-top:clamp(40px,6vw,80px);max-width:980px}
.ex-spine{position:absolute;left:calc(var(--yr) + 17px);top:8px;bottom:8px;width:2px;background:var(--line);border-radius:2px}
.ex-fill{position:absolute;inset:0;background:var(--ink);transform-origin:50% 0;transform:scaleY(var(--p,0));border-radius:2px}
.ex-item{position:relative;display:grid;grid-template-columns:var(--yr) 36px minmax(0,1fr);padding-bottom:clamp(40px,6vw,72px)}
.ex-item:last-child{padding-bottom:40px}
.ex-yr{padding-top:4px;font-family:var(--font-mono);font-size:12.5px;letter-spacing:.02em;line-height:1.5;color:var(--faint);transition:color .6s var(--ease)}
.ex-dot{position:relative;display:flex;justify-content:center;padding-top:7px}
.ex-dot i{position:relative;z-index:1;width:12px;height:12px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 2px var(--faint);transition:background .6s var(--ease),box-shadow .6s var(--ease),transform .6s var(--ease)}
.ex-c{opacity:.32;transform:translateY(8px);transition:opacity .8s var(--ease),transform .8s var(--ease)}
.ex-item.lit .ex-c{opacity:1;transform:none}
.ex-item.lit .ex-yr{color:var(--ink)}
.ex-item.lit .ex-dot i{background:var(--ink);box-shadow:0 0 0 5px rgba(13,13,13,.1);transform:scale(1.15)}
.ex-k{display:inline-flex;align-items:center;height:24px;padding:0 10px;border-radius:999px;font-family:var(--font-mono);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;box-shadow:inset 0 0 0 1px rgba(13,13,13,.2);color:var(--ink-2)}
.ex-c h3{margin-top:14px;font-size:clamp(24px,2.8vw,38px);line-height:1.08;letter-spacing:-.04em;font-weight:700}
.ex-pl{margin-top:8px;font-size:15.5px;color:var(--mute)}
.ex-c p.tx{margin-top:16px;max-width:640px;font-size:15.5px;line-height:1.6;color:var(--ink-2)}
.ex-c ul{margin-top:16px;max-width:640px;display:flex;flex-direction:column;gap:10px}
.ex-c li{position:relative;padding-left:20px;font-size:15.5px;line-height:1.55;color:var(--ink-2)}
.ex-c li::before{content:"";position:absolute;left:0;top:.65em;width:8px;height:1.5px;background:var(--ink)}
.ex-next{margin-left:calc(var(--yr) + 36px);display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;padding:28px 30px;border-radius:24px;border:1.5px dashed rgba(13,13,13,.28);transition:background .5s var(--ease),border-color .5s var(--ease)}
.ex-next:hover{background:#fff;border-color:var(--ink)}
.ex-next b{font-size:clamp(22px,2.4vw,32px);letter-spacing:-.04em;font-weight:700}
.ex-next b em{font-family:var(--font-serif);font-weight:400;color:var(--mute);letter-spacing:-.02em}
.ex-next span.go{font-size:14px;font-weight:500}
@media (max-width:719px){
 .ex-wrap{--yr:0px}
 .ex-item{grid-template-columns:30px minmax(0,1fr)}
 .ex-yr{grid-column:2;grid-row:1;padding:0 0 10px}
 .ex-dot{grid-column:1;grid-row:1 / span 2;justify-content:flex-start}
 .ex-c{grid-column:2}
 .ex-spine{left:5px}
 .ex-next{margin-left:30px}
}
@media (prefers-reduced-motion:reduce){.ex-c,.ex-dot i,.ex-yr{transition:none}.ex-c{opacity:1;transform:none}.ex-fill{transition:none}}
`;

export default function Experience() {
  const [ref, progress] = useScrollProgress<HTMLDivElement>(0.62);
  const list = useRef<HTMLOListElement>(null);
  const [lit, setLit] = useState<boolean[]>(() => TIMELINE.map(() => false));

  // light each stop when the drawn spine reaches it
  useEffect(() => {
    const ol = list.current;
    const wrap = ref.current;
    if (!ol || !wrap) return;
    const h = wrap.getBoundingClientRect().height;
    const next = Array.from(ol.children).map((li) => {
      const el = li as HTMLElement;
      return (el.offsetTop + 12) / h <= progress + 0.005;
    });
    setLit((prev) => (prev.every((v, i) => v === next[i]) ? prev : next));
  }, [progress, ref]);

  return (
    <section id="experience" className="sec" aria-labelledby="exp-h">
      <style>{css}</style>
      <div className="wrap">
        <SectionHead n="04" label="Education & experience" lead="The path so" accent="far." id="exp-h" />
        <div className="ex-wrap" ref={ref} style={cv({ "--p": progress })}>
          <div className="ex-spine" aria-hidden="true">
            <div className="ex-fill" />
          </div>
          <ol className="ex-list" ref={list}>
            {TIMELINE.map((t, i) => (
              <li key={t.title} className={`ex-item ${lit[i] ? "lit" : ""}`}>
                <p className="ex-yr">{t.period}</p>
                <div className="ex-dot" aria-hidden="true">
                  <i />
                </div>
                <div className="ex-c">
                  <span className="ex-k">{t.kind}</span>
                  <h3>{t.title}</h3>
                  <p className="ex-pl">{t.place}</p>
                  {t.text && <p className="tx">{t.text}</p>}
                  {t.points && (
                    <ul>
                      {t.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <a
            className="ex-next rv"
            href="#contact"
            onClick={(e) => (e.preventDefault(), scrollToTarget("contact"))}
            aria-label="Next — your team? Get in touch"
          >
            <b>
              Next — <em>Your team?</em>
            </b>
            <span className="go">Let&apos;s talk →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
