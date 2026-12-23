"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";
type VTDocument = Document & {
  startViewTransition?: (cb: () => void) => { ready: Promise<void> };
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  function apply(next: Theme) {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage can be blocked; the choice just won't persist */
    }
    setTheme(next);
  }

  function onClick(e: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = theme === "dark" ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doc = document as VTDocument;
    if (!doc.startViewTransition || reduced) {
      apply(next);
      return;
    }
    const r = e.currentTarget.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    const vt = doc.startViewTransition(() => {
      flushSync(() => apply(next));
    });
    // vt.ready.then(() => {
    //   document.documentElement.animate(
    //     {
    //       clipPath: [
    //         `circle(0px at ${x}px ${y}px)`,
    //         `circle(${radius}px at ${x}px ${y}px)`,
    //       ],
    //     },
    //     {
    //       duration: 750,
    //       easing: "cubic-bezier(.2,.8,.2,1)",
    //       pseudoElement: "::view-transition-new(root)",
    //     }
    //   );
    // });
  vt.ready
    .then(() => {
      const anim = document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 750,
          easing: "cubic-bezier(.2,.8,.2,1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        }
      );
      return anim.finished;
    })
    .catch(() => {
      /* transition skipped or interrupted */
    });
  }

  return (
    <button
      type="button"
      className="theme hero-anim"
      onClick={onClick}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      data-cursor={theme === "dark" ? "Light" : "Dark"}
    >
      <svg className="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" />
      </svg>
      <svg className="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
      </svg>
    </button>
  );
}
