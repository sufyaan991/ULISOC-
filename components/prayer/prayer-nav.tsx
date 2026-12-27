"use client";
import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";

const sections = [
  { id: "today", label: "Today" },
  { id: "jummah", label: "Jumu’ah" },
  { id: "rooms", label: "Prayer rooms" },
  { id: "mosques", label: "Mosques" },
];

// Sticky "on this page" bar: sits under the site header and marks the section being read.
export function PrayerNav() {
  const [active, setActive] = useState("today");
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".header");
    const setTop = () => {
      const sticky = header && getComputedStyle(header).position === "sticky";
      document.documentElement.style.setProperty("--pz-hdr", `${sticky ? header.offsetHeight : 0}px`);
    };
    setTop();
    window.addEventListener("resize", setTop);
    const els = sections.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      window.removeEventListener("resize", setTop);
    };
  }, []);
  return (
    <nav className="pz-nav" aria-label="On this page">
      <div className="wrap pz-nav-inner">
        <ul>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={active === s.id ? "location" : undefined}>
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <a className="pz-nav-tt" href="#timetable">
          <CalendarDays aria-hidden="true" />
          Monthly timetable
        </a>
      </div>
    </nav>
  );
}
