import type { CSSProperties } from "react";
import { partnerStyles } from "@/components/home/partner-styles";

// Logos live in /public/images/partners and show in their own colours.
// `lift` brightens a logo whose darkest colours would vanish on the dark page.
type Partner = { name: string; logo: string; tone: "mark" | "boxed"; h?: number; lift?: boolean };

const partners: Partner[] = [
  { name: "Islamic Relief", logo: "/images/partners/islamic-relief.svg", tone: "boxed" },
  { name: "One Ummah", logo: "/images/partners/one-ummah.svg", tone: "mark", h: 46 },
  { name: "Al Buruj Press", logo: "/images/partners/al-buruj-press.svg", tone: "boxed" },
  { name: "Mercy Relief", logo: "/images/partners/mercy-relief.svg", tone: "mark", h: 30 },
  { name: "Muslim Global Events", logo: "/images/partners/muslim-global-events.svg", tone: "boxed" },
  { name: "Simply Tajweed", logo: "/images/partners/simply-tajweed-on-dark.svg", tone: "mark" },
  { name: "FOSIS", logo: "/images/partners/fosis.png", tone: "boxed" },
  { name: "MyMadrassa Academy", logo: "/images/partners/mymadrassa.png", tone: "mark", h: 60, lift: true },
  { name: "Roots Academy", logo: "/images/partners/roots-academy.jpg", tone: "boxed" },
];

// A slow rolling strip of partner logos. The second copy is decorative so each logo is read once.
export function Partners() {
  const row = (copy: number) => (
    <ul className="pt-row" aria-hidden={copy === 1 || undefined}>
      {partners.map((p) => (
        <li key={p.name} className={`pt-logo is-${p.tone}${p.lift ? " is-lift" : ""}`} style={p.h ? ({ "--h": `${p.h}px` } as CSSProperties) : undefined}>
          <img src={p.logo} alt={copy === 1 ? "" : p.name} loading="lazy" />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="pt" aria-labelledby="pt-title">
      <style>{partnerStyles}</style>
      <div className="wrap pt-head">
        <h2 id="pt-title">You’re in good company</h2>
        <p>Charities, organisations and teachers we&apos;ve worked with.</p>
      </div>
      <div className="pt-marquee">
        <div className="pt-track">
          {row(0)}
          {row(1)}
        </div>
      </div>
    </section>
  );
}
