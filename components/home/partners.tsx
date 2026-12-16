import {partnerStyles} from "@/components/home/partner-styles";

type Partner = { name: string; logo?: string; wide?: boolean; tall?: boolean };

// Logos live in /public/partners. Partners without a logo yet show a wordmark;
// add `logo: "/images/partners/<file>"` once we have theirs.
const partners: Partner[] = [
  { name: "Islamic Relief", logo: "/images/partners/islamic-relief.svg", wide: true },
  { name: "Al Buruj Press", logo: "/images/partners/al-buruj-press.svg", tall: true },
  { name: "One Ummah", logo: "/images/partners/one-ummah.svg", tall: true },
  { name: "Mercy Relief", logo: "/images/partners/mercy-relief.svg", wide: true },
  { name: "Muslim Global Events", logo: "/images/partners/muslim-global-events.svg", wide: true, tall: true },
  { name: "FOSIS", logo: "/images/partners/fosis.png", tall: true },
  { name: "Simply Tajweed", logo: "/images/partners/simply-tajweed.svg" },
  { name: "MyMadrassa Academy", logo: "/images/partners/mymadrassa.png", tall: true },
  { name: "Roots Academy", logo: "/images/partners/roots-academy.jpg", tall: true },
];

function Tile({ p }: { p: Partner }) {
  return <li className={["pt-tile", p.wide && "wide", p.tall && "tall"].filter(Boolean).join(" ")}>
    {p.logo
      ? <img src={p.logo} alt={p.name} loading="lazy"/>
      : <span className="pt-word"><b className="display">{p.name}</b></span>}
  </li>;
}

function Row({ list, reverse }: { list: Partner[]; reverse?: boolean }) {
  return <div className={reverse ? "pt-row rev" : "pt-row"}>
    <div className="pt-track">
      {[0, 1].map(copy => <ul key={copy} className="pt-group" aria-hidden={copy === 1 || undefined}>
        {list.map(p => <Tile key={p.name} p={p}/>)}
      </ul>)}
    </div>
  </div>;
}

export function Partners() {
  const shifted = [...partners.slice(3), ...partners.slice(0, 3)];
  return <section className="pt" aria-labelledby="pt-title">
    <style>{partnerStyles}</style>
    <div className="wrap pt-head" data-reveal>
      <div>
        <p className="eyebrow">Partnerships &amp; collaborators</p>
        <h2 className="display section-title" id="pt-title">IN GOOD<br/><span className="red">COMPANY.</span></h2>
      </div>
      <p>The charities, organisations and teachers we&apos;ve teamed up with to bring more to campus.</p>
    </div>
    <p className="sr-only">Our partners: {partners.map(p => p.name).join(", ")}.</p>
    <div className="pt-rows" aria-hidden="true">
      <Row list={partners}/>
      <Row list={shifted} reverse/>
    </div>
  </section>;
}
