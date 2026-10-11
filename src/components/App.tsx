"use client";

import { useEffect } from "react";
import { SmoothScroll } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/hooks";
import Navigation from "./Navigation";
import Hero from "./hero/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Experience from "./sections/Experience";
import Highlights from "./sections/Highlights";
import Contact from "./sections/Contact";

/** Adds `.is-in` once to every `.rv` / `.rv-mask` as it scrolls into view. */
function RevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".rv, .rv-mask"));
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}

export default function App() {
  return (
    <SmoothScroll>
      <RevealObserver />
      <Navigation />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Work />
        <Experience />
        <Highlights />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
