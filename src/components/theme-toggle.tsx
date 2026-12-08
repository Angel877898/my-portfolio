"use client";

import { useLayoutEffect } from "react";

export function ThemeToggle() {
  // React clears the attribute on the dev remount; put it back.
  useLayoutEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) document.documentElement.dataset.theme = saved;
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="btn btn-small"
    >
      theme
    </button>
  );
}
