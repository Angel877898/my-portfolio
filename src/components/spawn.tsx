"use client";

import { useEffect } from "react";

// Elements below the fold wait hidden, then pop in one after another as you scroll to them.
const targets = "main section .card, main section.card, #skills li, main section[id] > p:first-child";

export function Spawn() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, i) => {
            const el = e.target as HTMLElement;
            el.style.setProperty("--delay", `${Math.min(i * 90, 720)}ms`);
            el.dataset.spawn = "in";
            observer.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -80px 0px" },
    );

    const elements = [...document.querySelectorAll<HTMLElement>(targets)];
    elements.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.dataset.spawn = "wait";
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      elements.forEach((el) => delete el.dataset.spawn);
    };
  }, []);

  return null;
}
