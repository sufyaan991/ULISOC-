import type { CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, CalendarDays, MapPin, Users } from "lucide-react";
import type { JummahSchedule } from "@/lib/jummah";
import { formatFriday, londonToday, nextFriday, usualTimes } from "@/components/prayer/jummah-section";

const heroPhoto = {
  src: "/images/prayer/khutbah-sports-hall.jpg",
  alt: "Students listening to the Jumu'ah khutbah in the Charles Wilson sports hall",
  caption: "Jumu’ah khutbah · Sports hall",
};

// Wide pointed (mihrab-style) arch. Same shape at two scales: 0-1 for the image clip, 0-100 for the outline.
const ARCH_PATH_1 = "M0 1 L0 .3 C0 .14 .2 .08 .34 .05 C.43 .03 .48 .015 .5 0 C.52 .015 .57 .03 .66 .05 C.8 .08 1 .14 1 .3 L1 1 Z";
const ARCH_PATH_100 = "M0 100 L0 30 C0 14 20 8 34 5 C43 3 48 1.5 50 0 C52 1.5 57 3 66 5 C80 8 100 14 100 30 L100 100 Z";

const jumps = [
  { href: "#jummah", label: "Jumu’ah", icon: Users },
  { href: "#rooms", label: "Prayer rooms", icon: MapPin },
  { href: "#timetable", label: "Timetable", icon: CalendarDays },
];

export function PrayerHero({ schedule }: { schedule: JummahSchedule | null }) {
  const today = londonToday();
  const date = schedule?.fridayDate ?? nextFriday(today);
  const next = {
    isToday: date === today,
    day: formatFriday(date).replace(/^Friday /, "Fri "),
    time: schedule && schedule.venue !== "no-campus" ? schedule.firstSalah : usualTimes.first.salah,
  };
  return (
    <section className="ph" aria-labelledby="ph-title">
      <div className="ph-bg" aria-hidden="true">
        <span className="hero-grid" />
        <span className="ph-glow" />
        <span className="ph-ar" lang="ar" data-parallax="-0.08">
          الصلاة
        </span>
      </div>
      <div className="wrap ph-inner">
        <div className="ph-copy">
          <p className="eyebrow" data-reveal>
            Prayer at Leicester
          </p>
          <h1 className="display ph-title" id="ph-title">
            <span className="ph-line" style={{ "--d": 0 } as CSSProperties}>
              <span>SALAH</span>
            </span>
            <span className="ph-line" style={{ "--d": 1 } as CSSProperties}>
              <span className="red">ON CAMPUS</span>
            </span>
          </h1>
          <p className="ph-lede" data-reveal>
            Jumu’ah every Friday, every prayer space on campus and the full monthly timetable, all in one place.
          </p>
          <nav className="ph-jumps" aria-label="On this page" data-reveal>
            {jumps.map(({ href, label, icon: Icon }) => (
              <a href={href} key={href}>
                <Icon aria-hidden="true" />
                {label}
                {href === "#timetable" ? (
                  <ArrowUpRight aria-hidden="true" className="ph-jump-arrow" />
                ) : (
                  <ArrowDown aria-hidden="true" className="ph-jump-arrow" />
                )}
              </a>
            ))}
          </nav>
        </div>
        <figure className="ph-arch" data-parallax="0.03">
          <svg className="ph-arch-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={ARCH_PATH_100} vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="ph-arch-frame">
            <img src={heroPhoto.src} alt={heroPhoto.alt} />
            <span className="ph-arch-shade" aria-hidden="true" />
          </span>
          <figcaption className="ph-arch-caption">{heroPhoto.caption}</figcaption>
          <span className="ph-next">
            <span className="ph-next-dot" aria-hidden="true" />
            <span className="ph-next-text">
              <small>{next.isToday ? "Jumu’ah today" : "Next Jumu’ah"}</small>
              <b>
                {next.day} · <span className="ph-next-time">{next.time}</span>
              </b>
            </span>
          </span>
        </figure>
        <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
          <clipPath id="ph-arch-clip" clipPathUnits="objectBoundingBox">
            <path d={ARCH_PATH_1} />
          </clipPath>
        </svg>
      </div>
    </section>
  );
}
