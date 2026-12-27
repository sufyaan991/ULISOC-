import type { CSSProperties } from "react";
import { DoorOpen, HeartHandshake, MoonStar, Users } from "lucide-react";
import { WHATSAPP_BROTHERS_URL, WHATSAPP_SISTERS_URL } from "@/lib/links";
import { HeroLive } from "@/components/home/hero-live";

export function Hero() {
  return (
    <section className="hx-hero" aria-labelledby="hero-title">
      <div className="wrap hx-hero-inner">
        <div className="hx-hero-copy">
          <p className="hx-greet">
            <span lang="ar" dir="rtl">السلام عليكم</span> Assalamu alaykum
          </p>
          <h1 className="hx-hero-title" id="hero-title">
            <span className="hx-line"><span>Your home</span></span>
            <span className="hx-line"><span className="hx-red">on campus.</span></span>
          </h1>
          <p className="hx-hero-lede">
            Prayer, classes, socials and charity for students at the University of Leicester. Muslim or not, you’re
            welcome.
          </p>
          <div className="hx-join" role="group" aria-labelledby="hx-join-label">
            <span className="hx-join-label" id="hx-join-label">Get the group chat</span>
            <a className="hx-join-opt" href={WHATSAPP_BROTHERS_URL}>Brothers</a>
            <a className="hx-join-opt" href={WHATSAPP_SISTERS_URL}>Sisters</a>
          </div>
          <p className="hx-join-note">Email the committee and we&apos;ll send you the right WhatsApp link.</p>
        </div>
        <div className="hx-hero-visual">
          <ArchPortal />
          {chips.map(({ label, Icon, pos }, i) => (
            <span className={`hx-chip hx-chip-${pos}`} key={label} style={{ "--i": i } as CSSProperties}>
              <Icon aria-hidden="true" />
              {label}
            </span>
          ))}
        </div>
      </div>
      <HeroLive />
    </section>
  );
}

// Friendly facts that float around the arch.
const chips = [
  { label: "Jumu’ah every Friday", Icon: Users, pos: "tl" },
  { label: "Four prayer rooms", Icon: DoorOpen, pos: "r" },
  { label: "Free iftars in Ramadan", Icon: MoonStar, pos: "bl" },
  { label: "Everyone welcome", Icon: HeartHandshake, pos: "br" },
];

// Mihrab-style pointed arch: nested arches with a night sky, crescent and two lanterns inside.
const archPath = (inset: number) => {
  const l = 40 + inset;
  const r = 360 - inset;
  const top = 40 + inset * 1.25;
  const spring = 230;
  return `M${l} 480 V${spring} C${l} ${spring - 95} ${200 - 70 + inset * 0.4} ${top + 40} 200 ${top} C${200 + 70 - inset * 0.4} ${top + 40} ${r} ${spring - 95} ${r} ${spring} V480`;
};
const skyStars = [
  [120, 150, 1.6, 0], [270, 120, 1.2, 1.1], [300, 210, 1.8, 2.2], [105, 250, 1.1, 0.6],
  [160, 105, 1, 1.7], [245, 255, 1.3, 2.8], [215, 160, 0.9, 0.3], [140, 205, 1.2, 3.2],
];
function ArchPortal() {
  return (
    <div className="arch-portal" aria-hidden="true">
      <svg viewBox="0 0 400 500">
        <defs>
          <clipPath id="arch-inner">
            <path d={archPath(44)} />
          </clipPath>
          <mask id="crescent">
            <rect width="400" height="500" fill="#fff" />
            <circle cx="214" cy="124" r="22" fill="#000" />
          </mask>
          <radialGradient id="lantern-glow">
            <stop offset="0" stopColor="#e0a25a" stopOpacity=".45" />
            <stop offset="1" stopColor="#e0a25a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g clipPath="url(#arch-inner)">
          <rect className="arch-sky" width="400" height="500" />
          <circle className="arch-moon" cx="200" cy="132" r="24" mask="url(#crescent)" />
          {skyStars.map(([x, y, r, delay], i) => (
            <circle key={i} className="arch-star" cx={x} cy={y} r={r} style={{ animationDelay: `${delay}s` }} />
          ))}
          <path className="arch-floor" d="M40 440 H360" />
        </g>
        <path className="arch-line arch-outer" d={archPath(0)} pathLength={1} />
        <path className="arch-line arch-mid" d={archPath(22)} pathLength={1} />
        <path className="arch-line arch-inner" d={archPath(44)} pathLength={1} />
        <g className="lantern lantern-left">
          <circle cx="150" cy="186" r="26" className="lantern-glow" fill="url(#lantern-glow)" />
          <line x1="150" y1="80" x2="150" y2="168" />
          <path d="M141 168 h18 l5 10 -5 22 h-18 l-5 -22 z" />
          <path d="M146 200 h8 l-4 8 z" />
          <circle cx="150" cy="186" r="4" className="lantern-flame" />
        </g>
        <g className="lantern lantern-right">
          <circle cx="250" cy="164" r="26" className="lantern-glow" fill="url(#lantern-glow)" />
          <line x1="250" y1="80" x2="250" y2="146" />
          <path d="M241 146 h18 l5 10 -5 22 h-18 l-5 -22 z" />
          <path d="M246 178 h8 l-4 8 z" />
          <circle cx="250" cy="164" r="4" className="lantern-flame" />
        </g>
      </svg>
      <img className="arch-emblem" src="/images/brand/isoc-emblem.png" alt="" />
    </div>
  );
}
