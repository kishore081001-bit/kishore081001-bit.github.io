"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { lockScroll, scrollToTarget } from "@/lib/scroll";
import { cv } from "./ui/SectionHead";

const css = `
.skip{position:fixed;left:16px;top:-60px;z-index:100;background:var(--ink);color:#fff;padding:10px 18px;border-radius:999px;font-size:14px;transition:top .3s var(--ease)}
.skip:focus{top:14px}
.prog{position:fixed;left:0;top:0;height:2px;width:100%;background:var(--ink);transform:scaleX(0);transform-origin:0 50%;z-index:80;pointer-events:none}
.nav{position:fixed;z-index:70;top:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;padding:16px var(--gutter);pointer-events:none}
.nav > *{pointer-events:auto}
.brand{display:flex;align-items:center;gap:12px}
.mark{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;font-size:14px;font-weight:700;letter-spacing:-.04em;box-shadow:inset 0 0 0 1.5px var(--ink);background:transparent;color:var(--ink);transition:background .5s var(--ease),color .5s var(--ease),transform .9s var(--ease)}
.brand:hover .mark{transform:rotate(360deg)}
.is-s .mark{background:var(--ink);color:var(--paper)}
.bname{font-size:15px;font-weight:600;letter-spacing:-.02em;transition:opacity .4s var(--ease),transform .5s var(--ease)}
.is-s .bname{opacity:0;transform:translateX(-8px);pointer-events:none}
.npill{position:relative;display:flex;align-items:center;padding:5px;border-radius:999px;transition:background .5s var(--ease),box-shadow .5s var(--ease),backdrop-filter .5s}
.is-s .npill{background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px var(--line),0 12px 30px -18px rgba(13,13,13,.35)}
.npill ul{display:flex;gap:2px}
.npill a{position:relative;z-index:1;display:block;padding:9px 16px;border-radius:999px;font-size:14px;font-weight:500;letter-spacing:-.01em;color:var(--ink-2);transition:color .4s var(--ease)}
.npill a:hover{color:var(--ink)}
.npill a[aria-current="true"]{color:#fff}
.ind{position:absolute;z-index:0;top:5px;bottom:5px;left:0;border-radius:999px;background:var(--ink);opacity:0;transition:transform .6s var(--ease),width .6s var(--ease),opacity .4s var(--ease)}
.menu-btn{display:none;height:44px;padding:0 20px;border-radius:999px;font-size:14px;font-weight:500;background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:inset 0 0 0 1px var(--line)}
.ov{position:fixed;inset:0;z-index:90;background:var(--paper);display:flex;flex-direction:column;justify-content:center;padding:90px var(--gutter) 40px;clip-path:circle(0 at calc(100% - 60px) 38px);visibility:hidden;transition:clip-path .8s var(--ease),visibility 0s .8s}
.ov.is-open{clip-path:circle(150% at calc(100% - 60px) 38px);visibility:visible;transition:clip-path .8s var(--ease),visibility 0s}
.ov-close{position:absolute;top:16px;right:var(--gutter);height:44px;padding:0 20px;border-radius:999px;font-size:14px;font-weight:500;box-shadow:inset 0 0 0 1px var(--line);background:#fff}
.ov li{overflow:hidden}
.ov li a{display:flex;align-items:baseline;gap:14px;padding:6px 0;font-size:clamp(40px,12vw,72px);font-weight:700;letter-spacing:-.045em;line-height:1.05;transform:translateY(110%);transition:transform .9s var(--ease)}
.ov.is-open li a{transform:none;transition-delay:calc(.12s + var(--i)*.06s)}
.ov li a span{font-family:var(--font-mono);font-size:12px;font-weight:400;letter-spacing:0;color:var(--mute)}
.ov-foot{margin-top:36px;font-family:var(--font-mono);font-size:12px;color:var(--mute)}
@media (max-width:899px){.npill{display:none}.menu-btn{display:block}}
@media (prefers-reduced-motion:reduce){.brand:hover .mark{transform:none}.ov,.ov.is-open{transition:none}.ov li a{transition:none}}
`;

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [ind, setInd] = useState({ x: 0, w: 0 });
  const bar = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  // scrolled state + progress bar
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // active section
  useEffect(() => {
    const ids = ["top", ...NAV.map((n) => n.id)];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "top" ? "" : e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // sliding indicator
  useLayoutEffect(() => {
    const measure = () => {
      const a = pill.current?.querySelector<HTMLElement>(`a[data-id="${active}"]`);
      if (a) setInd({ x: a.offsetLeft, w: a.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);

  // menu: Esc closes, scroll locked while open
  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    firstLink.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
    menuBtn.current?.focus();
  }

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const wasOpen = open;
    if (wasOpen) {
      setOpen(false);
      setTimeout(() => scrollToTarget(id), 60);
    } else scrollToTarget(id);
  };

  return (
    <>
      <style>{css}</style>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="prog" ref={bar} aria-hidden="true" />
      <header className={`nav ${scrolled ? "is-s" : ""}`}>
        <a href="#top" className="brand" onClick={go("top")} aria-label={`${PROFILE.name} — back to top`}>
          <span className="mark" aria-hidden="true">
            {PROFILE.initials}
          </span>
          <span className="bname">{PROFILE.name}</span>
        </a>
        <nav className="npill" aria-label="Primary" ref={pill}>
          <span
            className="ind"
            aria-hidden="true"
            style={{ width: ind.w, transform: `translateX(${ind.x}px)`, opacity: active ? 1 : 0 }}
          />
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} data-id={n.id} aria-current={active === n.id ? "true" : undefined} onClick={go(n.id)}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button ref={menuBtn} className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
          Menu
        </button>
      </header>

      <div id="menu" className={`ov ${open ? "is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <button className="ov-close" onClick={closeMenu}>
          Close
        </button>
        <nav aria-label="Mobile">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  ref={i === 0 ? firstLink : undefined}
                  style={cv({ "--i": i })}
                  onClick={go(n.id)}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="ov-foot">
          {PROFILE.location} · {PROFILE.email}
        </p>
      </div>
    </>
  );
}
