import type { CSSProperties } from "react";
import { SU_MEMBERSHIP_URL, SU_TICKETS_URL } from "@/lib/links";

export function Hero() {
  return (
    <section className="hero" data-spot aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-callig" data-parallax="0.22" />
        <div className="hero-glow" />
        <div className="hero-spot" />
        <span className="hero-arabic" data-parallax="-0.1">أهلاً وسهلاً</span>
      </div>
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">
            <span className="pulse-dot" aria-hidden="true" />
            University of Leicester Islamic Society
          </p>
          <h1 className="display hero-title" id="hero-title" aria-label="Your home on campus">
            <SplitLine text="YOUR HOME" offset={0} />
            <SplitLine text="ON CAMPUS" offset={9} className="red" />
          </h1>
          <p className="hero-lede">
            Brothers, sisters and anyone curious, Muslim or not. Prayer, knowledge, charity
            and a community that feels like family.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-red" data-magnet href={SU_MEMBERSHIP_URL} target="_blank" rel="noopener noreferrer">
              <span>Become a member</span> <b aria-hidden="true">↗</b>
            </a>
            <a className="btn btn-ghost" data-magnet href={SU_TICKETS_URL} target="_blank" rel="noopener noreferrer">
              <span>Get your tickets</span> <b aria-hidden="true">↗</b>
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <ArchPortal />
        </div>
      </div>
      <a className="scroll-cue" href="#week" aria-label="Scroll to what we get up to">
        <span />
      </a>
    </section>
  );
}

function SplitLine({ text, offset, className }: { text: string; offset: number; className?: string }) {
  return (
    <span className={className ? `split-line ${className}` : "split-line"} aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span className="char" key={i} style={{ "--i": offset + i } as CSSProperties}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </span>
  );
}
// Mihrab-style pointed arch: nested arches draw in, a night sky with crescent and stars sits inside,
// two lanterns sway from the apex.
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
          <radialGradient id="arch-sky" cx="50%" cy="78%" r="75%">
            <stop offset="0" stopColor="#5e0f15" />
            <stop offset=".55" stopColor="#1c0b0d" />
            <stop offset="1" stopColor="#0a0909" />
          </radialGradient>
          <radialGradient id="moon-glow">
            <stop offset=".35" stopColor="#d6b777" stopOpacity=".35" />
            <stop offset="1" stopColor="#d6b777" stopOpacity="0" />
          </radialGradient>
          <mask id="crescent">
            <rect width="400" height="500" fill="#fff" />
            <circle cx="214" cy="124" r="22" fill="#000" />
          </mask>
        </defs>
        <g clipPath="url(#arch-inner)">
          <rect width="400" height="500" fill="url(#arch-sky)" />
          <circle className="arch-moon-glow" cx="196" cy="132" r="46" fill="url(#moon-glow)" />
          <circle cx="200" cy="132" r="24" fill="#d6b777" mask="url(#crescent)" />
          {skyStars.map(([x, y, r, delay], i) => (
            <circle key={i} className="arch-star" cx={x} cy={y} r={r} style={{ animationDelay: `${delay}s` }} />
          ))}
          <path className="arch-floor" d="M40 440 H360" />
        </g>
        <path className="arch-line arch-outer" d={archPath(0)} pathLength={1} />
        <path className="arch-line arch-mid" d={archPath(22)} pathLength={1} />
        <path className="arch-line arch-inner" d={archPath(44)} pathLength={1} />
        <g className="lantern lantern-left">
          <line x1="150" y1="80" x2="150" y2="168" />
          <path d="M141 168 h18 l5 10 -5 22 h-18 l-5 -22 z" />
          <path d="M146 200 h8 l-4 8 z" />
          <circle cx="150" cy="186" r="4" className="lantern-flame" />
        </g>
        <g className="lantern lantern-right">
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
