"use client";
import { useEffect, useState } from "react";
import { getPrayerTimetable } from "@/lib/prayer-times";
import { londonClock, mins } from "@/components/prayer-dashboard";
import { findRamadan, type RamadanDates } from "@/components/home/ramadan-appeal";
import { Ticker } from "@/components/home/ticker";

// The hero's bottom strip: the next prayer, Jumu'ah and the Ramadan countdown, live.
// Uses the default (early) timings, like the prayer section does before a choice is made.
export function HeroLive() {
  const [now, setNow] = useState<Date | null>(null);
  const [ramadan, setRamadan] = useState<RamadanDates | null>(null);
  useEffect(() => {
    const first = window.setTimeout(() => {
      setNow(new Date());
      setRamadan(findRamadan(new Date()));
    }, 0);
    const t = window.setInterval(() => setNow(new Date()), 15000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(t);
    };
  }, []);

  let next: { name: string; time: string } | null = null;
  if (now) {
    const clock = londonClock(now);
    const row = getPrayerTimetable(clock.year, clock.month)?.days[clock.day - 1];
    if (row) {
      const list = [
        { name: "Fajr", time: row.fajrEarly },
        { name: "Dhuhr", time: row.dhuhr },
        { name: "Asr", time: row.asrEarly },
        { name: "Maghrib", time: row.maghrib },
        { name: "Isha", time: row.ishaEarly },
      ];
      const minute = Math.floor(clock.seconds / 60);
      next = list.find((p) => mins(p.time) > minute) ?? null;
      if (!next) {
        const d = new Date(Date.UTC(clock.year, clock.month - 1, clock.day + 1));
        const t = getPrayerTimetable(d.getUTCFullYear(), d.getUTCMonth() + 1)?.days[d.getUTCDate() - 1];
        if (t) next = { name: "Fajr", time: t.fajrEarly };
      }
    }
  }
  // Whole days left, rounded down like the countdown in the Ramadan section.
  const days = ramadan && now ? Math.floor((ramadan.start.getTime() - now.getTime()) / 86400000) : null;
  const during = ramadan && now ? now >= ramadan.start && now < ramadan.end : false;

  return (
    <div className="wrap hx-live">
      <a className="hx-live-item is-next" href="#prayer">
        <span>Next prayer</span>
        <strong>{now ? (next ? <Ticker value={`${next.name} · ${next.time}`} /> : "See timetable") : "\u00a0"}</strong>
      </a>
      <a className="hx-live-item" href="/prayer">
        <span>Jumu&apos;ah</span>
        <strong>Every Friday</strong>
      </a>
      <a className="hx-live-item" href="#ramadan">
        <span>Ramadan</span>
        <strong>
          {days === null ? "\u00a0" : during ? "Is here" : days > 0 ? <Ticker value={`In ${days} day${days === 1 ? "" : "s"}`} /> : "In under a day"}
        </strong>
      </a>
    </div>
  );
}
