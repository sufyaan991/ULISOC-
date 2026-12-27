import type { CSSProperties } from "react";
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
      <div className="wrap ph-inner">
        <div className="ph-copy">
          <h1 className="display ph-title" id="ph-title">
            <span className="ph-line" style={{ "--d": 0 } as CSSProperties}>
              <span>Salah</span>
            </span>
            <span className="ph-line" style={{ "--d": 1 } as CSSProperties}>
              <span className="red">on campus.</span>
            </span>
          </h1>
          <p className="ph-lede" data-reveal>
            Today’s times, Friday Jumu’ah, every prayer room on campus and the mosques nearby, all in one place.
          </p>
        </div>
        <figure className="ph-arch">
          <svg className="ph-arch-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={ARCH_PATH_100} vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="ph-arch-frame">
            <img src={heroPhoto.src} alt={heroPhoto.alt} />
            <span className="ph-arch-shade" aria-hidden="true" />
          </span>
          <figcaption className="ph-arch-caption">{heroPhoto.caption}</figcaption>
          <span className="ph-next">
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
