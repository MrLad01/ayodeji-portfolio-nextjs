"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/* All scroll, text and pointer choreography. Renders nothing. */
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const ac = new AbortController();
    const opts = { signal: ac.signal };

    /* Lagos clock */
    const clocks = document.querySelectorAll<HTMLElement>(".clock");
    let fmt: Intl.DateTimeFormat | null = null;
    try {
      fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Africa/Lagos", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    } catch {
      fmt = null;
    }
    const tick = () => {
      if (!fmt) return;
      const s = fmt.format(new Date());
      clocks.forEach((c) => (c.textContent = s));
    };
    tick();
    const clockId = window.setInterval(tick, 1000);

    /* smooth scroll */
    let lenis: Lenis | null = null;
    let tickerFn: ((t: number) => void) | null = null;
    if (!reduced) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      tickerFn = (t: number) => lenis?.raf(t * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
      a.addEventListener(
        "click",
        (e) => {
          const id = a.getAttribute("href") || "";
          const target = id === "#top" ? document.body : document.querySelector<HTMLElement>(id);
          if (!target) return;
          e.preventDefault();
          if (lenis) lenis.scrollTo(id === "#top" ? 0 : target, { duration: 1.6 });
          else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        },
        opts
      );
    });

    const ctx = gsap.context(() => {
      const timelineItems = document.querySelectorAll<HTMLElement>("#timeline li");

      if (reduced) {
        root.classList.add("ready");
        timelineItems.forEach((li) => li.classList.add("on"));
        document.querySelectorAll("svg").forEach((svg) => svg.pauseAnimations?.())
      } else {
        /* set start states, then release the CSS hiding in the same frame */
        gsap.set("#name .ci", { yPercent: 118, rotate: 5 });
        gsap.set("#big .ci", { yPercent: 112 });
        gsap.set(".hero-anim", { opacity: 0, y: 26 });
        gsap.set(".reveal", { opacity: 0, y: 46 });
        root.classList.add("ready");

        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .to("#name .ci", { yPercent: 0, rotate: 0, duration: 1.25, stagger: 0.04 }, 0.15)
          .to(".hero-anim", { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.4);

        ScrollTrigger.batch(".reveal", {
          start: "top 88%",
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", overwrite: true }),
        });

        gsap.to("#big .ci", {
          yPercent: 0, duration: 1.2, stagger: 0.045, ease: "expo.out",
          scrollTrigger: { trigger: "#big", start: "top 85%" },
        });

        gsap.to("#tlFill", {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 60%", scrub: true },
        });
        timelineItems.forEach((li) => {
          ScrollTrigger.create({
            trigger: li, start: "top 70%",
            onEnter: () => li.classList.add("on"),
            onLeaveBack: () => li.classList.remove("on"),
          });
        });
      }

      /* pinned horizontal gallery */
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        const track = document.getElementById("track");
        const work = document.getElementById("work");
        if (!track || !work) return;
        const dist = () => Math.max(0, track.scrollWidth - track.clientWidth);
        gsap.to(track, {
          x: () => -dist(), ease: "none",
          scrollTrigger: { trigger: work, start: "top top", end: () => "+=" + dist(), pin: true, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true },
        });
        gsap.to("#workBar", {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: work, start: "top top", end: () => "+=" + dist(), scrub: true, invalidateOnRefresh: true },
        });
      });

      if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
      window.addEventListener("load", () => ScrollTrigger.refresh(), opts);

      /* pointer effects */
      if (fine && !reduced) {
        document.querySelectorAll<HTMLElement>(".mag").forEach((el) => {
          el.addEventListener("mousemove", (e) => {
            const r = el.getBoundingClientRect();
            gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.28, y: (e.clientY - r.top - r.height / 2) * 0.4, duration: 0.4, ease: "power3.out" });
          }, opts);
          el.addEventListener("mouseleave", () => gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: "elastic.out(1,.4)" }), opts);
        });
        document.querySelectorAll<HTMLElement>(".panel").forEach((p) => {
          p.addEventListener("mousemove", (e) => {
            const r = p.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            gsap.to(p, { rotationY: px * 5, rotationX: -py * 4, transformPerspective: 1000, duration: 0.5, ease: "power2.out" });
          }, opts);
          p.addEventListener("mouseleave", () => gsap.to(p, { rotationY: 0, rotationX: 0, duration: 0.9, ease: "power3.out" }), opts);
        });

        const cur = document.getElementById("cursor");
        const lab = document.getElementById("cursorLabel");
        if (cur && lab) {
          root.classList.add("has-cursor");
          const qx = gsap.quickTo(cur, "x", { duration: 0.28, ease: "power3" });
          const qy = gsap.quickTo(cur, "y", { duration: 0.28, ease: "power3" });
          window.addEventListener("pointermove", (e) => { qx(e.clientX); qy(e.clientY); }, opts);
          document.querySelectorAll<HTMLElement>("a,button").forEach((el) => {
            el.addEventListener("mouseenter", () => { cur.classList.add("hover"); lab.textContent = el.getAttribute("data-cursor") || ""; }, opts);
            el.addEventListener("mouseleave", () => { cur.classList.remove("hover"); lab.textContent = ""; }, opts);
          });
        }

        // Delegated hover for cursor labels instead of per-element listeners:
        const onOver = (e: PointerEvent) => {
          if (!cur || !lab) return;
          const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a,button,[data-cursor]");
          if (!el) return;
          cur.classList.add("hover");
          lab.textContent = el.getAttribute("data-cursor") || "";
        };
        const onOut = (e: PointerEvent) => {
          if (!cur || !lab) return;
          const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a,button,[data-cursor]");
          if (!el) return;
          cur.classList.remove("hover");
          lab.textContent = "";
        };
        document.addEventListener("pointerover", onOver, opts);
        document.addEventListener("pointerout", onOut, opts);
      }

      return () => mm.revert();
    });
    

    return () => {
      ac.abort();
      window.clearInterval(clockId);
      ctx.revert();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      requestAnimationFrame(() => ScrollTrigger.refresh());
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
      root.classList.remove("has-cursor");
    };
  }, []);

  return null;
}
