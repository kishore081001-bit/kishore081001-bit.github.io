"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import { scrollToTarget } from "@/lib/scroll";
import { cv } from "../ui/SectionHead";

const css = `
.hero{--vh:min(96svh,1040px);--vw:calc(var(--vh)*.8);--gap:calc(var(--vw)*.5);position:relative;min-height:100svh;display:grid;place-items:center;padding-inline:var(--gutter);overflow:clip}
.stage{position:relative;height:var(--vh);aspect-ratio:768/960}
.stage video{display:block;width:100%;height:100%;object-fit:cover;mix-blend-mode:multiply;background:transparent;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 14%,#000 86%,transparent 100%),linear-gradient(to top,transparent 0,#000 9%);-webkit-mask-composite:source-in;mask-image:linear-gradient(to right,transparent 0,#000 14%,#000 86%,transparent 100%),linear-gradient(to top,transparent 0,#000 9%);mask-composite:intersect}
.copy{position:absolute;inset:0;z-index:2;padding:12svh var(--gutter) 0;display:grid;grid-template-columns:1fr 1fr;column-gap:var(--gap);align-content:center;pointer-events:none}
.copy > *{pointer-events:auto}
.meta{grid-column:1/-1;display:flex;justify-content:space-between;gap:var(--gap);font-family:var(--font-mono);font-size:12px;letter-spacing:.04em;text-transform:uppercase;color:var(--mute);margin-bottom:18px}
.h1{grid-column:1/-1;display:flex;justify-content:space-between;gap:var(--gap);font-size:clamp(48px,6.6vw,112px);line-height:1;letter-spacing:-.05em;font-weight:700}
.h1 .r .ln{font-family:var(--font-serif);font-style:italic;font-weight:400;letter-spacing:-.03em;color:var(--ink-2)}
.ctas{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.tl{margin-top:30px;justify-self:end;text-align:right;max-width:340px;font-size:15px;line-height:1.55;color:var(--ink-2)}
.tl span{display:block;margin-top:10px;font-family:var(--font-mono);font-size:12px;letter-spacing:.02em;color:var(--mute)}
.snd{position:absolute;z-index:3;right:var(--gutter);bottom:36px;width:46px;height:46px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;transition:transform .4s var(--ease),background .4s var(--ease)}
.snd:hover{transform:scale(1.08);background:#2a2a2a}
.snd svg{display:block}
.snd.ping::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:1.5px solid rgba(13,13,13,.4);animation:ping 2s var(--ease) infinite}
@keyframes ping{0%{transform:scale(.85);opacity:.9}100%{transform:scale(1.5);opacity:0}}
@media (max-width:899px){
 .hero{display:flex;flex-direction:column;justify-content:flex-start;padding-top:76px;padding-bottom:56px;--vh:62svh}
 .copy{position:relative;inset:auto;padding:0;display:flex;flex-direction:column;align-items:center;text-align:center;margin-top:12px}
 .meta{justify-content:center;gap:14px;margin-bottom:14px}
 .h1{justify-content:center;gap:.28em;font-size:clamp(44px,13vw,84px);flex-wrap:wrap}
 .ctas{justify-content:center;margin-top:24px}
 .tl{justify-self:center;text-align:center;margin-top:24px}
 .snd{right:var(--gutter);bottom:auto;top:calc(76px + var(--vh) - 56px)}
}
@media (prefers-reduced-motion:reduce){.snd.ping::after{animation:none;display:none}}
`;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const userMuted = useRef(false); // visitor explicitly turned sound off
  const unlocked = useRef(false);
  const visible = useRef(true);

  // Try to start with sound; fall back to muted playback if the browser refuses.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (prefersReducedMotion()) {
      setBlocked(false);
      return;
    }
    v.muted = false;
    v.play()
      .then(() => {
        unlocked.current = true;
        setSoundOn(true);
      })
      .catch(() => {
        v.muted = true;
        v.play().catch(() => undefined);
        setSoundOn(false);
        setBlocked(true);
      });
  }, []);

  // Unlock sound on the first interaction (ignoring the sound button itself).
  useEffect(() => {
    const unlock = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("[data-sound-btn]")) return;
      const v = video.current;
      if (!v || unlocked.current || userMuted.current || prefersReducedMotion()) return;
      unlocked.current = true;
      v.muted = false;
      setSoundOn(true);
      setBlocked(false);
      if (visible.current) v.play().catch(() => undefined);
    };
    const evts = ["pointerdown", "keydown", "touchend"] as const;
    evts.forEach((n) => window.addEventListener(n, unlock, { once: false, passive: true }));
    return () => evts.forEach((n) => window.removeEventListener(n, unlock));
  }, []);

  // Pause (and silence the voice) when the hero is mostly out of view; resume on return.
  useEffect(() => {
    const el = root.current;
    const v = video.current;
    if (!el || !v) return;
    const sync = () => {
      if (prefersReducedMotion() && v.paused) return;
      if (visible.current && !document.hidden) v.play().catch(() => undefined);
      else v.pause();
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.intersectionRatio >= 0.35;
        sync();
      },
      { threshold: [0, 0.35, 0.6, 1] },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  const toggle = useCallback(() => {
    const v = video.current;
    if (!v) return;
    unlocked.current = true;
    if (v.paused || v.muted) {
      userMuted.current = false;
      v.muted = false;
      v.play().catch(() => undefined);
      setSoundOn(true);
      setBlocked(false);
    } else {
      userMuted.current = true;
      v.muted = true;
      setSoundOn(false);
    }
  }, []);

  return (
    <section id="top" ref={root} className="hero" aria-label="Introduction">
      <style>{css}</style>
      <div className="stage">
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero/poster.jpg"
          aria-label={`${PROFILE.name} introducing himself — a looping 3D avatar video`}
        >
          <source src="/hero/hero.webm" type="video/webm" />
          <source src="/hero/hero.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="copy">
        <p className="meta rv">
          <span>{PROFILE.altRole}</span>
          <span>{PROFILE.location}</span>
        </p>
        <h1 className="h1" aria-label={`${PROFILE.role}.`}>
          <span className="l rv-mask" style={cv({ "--i": 1 })} aria-hidden="true">
            <span className="ln">UX UI</span>
          </span>
          <span className="r rv-mask" style={cv({ "--i": 2 })} aria-hidden="true">
            <span className="ln">Designer.</span>
          </span>
        </h1>
        <div className="ctas rv" style={cv({ "--i": 3 })}>
          <a className="btn btn-primary" href="#work" onClick={(e) => (e.preventDefault(), scrollToTarget("work"))}>
            Explore work
          </a>
          <a className="btn btn-ghost" href="#contact" onClick={(e) => (e.preventDefault(), scrollToTarget("contact"))}>
            Let&apos;s talk
          </a>
          <a className="btn btn-ghost" href={PROFILE.resume} download>
            Résumé ↓
          </a>
        </div>
        <p className="tl rv" style={cv({ "--i": 4 })}>
          {PROFILE.headline}
          <span>{PROFILE.toolsLine}</span>
        </p>
      </div>

      <button
        type="button"
        className={`snd ${blocked && !soundOn ? "ping" : ""}`}
        data-sound-btn
        onClick={toggle}
        aria-label={soundOn ? "Turn the intro sound off" : "Turn the intro sound on"}
        aria-pressed={soundOn}
      >
        {soundOn ? (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <rect x="3" y="2" width="3.5" height="12" rx="1" />
            <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <path d="M4 2.2v11.6a.6.6 0 0 0 .9.5l9-5.8a.6.6 0 0 0 0-1L4.9 1.7a.6.6 0 0 0-.9.5z" />
          </svg>
        )}
      </button>
    </section>
  );
}
