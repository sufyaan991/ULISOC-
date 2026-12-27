"use client";
import { useEffect } from "react";

// Drives the scroll-based effects through data attributes:
// data-reveal (short fade and rise on first view) and data-count (number tween).
export function MotionRoot() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
      const duration = 600;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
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
    };

    scan();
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
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
