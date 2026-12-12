"use client";
import { useEffect } from "react";

// One listener set drives every scroll/pointer effect on the page via data attributes:
// data-reveal (enter on scroll), data-count (count-up), data-spot (cursor spotlight),
// data-tilt (3D tilt), data-magnet (magnetic button), data-parallax, data-scrub (scroll progress).
export function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    root.classList.add("motion-ready");

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const prefix = el.dataset.prefix ?? "";
      const suffix = el.dataset.suffix ?? "";
      if (reduce || !Number.isFinite(target)) {
        el.textContent = `${prefix}${target}${suffix}`;
        return;
      }
      const start = performance.now();
      const duration = 1800;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("is-in");
          if (el.dataset.count) countUp(el);
          io.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal],[data-count]").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        if (el.dataset.count && !reduce) el.textContent = `${el.dataset.prefix ?? ""}0${el.dataset.suffix ?? ""}`;
        if (reduce && !el.dataset.count) el.classList.add("is-in");
        else io.observe(el);
      });
      if (finePointer && !reduce) {
        document.querySelectorAll<HTMLElement>("[data-tilt]:not([data-tilt-bound])").forEach(bindTilt);
        document.querySelectorAll<HTMLElement>("[data-magnet]:not([data-magnet-bound])").forEach(bindMagnet);
      }
    };

    const bindTilt = (el: HTMLElement) => {
      el.dataset.tiltBound = "";
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
      });
      el.addEventListener("pointerleave", () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    };
    const bindMagnet = (el: HTMLElement) => {
      el.dataset.magnetBound = "";
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--tx", `${((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1)}px`);
        el.style.setProperty("--ty", `${((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1)}px`);
      });
      el.addEventListener("pointerleave", () => {
        el.style.setProperty("--tx", "0px");
        el.style.setProperty("--ty", "0px");
      });
    };

    // Spotlight: delegated so it also works for elements rendered after mount.
    const onPointer = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-spot]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const vh = window.innerHeight;
        const max = document.documentElement.scrollHeight - vh;
        root.style.setProperty("--scroll", String(max > 0 ? window.scrollY / max : 0));
        root.classList.toggle("is-scrolled", window.scrollY > 24);
        if (reduce) return;
        document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const factor = Number(el.dataset.parallax) || 0;
          el.style.setProperty("--py", `${((r.top + r.height / 2 - vh / 2) * factor).toFixed(1)}px`);
        });
        document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
          const r = el.getBoundingClientRect();
          const p = (vh * 0.85 - r.top) / (r.height * 0.8 + vh * 0.3);
          el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
        });
      });
    };

    scan();
    onScroll();
    let scanQueued = false;
    const mo = new MutationObserver(() => {
      if (scanQueued) return;
      scanQueued = true;
      requestAnimationFrame(() => {
        scanQueued = false;
        scan();
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    if (finePointer) document.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div className="scroll-progress" aria-hidden="true" />;
}
