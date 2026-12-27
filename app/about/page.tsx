import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Clapperboard, DoorOpen, Sparkles, Users } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { homeWorldStyles } from "@/components/home/home-world-styles";
import { homeFriendlyStyles } from "@/components/home/home-friendly-styles";
import { pageStyles } from "@/components/site/page-styles";
import { aboutStyles } from "@/components/about/about-styles";
import { reelStyles } from "@/components/about/reel-styles";
import { ReelRoom } from "@/components/about/reel-room";
import { Committee } from "@/components/about/committee";
import { PrayerDashboard } from "@/components/prayer-dashboard";

export const metadata: Metadata = {
  title: "About us | Leicester ISoc",
  description: "The University of Leicester Islamic Society: meet the 2026/27 committee, watch our year on film, and find the prayer rooms on campus.",
};

const photos = [
  { src: "/images/events/charity-week-dinner.jpg", alt: "ULISOC members celebrating together at a charity dinner", cap: "Charity dinner" },
  { src: "/images/reels/henna-chai-night.jpg", alt: "A hand decorated with henna at the sisters’ henna and chai night", cap: "Henna & chai night" },
  { src: "/images/prayer/khutbah-sports-hall.jpg", alt: "Students listening to the Jumu’ah khutbah in the sports hall", cap: "Jumu’ah" },
];

const jumps = [
  { href: "#committee", label: "The committee", Icon: Users },
  { href: "#films", label: "Our year on film", Icon: Clapperboard },
  { href: "#rooms", label: "Prayer rooms", Icon: DoorOpen },
];

export default function About() {
  return (
    <SiteFrame active="about" flush>
      <div className="hx ab">
        <style>{homeWorldStyles + pageStyles + homeFriendlyStyles + aboutStyles + reelStyles}</style>

        <section className="ab-hero" aria-labelledby="ab-title">
          <div className="wrap wl-inner">
            <div>
              <p className="wl-kicker" data-reveal>
                <Sparkles aria-hidden="true" /> Run by students
              </p>
              <h1 className="hx-title ab-title" id="ab-title" data-reveal>
                <span className="hx-line">
                  <span>About</span>
                </span>
                <span className="hx-line">
                  <span className="hx-red">us.</span>
                </span>
              </h1>
              <p className="ab-lede" data-reveal style={{ "--d": 1 } as CSSProperties}>
                The University of Leicester Islamic Society is run by students, for Muslim students and anyone curious about Islam.
              </p>
              <ul className="ab-jump">
                {jumps.map(({ href, label, Icon }, i) => (
                  <li key={href} data-reveal style={{ "--d": 2 + i * 0.5 } as CSSProperties}>
                    <a href={href}>
                      <Icon aria-hidden="true" />
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="wl-stack" data-reveal>
              {photos.map((p, i) => (
                <figure className={`wl-photo wl-photo-${i}`} key={p.src} style={{ "--i": i } as CSSProperties}>
                  <img src={p.src} alt={p.alt} />
                  <figcaption>{p.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <Committee />

        <div id="films">
          <ReelRoom />
        </div>
      </div>
      <div id="prayer" className="ab-prayer">
        <PrayerDashboard timetable={null} roomsOnly />
      </div>
    </SiteFrame>
  );
}
