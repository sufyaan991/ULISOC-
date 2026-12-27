"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowUpRight, BadgePercent, Store, Utensils } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { homeWorldStyles } from "@/components/home/home-world-styles";
import { pageStyles } from "@/components/site/page-styles";
import { PageHero } from "@/components/site/page-hero";

const offers = [
  ["15% OFF", "La Maison Cafe", "Food & drink", "", "/images/perks/la-maison-cafe.png", "43 Abbey St, Leicester · LE1 3TE"],
  ["TBC", "Tribez Steak Grill", "Food", "", "/images/perks/tribez-steak-grill.png", "60 London Rd, Leicester · LE2 0QD"],
  ["TBC", "Chai Green", "Food", "", "/images/perks/chai-green.png", "130 Evington Rd, Leicester · LE2 1HL"],
  ["10% OFF", "Vivace", "Food", "", "/images/perks/vivace.png", "99 Alum Rock Rd, Birmingham · B8 1ND"],
  ["15% OFF", "Mango Twist", "Food", "", "/images/perks/mango-twist.png", "2A Cank St, Leicester · LE1 5GW"],
  ["10% OFF", "Karak Chai", "Food", "", "/images/perks/karak-chai.png", "124C Green Ln Rd, Leicester · LE5 3TJ"],
  ["15% OFF", "Rae's Cafe & Deli", "Food & drink", "", "/images/perks/raes-cafe.png", "44 Cork St, Leicester • LE5 5AP"],
  ["20% OFF", "Royal Oud", "Retail", "", "/images/perks/royal-oud.png", "3 Clock Tower Mall, Leicester · LE1 3YA"],
  ["20% OFF", "Maki & Ramen", "Food", "", "/images/perks/maki-and-ramen.png", "Unit R22, 12 Highcross Ln, Bath House Ln, Leicester · LE1 4SA"],
  ["20% OFF", "JusT", "Food", "", "/images/perks/just.png", "117 Narborough Rd, Leicester · LE3 0PA"],
  ["TBC", "Ma-Chaii", "Food", "", "/images/perks/ma-chaii.png", "2 King St, Leicester · LE1 6RH"],
];

const placeDetails = {
  0: {
    saving: "15% OFF",
    name: "La Maison Cafe",
    description:
      "Halal breakfast and brunch in the city centre, known for its French toast.",
    offer: "Full redemption details are being finalised. Check back before visiting.",
    hours: (
      <>
        Sat–Thu · 10:00–17:00
        <br />
        Friday · 14:00–17:00
      </>
    ),
    address: (
      <>
        43 Abbey St, Leicester
        <br />
        LE1 3TE
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=43+Abbey+Street+Leicester+LE1+3TE",
    website: "https://www.lamaisoncafe.co.uk/leicester/",
    websiteLabel: "Visit website ↗",
  },
  1: {
    saving: "TBC",
    name: "Tribez Steak Grill",
    description:
      "Steakhouse on London Road serving flame-grilled steaks and grill plates.",
    offer: "The discount and full redemption details are being finalised. Check back before visiting.",
    hours: (
      <>
        Sun–Thu · 11:45–23:00
        <br />
        Fri–Sat · 11:45–00:00
      </>
    ),
    address: (
      <>
        60 London Rd, Leicester
        <br />
        LE2 0QD
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Tribez+Steak+Grill+60+London+Road+Leicester+LE2+0QD",
    website: "https://www.instagram.com/tribezsteakgrill/",
    websiteLabel: "View Instagram ↗",
  },
  2: {
    saving: "TBC",
    name: "Chai Green",
    description:
      "South Asian street food on Evington Road: breakfasts, karak chai, curry bowls and burgers.",
    offer: "The discount and full redemption details are being finalised. Check back before visiting.",
    hours: (
      <>
        Monday–Sunday
        <br />
        09:00–23:00
      </>
    ),
    address: (
      <>
        130 Evington Rd, Leicester
        <br />
        LE2 1HL
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Chai+Green+130+Evington+Road+Leicester+LE2+1HL",
    website: "https://chaigreen1823.com/",
    websiteLabel: "Visit website ↗",
  },
  3: {
    saving: "10% OFF",
    name: "Vivace Cafe & Pizzeria",
    description:
      "Halal Italian café in Birmingham with stone-baked pizza, fresh pasta, coffee and desserts.",
    offer: "10% off. Full redemption details are being finalised, so check back before visiting.",
    hours: (
      <>
        Monday–Sunday
        <br />
        09:00–23:00
      </>
    ),
    address: (
      <>
        99 Alum Rock Rd, Birmingham
        <br />
        B8 1ND
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Vivace+Cafe+and+Pizzeria+99+Alum+Rock+Road+Birmingham+B8+1ND",
    website: "https://vivacecafeandpizzeria.co.uk/",
    websiteLabel: "Visit website ↗",
  },
  4: {
    saving: "15% OFF",
    name: "Mango Twist",
    description:
      "Fresh fruit with South American flavours: açaí bowls, smoothies and spicy-sweet mango.",
    offer: "15% off. Full redemption details are being finalised, so check back before visiting.",
    hours: (
      <>
        Mon–Thu · 11:00–21:00
        <br />
        Fri–Sun · 11:00–23:00
      </>
    ),
    address: (
      <>
        2A Cank St, Leicester
        <br />
        LE1 5GW
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Mango+Twist+2A+Cank+Street+Leicester+LE1+5GW",
    website: "https://mangotwists.com/",
    websiteLabel: "Visit website ↗",
  },
  5: {
    saving: "10% OFF",
    name: "Karak Chaii",
    description:
      "Karak chai with South Asian street food, breakfasts and desserts.",
    offer: "10% off. Full redemption details are being finalised, so check back before visiting.",
    hours: (
      <>
        Monday–Sunday
        <br />
        12:00–23:00
      </>
    ),
    address: (
      <>
        124C Green Ln Rd, Leicester
        <br />
        LE5 3TJ
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Karak+Chaii+124C+Green+Lane+Road+Leicester+LE5+3TJ",
    website: "https://karakchaii.co.uk/",
    websiteLabel: "Visit website ↗",
  },
  6: {
    saving: "15% OFF",
    name: "Rae's Cafe & Deli",
    description: "Independent café and deli on Cork Street serving fresh food and drinks.",
    offer: "15% off any drink",
    hours: (
      <>
        Monday: Closed
        <br />
        Tuesday: 11:00–17:30
        <br />
        Wednesday: 12:30–17:30
        <br />
        Thursday–Saturday: 11:00–18:00
        <br />
        Sunday: 12:00–18:00
      </>
    ),
    address: (
      <>
        44 Cork Street, Leicester
        <br />
        LE5 5AP
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Raes+Cafe+and+Deli+44+Cork+Street+Leicester+LE5+5AP",
    website: "https://www.instagram.com/raescafeanddeli/",
    websiteLabel: "Visit Instagram ↗",
  },
  7: {
    saving: "20% OFF",
    name: "Royal Oud",
    description:
      "Fragrance shop in the Clock Tower Mall selling Arabian oud, perfumes and oils.",
    offer: "20% off. Full redemption details are being finalised, so check back before visiting.",
    hours: (
      <>
        Mon–Sat · 09:00–18:00
        <br />
        Sunday · 11:00–17:00
      </>
    ),
    address: (
      <>
        3 Clock Tower Mall, Leicester
        <br />
        LE1 3YA
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Royal+Oud+3+Clock+Tower+Mall+Leicester+LE1+3YA",
    website: "https://royaloudleicester.com/",
    websiteLabel: "Visit website ↗",
  },
  8: {
    saving: "20% OFF",
    name: "Maki & Ramen",
    description:
      "Japanese restaurant in Highcross serving ramen, sushi and donburi.",
    offer: "20% off. Full redemption details are being finalised, so check back before visiting.",
    hours: (
      <>
        Monday–Sunday
        <br />
        12:00–22:00
      </>
    ),
    address: (
      <>
        Unit R22, 12 Highcross Ln, Leicester
        <br />
        LE1 4SA
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Maki+and+Ramen+Unit+R22+12+Highcross+Lane+Leicester+LE1+4SA",
    website: "https://www.makiramen.com/leicester-highcross/",
    websiteLabel: "Visit website ↗",
  },
  9: {
    saving: "20% OFF",
    name: "JusT",
    description:
      "Late-opening café on Narborough Road with doughnuts, desserts, hot drinks and comfort food.",
    offer: "20% off. Full redemption details are being finalised, so check back before visiting.",
    hours: (
      <>
        Monday–Sunday
        <br />
        08:00–23:00
      </>
    ),
    address: (
      <>
        117 Narborough Rd, Leicester
        <br />
        LE3 0PA
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=JusT+117+Narborough+Road+Leicester+LE3+0PA",
    website: "https://www.instagram.com/jus.t_leicester/",
    websiteLabel: "View Instagram ↗",
  },
  10: {
    saving: "TBC",
    name: "Ma-Chaii",
    description:
      "Matcha and chai bar in the city centre.",
    offer: "The discount and full redemption details are still being confirmed. Check back before visiting.",
    hours: (
      <>
        Monday–Sunday
        <br />
        12:00–22:30
      </>
    ),
    address: (
      <>
        2 King St, Leicester
        <br />
        LE1 6RH
      </>
    ),
    directions: "https://www.google.com/maps/dir/?api=1&destination=Ma-Chaii+2+King+Street+Leicester+LE1+6RH",
    website: "https://www.instagram.com/drink.machaii/",
    websiteLabel: "View Instagram ↗",
  },
} as const;

type DetailIndex = keyof typeof placeDetails;
type Filter = "all" | "eat" | "shop";

const percentOf = (saving: string) => Number(saving.match(/\d+/)?.[0] ?? 0);
const groupOf = (category: string): Exclude<Filter, "all"> => (category.startsWith("Food") ? "eat" : "shop");

// Hidden: offers that aren't confirmed yet ("TBC"). Their data stays above for when they are.

const perks = offers
  .map(([saving, name, category, note, image, address], index) => ({
    index,
    saving,
    percent: percentOf(saving),
    name,
    category,
    note,
    image,
    street: address.split(/ · | • /)[0],
    area: address.split(/ · | • /)[1] ?? "",
    city: address.startsWith("Online") ? "Online" : address.includes("Birmingham") ? "Birmingham" : "Leicester",
    group: groupOf(category),
  }))
  .filter((p) => p.percent > 0);

const filters: Array<{ id: Filter; label: string; icon: typeof Utensils }> = [
  { id: "all", label: "All perks", icon: BadgePercent },
  { id: "eat", label: "Eat & drink", icon: Utensils },
  { id: "shop", label: "Shop", icon: Store },
];

export default function Perks() {
  const [activeDetail, setActiveDetail] = useState<DetailIndex | null>(null);
  const [detailClosing, setDetailClosing] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const detail = activeDetail === null ? null : placeDetails[activeDetail];
  const best = Math.max(...perks.map((p) => p.percent));
  const shown = useMemo(
    () =>
      perks
        .filter((p) => filter === "all" || p.group === filter)
        // Biggest saving first.
        .sort((a, b) => b.percent - a.percent),
    [filter],
  );
  const open = (index: number) => {
    if (!(index in placeDetails)) return;
    setDetailClosing(false);
    setActiveDetail(index as DetailIndex);
  };
  const closeDetail = () => {
    if (detailClosing) return;
    setDetailClosing(true);
    window.setTimeout(() => {
      setActiveDetail(null);
      setDetailClosing(false);
    }, 220);
  };

  useEffect(() => {
    if (activeDetail === null) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDetail();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [activeDetail]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <SiteFrame active="perks" flush>
      <div className="hx pk">
        <PageHero
          first="Student"
          second="perks."
          lede={`Discounts at ${perks.length} local businesses, mostly food in Leicester. Tap one for the offer, opening hours and directions.`}
          photo={{ src: "/images/perks/maki-and-ramen.png", alt: "A bowl of ramen at Maki & Ramen, one of the perks partners", caption: "Maki & Ramen · Highcross" }}
          badge={
            <>
              <span>
                <small>Up to</small>
                <b>{best}% off</b>
              </span>
              <span className="pk-badge-sep" aria-hidden="true" />
              <span>
                <small>Places</small>
                <b>{perks.length}</b>
              </span>
            </>
          }
        />

        <div className="wrap pk-bar" data-reveal>
          <h2 className="sr-only">Perks</h2>
          <div className="pk-filters" role="tablist" aria-label="Filter perks">
            {filters.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                className={filter === id ? "pk-filter is-on" : "pk-filter"}
                onClick={() => setFilter(id)}
              >
                <Icon aria-hidden="true" /> {label}
                <span className="pk-count">{id === "all" ? perks.length : perks.filter((p) => p.group === id).length}</span>
              </button>
            ))}
          </div>
        </div>

        <section className="wrap pk-grid" key={filter}>
          {shown.map((p, i) => (
            <article
              className="pk-voucher"
              key={p.index}
              style={{ "--d": Math.min(i, 8) } as CSSProperties}
              onClick={() => open(p.index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  open(p.index);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${p.name}: ${p.saving}`}
            >
              <div className="pk-stub">
                <span className="pk-pct display">
                  {p.percent}
                  <sup>%</sup>
                </span>
                <span className="pk-off">off</span>
              </div>
              <div className="pk-perf" aria-hidden="true" />
              <div className="pk-body">
                <div
                  className="pk-img"
                  style={{
                    backgroundImage: `url(${p.image})`,
                    backgroundPosition:
                      p.name === "La Maison Cafe" ? "center 38%" : p.name === "Vivace" ? "72% center" : undefined,
                  }}
                />
                <div className="pk-tags">
                  <span>{p.category}</span>
                  {p.city !== "Leicester" && <span className="pk-tag-gold">{p.city}</span>}
                </div>
                <h3>{p.name}</h3>
                <p className="pk-addr">
                  {p.street}
                  {p.area && <span> · {p.area}</span>}
                </p>
                <span className="pk-cta">
                  View perk <ArrowUpRight aria-hidden="true" />
                </span>
              </div>
            </article>
          ))}
        </section>

        <aside className="wrap pz-fix pk-fix" data-reveal>
          <p>
            <strong>Run a business in Leicester?</strong> Offer students a discount and we’ll list you here.
          </p>
          <a className="hx-btn hx-btn-line" href="mailto:ulisocsec@gmail.com?subject=Becoming%20a%20ULISOC%20perks%20partner">
            Become a partner <ArrowUpRight aria-hidden="true" />
          </a>
        </aside>

        {detail && (
          <div
            className={`modal-backdrop${detailClosing ? " closing" : ""}`}
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeDetail();
            }}
          >
            <section
              className="place-modal no-map"
              role="dialog"
              aria-modal="true"
              aria-labelledby="place-detail-title"
            >
              <button className="close-modal" onClick={closeDetail} aria-label="Close offer details">
                ×
              </button>
              <div className="detail-panel">
                <div className="display detail-saving">{detail.saving}</div>
                <h2 id="place-detail-title">{detail.name}</h2>
                <p className="description">{detail.description}</p>
                <div className="detail-block">
                  <span className="detail-label">Offer details</span>
                  <p>{detail.offer}</p>
                </div>
                <div className="detail-grid">
                  <div className="detail-block">
                    <span className="detail-label">Opening hours</span>
                    <p>{detail.hours}</p>
                  </div>
                  <div className="detail-block">
                    <span className="detail-label">Address</span>
                    <p>{detail.address}</p>
                  </div>
                </div>
                <div className="detail-actions">
                  <a href={detail.directions} target="_blank" rel="noreferrer">
                    Get directions ↗
                  </a>
                  <a className="secondary-action" href={detail.website} target="_blank" rel="noreferrer">
                    {detail.websiteLabel}
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}
        <style>{homeWorldStyles + pageStyles + perkStyles}</style>
      </div>
    </SiteFrame>
  );
}

const perkStyles = String.raw`
.pk{--ease:cubic-bezier(.16,1,.3,1)}
.hx.pk{--font-display:var(--hx-display);--border:var(--hx-line)}
.pk-badge-sep{align-self:stretch;width:1px;background:var(--hx-line)}
.pk-stats{display:flex;margin:0;border:1px solid var(--hx-line);width:max-content;max-width:100%;justify-self:end}
.pk-stats div{padding:var(--s-4) var(--s-5);border-right:1px solid var(--hx-line)}
.pk-stats div:last-child{border-right:0}
.pk-stats dt{color:var(--hx-soft);font-size:14px;font-weight:500}
.pk-stats dd{margin:var(--s-2) 0 0;font:500 44px/1 var(--hx-display);color:var(--hx-ink);font-variant-numeric:tabular-nums}
.pk-stats dd small{font-size:.4em;color:var(--hx-muted)}

/* Filter bar */
.pk-bar{display:flex;justify-content:flex-start;gap:var(--s-4);padding-top:var(--s-6);margin-bottom:var(--s-5);border-top:1px solid var(--hx-line)}
.pk-filters{display:flex;flex-wrap:wrap;gap:var(--s-2)}
.pk-filter{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px;border:1px solid var(--hx-line);background:transparent;color:var(--hx-muted);font:500 14px/1 var(--hx-body);cursor:pointer;transition:background-color .15s ease,color .15s ease,border-color .15s ease,transform .16s var(--ease-out)}
.pk-filter:active{transform:scale(.97)}
.pk-filter svg{width:16px;height:16px;stroke-width:1.5;color:var(--hx-soft)}
.pk-count{color:var(--hx-soft);font-size:13px;font-variant-numeric:tabular-nums}
@media(hover:hover) and (pointer:fine){.pk-filter:hover{border-color:#5a5656;color:var(--hx-ink)}}
.pk-filter.is-on{background:var(--hx-ink);border-color:var(--hx-ink);color:var(--hx-ground)}
.pk-filter.is-on svg,.pk-filter.is-on .pk-count{color:#141414b3}

/* Voucher cards */
.pk-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.pk-voucher{--notch:13px;position:relative;display:grid;grid-template-columns:132px 0 1fr;min-height:236px;background:#1c1b1b;border:1px solid var(--border);cursor:pointer;
  -webkit-mask:radial-gradient(circle var(--notch) at 132px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--notch) at 132px 100%,#0000 98%,#000) bottom/100% 51% no-repeat;
  mask:radial-gradient(circle var(--notch) at 132px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--notch) at 132px 100%,#0000 98%,#000) bottom/100% 51% no-repeat;
  animation:pk-deal .4s var(--ease) both;animation-delay:calc(min(var(--d,0),6) * .05s);transition:border-color .15s ease}
@keyframes pk-deal{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.pk-voucher{transition:border-color .2s ease,transform .3s var(--ease-out),box-shadow .3s var(--ease-out)}
.pk-voucher:active{transform:scale(.985)}
.pk-img{transition:opacity .3s ease,transform .8s var(--ease-out)}
@media(hover:hover) and (pointer:fine){
  .pk-voucher:hover{border-color:#4a4748;transform:translateY(-4px);box-shadow:0 22px 40px -24px #000}
  .pk-voucher:hover .pk-img{transform:scale(1.06)}
  .pk-voucher:hover .pk-cta svg{translate:3px -3px}
}
.pk-cta svg{transition:translate .25s var(--ease-out)}
.pk-voucher:focus-visible{outline:2px solid var(--hx-gold);outline-offset:4px}
.pk-stub{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:var(--hx-red-field);color:#fff}
.pk-pct{font:600 60px/.9 var(--hx-display);letter-spacing:-.02em}
.pk-pct sup{font-size:.42em;vertical-align:top;position:relative;top:.15em}
.pk-off{font-size:13px;font-weight:500}
.pk-perf{position:relative;width:0;margin-left:-1px;border-left:2px dashed var(--hx-ground);z-index:2}
.pk-body{position:relative;display:flex;flex-direction:column;padding:20px 22px 18px;overflow:hidden}
.pk-img{position:absolute;inset:0 0 0 40%;background-size:cover;background-position:center;opacity:.55;transition:opacity .2s ease}
.pk-img:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#1c1b1b 0%,#1c1b1bcc 30%,#1c1b1b33 100%)}
@media(hover:hover) and (pointer:fine){.pk-voucher:hover .pk-img{opacity:.75}}
.pk-tags{position:relative;display:flex;flex-wrap:wrap;gap:6px}
.pk-tags span{display:inline-flex;align-items:center;gap:4px;padding:4px 8px;border:1px solid #ffffff2e;background:#141414b3;color:#d6d1cc;font-size:12px;font-weight:500}
.pk-tags .pk-tag-gold{border-color:#d4b27a80;color:#d4b27a}
.pk-tags svg{width:12px;height:12px}
.pk-body h3{position:relative;margin:auto 0 0;padding-top:22px;font:500 26px/1.1 var(--hx-display);max-width:14ch}
.pk-addr{position:relative;margin:8px 0 0;color:#9c9692;font-size:13px;line-height:1.4;max-width:26ch}
.pk-addr span{color:#7a7471;white-space:nowrap}
.pk-cta{position:relative;display:inline-flex;align-items:center;gap:8px;margin-top:16px;padding-top:12px;border-top:1px solid var(--border);color:#f2ede8;font-size:14px;font-weight:500}
.pk-cta svg{width:16px;height:16px;stroke-width:1.5;color:#e46f62}

.pk-fix{margin-top:var(--section-y)}

/* Offer pop-up (unchanged behaviour) */
.modal-backdrop{position:fixed;z-index:1000;inset:0;background:rgba(0,0,0,.78);backdrop-filter:blur(8px);display:grid;place-items:center;padding:28px;animation:window-fade-in .28s ease-out both}
          .place-modal{position:relative;width:min(1120px,100%);max-height:min(760px,92vh);min-height:620px;background:#141414;border:1px solid #2e2c2c;display:grid;grid-template-columns:minmax(0,1fr) minmax(380px,.9fr);overflow:hidden;box-shadow:0 30px 100px rgba(0,0,0,.55);animation:window-rise-in .38s cubic-bezier(.22,1,.36,1) both}
          .place-modal.no-map{width:min(760px,100%);grid-template-columns:1fr}
          @keyframes window-fade-in{from{opacity:0}to{opacity:1}}
          @keyframes window-rise-in{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
          .modal-backdrop.closing{animation:window-fade-out .22s ease-in forwards;pointer-events:none}
          .modal-backdrop.closing .place-modal{animation:window-retreat-out .22s ease-in forwards}
          @keyframes window-fade-out{to{opacity:0}}
          @keyframes window-retreat-out{to{opacity:0;transform:translateY(10px) scale(.99)}}
          .close-modal{position:absolute;z-index:4;top:18px;right:18px;width:44px;height:44px;border:1px solid rgba(255,255,255,.28);border-radius:50%;background:rgba(9,8,8,.82);color:#fff;font-size:30px;line-height:1;cursor:pointer}
          .close-modal:hover{border-color:#fff}
          .detail-panel{padding:52px;overflow:auto}
          .detail-kicker,.detail-label{font-size:13px;font-weight:500;color:#9c9692}
          .detail-saving{font:600 clamp(56px,7vw,88px)/.95 var(--hx-display);letter-spacing:-.02em;color:var(--hx-red-text);margin:0 0 18px;text-transform:none}
          .detail-panel h2{font:600 38px/1.05 var(--hx-display);letter-spacing:-.01em;margin:0 0 20px}
          .description{font-size:17px;line-height:1.65;color:#d6d1cc;max-width:54ch;margin:0 0 32px}
          .detail-block{border-top:1px solid #2e2c2c;padding-top:16px}
          .detail-block p{font-size:15px;line-height:1.6;margin:8px 0 0;color:#d6d1cc}
          .detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
          .detail-actions{display:flex;gap:12px;margin-top:34px}
          .detail-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;background:#b8393a;border:1px solid #b8393a;color:#fff;font-size:15px;font-weight:500}
          .detail-actions .secondary-action{background:transparent;border-color:#4a4748}
          .detail-actions a:hover{background:#fff;border-color:#fff;color:#141414}
          
@media(max-width:960px){.pk-stats{justify-self:start}}
@media(max-width:760px){
  .pk-stats{width:100%}
  .pk-stats div{flex:1;padding:14px}
  .pk-stats dd{font-size:36px}
  .pk-grid{grid-template-columns:1fr;gap:12px}
  .pk-voucher{--notch:11px;grid-template-columns:104px 0 1fr;min-height:210px;
    -webkit-mask:radial-gradient(circle var(--notch) at 104px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--notch) at 104px 100%,#0000 98%,#000) bottom/100% 51% no-repeat;
    mask:radial-gradient(circle var(--notch) at 104px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--notch) at 104px 100%,#0000 98%,#000) bottom/100% 51% no-repeat}
  .pk-pct{font-size:52px}
  .pk-body h3{font-size:21px}
  .modal-backdrop{padding:0;place-items:stretch}.place-modal{width:100%;max-height:none;min-height:100dvh;display:block;overflow:auto}.detail-panel{padding:76px 24px 32px}.detail-saving{font-size:64px;margin-top:22px}.detail-panel h2{font-size:31px}.detail-grid{grid-template-columns:1fr;gap:22px}.detail-actions{flex-direction:column}.detail-actions a{width:100%}.close-modal{position:fixed}
}
@media(prefers-reduced-motion:reduce){
  .pk-voucher{animation:none}
}
`;
