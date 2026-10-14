"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE, EDUCATION } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";
import SectionHead, { cv } from "../ui/SectionHead";

const BARS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 3];
const STRAP_TEXT = `${PROFILE.name.toUpperCase()} · ${PROFILE.role.toUpperCase()} · `;

const css = `
.about{overflow:clip}
.ab-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px minmax(0,1fr);gap:clamp(24px,3.5vw,64px);align-items:stretch}
.ab-l{display:flex;flex-direction:column;gap:22px}
.ab-l p.sum{font-size:clamp(16px,1.25vw,19px);line-height:1.6;color:var(--ink-2);max-width:560px}
.ab-l p.sum + p.sum{color:var(--mute)}
.ab-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}
.ab-r{display:flex;flex-direction:column;gap:28px;padding-top:6px}
.facts{border-top:1px solid var(--line)}
.facts div{display:grid;grid-template-columns:96px 1fr;gap:12px;padding:15px 0;border-bottom:1px solid var(--line);font-size:15px;line-height:1.45}
.facts dt{font-family:var(--font-mono);font-size:11px;letter-spacing:.05em;text-transform:uppercase;color:var(--mute);padding-top:3px}
.facts a{text-decoration:underline;text-underline-offset:3px;text-decoration-color:rgba(13,13,13,.3);word-break:break-word}
.quote{font-family:var(--font-serif);font-style:italic;font-size:clamp(26px,2.4vw,34px);line-height:1.15;letter-spacing:-.02em;color:var(--ink)}
.quote::before{content:"“";color:var(--faint)}
.quote::after{content:"”";color:var(--faint)}

/* lanyard */
.ab-c{--strap-h:calc(var(--pad) + 26px);position:relative;min-height:calc(var(--strap-h) - var(--pad) + 470px)}
.lan{position:absolute;left:50%;top:calc(var(--pad) * -1);width:0;height:0;transform-origin:0 0;will-change:transform}
.strap{position:absolute;left:-15px;top:0;width:30px;height:var(--strap-h);background:var(--ink);overflow:hidden;box-shadow:inset 3px 0 0 rgba(255,255,255,.07),inset -3px 0 0 rgba(255,255,255,.07)}
.strap-t{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;align-items:center;animation:strap 16s linear infinite}
.strap-t span{writing-mode:vertical-rl;font-family:var(--font-mono);font-size:9px;letter-spacing:.18em;color:rgba(255,255,255,.82);white-space:nowrap;padding:8px 0}
@keyframes strap{to{transform:translateY(-50%)}}
.clip{position:absolute;left:-14px;top:calc(var(--strap-h) - 6px);width:28px;height:40px;border-radius:7px 7px 10px 10px;background:linear-gradient(90deg,#8a8883,#e8e6e1 40%,#a9a7a2 70%,#6f6d68);box-shadow:0 4px 8px -2px rgba(13,13,13,.35),inset 0 0 0 1px rgba(13,13,13,.18)}
.clip::after{content:"";position:absolute;left:8px;right:8px;bottom:6px;height:6px;border-radius:3px;background:rgba(13,13,13,.55)}
.idcard{position:absolute;left:-150px;top:calc(var(--strap-h) + 24px);width:300px;height:404px;perspective:1400px;cursor:pointer;border-radius:22px}
.idcard-in{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .9s var(--ease)}
.idcard.is-flipped .idcard-in{transform:rotateY(180deg)}
.idface{position:absolute;inset:0;border-radius:22px;background:#fff;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;box-shadow:inset 0 0 0 1px var(--line),0 40px 70px -34px rgba(13,13,13,.45),0 14px 28px -18px rgba(13,13,13,.3);display:flex;flex-direction:column}
.idback{transform:rotateY(180deg);padding:26px 24px 22px}
.idband{position:relative;background:var(--ink);color:#fff;height:46px;display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:11px;letter-spacing:.24em}
.idband::before{content:"";position:absolute;top:9px;left:50%;width:46px;height:6px;margin-left:-23px;border-radius:3px;background:rgba(255,255,255,.18)}
.idband span{margin-top:12px}
.idphoto{position:relative;display:grid;place-items:center;margin:16px auto 10px}
.idphoto::before{content:"";position:absolute;inset:-16px;border-radius:50%;background:radial-gradient(closest-side,rgba(13,13,13,.14),transparent);filter:blur(6px)}
.idring{position:relative;padding:4px;border-radius:30px;background:linear-gradient(145deg,#dcdad5,#8d8b86 48%,#ecebe7)}
.idring-in{width:128px;height:156px;border-radius:26px;overflow:hidden;background:#e5e3df}
.idring-in img{width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block;transition:transform .9s var(--ease)}
.idcard:hover .idring-in img{transform:scale(1.07)}
.idnm{text-align:center;font-size:21px;font-weight:700;letter-spacing:-.04em;line-height:1.1}
.idrl{text-align:center;font-size:13px;color:var(--mute);margin-top:3px}
.idrows{margin:14px 22px 0;border-top:1px solid var(--line)}
.idrows div{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px solid var(--line);font-size:11.5px}
.idrows dt{font-family:var(--font-mono);font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);padding-top:2px}
.idrows dd{text-align:right;font-weight:500}
.idfoot{margin-top:auto;display:flex;align-items:center;justify-content:space-between;padding:0 22px 16px}
.idbars{display:flex;align-items:stretch;height:26px;gap:1.5px}
.idbars i{display:block;background:var(--ink)}
.idholo{width:36px;height:36px;border-radius:50%;background:conic-gradient(from 0deg,#fff,#b9b7b2,#4a4946,#e8e6e1,#8d8b86,#fff);box-shadow:inset 0 0 0 1px rgba(13,13,13,.2);animation:holo 8s linear infinite}
@keyframes holo{to{transform:rotate(360deg)}}
.bk h3{font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-family:var(--font-mono);font-weight:500;color:var(--mute);margin-bottom:14px}
.bk li{font-size:13px;line-height:1.4;padding:8px 0;border-bottom:1px solid var(--line)}
.idsig{margin-top:auto;font-family:var(--font-serif);font-style:italic;font-size:32px;letter-spacing:-.02em;line-height:1}
.idhello{font-family:var(--font-mono);font-size:9.5px;letter-spacing:.04em;color:var(--mute);margin-top:8px;word-break:break-all}
.hint{position:absolute;left:50%;transform:translateX(-50%);bottom:0;font-family:var(--font-mono);font-size:11px;letter-spacing:.04em;color:var(--faint);white-space:nowrap}
@media (max-width:999px){
 .ab-grid{grid-template-columns:minmax(0,1fr);gap:56px}
 .ab-c{--strap-h:72px;min-height:calc(72px + 24px + 404px + 50px)}
 .lan{top:0}
}
@media (prefers-reduced-motion:reduce){.strap-t,.idholo{animation:none}.idcard-in{transition:none}}
`;

export default function About() {
  const sec = useRef<HTMLElement>(null);
  const lan = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const pointer = useRef<string>("mouse");

  // damped pendulum: pointer velocity -> angle, with a subtle idle sway
  useEffect(() => {
    const el = sec.current;
    const node = lan.current;
    if (!el || !node || prefersReducedMotion()) return;
    let theta = 0;
    let omega = 0;
    let last = 0;
    let raf = 0;
    let lastX: number | null = null;
    const K = 22;
    const C = 1.7;

    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
      last = now;
      const target = Math.sin(now / 1500) * 1.7;
      omega += (-K * (theta - target) - C * omega) * dt;
      omega = Math.max(-170, Math.min(170, omega));
      theta += omega * dt;
      theta = Math.max(-12, Math.min(12, theta));
      node.style.transform = `rotate(${theta.toFixed(3)}deg)`;
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0 });
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      if (lastX !== null) omega += (e.clientX - lastX) * 0.55;
      lastX = e.clientX;
    };
    const onLeave = () => (lastX = null);
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      stop();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const flipOnKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setFlipped((f) => !f);
    }
  };

  return (
    <section id="about" ref={sec} className="sec about" aria-labelledby="about-h">
      <style>{css}</style>
      <div className="wrap">
        <div className="ab-grid">
          <div className="ab-l">
            <SectionHead n="01" label="About" lead="Hi, I'm" accent={`${PROFILE.firstName}.`} id="about-h" />
            <p className="sum rv" style={cv({ "--i": 1 })}>
              {PROFILE.resumeSummary}
            </p>
            <p className="sum rv" style={cv({ "--i": 2 })}>
              {PROFILE.extraLine}
            </p>
            <div className="ab-btns rv" style={cv({ "--i": 3 })}>
              <a className="btn btn-primary" href={PROFILE.resume} download>
                Résumé ↓
              </a>
              <a className="btn btn-ghost" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a className="btn btn-ghost" href={PROFILE.behance} target="_blank" rel="noopener noreferrer">
                Behance ↗
              </a>
            </div>
          </div>

          <div className="ab-c">
            <div className="lan" ref={lan}>
              <div className="strap" aria-hidden="true">
                <div className="strap-t">
                  {Array.from({ length: 8 }, (_, i) => (
                    <span key={i}>{STRAP_TEXT}</span>
                  ))}
                </div>
              </div>
              <div className="clip" aria-hidden="true" />
              <div
                className={`idcard ${flipped ? "is-flipped" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={flipped}
                aria-label={`${PROFILE.name}'s ID card. Press to flip it over.`}
                onPointerEnter={(e) => {
                  pointer.current = e.pointerType;
                  if (e.pointerType === "mouse") setFlipped(true);
                }}
                onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
                onPointerDown={(e) => (pointer.current = e.pointerType)}
                onClick={() => pointer.current !== "mouse" && setFlipped((f) => !f)}
                onKeyDown={flipOnKey}
              >
                <div className="idcard-in">
                  <div className="idface  idfront">
                    <div className="idband">
                      <span>DESIGNER ID</span>
                    </div>
                    <div className="idphoto">
                      <div className="idring">
                        <div className="idring-in">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src="/portrait-bust.webp" alt={`Portrait of ${PROFILE.name}`} width={128} height={156} />
                        </div>
                      </div>
                    </div>
                    <p className="idnm">{PROFILE.name}</p>
                    <p className="idrl">{PROFILE.role}</p>
                    <dl className="idrows">
                      <div>
                        <dt>Base</dt>
                        <dd>{PROFILE.location}</dd>
                      </div>
                      <div>
                        <dt>Now</dt>
                        <dd>ANB Systems</dd>
                      </div>
                      <div>
                        <dt>Experience</dt>
                        <dd>3+ years</dd>
                      </div>
                    </dl>
                    <div className="idfoot" aria-hidden="true">
                      <div className="idbars">
                        {BARS.map((w, i) => (
                          <i key={i} style={{ width: w * 1.6 }} />
                        ))}
                      </div>
                      <div className="idholo" />
                    </div>
                  </div>

                  <div className="idface idback bk">
                    <h3>What I am</h3>
                    <ul>
                      <li>
                        {PROFILE.altRole} · {PROFILE.role}
                      </li>
                      <li>3+ years in enterprise SaaS, AI-powered solutions and digital products</li>
                      <li>
                        {EDUCATION[0].title}, {EDUCATION[0].place}
                      </li>
                      <li>6 in-house products · 5 client projects · 6 independent projects</li>
                      <li>{PROFILE.languages.map((l) => l.name).join(" · ")}</li>
                    </ul>
                    <p className="idsig">{PROFILE.name}</p>
                    <p className="idhello">If found, say hello · {PROFILE.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="ab-r">
            <dl className="facts rv" style={cv({ "--i": 2 })}>
              <div>
                <dt>Location</dt>
                <dd>{PROFILE.location}</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>
                  {EDUCATION[0].title}, {EDUCATION[0].place} ({EDUCATION[0].period})
                </dd>
              </div>
              <div>
                <dt>Currently</dt>
                <dd>UX/UI Designer, ANB Systems a DNV Company</dd>
              </div>
              <div>
                <dt>Languages</dt>
                <dd>{PROFILE.languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(", ")}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>
                  <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                </dd>
              </div>
            </dl>
            <p className="quote rv" style={cv({ "--i": 3 })}>
              {PROFILE.quote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
