"use client";

import { useEffect, useRef, useState } from "react";
import { HIGHLIGHTS, type Highlight } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import TechLogo from "../ui/TechLogo";

const css = `
.hl{position:relative;--travel:0px;height:calc(100svh + var(--travel))}
.hl-pin{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:clamp(24px,5vh,56px)}
.hl-head{padding-inline:var(--gutter);max-width:calc(1320px + var(--gutter)*2);width:100%;margin-inline:auto}
.hl-head .h2{font-size:clamp(34px,5vw,72px)}
.hl-prog{margin-top:22px;height:2px;border-radius:2px;background:var(--line);overflow:hidden}
.hl-prog i{display:block;height:100%;background:var(--ink);transform-origin:0 50%;transform:scaleX(var(--hp,0))}
.hl-view{width:100%}
.hl-track{display:flex;align-items:stretch;gap:clamp(16px,2vw,28px);padding:22px max(var(--gutter),calc((100vw - 1320px)/2 + var(--gutter))) 40px;width:max-content;will-change:transform}
.hl-card{position:relative;flex:none;width:clamp(340px,40vw,540px);height:clamp(260px,36vh,310px);padding:22px 26px 24px;border-radius:28px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line),0 20px 40px -34px rgba(13,13,13,.25);display:flex;flex-direction:column;justify-content:space-between;transition:transform .8s var(--ease),box-shadow .8s var(--ease)}
.hl-card.is-c{transform:translateY(-12px);box-shadow:inset 0 0 0 1px rgba(13,13,13,.14),0 50px 70px -40px rgba(13,13,13,.45)}
.hl-top{display:flex;align-items:flex-start;justify-content:space-between}
.hl-tile{position:relative;display:grid;place-items:center;width:72px;height:72px;border-radius:20px;background:var(--paper);box-shadow:inset 0 0 0 1px var(--line);color:var(--ink)}
.hl-tile::before{content:"";position:absolute;inset:-10px;border-radius:50%;background:radial-gradient(closest-side,rgba(13,13,13,.1),transparent);opacity:.35;transition:opacity .8s var(--ease)}
.hl-card.is-c .hl-tile::before{opacity:1}
.hl-tile svg{position:relative;width:38px;height:38px}
.hl-i{font-family:var(--font-mono);font-size:12px;color:var(--mute)}
.hl-bot{display:flex;align-items:flex-end;justify-content:space-between;gap:16px}
.hl-txt{min-width:0}
.hl-lb{font-size:19px;font-weight:600;letter-spacing:-.03em;line-height:1.15}
.hl-cp{margin-top:6px;font-size:14px;line-height:1.45;color:var(--ink-2);max-width:230px}
.hl-dt{margin-top:10px;font-family:var(--font-mono);font-size:11px;letter-spacing:.03em;color:var(--mute)}
.hl-num{font-size:clamp(64px,8vw,116px);line-height:.82;font-weight:700;letter-spacing:-.07em;font-variant-numeric:tabular-nums;white-space:nowrap}
.hl-end{flex:none;display:flex;align-items:center;padding:0 clamp(28px,6vw,90px) 0 20px;font-family:var(--font-serif);font-style:italic;font-size:clamp(34px,4vw,56px);color:var(--mute);white-space:nowrap}
@media (max-width:599px){.hl-card{width:min(340px,86vw);padding:20px 20px 22px}.hl-cp{max-width:170px;font-size:13px}.hl-num{font-size:68px}}
@media (prefers-reduced-motion:reduce){
 .hl{height:auto!important}
 .hl-pin{position:static;height:auto;padding-block:clamp(96px,14vh,160px)}
 .hl-view{overflow-x:auto;scroll-snap-type:x proximity}
 .hl-track{transform:none!important}
 .hl-card{scroll-snap-align:center}
}
`;

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

function Count({ h, on }: { h: Highlight; on: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on || h.value === undefined) return;
    const target = h.value;
    if (prefersReducedMotion()) {
      setN(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / 1400);
      setN(Math.round(target * easeOutQuart(p)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on, h.value]);

  if (h.value === undefined) return <span className="hl-num">{h.text}</span>;
  return (
    <span className="hl-num">
      <span aria-hidden="true">
        {n}
        {h.suffix ?? ""}
      </span>
      <span className="sr-only">
        {h.value}
        {h.suffix ?? ""}
      </span>
    </span>
  );
}

export default function Highlights() {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState<boolean[]>(() => HIGHLIGHTS.map(() => false));
  const [center, setCenter] = useState(0);

  useEffect(() => {
    const el = outer.current;
    const tr = track.current;
    if (!el || !tr) return;
    const reduced = prefersReducedMotion();
    let travel = 0;
    let raf = 0;

    const measure = () => {
      travel = Math.max(0, tr.scrollWidth - window.innerWidth);
      el.style.setProperty("--travel", `${travel}px`);
    };
    const update = () => {
      raf = 0;
      let p = 0;
      if (!reduced) {
        const r = el.getBoundingClientRect();
        p = travel > 0 ? Math.min(1, Math.max(0, -r.top / travel)) : 0;
        tr.style.transform = `translate3d(${(-p * travel).toFixed(1)}px,0,0)`;
      }
      el.style.setProperty("--hp", String(p));
      // card nearest the viewport centre
      const mid = window.innerWidth / 2;
      let best = 0;
      let bestD = Infinity;
      Array.from(tr.querySelectorAll<HTMLElement>("[data-card]")).forEach((c, i) => {
        const b = c.getBoundingClientRect();
        const d = Math.abs(b.left + b.width / 2 - mid);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      setCenter((prev) => (prev === best ? prev : best));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      on();
    };
    measure();
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(tr);

    // count up the first time each card is seen
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.card);
            setSeen((s) => (s[i] ? s : s.map((v, j) => (j === i ? true : v))));
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.5 },
    );
    tr.querySelectorAll("[data-card]").forEach((c) => io.observe(c));
    // fonts / layout settle
    const t = setTimeout(onResize, 400);

    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
      io.disconnect();
      clearTimeout(t);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="highlights" ref={outer} className="hl" aria-labelledby="hl-h">
      <style>{css}</style>
      <div className="hl-pin">
        <div className="hl-head">
          <p className="tag">
            <b>05</b> — Highlights
          </p>
          <h2 className="h2" id="hl-h">
            By the <em className="acc">numbers.</em>
          </h2>
          <div className="hl-prog" aria-hidden="true">
            <i />
          </div>
        </div>
        <div className="hl-view">
          <div className="hl-track" ref={track}>
            {HIGHLIGHTS.map((h, i) => (
              <article key={h.label} data-card={i} className={`hl-card ${center === i ? "is-c" : ""}`} aria-label={`${h.text ?? `${h.value}${h.suffix ?? ""}`} ${h.label}`}>
                <div className="hl-top">
                  <span className="hl-tile">
                    <TechLogo id={h.icon} name={h.label} size={38} decorative />
                  </span>
                  <span className="hl-i">
                    {String(i + 1).padStart(2, "0")} / {String(HIGHLIGHTS.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="hl-bot">
                  <div className="hl-txt">
                    <p className="hl-lb">{h.label}</p>
                    <p className="hl-cp">{h.caption}</p>
                    <p className="hl-dt">{h.detail}</p>
                  </div>
                  <Count h={h} on={seen[i]} />
                </div>
              </article>
            ))}
            <div className="hl-end" aria-hidden="true">
              and counting →
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
