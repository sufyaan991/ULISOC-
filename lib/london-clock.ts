import { getPrayerTimetable } from "@/lib/prayer-times";

// Clock helpers shared by the prayer section, the hero strip and the header's salah chip.
export function mins(value: string) {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}

export type LondonClock = {
  year: number;
  month: number;
  day: number;
  weekday: number;
  seconds: number;
};
// Prayer times are for Leicester, so read the clock in UK time whatever the visitor's device is set to.
export function londonClock(now: Date): LondonClock {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "numeric",
    day: "numeric",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hourCycle: "h23",
  }).formatToParts(now);
  const value = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? "";
  return {
    year: Number(value("year")),
    month: Number(value("month")),
    day: Number(value("day")),
    weekday: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(value("weekday")),
    seconds: Number(value("hour")) * 3600 + Number(value("minute")) * 60 + Number(value("second")),
  };
}

/** The next prayer from now, on the default (early) timings; null if the timetable has no row. */
export function nextPrayer(now: Date): { name: string; time: string } | null {
  const clock = londonClock(now);
  const row = getPrayerTimetable(clock.year, clock.month)?.days[clock.day - 1];
  if (!row) return null;
  const list = [
    { name: "Fajr", time: row.fajrEarly },
    { name: "Dhuhr", time: row.dhuhr },
    { name: "Asr", time: row.asrEarly },
    { name: "Maghrib", time: row.maghrib },
    { name: "Isha", time: row.ishaEarly },
  ];
  const minute = Math.floor(clock.seconds / 60);
  const next = list.find((p) => mins(p.time) > minute);
  if (next) return next;
  const d = new Date(Date.UTC(clock.year, clock.month - 1, clock.day + 1));
  const t = getPrayerTimetable(d.getUTCFullYear(), d.getUTCMonth() + 1)?.days[d.getUTCDate() - 1];
  return t ? { name: "Fajr", time: t.fajrEarly } : null;
}
