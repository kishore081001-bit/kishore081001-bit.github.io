"use client";

import { useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";
import { cv } from "../ui/SectionHead";

const css = `
.ct{padding-bottom:0}
.ct-h{margin-top:6px;font-size:clamp(46px,9.4vw,152px);line-height:.94;letter-spacing:-.055em;font-weight:700}
.ct-h .ln{display:block}
.ct-h .ch{display:inline-block;white-space:pre}
.ct-h .ch:hover{animation:hop .55s var(--ease)}
@keyframes hop{0%{transform:none}35%{transform:translateY(-.16em)}100%{transform:none}}
.ct-h .acc{display:inline-block}
.ct-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:40px;align-items:end;margin-top:clamp(40px,7vw,88px)}
.ct-mail{display:flex;align-items:center;flex-wrap:wrap;gap:14px}
.ct-mail a.big{font-size:clamp(24px,4.2vw,64px);font-weight:600;letter-spacing:-.045em;line-height:1.05;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.14em;text-decoration-color:rgba(13,13,13,.28);transition:text-decoration-color .4s var(--ease);word-break:break-word}
.ct-mail a.big:hover{text-decoration-color:var(--ink)}
.copy-chip{height:36px;padding:0 15px;border-radius:999px;font-size:13px;font-weight:500;box-shadow:inset 0 0 0 1px rgba(13,13,13,.22);transition:background .4s var(--ease),color .4s var(--ease),box-shadow .4s var(--ease)}
.copy-chip:hover,.copy-chip.ok{background:var(--ink);color:#fff;box-shadow:none}
.ct-links{display:flex;flex-wrap:wrap;gap:10px 28px;margin-top:28px}
.ct-links a{display:inline-flex;align-items:center;gap:8px;font-size:17px;font-weight:500;letter-spacing:-.02em;padding:6px 0;border-bottom:1px solid rgba(13,13,13,.2);transition:border-color .4s var(--ease)}
.ct-links a:hover{border-color:var(--ink)}
.ct-links small{font-family:var(--font-mono);font-size:11px;font-weight:400;color:var(--mute);letter-spacing:.04em;text-transform:uppercase}
.badge{position:relative;width:148px;height:148px;display:grid;place-items:center;flex:none}
.badge svg{position:absolute;inset:0;animation:spin 22s linear infinite}
.badge text{font-family:var(--font-mono);font-size:11.5px;letter-spacing:.2em;fill:var(--ink);text-transform:uppercase}
.badge b{display:grid;place-items:center;width:54px;height:54px;border-radius:50%;background:var(--ink);color:#fff;font-size:20px;font-weight:400}
@keyframes spin{to{transform:rotate(360deg)}}
.ft{margin-top:clamp(72px,12vh,140px);display:flex;flex-wrap:wrap;gap:12px 28px;align-items:center;justify-content:space-between;padding:26px 0 32px;border-top:1px solid var(--line);font-size:13.5px;color:var(--mute)}
.ft a{transition:color .3s}
.ft a:hover{color:var(--ink)}
@media (max-width:759px){.ct-row{grid-template-columns:minmax(0,1fr)}.badge{width:112px;height:112px}.badge b{width:42px;height:42px;font-size:16px}}
@media (prefers-reduced-motion:reduce){.badge svg{animation:none}.ct-h .ch:hover{animation:none}}
`;

function Letters({ text, i0 = 0 }: { text: string; i0?: number }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span className="ch" key={i + i0} aria-hidden="true">
          {c}
        </span>
      ))}
    </>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // fallback for browsers without async clipboard access
      const ta = document.createElement("textarea");
      ta.value = PROFILE.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        /* ignore */
      }
      ta.remove();
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1900);
  }

  return (
    <section id="contact" className="sec ct" aria-labelledby="ct-h">
      <style>{css}</style>
      <div className="wrap">
        <p className="tag rv">
          <b>06</b> — Contact
        </p>
        <h2 className="ct-h" id="ct-h" aria-label="Let's build something together.">
          <span className="rv-mask" style={cv({ "--i": 1 })}>
            <span className="ln">
              <Letters text="Let's build" />
            </span>
          </span>
          <span className="rv-mask" style={cv({ "--i": 2 })}>
            <span className="ln">
              <Letters text="something " />
              <em className="acc" aria-hidden="true">
                <Letters text="together." i0={50} />
              </em>
            </span>
          </span>
        </h2>

        <div className="ct-row">
          <div>
            <div className="ct-mail rv" style={cv({ "--i": 1 })}>
              <a className="big" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <button type="button" className={`copy-chip ${copied ? "ok" : ""}`} onClick={copy}>
                {copied ? "Copied ✓" : "Copy"}
              </button>
              <span className="sr-only" aria-live="polite" role="status">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>
            <div className="ct-links rv" style={cv({ "--i": 2 })}>
              <a href={PROFILE.phoneHref}>
                <small>Phone</small> {PROFILE.phone}
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                <small>Social</small> LinkedIn ↗
              </a>
              <a href={PROFILE.behance} target="_blank" rel="noopener noreferrer">
                <small>Portfolio</small> Behance ↗
              </a>
            </div>
          </div>
          <div className="badge rv" style={cv({ "--i": 3 })} aria-hidden="true">
            <svg viewBox="0 0 148 148">
              <defs>
                <path id="circ" d="M74 74 m-58 0 a58 58 0 1 1 116 0 a58 58 0 1 1 -116 0" />
              </defs>
              <text>
                <textPath href="#circ">say hello • say hello • say hello • </textPath>
              </text>
            </svg>
            <b>↗</b>
          </div>
        </div>

        <footer className="ft">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <a href="#top" onClick={(e) => (e.preventDefault(), scrollToTarget("top"))}>
            Back to top ↑
          </a>
          <span>Built with Next.js</span>
        </footer>
      </div>
    </section>
  );
}
