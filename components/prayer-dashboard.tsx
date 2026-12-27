"use client";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getPrayerTimetable, TIMETABLE_COMING_SOON, type MonthRow, type PrayerTimetable } from "@/lib/prayer-times";
import { homeStyles } from "@/components/home/home-styles";
import { prayerStyles } from "@/components/prayer/prayer-styles";
import { pageStyles } from "@/components/site/page-styles";
import { PrayerNav } from "@/components/prayer/prayer-nav";
import { homeWorldStyles } from "@/components/home/home-world-styles";
import { Moon, MoonStar, Sun, SunDim, Sunrise, Sunset, type LucideIcon } from "lucide-react";

type Choice = "early" | "late";
type PrayerRoom = {
  id: string;
  name: string;
  campus: string;
  maps?: string;
  image?: string;
};
const prayerRooms: PrayerRoom[] = [
  {
    id: "charles-wilson",
    name: "Charles Wilson",
    campus: "Main campus",
    maps: "https://www.google.com/maps/search/?api=1&query=Charles%20Wilson%20Building%2C%20University%20of%20Leicester",
    image: "/images/campus/charles-wilson-building.png",
  },
  {
    id: "sir-bob-burgess",
    name: "Sir Bob Burgess",
    campus: "Main campus",
    maps: "https://www.google.com/maps/place/Sir+Bob+Burgess+Building/@52.6189849,-1.1313181,588m/data=!3m1!1e3!4m6!3m5!1s0x487761b83f98eb2b:0x27bd3de42f53a3ee!8m2!3d52.6189849!4d-1.1287431!16s%2Fg%2F11smfxrg22?entry=ttu&g_ep=EgoyMDI2MDgzMS4wIKXMDSoASAFQAw%3D%3D",
    image: "/images/campus/sir-bob-burgess-building.png",
  },
  {
    id: "maurice-shock",
    name: "Maurice Shock",
    campus: "Main campus",
    maps: "https://www.google.com/maps/place/University+of+Leicester+-+School+of+Biological+Sciences/@52.6236422,-1.1275003,588m/data=!3m2!1e3!4b1!4m6!3m5!1s0x487761253faf14f9:0x12b8c838407f32cc!8m2!3d52.6236422!4d-1.1249254!16s%2Fg%2F1thwzyp_?entry=ttu&g_ep=EgoyMDI2MDgzMS4wIKXMDSoASAFQAw%3D%3D",
    image: "/images/campus/maurice-shock-building.png",
  },
  {
    id: "brookfield",
    name: "Brookfield Campus",
    campus: "Brookfield",
    maps: "https://www.google.com/maps/place/Brookfield/@52.6221412,-1.1239754,14.38z/data=!4m6!3m5!1s0x48776137d72d553b:0xa599cf351f6d051b!8m2!3d52.6206029!4d-1.1100511!16s%2Fg%2F11b6bkb7t2?entry=ttu&g_ep=EgoyMDI2MDgzMS4wIKXMDSoASAFQAw%3D%3D",
    image: "/images/campus/brookfield-campus.png",
  },
];
const roomInformation: Record<
  string,
  {
    summary: string;
    facts: Array<{ label: string; value: string; tone?: "yes" | "no" }>;
  }
> = {
  "charles-wilson": {
    summary: "Access to the building and prayer facilities depends on the time of day and the university calendar.",
    facts: [
      {
        label: "Wudhu facilities",
        value: "Available · ID card required",
        tone: "yes",
      },
      { label: "Prayer room access", value: "ID card required" },
      {
        label: "Term-time building access",
        value: "ID required before 8am and after 6pm",
      },
      { label: "Holiday building access", value: "ID card always required" },
      {
        label: "Card-access entrance",
        value: "Use the side entrance next to Delic!ous",
      },
    ],
  },
  "sir-bob-burgess": {
    summary: "The prayer room requires card access, while the wudhu facilities can be entered without scanning an ID card.",
    facts: [
      {
        label: "Wudhu facilities",
        value: "Available · No ID card required",
        tone: "yes",
      },
      { label: "Prayer room access", value: "ID card required" },
      { label: "Building access", value: "No known time restriction" },
    ],
  },
  "maurice-shock": {
    summary: "The prayer room needs your student ID card to get in. There are no wudhu facilities, so make wudhu before you come.",
    facts: [
      { label: "Wudhu facilities", value: "Not available", tone: "no" },
      { label: "Prayer room access", value: "ID card required" },
    ],
  },
  brookfield: {
    summary: "The prayer room needs your student ID card to get in. There are no wudhu facilities, so make wudhu before you come.",
    facts: [
      { label: "Wudhu facilities", value: "Not available", tone: "no" },
      { label: "Prayer room access", value: "ID card required" },
    ],
  },
};
// DISABLED (Sufyan's hard-coded times) — keep for comparison, do not delete
// Only the live IDA / Markaz Quba timetable is used now.
// // Sufyan's hard-coded October 2026 timetable (commit 3a02d9b). Used only when both
// // masjid sources are unavailable, so the page still shows times that month.
// const october2026: MonthRow[] = [
//   [
//     1,
//     "05:11",
//     "05:31",
//     "07:06",
//     "12:59",
//     "15:57",
//     "16:46",
//     "18:44",
//     "20:02",
//     "20:15",
//   ],
//   [
//     2,
//     "05:12",
//     "05:33",
//     "07:07",
//     "12:59",
//     "15:56",
//     "16:44",
//     "18:41",
//     "20:00",
//     "20:14",
//   ],
//   [
//     3,
//     "05:14",
//     "05:35",
//     "07:09",
//     "12:59",
//     "15:54",
//     "16:42",
//     "18:39",
//     "19:57",
//     "20:10",
//   ],
//   [
//     4,
//     "05:16",
//     "05:37",
//     "07:11",
//     "12:58",
//     "15:52",
//     "16:40",
//     "18:37",
//     "19:55",
//     "20:08",
//   ],
//   [
//     5,
//     "05:18",
//     "05:39",
//     "07:13",
//     "12:58",
//     "15:50",
//     "16:37",
//     "18:34",
//     "19:53",
//     "20:06",
//   ],
//   [
//     6,
//     "05:20",
//     "05:40",
//     "07:14",
//     "12:58",
//     "15:49",
//     "16:35",
//     "18:32",
//     "19:50",
//     "20:03",
//   ],
//   [
//     7,
//     "05:22",
//     "05:42",
//     "07:16",
//     "12:57",
//     "15:47",
//     "16:33",
//     "18:30",
//     "19:48",
//     "20:01",
//   ],
//   [
//     8,
//     "05:24",
//     "05:44",
//     "07:18",
//     "12:57",
//     "15:45",
//     "16:31",
//     "18:28",
//     "19:46",
//     "19:59",
//   ],
//   [
//     9,
//     "05:25",
//     "05:46",
//     "07:20",
//     "12:57",
//     "15:43",
//     "16:29",
//     "18:25",
//     "19:44",
//     "19:58",
//   ],
//   [
//     10,
//     "05:27",
//     "05:47",
//     "07:21",
//     "12:57",
//     "15:42",
//     "16:27",
//     "18:23",
//     "19:41",
//     "19:56",
//   ],
//   [
//     11,
//     "05:29",
//     "05:49",
//     "07:23",
//     "12:56",
//     "15:40",
//     "16:25",
//     "18:21",
//     "19:39",
//     "19:56",
//   ],
//   [
//     12,
//     "05:31",
//     "05:51",
//     "07:25",
//     "12:56",
//     "15:38",
//     "16:23",
//     "18:18",
//     "19:37",
//     "19:55",
//   ],
//   [
//     13,
//     "05:33",
//     "05:53",
//     "07:27",
//     "12:56",
//     "15:36",
//     "16:21",
//     "18:16",
//     "19:35",
//     "19:53",
//   ],
//   [
//     14,
//     "05:34",
//     "05:54",
//     "07:28",
//     "12:56",
//     "15:35",
//     "16:19",
//     "18:14",
//     "19:32",
//     "19:52",
//   ],
//   [
//     15,
//     "05:36",
//     "05:56",
//     "07:30",
//     "12:55",
//     "15:33",
//     "16:17",
//     "18:12",
//     "19:30",
//     "19:52",
//   ],
//   [
//     16,
//     "05:38",
//     "05:58",
//     "07:32",
//     "12:55",
//     "15:31",
//     "16:15",
//     "18:09",
//     "19:28",
//     "19:51",
//   ],
//   [
//     17,
//     "05:40",
//     "05:59",
//     "07:34",
//     "12:55",
//     "15:29",
//     "16:13",
//     "18:07",
//     "19:26",
//     "19:50",
//   ],
//   [
//     18,
//     "05:41",
//     "06:01",
//     "07:36",
//     "12:55",
//     "15:28",
//     "16:11",
//     "18:05",
//     "19:24",
//     "19:48",
//   ],
//   [
//     19,
//     "05:43",
//     "06:03",
//     "07:37",
//     "12:55",
//     "15:26",
//     "16:09",
//     "18:03",
//     "19:22",
//     "19:47",
//   ],
//   [
//     20,
//     "05:45",
//     "06:05",
//     "07:39",
//     "12:54",
//     "15:24",
//     "16:07",
//     "18:01",
//     "19:20",
//     "19:46",
//   ],
//   [
//     21,
//     "05:46",
//     "06:06",
//     "07:41",
//     "12:54",
//     "15:23",
//     "16:05",
//     "17:59",
//     "19:18",
//     "19:46",
//   ],
//   [
//     22,
//     "05:48",
//     "06:08",
//     "07:43",
//     "12:54",
//     "15:21",
//     "16:03",
//     "17:57",
//     "19:16",
//     "19:45",
//   ],
//   [
//     23,
//     "05:50",
//     "06:10",
//     "07:45",
//     "12:54",
//     "15:19",
//     "16:01",
//     "17:54",
//     "19:14",
//     "19:44",
//   ],
//   [
//     24,
//     "05:51",
//     "06:11",
//     "07:46",
//     "12:54",
//     "15:18",
//     "15:59",
//     "17:52",
//     "19:12",
//     "19:43",
//   ],
//   [
//     25,
//     "04:53",
//     "05:13",
//     "06:48",
//     "11:54",
//     "14:16",
//     "14:57",
//     "16:50",
//     "18:10",
//     "18:42",
//   ],
//   [
//     26,
//     "04:55",
//     "05:15",
//     "06:50",
//     "11:54",
//     "14:15",
//     "14:56",
//     "16:48",
//     "18:08",
//     "18:41",
//   ],
//   [
//     27,
//     "04:56",
//     "05:16",
//     "06:52",
//     "11:53",
//     "14:13",
//     "14:54",
//     "16:46",
//     "18:06",
//     "18:40",
//   ],
//   [
//     28,
//     "04:58",
//     "05:18",
//     "06:54",
//     "11:53",
//     "14:11",
//     "14:52",
//     "16:44",
//     "18:05",
//     "18:38",
//   ],
//   [
//     29,
//     "05:00",
//     "05:20",
//     "06:56",
//     "11:53",
//     "14:10",
//     "14:50",
//     "16:42",
//     "18:03",
//     "18:36",
//   ],
//   [
//     30,
//     "05:01",
//     "05:21",
//     "06:57",
//     "11:53",
//     "14:08",
//     "14:48",
//     "16:40",
//     "18:01",
//     "18:34",
//   ],
//   [
//     31,
//     "05:03",
//     "05:23",
//     "06:59",
//     "11:53",
//     "14:07",
//     "14:46",
//     "16:38",
//     "17:59",
//     "18:33",
//   ],
// ].map(
//   ([
//     day,
//     fajrEarly,
//     fajrLate,
//     sunrise,
//     dhuhr,
//     asrEarly,
//     asrLate,
//     maghrib,
//     ishaEarly,
//     ishaLate,
//   ]) => ({
//     day: +day,
//     fajrEarly: String(fajrEarly),
//     fajrLate: String(fajrLate),
//     sunrise: String(sunrise),
//     dhuhr: String(dhuhr),
//     asrEarly: String(asrEarly),
//     asrLate: String(asrLate),
//     maghrib: String(maghrib),
//     ishaEarly: String(ishaEarly),
//     ishaLate: String(ishaLate),
//   }),
// );
// const october2026Fallback: PrayerTimetable = {
//   year: 2026,
//   month: 10,
//   days: october2026,
//   sources: { ida: false, markazQuba: false },
// };

// Disabled Dec 2026: using hardcoded timetable
// const hijriMonths = [
//   "Muḥarram",
//   "Ṣafar",
//   "Rabīʿ al-Awwal",
//   "Rabīʿ al-Thānī",
//   "Jumādā al-Ūlā",
//   "Jumādā al-Thāniyah",
//   "Rajab",
//   "Shaʿbān",
//   "Ramaḍān",
//   "Shawwāl",
//   "Dhū al-Qaʿdah",
//   "Dhū al-Ḥijjah",
// ];
export function mins(value: string) {
  const [h, m] = value.split(":").map(Number);
  return h * 60 + m;
}
// Disabled Dec 2026: using hardcoded timetable
// function formatHijriDate(date: Date) {
//   const parts = new Intl.DateTimeFormat("en-GB-u-ca-islamic-umalqura", {
//     day: "numeric",
//     month: "numeric",
//     year: "numeric",
//     timeZone: "Europe/London",
//   }).formatToParts(date);
//   const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? "";
//   return `${part("day")} ${hijriMonths[Number(part("month")) - 1]} ${part("year")} AH`;
// }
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
const placeholderRow: MonthRow = {
  day: 0,
  hijri: "",
  fajrEarly: "--:--",
  fajrLate: "--:--",
  sunrise: "--:--",
  dhuhr: "--:--",
  asrEarly: "--:--",
  asrLate: "--:--",
  maghrib: "--:--",
  ishaEarly: "--:--",
  ishaLate: "--:--",
};
const prayerMeta: Record<string, { arabic: string; icon: LucideIcon }> = {
  Fajr: { arabic: "الفجر", icon: MoonStar },
  Sunrise: { arabic: "الشروق", icon: Sunrise },
  Dhuhr: { arabic: "الظهر", icon: Sun },
  Asr: { arabic: "العصر", icon: SunDim },
  Maghrib: { arabic: "المغرب", icon: Sunset },
  Isha: { arabic: "العشاء", icon: Moon },
};
// Key facts shown on each room card, taken from the room's details.
function roomChips(id: string) {
  const facts = roomInformation[id]?.facts ?? [];
  const wudhu = facts.find((f) => f.label === "Wudhu facilities");
  const chips: Array<{ label: string; tone?: "yes" | "no" }> = [];
  if (wudhu) chips.push(wudhu.tone === "yes" ? { label: "Wudhu on site", tone: "yes" } : { label: "No wudhu", tone: "no" });
  if (facts.some((f) => f.label === "Prayer room access" && /ID card required/.test(f.value))) chips.push({ label: "Student ID" });
  else if (facts.some((f) => /not currently confirmed/i.test(f.value))) chips.push({ label: "Access TBC" });
  return chips;
}
function untilShort(clock: LondonClock | null, target: string) {
  if (!clock || !/^\d{2}:\d{2}$/.test(target)) return "soon";
  let total = Math.ceil((mins(target) * 60 - clock.seconds) / 60);
  if (total <= 0) total += 24 * 60;
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h ? `in ${h}h ${m}m` : `in ${m}m`;
}

// compact: home-page version (no "Where to pray" section; room link goes to the Prayer tab).
// hero / jummah: server-rendered blocks the Prayer page slots in above and below today's times.
export function PrayerDashboard({
  timetable: initialTimetable,
  compact = false,
  hero,
  jummah,
  after,
}: {
  timetable: PrayerTimetable | null;
  compact?: boolean;
  hero?: ReactNode;
  jummah?: ReactNode;
  after?: ReactNode;
}) {
  // DISABLED (Sufyan's hard-coded times) — fallback to the commented-out October table:
  // const timetable = scrapedTimetable ?? october2026Fallback;
  const [now, setNow] = useState<Date | null>(null);
  const [choice, setChoice] = useState<Choice>("early");
  const [timetableOpen, setTimetableOpen] = useState(false);
  const [timetableClosing, setTimetableClosing] = useState(false);
  const [activeRoom, setActiveRoom] = useState<PrayerRoom | null>(null);
  const [roomClosing, setRoomClosing] = useState(false);
  const closeTimetable = () => {
    if (timetableClosing) return;
    setTimetableClosing(true);
    window.setTimeout(() => {
      setTimetableOpen(false);
      setTimetableClosing(false);
    }, 220);
  };
  const closeRoom = () => {
    if (roomClosing) return;
    setRoomClosing(true);
    window.setTimeout(() => {
      setActiveRoom(null);
      setRoomClosing(false);
    }, 220);
  };
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  // Any link to #timetable (e.g. in the Prayer page hero) opens the monthly timetable.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element | null)?.closest?.('a[href="#timetable"]');
      if (!link) return;
      event.preventDefault();
      setTimetableOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  useEffect(() => {
    if (!timetableOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && closeTimetable();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [timetableOpen]);
  useEffect(() => {
    if (!activeRoom) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && closeRoom();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeRoom]);
  const clock = now ? londonClock(now) : null;
  // Follow the UK clock, not the page load, so a tab left open never shows last month's times.
  const timetable = clock ? getPrayerTimetable(clock.year, clock.month) : initialTimetable;
  const row = clock ? (timetable?.days[clock.day - 1] ?? null) : null;
  // Before the clock starts, show placeholders; after, a missing row means the data is unavailable.
  const unavailable = !timetable || (clock !== null && !row);
  const today = row ?? placeholderRow;
  const prayers = [
    {
      name: "Fajr",
      short: "Fajr",
      begins: choice === "early" ? today.fajrEarly : today.fajrLate,
    },
    { name: "Dhuhr", short: "Dhuhr", begins: today.dhuhr },
    {
      name: "Asr",
      short: "Asr",
      begins: choice === "late" ? today.asrLate : today.asrEarly,
    },
    { name: "Maghrib", short: "Maghrib", begins: today.maghrib },
    {
      name: "Isha",
      short: "Isha",
      begins: choice === "early" ? today.ishaEarly : today.ishaLate,
    },
  ];
  const current = clock ? Math.floor(clock.seconds / 60) : 0;
  const nextIndex = prayers.findIndex((p) => mins(p.begins) > current);
  const active = nextIndex === -1 ? 0 : nextIndex;
  const tomorrow = nextIndex === -1;
  const displayedTimes = [prayers[0], { name: "Sunrise", short: "Sunrise", begins: today.sunrise }, ...prayers.slice(1)];
  const activeDisplay = active === 0 ? 0 : active + 1;
  // Day timeline: nodes sit at the centre of each column; the fill tracks "now" between them.
  const nowMinutes = clock ? clock.seconds / 60 : 0;
  const nodeTimes = displayedTimes.map((p) => mins(p.begins));
  // After Isha the next prayer is tomorrow's Fajr, which may be missing from the timetable.
  let tomorrowRow: MonthRow | null = null;
  if (clock) {
    const date = new Date(Date.UTC(clock.year, clock.month - 1, clock.day + 1));
    tomorrowRow = getPrayerTimetable(date.getUTCFullYear(), date.getUTCMonth() + 1)?.days[date.getUTCDate() - 1] ?? null;
  }
  const nextMissing = clock !== null && tomorrow && !tomorrowRow;
  const next =
    tomorrow && tomorrowRow
      ? { ...prayers[0], begins: choice === "early" ? tomorrowRow.fajrEarly : tomorrowRow.fajrLate }
      : prayers[active];
  // Share of the gap between the previous time and the next prayer that has already passed.
  let windowProgress = 0;
  if (clock && nodeTimes.every(Number.isFinite)) {
    const target = mins(next.begins) + (tomorrow ? 1440 : 0);
    const earlier = nodeTimes.filter((t) => t <= nowMinutes);
    const prev = earlier.length ? earlier[earlier.length - 1] : nodeTimes[nodeTimes.length - 1] - 1440;
    windowProgress = Math.min(1, Math.max(0, (nowMinutes - prev) / (target - prev)));
  }
  let progress = 0;
  if (clock && nodeTimes.every(Number.isFinite)) {
    const n = nodeTimes.length;
    if (nowMinutes < nodeTimes[0]) progress = (nowMinutes / nodeTimes[0]) * (0.5 / n);
    else if (nowMinutes >= nodeTimes[n - 1])
      progress = (n - 0.5) / n + ((nowMinutes - nodeTimes[n - 1]) / (1440 - nodeTimes[n - 1])) * (0.5 / n);
    else {
      let k = 0;
      while (k < n - 1 && nodeTimes[k + 1] <= nowMinutes) k++;
      progress = (k + 0.5 + (nowMinutes - nodeTimes[k]) / (nodeTimes[k + 1] - nodeTimes[k])) / n;
    }
  }
  const date =
    now?.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "Europe/London",
    }) ?? "Today";
  // Disabled Dec 2026: using hardcoded timetable
  // const islamicDate = now ? formatHijriDate(now) : "";
  const islamicDate = row?.hijri ?? "";
  return (
    <div className={compact ? "prayer-compact" : "home prayer-page hx"}>
      {!compact && (
        <style dangerouslySetInnerHTML={{ __html: homeStyles + homeWorldStyles + pageStyles + prayerStyles }} />
      )}
      {hero}
      {!compact && <PrayerNav />}
      {!compact && (
        <section className="wrap pz-sec" id="today" aria-labelledby="today-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="today-title">
              Today&apos;s <span className="red">times.</span>
            </h2>
            <p className="pz-meta">
              {date}
              {islamicDate && (
                <>
                  <br />
                  {islamicDate}
                </>
              )}
            </p>
            <p className="pz-intro">Start times for Leicester. Early or late changes Fajr, Asr and Isha.</p>
            <div className="prayer-pref">
              <Tabs value={choice} onValueChange={(v) => setChoice(v as Choice)}>
                <TabsList className="choice-list" aria-label="Timing">
                  <TabsTrigger value="early" className="choice">
                    Early
                  </TabsTrigger>
                  <TabsTrigger value="late" className="choice">
                    Late
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </header>
          <div className="pz-body">
            {unavailable ? (
              <p className="prayer-unavailable" data-reveal>
                {TIMETABLE_COMING_SOON}
              </p>
            ) : (
              <ol
                className="prayer-list"
                aria-label="Today's prayer times and sunrise"
                style={{ "--progress": progress } as CSSProperties}
                data-reveal
              >
                <span className="prayer-rail" aria-hidden="true">
                  <span />
                </span>
                {displayedTimes.map((p, i) => {
                  const meta = prayerMeta[p.short];
                  const Icon = meta.icon;
                  const isActive = !nextMissing && i === activeDisplay;
                  const passed = !isActive && (tomorrow || nodeTimes[i] <= nowMinutes);
                  const state = isActive ? " active" : passed ? " passed" : p.short === "Sunrise" ? " sunrise" : "";
                  const status = isActive
                    ? `Next${tomorrow ? " · tomorrow" : ""} · ${untilShort(clock, next.begins)}`
                    : p.short === "Sunrise"
                      ? passed
                        ? "Fajr ended"
                        : "Fajr ends"
                      : passed
                        ? "Passed"
                        : "Upcoming";
                  return (
                    <li className={`prayer-row${state}`} key={p.short}>
                      <span className="row-node" aria-hidden="true" />
                      <Icon aria-hidden="true" className="row-icon" />
                      <span className="row-name">
                        {p.short}
                        <small>{status}</small>
                      </span>
                      <span className="row-ar" lang="ar">
                        {meta.arabic}
                      </span>
                      <strong className="row-time">{isActive ? next.begins : p.begins}</strong>
                    </li>
                  );
                })}
              </ol>
            )}
            <button className="pz-more" type="button" onClick={() => setTimetableOpen(true)} disabled={!timetable}>
              See the whole month <span aria-hidden="true">↗</span>
            </button>
          </div>
        </section>
      )}
      {compact && (
      <section className="wrap prayer-section" id={compact ? "prayer" : "today"} aria-labelledby="prayer-title">
        <div className="prayer-head" data-reveal>
          <div>
            <div className="date-lockup">
              <p className="eyebrow">{date}</p>
              {islamicDate && <p className="eyebrow islamic-date">{islamicDate}</p>}
            </div>
            <h2 className="display section-title" id="prayer-title">
              {compact ? (
                <>
                  Prayer <span className="red">times.</span>
                </>
              ) : (
                <>
                  TODAY&apos;S <span className="red">TIMES</span>
                </>
              )}
            </h2>
          </div>
          <div className="prayer-pref">
            <span className="prayer-pref-label">Timing</span>
            <Tabs value={choice} onValueChange={(v) => setChoice(v as Choice)}>
              <TabsList className="choice-list">
                <TabsTrigger value="early" className="choice">
                  Early
                </TabsTrigger>
                <TabsTrigger value="late" className="choice">
                  Late
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>
        {unavailable ? (
          <>
            <p className="prayer-unavailable" data-reveal>
              {TIMETABLE_COMING_SOON}
            </p>
            <div className="prayer-links" data-reveal>
              {timetable && (
                <button className="feature-btn" type="button" onClick={() => setTimetableOpen(true)}>
                  Monthly timetable <span aria-hidden="true">↗</span>
                </button>
              )}
              <a className="feature-link" href={compact ? "/prayer" : "#rooms"}>
                Find a prayer room <span aria-hidden="true">↓</span>
              </a>
            </div>
          </>
        ) : (
          <div className="prayer-layout">
            <div className="prayer-feature" data-reveal>
              <p className="feature-kicker">
                {tomorrow ? "Next prayer · tomorrow" : "Next prayer"}
              </p>
              {nextMissing ? (
                <div className="feature-main">
                  <div className="feature-time" style={{ textAlign: "left", marginBottom: "var(--s-5)" }}>
                    <strong className="display">{TIMETABLE_COMING_SOON}</strong>
                  </div>
                </div>
              ) : (
                <>
                  <div className="feature-main">
                    <div className="feature-name">
                      <h3 className="display">{next.short}</h3>
                      <span className="feature-ar" lang="ar">
                        {prayerMeta[next.short].arabic}
                      </span>
                    </div>
                    <div className="feature-time">
                      <strong className="display">{next.begins}</strong>
                      <span>{untilShort(clock, next.begins)}</span>
                    </div>
                  </div>
                  <div className="feature-bar" aria-hidden="true">
                    <span style={{ width: `${(windowProgress * 100).toFixed(1)}%` }} />
                  </div>
                </>
              )}
              <div className="feature-actions">
                {compact ? (
                  <Link className="feature-btn" href="/prayer">
                    Find a prayer room <span aria-hidden="true">→</span>
                  </Link>
                ) : (
                  <>
                    {timetable && (
                      <button className="feature-btn" type="button" onClick={() => setTimetableOpen(true)}>
                        Monthly timetable <span aria-hidden="true">↗</span>
                      </button>
                    )}
                    <a className="feature-link" href="#rooms">
                      Find a prayer room <span aria-hidden="true">↓</span>
                    </a>
                  </>
                )}
              </div>
            </div>
            <ol
              className="prayer-list"
              aria-label="Today's selected prayer times and sunrise"
              style={{ "--progress": progress } as CSSProperties}
              data-reveal
            >
              <span className="prayer-rail" aria-hidden="true">
                <span />
              </span>
              {displayedTimes.map((p, i) => {
                const meta = prayerMeta[p.short];
                const Icon = meta.icon;
                const isActive = !nextMissing && i === activeDisplay;
                const passed = !isActive && (tomorrow || nodeTimes[i] <= nowMinutes);
                const state = isActive ? " active" : passed ? " passed" : p.short === "Sunrise" ? " sunrise" : "";
                const status = isActive
                  ? tomorrow
                    ? "Next · tomorrow"
                    : "Next"
                  : passed
                    ? p.short === "Sunrise"
                      ? "Fajr ended"
                      : "Passed"
                    : p.short === "Sunrise"
                      ? "Fajr ends"
                      : "Upcoming";
                return (
                  <li className={`prayer-row${state}`} key={p.short}>
                    <span className="row-node" aria-hidden="true" />
                    <Icon aria-hidden="true" className="row-icon" />
                    <span className="row-name">
                      {p.short}
                      <small>{status}</small>
                    </span>
                    <span className="row-ar" lang="ar">
                      {meta.arabic}
                    </span>
                    <strong className="row-time">{isActive ? next.begins : p.begins}</strong>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </section>
      )}
      {jummah}
      {!compact && (
        <section className="wrap pz-sec" id="rooms" aria-labelledby="rooms-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="rooms-title">
              Prayer <span className="red">rooms.</span>
            </h2>
            <p className="pz-intro">
              Four prayer spaces across campus. Tap a room for access details, wudhu facilities and directions.
            </p>
          </header>
          <div className="pz-body room-grid">
            {prayerRooms.map((room, index) => (
              <button
                className="room-card"
                type="button"
                key={room.id}
                onClick={() => setActiveRoom(room)}
                data-reveal
               
                style={{ "--d": index } as CSSProperties}
              >
                {room.image && (
                  <span className="room-photo" style={{ backgroundImage: `url(${room.image})` }} aria-hidden="true" />
                )}
                <span className="room-campus">{room.campus}</span>
                <strong>{room.name}</strong>
                <span className="room-chips">
                  {roomChips(room.id).map((chip) => (
                    <span className={`room-chip${chip.tone ? ` is-${chip.tone}` : ""}`} key={chip.label}>
                      {chip.label}
                    </span>
                  ))}
                </span>
                <span className="room-open">
                  View room <b>↗</b>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
      {!compact && after}
      {activeRoom && <PrayerRoomDetail room={activeRoom} onClose={closeRoom} closing={roomClosing} />}
      {timetableOpen && clock && (
        <MonthlyTimetable year={clock.year} month={clock.month} timetable={timetable} onClose={closeTimetable} closing={timetableClosing} />
      )}
      <style dangerouslySetInnerHTML={{ __html: `
        .prayer-hero {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 50px;
          align-items: end;
        }
        .preferences {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: -18px;
          margin-bottom: 8px;
        }
        .preference {
          border: 1px solid var(--border);
          padding: 12px 14px;
          background: #1c1b1b;
          min-width: 210px;
        }
        .preference-label {
          display: block;
          color: #9c9692;
          font-size: 13px;
          letter-spacing: 0;
          margin-bottom: 8px;
        }
        .preference-help {
          display: block;
          color: #9c9692;
          margin-top: 9px;
          font-size: 13px;
        }
        .countdown-card {
          border: 1px solid #2e2c2c;
          padding: 28px;
          background: #1c1b1b;
          box-shadow: inset 4px 0 #b8393a;
        }
        .countdown {
          font-family: var(--font-display);
          font-size: clamp(56px, 7vw, 96px);
          font-weight: 400;
          letter-spacing: 0.01em;
          line-height: 1;
          margin: 28px 0;
        }
        .target {
          display: flex;
          justify-content: space-between;
          align-items: end;
          border-top: 1px solid var(--border);
          padding-top: 18px;
          color: #9c9692;
        }
        .target strong {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: 38px;
          color: #fff;
        }
        .prayer-strip {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          border: 1px solid var(--border);
          margin-top: 42px;
        }
        .prayer-cell {
          min-width: 0;
          padding: 22px 18px;
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .prayer-cell:last-child {
          border: 0;
        }
        .prayer-cell span {
          color: #9c9692;
          font-size: 12px;
          font-weight: 400;
          letter-spacing: 0;
        }
        .prayer-cell strong {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: 40px;
          line-height: 1;
        }
        .prayer-cell.active {
          background: #b8393a;
        }
        .prayer-cell.active span {
          color: #fff;
          opacity: 0.9;
        }
        .quick-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          margin: 0 0 100px;
          gap: 12px;
        }
        .action {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border: 1px solid var(--border);
          padding: 19px 22px;
          font: 500 13px var(--font-body);
          letter-spacing: 0;
          color: #fff;
          background: transparent;
          cursor: pointer;
          text-align: left;
        }
        .red-action {
          background: #b8393a;
          border-color: #b8393a;
        }
        .jummah {
          margin: 0 0 100px;
          border: 1px solid var(--border);
          padding: 34px;
        }
        .jummah.featured {
          margin-bottom: 54px;
          background: #b8393a;
          border-color: #b8393a;
        }
        .jummah-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 24px 40px;
          flex-wrap: wrap;
          padding-bottom: 26px;
          border-bottom: 1px solid var(--border);
        }
        .featured .jummah-head {
          border-bottom-color: rgba(255, 255, 255, 0.35);
        }
        .jummah-title {
          font-size: clamp(50px, 7vw, 90px);
          margin: 8px 0 0;
          line-height: 0.9;
        }
        .jummah-place {
          max-width: 360px;
          text-align: right;
        }
        .jummah-venue {
          font-size: 22px;
          font-weight: 500;
          margin: 0 0 5px;
        }
        .jummah-detail {
          color: #9c9692;
          margin: 0;
        }
        .featured .jummah-detail {
          color: #fff;
        }
        button.directions {
          background: none;
          border: 0;
          border-bottom: 2px solid currentColor;
          color: inherit;
          font-family: inherit;
          letter-spacing: inherit;
          cursor: pointer;
          padding: 0 0 4px;
        }
        .directions {
          display: inline-block;
          margin-top: 14px;
          font-size: 12px;
          font-weight: 500;
          border-bottom: 2px solid currentColor;
          padding-bottom: 4px;
        }
        .jummah-table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 8px;
          table-layout: fixed;
        }
        .jummah-table th,
        .jummah-table td {
          padding: 16px 12px;
          border-bottom: 1px solid var(--border);
          text-align: left;
        }
        .featured .jummah-table th,
        .featured .jummah-table td {
          border-bottom-color: rgba(255, 255, 255, 0.25);
        }
        .jummah-table thead th {
          color: #e46f62;
          letter-spacing: 0;
          font-size: 12px;
          font-weight: 500;
          padding-top: 22px;
          padding-bottom: 12px;
        }
        .featured .jummah-table thead th {
          color: #fff;
        }
        .jummah-table tbody th {
          width: 34%;
          color: #9c9692;
          font-weight: 500;
        }
        .featured .jummah-table tbody th {
          color: #fff;
        }
        .jummah-table td {
          font-family: var(--font-display);
          font-size: 32px;
          line-height: 1;
          color: #fff;
          font-variant-numeric: tabular-nums;
        }
        .jummah-table td.text-cell {
          font-family: inherit;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.3;
        }
        .jummah-table .salah-row th,
        .jummah-table .salah-row td {
          background: rgba(179, 34, 45, 0.16);
          border-bottom: 0;
        }
        .jummah-table .salah-row th {
          color: #fff;
        }
        .featured .jummah-table .salah-row th,
        .featured .jummah-table .salah-row td {
          background: rgba(0, 0, 0, 0.18);
        }
        .featured .jummah-table .salah-row th {
          box-shadow: inset 4px 0 #fff;
        }
        .jummah-note {
          margin: 12px 0 0;
          color: #89817e;
          font-size: 13px;
        }
        .featured .jummah-note {
          color: rgba(255, 255, 255, 0.85);
        }
        .sr-only {
          position: absolute;
          width: 1px;
          height: 1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
          white-space: nowrap;
        }
        .jummah-announcement {
          margin: 14px 0 0;
          font-weight: 500;
        }
        .pending {
          color: #9c9692;
        }
        .info-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 60px;
          padding: 90px 0;
          border-top: 1px solid var(--border);
        }
        .location {
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 10px;
          padding: 22px 0;
          border-bottom: 1px solid var(--border);
        }
        .location strong {
          font-size: 18px;
        }
        .location span {
          grid-row: 2;
          color: #89817e;
        }
        .location b {
          grid-row: 1/3;
          grid-column: 2;
          align-self: center;
          color: #e46f62;
        }
        @media (max-width: 760px) {
          .prayer-hero {
            grid-template-columns: 1fr;
            gap: 28px;
          }
          .preferences {
            margin-top: -6px;
          }
          .preference {
            min-width: calc(50% - 6px);
            flex: 1;
          }
          .countdown-card {
            padding: 24px;
          }
          .countdown {
            font-size: 43px;
          }
          .prayer-strip {
            overflow-x: auto;
            grid-template-columns: repeat(5, 132px);
            margin-top: 18px;
          }
          .quick-actions {
            grid-template-columns: 1fr;
            margin-bottom: 64px;
          }
          .jummah {
            padding: 24px;
            margin-bottom: 64px;
          }
          .jummah-head {
            flex-direction: column;
            align-items: flex-start;
          }
          .jummah-place {
            text-align: left;
          }
          .jummah-table th,
          .jummah-table td {
            padding: 13px 8px;
          }
          .jummah-table td {
            font-size: 26px;
          }
          .jummah-table td.text-cell {
            font-size: 14px;
          }
          .info-grid {
            grid-template-columns: 1fr;
            gap: 34px;
            padding: 64px 0;
          }
        }
      ` }} />
      <style dangerouslySetInnerHTML={{ __html: `
        .date-lockup {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }
        .date-lockup p {
          margin: 0;
        }
        .islamic-date {
          color: #d4b27a;
        }
        .target {
          align-items: center;
          padding-top: 20px;
        }
        .target span {
          font-size: 16px;
          font-weight: 500;
          color: #f2ede8;
          letter-spacing: 0.01em;
        }
        .unavailable-link {
          color: var(--text-red);
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .unavailable-link:hover,
        .unavailable-link:focus-visible {
          color: #fff;
        }
        .target strong {
          font-size: 28px;
          line-height: 1;
          font-variant-numeric: tabular-nums;
        }
        .prayer-strip {
          grid-template-columns: repeat(6, 1fr);
          margin-bottom: 64px;
        }
        .prayer-cell.sunrise {
          background: #1c1b1b;
        }
        .prayer-cell.sunrise span {
          color: #d4b27a;
        }
        .table-row {
          grid-template-columns: 1.4fr repeat(6, 1fr);
        }
        @media (max-width: 760px) {
          .target span {
            font-size: 15px;
          }
          .target strong {
            font-size: 26px;
          }
          .prayer-strip {
            grid-template-columns: repeat(6, 132px);
            margin-bottom: 48px;
          }
          .table-row {
            grid-template-columns: 82px repeat(6, 74px);
            width: 544px;
          }
        }
      ` }} />
      <style dangerouslySetInnerHTML={{ __html: `
        .room-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        .room-card {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          min-height: 250px;
          border: 1px solid var(--border);
          border-radius: 0;
          background: #1c1b1b;
          color: #fff;
          padding: 22px;
          text-align: left;
          display: grid;
          grid-template-columns: 1fr auto;
          align-content: space-between;
          cursor: pointer;
          transition: border-color 0.15s ease;
        }
        .room-card:hover {
          border-color: #4a4748;
        }
        .room-photo {
          position: absolute;
          z-index: -2;
          inset: 0;
          background-size: cover;
          background-position: center 45%;
        }
        .room-photo:after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(8, 7, 7, 0.12) 4%,
            rgba(8, 7, 7, 0.45) 42%,
            #0f0f0f 96%
          );
        }
        .room-number {
          color: #c94546;
          font-weight: 500;
          text-shadow: 0 1px 8px #000;
        }
        .room-campus {
          color: #d6d1cc;
          font-size: 12px;
          letter-spacing: 0;
          text-shadow: 0 1px 8px #000;
        }
        .room-card strong {
          grid-column: 1/-1;
          font-size: clamp(22px, 2.3vw, 32px);
          line-height: 1.05;
          align-self: end;
          text-shadow: 0 2px 14px #000;
        }
        .room-open {
          grid-column: 1/-1;
          display: flex;
          justify-content: space-between;
          border-top: 1px solid #ffffff3d;
          padding-top: 15px;
          color: #d6d1cc;
          font-size: 12px;
          font-weight: 500;
        }
        .room-open b {
          color: #c94546;
        }
        @media (max-width: 760px) {
          .room-grid {
            grid-template-columns: 1fr;
          }
          .room-card {
            min-height: 220px;
          }
        }
      ` }} />
    </div>
  );
}
function PrayerRoomDetail({ room, onClose, closing }: { room: PrayerRoom; onClose: () => void; closing: boolean }) {
  const information = roomInformation[room.id];
  return (
    <div className={`room-backdrop${closing ? " closing" : ""}`} role="presentation" onMouseDown={onClose}>
      <section
        className="room-detail"
        role="dialog"
        aria-modal="true"
        aria-labelledby="room-detail-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="room-close" type="button" onClick={onClose} aria-label="Close prayer room details">
          ×
        </button>
        <div className="room-video">
          <video
            src="/videos/prayer-room-placeholder.mp4"
            title={`Sample walkthrough video for ${room.name} prayer room`}
            controls
            playsInline
            preload="metadata"
          />
          <span className="placeholder-badge">Temporary walkthrough</span>
        </div>
        <div className="room-copy">
          <p className="eyebrow">{room.campus}</p>
          <h2 id="room-detail-title">{room.name}</h2>
          <p>{information.summary}</p>
          <div className="room-facts">
            {information.facts.map((fact) => (
              <div className="room-fact" key={fact.label}>
                <span>{fact.label}</span>
                <strong className={fact.tone === "yes" ? "facility-yes" : fact.tone === "no" ? "facility-no" : undefined}>
                  {fact.value}
                </strong>
              </div>
            ))}
          </div>
          {room.maps ? (
            <a className="room-map" href={room.maps} target="_blank" rel="noreferrer">
              Open in Google Maps ↗
            </a>
          ) : (
            <button type="button" disabled>
              Open in Google Maps ↗
            </button>
          )}
        </div>
      </section>
      <style dangerouslySetInnerHTML={{ __html: `
        .room-backdrop {
          position: fixed;
          z-index: 1000;
          inset: 0;
          background: #000c;
          backdrop-filter: blur(8px);
          display: grid;
          place-items: center;
          padding: 28px;
          animation: window-fade-in 0.28s ease-out both;
        }
        .room-detail {
          position: relative;
          width: min(980px, 100%);
          max-height: 92vh;
          overflow: auto;
          border: 1px solid #443738;
          border-radius: 0;
          background: #0f0f0f;
          padding: 26px;
          display: grid;
          grid-template-columns: minmax(220px, 300px) 1fr;
          gap: 42px;
          align-items: center;
          box-shadow: 0 30px 100px #000;
          animation: window-rise-in 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes window-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes window-rise-in {
          from { opacity: 0; transform: translateY(14px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .room-backdrop.closing {
          animation: window-fade-out 0.22s ease-in forwards;
          pointer-events: none;
        }
        .room-backdrop.closing .room-detail {
          animation: window-retreat-out 0.22s ease-in forwards;
        }
        @keyframes window-fade-out {
          to { opacity: 0; }
        }
        @keyframes window-retreat-out {
          to { opacity: 0; transform: translateY(10px) scale(0.99); }
        }
        .room-close {
          position: absolute;
          z-index: 2;
          top: 18px;
          right: 18px;
          width: 44px;
          height: 44px;
          border: 1px solid #ffffff47;
          border-radius: 50%;
          background: #0f0f0fdd;
          color: #fff;
          font-size: 28px;
          cursor: pointer;
        }
        .room-close:hover {
          background: #b8393a;
        }
        .room-video {
          position: relative;
          aspect-ratio: 9/16;
          width: 100%;
          max-height: 570px;
          border: 1px solid #2e2c2c;
          border-radius: 0;
          background: #0f0f0f;
          overflow: hidden;
        }
        .room-video video {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
        }
        .placeholder-badge {
          position: absolute;
          left: 12px;
          right: 12px;
          top: 12px;
          border-radius: 0;
          background: #0f0f0fd9;
          border: 1px solid #ffffff35;
          color: #fff;
          padding: 9px 12px;
          text-align: center;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: 0.05em;
          pointer-events: none;
        }
        .room-copy h2 {
          font-size: clamp(38px, 5vw, 68px);
          line-height: 0.95;
          margin: 10px 0 22px;
        }
        .room-copy > p:not(.eyebrow) {
          color: #9c9692;
          line-height: 1.65;
          font-size: 16px;
        }
        .room-facts {
          display: grid;
          gap: 0;
          border-block: 1px solid var(--border);
          margin: 28px 0;
        }
        .room-fact {
          display: grid;
          grid-template-columns: minmax(145px, 0.7fr) 1fr;
          gap: 24px;
          padding: 13px 0;
          border-bottom: 1px solid #2f2928;
        }
        .room-fact:last-child {
          border-bottom: 0;
        }
        .room-facts span {
          color: #918986;
        }
        .room-facts strong {
          text-align: right;
          line-height: 1.4;
        }
        .room-facts .facility-yes {
          color: #f2ede8;
        }
        .room-facts .facility-no {
          color: #d7ae65;
        }
        .room-copy button,
        .room-map {
          display: inline-block;
          border: 1px solid #4e4542;
          border-radius: 0;
          background: transparent;
          color: #776f6c;
          padding: 14px 19px;
          font-size: 12px;
          font-weight: 500;
        }
        .room-copy button {
          cursor: not-allowed;
        }
        .room-map {
          background: #b8393a;
          border-color: #b8393a;
          color: #fff;
          transition: background 0.2s ease;
        }
        .room-map:hover {
          background: #b8393a;
        }
        @media (max-width: 720px) {
          .room-backdrop {
            padding: 0;
            place-items: stretch;
          }
          .room-detail {
            width: 100%;
            min-height: 100dvh;
            max-height: none;
            border: 0;
            border-radius: 0;
            grid-template-columns: 1fr;
            padding: 70px 20px 30px;
            gap: 28px;
          }
          .room-video {
            width: auto;
            height: min(400px, 48dvh);
            max-width: 72vw;
            margin: auto;
          }
          .room-copy h2 {
            font-size: 42px;
          }
          .room-fact {
            grid-template-columns: 1fr;
            gap: 5px;
          }
          .room-facts strong {
            text-align: left;
          }
        }
      ` }} />
    </div>
  );
}
function MonthlyTimetable({
  year,
  month,
  timetable,
  onClose,
  closing,
}: {
  year: number;
  month: number;
  timetable: PrayerTimetable | null;
  onClose: () => void;
  closing: boolean;
}) {
  const title = new Date(Date.UTC(year, month - 1, 1))
    .toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
  // Attached to <body> so printing can hide the rest of the page.
  return createPortal(
    <div className={`timetable-backdrop${closing ? " closing" : ""}`} role="presentation" onMouseDown={onClose}>
      <section
        className="monthly-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="monthly-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="monthly-header">
          <h2 id="monthly-title" className="display">
            {title}
          </h2>
          <div className="monthly-brand" aria-label="University of Leicester Islamic Society">
            <img src="/images/brand/isoc-emblem.png" alt="" />
            <span>
              <small>UNIVERSITY OF LEICESTER</small>
              <strong>ISLAMIC SOCIETY</strong>
            </span>
          </div>
          <div className="monthly-actions">
            <button type="button" className="close-timetable" onClick={onClose} aria-label="Close monthly timetable">
              Close ×
            </button>
            {timetable && (
              <button type="button" onClick={() => window.print()}>
                Print or save PDF ↓
              </button>
            )}
          </div>
        </header>
        {timetable ? (
        <div className="monthly-scroll">
          <table>
            <thead>
              <tr>
                <th rowSpan={2}>Date</th>
                <th colSpan={2}>Fajr</th>
                <th rowSpan={2}>Sunrise</th>
                <th rowSpan={2}>Dhuhr</th>
                <th colSpan={2}>Asr</th>
                <th rowSpan={2}>Maghrib</th>
                <th colSpan={2}>Isha</th>
              </tr>
              <tr>
                <th>Early</th>
                <th>Late</th>
                <th>Early</th>
                <th>Late</th>
                <th>Early</th>
                <th>Late</th>
              </tr>
            </thead>
            <tbody>
              {timetable.days.map((row) => {
                const date = new Date(Date.UTC(year, month - 1, row.day));
                const friday = date.getUTCDay() === 5;
                return (
                  <tr key={row.day} className={friday ? "friday" : undefined}>
                    <th>
                      {date.toLocaleDateString("en-GB", {
                        weekday: "short",
                        day: "numeric",
                        timeZone: "UTC",
                      })}
                    </th>
                    <td>{row.fajrEarly}</td>
                    <td>{row.fajrLate}</td>
                    <td>{row.sunrise}</td>
                    <td>{row.dhuhr}</td>
                    <td>{row.asrEarly}</td>
                    <td>{row.asrLate}</td>
                    <td>{row.maghrib}</td>
                    <td>{row.ishaEarly}</td>
                    <td>{row.ishaLate}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        ) : (
          <p className="prayer-unavailable">{TIMETABLE_COMING_SOON}</p>
        )}
        <footer className="monthly-note">
          <span>
            Early / Late follows the preference used on the prayer page. Prayer times in accordance with the local masājid.
          </span>
          <strong>ulisoc.uk</strong>
        </footer>
      </section>
      <style dangerouslySetInnerHTML={{ __html: `
        .timetable-backdrop {
          position: fixed;
          z-index: 100;
          inset: 0;
          background: #050404;
          padding: 28px;
          overflow: auto;
          animation: window-fade-in 0.28s ease-out both;
        }
        .monthly-sheet {
          width: min(1380px, 100%);
          min-height: calc(100vh - 56px);
          margin: auto;
          background: #f7f3ef;
          color: #1c1b1b;
          border-top: 9px solid #b8393a;
          padding: 30px 34px;
          box-shadow: 0 30px 90px #000;
          animation: window-rise-in 0.38s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes window-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes window-rise-in {
          from { opacity: 0; transform: translateY(14px) scale(0.985); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .timetable-backdrop.closing {
          animation: window-fade-out 0.22s ease-in forwards;
          pointer-events: none;
        }
        .timetable-backdrop.closing .monthly-sheet {
          animation: window-retreat-out 0.22s ease-in forwards;
        }
        @keyframes window-fade-out {
          to { opacity: 0; }
        }
        @keyframes window-retreat-out {
          to { opacity: 0; transform: translateY(10px) scale(0.99); }
        }
        .monthly-header {
          display: grid;
          grid-template-columns: 1fr auto auto;
          gap: 24px;
          align-items: center;
          margin-bottom: 24px;
        }
        .monthly-header h2 {
          font-size: clamp(46px, 6vw, 82px);
          margin: 0;
          color: #fff;
        }
        .monthly-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #fff;
        }
        .monthly-brand img {
          width: 74px;
          height: 66px;
          object-fit: contain;
        }
        .monthly-brand span {
          display: flex;
          flex-direction: column;
          line-height: 1;
        }
        .monthly-brand small {
          font-size: 12px;
          letter-spacing: 0;
          margin-bottom: 6px;
          font-weight: 500;
        }
        .monthly-brand strong {
          font-size: 19px;
          letter-spacing: 0.015em;
        }
        .monthly-actions {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .monthly-actions button {
          border: 0;
          background: #b8393a;
          color: #fff;
          padding: 13px 16px;
          font-weight: 500;
          cursor: pointer;
        }
        .monthly-actions .close-timetable {
          background: #1f1e1e;
        }
        .monthly-scroll {
          overflow-x: auto;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          font-variant-numeric: tabular-nums;
        }
        th,
        td {
          border: 1px solid #292323;
          padding: 7px 8px;
          text-align: center;
          font-size: 14px;
        }
        thead th {
          background: #b8393a;
          color: #fff;
          font-size: 12px;
          letter-spacing: 0.03em;
        }
        tbody th {
          text-align: left;
          white-space: nowrap;
        }
        tbody tr:nth-child(even):not(.friday) {
          background: #ebe5e0;
        }
        .friday th,
        .friday td {
          background: #a33233;
          color: #fff;
          font-weight: 500;
        }
        .monthly-note {
          display: flex;
          justify-content: space-between;
          gap: 24px;
          margin-top: 16px;
          font-size: 12px;
          color: #6b615d;
        }
        .monthly-note strong {
          color: #b8393a;
        }
        @media (max-width: 760px) {
          .timetable-backdrop {
            padding: 0;
          }
          .monthly-sheet {
            min-height: 100vh;
            padding: 20px 14px;
            border-top-width: 7px;
          }
          .monthly-header {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .monthly-header h2 {
            font-size: 45px;
          }
          .monthly-brand img {
            width: 58px;
            height: 52px;
          }
          .monthly-brand small {
            font-size: 12px;
          }
          .monthly-brand strong {
            font-size: 15px;
          }
          .monthly-actions {
            display: flex;
            flex-direction: column;
          }
          .monthly-actions button {
            font-size: 13px;
          }
          .monthly-scroll {
            margin-inline: -14px;
            padding-inline: 14px;
          }
          table {
            min-width: 900px;
          }
          th,
          td {
            padding: 7px 6px;
            font-size: 12px;
          }
          .monthly-note {
            flex-direction: column;
            gap: 5px;
          }
        }
        @media print {
          @page {
            size: A4 landscape;
            margin: 8mm;
          }
          body {
            overflow: visible !important;
          }
          body > *:not(.timetable-backdrop) {
            display: none !important;
          }
          body > .timetable-backdrop,
          body > .timetable-backdrop .monthly-sheet {
            position: static;
            animation: none;
          }
          body > .timetable-backdrop .monthly-sheet {
            padding: 0 !important;
          }
          body > .timetable-backdrop .monthly-header {
            grid-template-columns: 1fr auto;
          }
          body > .timetable-backdrop .monthly-scroll {
            max-height: none !important;
            overflow: visible !important;
            margin-inline: 0 !important;
            padding-inline: 0 !important;
          }
          body > .timetable-backdrop table {
            width: 100% !important;
            min-width: 0 !important;
          }
          body > .timetable-backdrop table th {
            position: static !important;
          }
          .timetable-backdrop {
            position: absolute;
            inset: 0;
            padding: 0;
            background: #fff;
            overflow: visible;
          }
          .monthly-sheet {
            width: 100%;
            min-height: 0;
            padding: 0;
            border-top-width: 5px;
            box-shadow: none;
          }
          .monthly-header {
            margin: 8px 0 12px;
          }
          .monthly-header h2 {
            font-size: 36px;
          }
          .monthly-brand img {
            width: 54px;
            height: 48px;
          }
          .monthly-actions {
            display: none;
          }
          .monthly-scroll {
            overflow: visible;
          }
          table {
            min-width: 0;
          }
          th,
          td {
            padding: 2px 4px;
            font-size: 12px;
          }
          thead th {
            font-size: 12px;
          }
          .monthly-note {
            margin-top: 8px;
            font-size: 12px;
          }
        }
      ` }} />
    </div>,
    document.body,
  );
}
function TimeRow({ label, time, selected = false }: { label: string; time: string; selected?: boolean }) {
  return (
    <div className="time-row">
      <span>{label}</span>
      {selected && <em className="selected">Selected</em>}
      <strong>{time}</strong>
    </div>
  );
}
function Location({ name, detail }: { name: string; detail: string }) {
  return (
    <div className="location">
      <strong>{name}</strong>
      <span>{detail}</span>
      <b>Directions ↗</b>
    </div>
  );
}
