"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { ArrowUpRight, BadgePercent, CreditCard, LockKeyhole, Smartphone, Store, UserPlus, Utensils } from "lucide-react";
import { SU_MEMBERSHIP_URL } from "@/lib/links";
import { SiteFrame } from "@/components/site-frame";
import { databaseFeaturesEnabled } from "@/lib/features";
import { PodurVerification } from "./podur-verification";

const offers = [
  ["20% OFF", "Cali's Leicester", "Food", "Online only", "/images/perks/calis.png", "155A Evington Rd, Leicester · LE2 1QJ"],
  ["15% OFF", "La Maison Cafe", "Food & drink", "ISoc members only", "/images/perks/la-maison-cafe.png", "43 Abbey St, Leicester · LE1 3TE"],
  ["TBC", "Tribez Steak Grill", "Food", "", "/images/perks/tribez-steak-grill.png", "60 London Rd, Leicester · LE2 0QD"],
  ["TBC", "Chai Green", "Food", "", "/images/perks/chai-green.png", "130 Evington Rd, Leicester · LE2 1HL"],
  ["10% OFF", "Vivace", "Food", "", "/images/perks/vivace.png", "99 Alum Rock Rd, Birmingham · B8 1ND"],
  ["15% OFF", "Mango Twist", "Food", "", "/images/perks/mango-twist.png", "2A Cank St, Leicester · LE1 5GW"],
  ["10% OFF", "Karak Chai", "Food", "", "/images/perks/karak-chai.png", "124C Green Ln Rd, Leicester · LE5 3TJ"],
  ["15% OFF", "Rae's Cafe & Deli", "Food & drink", "ISoc members only", "/images/perks/raes-cafe.png", "44 Cork St, Leicester • LE5 5AP"],
  ["20% OFF", "Royal Oud", "Retail", "", "/images/perks/royal-oud.png", "3 Clock Tower Mall, Leicester · LE1 3YA"],
  ["20% OFF", "Maki & Ramen", "Food", "", "/images/perks/maki-and-ramen.png", "Unit R22, 12 Highcross Ln, Bath House Ln, Leicester · LE1 4SA"],
  ["20% OFF", "JusT", "Food", "", "/images/perks/just.png", "117 Narborough Rd, Leicester · LE3 0PA"],
  ["TBC", "Ma-Chaii", "Food", "", "/images/perks/ma-chaii.png", "2 King St, Leicester · LE1 6RH"],
  ["10% OFF", "PODUR", "Online", "", "/images/perks/podur.png", "Online only · podur.co.uk"],
];

const placeDetails = {
  0: {
    saving: "20% OFF",
    name: "Cali's Leicester",
    description:
      "Big burgers, loaded fries, crispy chicken, wings, wraps and shakes served from Cali's colourful Evington Road spot.",
    offer:
      "20% off online for verified ISoc members, available Monday–Thursday from 1 October 2026. There is no minimum spend and there are no exclusions. Confirm your listed member email to reveal the checkout code.",
    hours: (
      <>
        Monday–Sunday
        <br />
        12:00–01:00
      </>
    ),
    address: (
      <>
        155A Evington Rd, Leicester
        <br />
        LE2 1QJ
      </>
    ),
    directions:
      "https://www.google.com/maps/place/Calis+Leicester/@52.6255477,-1.1118625,17z/data=!3m1!4b1!4m6!3m5!1s0x487761efe4af6ddd:0xe02a25b43dbc96d5!8m2!3d52.6255477!4d-1.1092876!16s%2Fg%2F11ypgl24xn?entry=ttu&g_ep=EgoyMDI2MDkwMi4wIKXMDSoASAFQAw%3D%3D",
    website: "https://www.calis.uk/",
    websiteLabel: "Order online ↗",
  },
  1: {
    saving: "15% OFF",
    name: "La Maison Cafe",
    description:
      "A Leicester favourite for halal breakfast and brunch, known for generous plates, indulgent French toast and a relaxed city-centre atmosphere.",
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
  2: {
    saving: "TBC",
    name: "Tribez Steak Grill",
    description:
      "A lively London Road steakhouse built for serious cravings, serving flame-grilled steaks and generous comfort-food plates in a relaxed setting.",
    offer: "The member discount and full redemption details are being finalised. Check back before visiting.",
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
  3: {
    saving: "TBC",
    name: "Chai Green",
    description:
      "A colourful South Asian street-food spot serving loaded breakfasts, warming karak chai, signature curry bowls and burgers made for proper comfort-food cravings.",
    offer: "The member discount and full redemption details are being finalised. Check back before visiting.",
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
  4: {
    saving: "10% OFF",
    name: "Vivace Cafe & Pizzeria",
    description:
      "An Italian-inspired halal café where stone-baked pizzas, fresh pasta, proper espresso and indulgent desserts meet a warm, lively atmosphere.",
    offer: "10% off for members. Full redemption details are being finalised, so check back before visiting.",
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
  5: {
    saving: "15% OFF",
    name: "Mango Twist",
    description:
      "A bright little tropical escape bringing South American flavours to Leicester through fresh fruit, loaded açaí bowls, vibrant smoothies and wildly addictive spicy-sweet mango creations.",
    offer: "15% off for members. Full redemption details are being finalised, so check back before visiting.",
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
  6: {
    saving: "10% OFF",
    name: "Karak Chaii",
    description:
      "A stylish home for proper South Asian comfort food, pairing richly brewed karak chaii with street-food favourites, loaded breakfasts and desserts worth staying for.",
    offer: "10% off for members. Full redemption details are being finalised, so check back before visiting.",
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
  7: {
    saving: "15% OFF",
    name: "Rae's Cafe & Deli",
    description: "A welcoming independent café and deli serving fresh food and drinks in the heart of Leicester.",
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
  8: {
    saving: "20% OFF",
    name: "Royal Oud",
    description:
      "A city-centre fragrance destination packed with rich Arabian ouds, contemporary perfumes, oils and gift-worthy scents that smell considerably more expensive than they need to.",
    offer: "20% off for members. Full redemption details are being finalised, so check back before visiting.",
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
  9: {
    saving: "20% OFF",
    name: "Maki & Ramen",
    description:
      "An award-winning Japanese spot bringing bold bowls of ramen, beautifully made sushi and comforting donburi to Highcross in a bright, modern setting.",
    offer: "20% off for members. Full redemption details are being finalised, so check back before visiting.",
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
  10: {
    saving: "20% OFF",
    name: "JusT",
    description:
      "A late-opening Leicester café built for every kind of craving, from fresh doughnuts and desserts to hot drinks and easy comfort-food favourites.",
    offer: "20% off for members. Full redemption details are being finalised, so check back before visiting.",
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
  11: {
    saving: "TBC",
    name: "Ma-Chaii",
    description:
      "A beautifully considered matcha and chai bar serving precision-made drinks, playful flavour combinations and the kind of calm city-centre aesthetic that makes every cup camera-ready.",
    offer: "The member discount and full redemption details are still being confirmed. Check back before visiting.",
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
  12: {
    saving: "10% OFF",
    name: "PODUR Abaya",
    description:
      "An online abaya label pairing modest silhouettes with clean, contemporary detailing for polished everyday and occasion dressing.",
    offer: "10% off online for verified ISoc members. Confirm your listed member email to reveal the private checkout code.",
    hours: (
      <>
        Online store
        <br />
        Open 24 hours
      </>
    ),
    address: (
      <>
        Online only
        <br />
        podur.co.uk
      </>
    ),
    directions: "https://www.podur.co.uk/",
    website: "https://www.podur.co.uk/",
    websiteLabel: "Shop PODUR ↗",
  },
} as const;

type DetailIndex = keyof typeof placeDetails;
type Filter = "all" | "eat" | "shop";

// Members-only codes are revealed inside the pop-up after email verification.
const codeLocked = new Set<number>([12]);
const percentOf = (saving: string) => Number(saving.match(/\d+/)?.[0] ?? 0);
const groupOf = (category: string): Exclude<Filter, "all"> => (category.startsWith("Food") ? "eat" : "shop");

// Hidden: closed partners and offers that aren't confirmed yet ("TBC"). Their data stays above in case they return.
const hiddenPartners = new Set(["Cali's Leicester"]);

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
    locked: codeLocked.has(index),
  }))
  .filter((p) => p.percent > 0 && !hiddenPartners.has(p.name));

const filters: Array<{ id: Filter; label: string; icon: typeof Utensils }> = [
  { id: "all", label: "All perks", icon: BadgePercent },
  { id: "eat", label: "Eat & drink", icon: Utensils },
  { id: "shop", label: "Shop", icon: Store },
];

const steps = [
  { icon: UserPlus, title: "Join ULISOC", body: "Become a member through our Leicester SU society page." },
  { icon: Smartphone, title: "Get your digital card", body: "Verify your email and add your ULISOC card to Google Wallet." },
  { icon: CreditCard, title: "Show it, save", body: "Flash your card at the counter, or unlock the code for online perks." },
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
    <SiteFrame active="perks">
      <div className="wrap pk">
        <section className="pk-hero">
          <div className="pk-hero-copy">
            <p className="eyebrow" data-reveal>
              Members only
            </p>
            <h1 className="display pk-title">
              <span className="pk-line" style={{ "--d": 0 } as CSSProperties}>
                <span>YOUR CARD.</span>
              </span>
              <span className="pk-line" style={{ "--d": 1 } as CSSProperties}>
                <span className="red">YOUR CITY.</span>
              </span>
            </h1>
            <p className="pk-lede" data-reveal>
              Your ULISOC membership saves you money at {perks.length} spots, from late-night burgers to proper karak and oud.
              Flash your card, unlock the code, keep the change.
            </p>
            <dl className="pk-stats" data-reveal>
              <div>
                <dt>Up to</dt>
                <dd className="display">
                  {best}%<small>off</small>
                </dd>
              </div>
              <div>
                <dt>Partners</dt>
                <dd className="display">{perks.length}</dd>
              </div>
            </dl>
          </div>

          <div className="pk-card-stage">
            <div className="pk-card" data-tilt data-spot aria-hidden="true">
              <span className="pk-card-holo" />
              <span className="pk-card-top">
                <img src="/images/brand/isoc-emblem.png" alt="" />
                <span className="pk-card-brand">
                  <small>University of Leicester</small>
                  <b>ISLAMIC SOCIETY</b>
                </span>
              </span>
              <span className="pk-chip" />
              <span className="pk-card-bottom">
                <span>
                  <small>Member</small>
                  <b className="display">YOU, HOPEFULLY</b>
                </span>
                <span>
                  <small>Valid</small>
                  <b className="display">2026/27</b>
                </span>
              </span>
            </div>
            <div className="pk-wallet" data-reveal>
              {databaseFeaturesEnabled ? (
                <>
                  <a className="pk-wallet-btn" href="/membership">
                    Get your digital card <ArrowUpRight aria-hidden="true" />
                  </a>
                  <small>Google Wallet available · Apple Wallet coming soon</small>
                </>
              ) : (
                <>
                  <a className="pk-wallet-btn" href="/membership">
                    Membership service status <ArrowUpRight aria-hidden="true" />
                  </a>
                  <small>Digital membership temporarily unavailable</small>
                </>
              )}
              <a className="pk-join" href={SU_MEMBERSHIP_URL} target="_blank" rel="noopener noreferrer">
                Not a member yet? Join on the SU site →
              </a>
            </div>
          </div>
        </section>

        <ol className="pk-steps" aria-label="How it works">
          {steps.map(({ icon: Icon, title, body }, i) => (
            <li key={title} data-reveal style={{ "--d": i } as CSSProperties}>
              <span className="pk-step-num display">0{i + 1}</span>
              <Icon aria-hidden="true" className="pk-step-icon" />
              <span>
                <b>{title}</b>
                <small>{body}</small>
              </span>
            </li>
          ))}
        </ol>

        <div className="pk-bar" data-reveal>
          <h2 className="display pk-bar-title">
            THE <span className="red">PERKS</span>
          </h2>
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

        <section className="pk-grid" key={filter}>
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
                  className={`pk-img${p.name === "PODUR" ? " is-logo" : ""}`}
                  style={{
                    backgroundImage: `url(${p.image})`,
                    backgroundPosition:
                      p.name === "La Maison Cafe" ? "center 38%" : p.name === "Vivace" ? "72% center" : undefined,
                  }}
                />
                <div className="pk-tags">
                  <span>{p.category}</span>
                  {p.city !== "Leicester" && <span className="pk-tag-gold">{p.city}</span>}
                  {p.locked && (
                    <span className="pk-tag-lock">
                      <LockKeyhole aria-hidden="true" /> Code inside
                    </span>
                  )}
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

        <section className="pk-partner" data-reveal>
          <div>
            <p className="eyebrow">Own a business?</p>
            <h2 className="display">
              WANT YOUR SPOT <span className="red">ON THIS PAGE?</span>
            </h2>
          </div>
          <a className="pk-partner-btn" href="mailto:ulisocsec@gmail.com?subject=Becoming%20a%20ULISOC%20perks%20partner">
            Become a partner <ArrowUpRight aria-hidden="true" />
          </a>
        </section>

        {detail && (
          <div
            className={`modal-backdrop${detailClosing ? " closing" : ""}`}
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeDetail();
            }}
          >
            <section
              className={`place-modal${activeDetail !== 12 ? " no-map" : ""}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="place-detail-title"
            >
              <button className="close-modal" onClick={closeDetail} aria-label="Close offer details">
                ×
              </button>
              <div className="detail-panel">
                <div className="detail-kicker">Member perk</div>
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
              {activeDetail === 12 ? <PodurVerification /> : null}
            </section>
          </div>
        )}
        <style>{perkStyles}</style>
      </div>
    </SiteFrame>
  );
}

const perkStyles = String.raw`
.pk{--ease:cubic-bezier(.16,1,.3,1)}
/* Hero */
.pk-hero{display:grid;grid-template-columns:1.1fr .9fr;gap:60px;align-items:center;padding:10px 0 70px}
.pk-title{margin:16px 0 0;font-size:clamp(72px,10vw,150px);line-height:.84}
.pk-line{display:block;overflow:hidden;padding-bottom:.04em}
.pk-line>span{display:block;animation:pk-rise 1.1s var(--ease) both;animation-delay:calc(.12s + var(--d,0) * .12s)}
@keyframes pk-rise{from{transform:translateY(105%)}to{transform:none}}
.pk-lede{max-width:470px;margin:26px 0 0;color:#bdb4b0;font-size:17px;line-height:1.65}
.pk-stats{display:flex;gap:0;margin:36px 0 0;border:1px solid var(--border);width:max-content;max-width:100%}
.pk-stats div{padding:16px 24px;border-right:1px solid var(--border)}
.pk-stats div:last-child{border-right:0}
.pk-stats dt{color:#8c8480;font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.pk-stats dd{margin:6px 0 0;font-size:46px;line-height:.9;color:#fff}
.pk-stats dd small{margin-left:4px;font-size:.42em;color:#ef4b3f}

/* 3D member card */
.pk-card-stage{display:flex;flex-direction:column;align-items:center;gap:30px;perspective:1200px}
.pk-card{position:relative;isolation:isolate;overflow:hidden;width:min(440px,100%);aspect-ratio:1.586;padding:24px 26px;display:flex;flex-direction:column;justify-content:space-between;color:#fff;background:radial-gradient(120% 140% at 0% 0%,#d23a3a 0%,#b3222d 38%,#5c0f16 100%);border:1px solid #ffffff2e;box-shadow:0 40px 80px #000c,0 0 0 1px #00000080,inset 0 1px #ffffff40;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .25s ease-out;animation:pk-float 6s ease-in-out infinite}
@keyframes pk-float{0%,100%{translate:0 0}50%{translate:0 -10px}}
.pk-card:before{content:"";position:absolute;inset:0;z-index:-1;background:url(/images/brand/hero-banner.png) repeat-x 0 100%/520px auto;opacity:.12;mix-blend-mode:screen}
.pk-card-holo{position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(300px circle at var(--mx,30%) var(--my,20%),#ffffff55,transparent 55%),linear-gradient(115deg,transparent 30%,#f6dfa840 45%,#9fe3ff30 52%,#ffb3e630 58%,transparent 70%);background-size:100% 100%,250% 100%;mix-blend-mode:overlay;animation:pk-holo 7s linear infinite}
@keyframes pk-holo{0%{background-position:0 0,120% 0}100%{background-position:0 0,-130% 0}}
.pk-card-top{display:flex;align-items:center;gap:12px}
.pk-card-top img{width:54px;height:42px;object-fit:contain;filter:brightness(0) invert(1)}
.pk-card-brand{display:flex;flex-direction:column;line-height:1}
.pk-card-brand small{font-size:9px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;opacity:.85}
.pk-card-brand b{margin-top:4px;font:400 22px/1 var(--font-display);letter-spacing:.03em}
.pk-chip{width:48px;height:36px;border-radius:6px;background:linear-gradient(135deg,#f6dfa8,#b08a4a 60%,#e8c983);box-shadow:inset 0 0 0 1px #0000004d;position:relative}
.pk-chip:after{content:"";position:absolute;inset:8px 10px;border:1px solid #0000004d;border-radius:3px}
.pk-card-bottom{display:flex;justify-content:space-between;align-items:flex-end}
.pk-card-bottom>span{display:flex;flex-direction:column;gap:4px}
.pk-card-bottom small{font-size:9px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;opacity:.8}
.pk-card-bottom b{font-size:24px;font-weight:400;letter-spacing:.04em}
.pk-wallet{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.pk-wallet-btn{display:inline-flex;align-items:center;gap:12px;padding:16px 22px;background:#f3efec;color:#0a0909;font:800 12px/1 var(--font-body);letter-spacing:.12em;text-transform:uppercase;transition:background-color .3s ease,color .3s ease}
.pk-wallet-btn svg{width:16px;height:16px;transition:transform .4s var(--ease)}
.pk-wallet-btn:hover{background:#b3222d;color:#fff}
.pk-wallet-btn:hover svg{transform:translate(3px,-3px)}
.pk-wallet small{color:#8c8480;font-size:11px;letter-spacing:.08em;text-transform:uppercase}
.pk-join{color:#e6c98f;font-size:13px;font-weight:700;border-bottom:1px solid #c9a96e66}
.pk-join:hover{color:#fff;border-color:#fff}

/* How it works */
.pk-steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--border)}
.pk-steps li{position:relative;overflow:hidden;display:grid;grid-template-columns:auto 1fr;gap:14px 16px;align-items:start;padding:24px;border-right:1px solid var(--border)}
.pk-steps li:last-child{border-right:0}
.pk-steps li:not(:last-child):after{content:"";position:absolute;right:-9px;top:50%;z-index:2;width:16px;height:16px;border-top:1px solid #6b2a2e;border-right:1px solid #6b2a2e;background:#0a0909;transform:translateY(-50%) rotate(45deg)}
.pk-step-num{position:absolute;right:12px;top:-8px;font-size:84px;line-height:1;color:transparent;-webkit-text-stroke:1px #f3efec14}
.pk-step-icon{width:26px;height:26px;color:#ef4b3f;margin-top:2px}
.pk-steps b{display:block;font-size:17px}
.pk-steps small{display:block;margin-top:6px;color:#9c9490;font-size:14px;line-height:1.55}

/* Filter bar */
.pk-bar{display:flex;justify-content:space-between;align-items:flex-end;gap:20px 40px;flex-wrap:wrap;margin:90px 0 26px}
.pk-bar-title{margin:0;font-size:clamp(58px,7vw,100px);line-height:.84}
.pk-filters{display:flex;flex-wrap:wrap;gap:8px}
.pk-filter{display:inline-flex;align-items:center;gap:9px;padding:12px 14px;border:1px solid #ffffff2e;background:transparent;color:#cfc6c2;font:800 11.5px/1 var(--font-body);letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background-color .3s ease,color .3s ease,border-color .3s ease}
.pk-filter svg{width:15px;height:15px;color:#ef4b3f;transition:color .3s ease}
.pk-count{min-width:22px;padding:3px 6px;background:#ffffff14;color:#f3efec;font-size:10.5px;text-align:center}
.pk-filter:hover{border-color:#f3efec80;color:#fff}
.pk-filter.is-on{background:#b3222d;border-color:#b3222d;color:#fff}
.pk-filter.is-on svg{color:#fff}
.pk-filter.is-on .pk-count{background:#0a090933}

/* Voucher cards */
.pk-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.pk-voucher{--notch:13px;position:relative;display:grid;grid-template-columns:132px 0 1fr;min-height:236px;background:#100e0e;border:1px solid var(--border);cursor:pointer;
  -webkit-mask:radial-gradient(circle var(--notch) at 132px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--notch) at 132px 100%,#0000 98%,#000) bottom/100% 51% no-repeat;
  mask:radial-gradient(circle var(--notch) at 132px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--notch) at 132px 100%,#0000 98%,#000) bottom/100% 51% no-repeat;
  animation:pk-deal .7s var(--ease) both;animation-delay:calc(var(--d,0) * .06s);transition:transform .5s var(--ease),border-color .3s ease}
@keyframes pk-deal{from{opacity:0;transform:translateY(24px) rotate(-1deg)}to{opacity:1;transform:none}}
.pk-voucher:hover{transform:translateY(-5px);border-color:#6b2a2e}
.pk-voucher:focus-visible{outline:2px solid #ef4b3f;outline-offset:4px}
.pk-stub{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;background:linear-gradient(160deg,#c52832,#8e1820);color:#fff;transition:background .5s ease,transform .6s var(--ease);transform-origin:100% 50%}
.pk-stub:after{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,#ffffff40 50%,transparent 65%);transform:translateX(-120%);transition:transform .9s var(--ease)}
.pk-voucher:hover .pk-stub{transform:rotate(-3deg) translateX(-4px)}
.pk-voucher:hover .pk-stub:after{transform:translateX(120%)}
.pk-pct{font-size:66px;line-height:.82}
.pk-pct sup{font-size:.42em;vertical-align:top;position:relative;top:.15em}
.pk-off{font-size:12px;font-weight:900;letter-spacing:.3em;text-transform:uppercase}
.pk-perf{position:relative;width:0;margin-left:-1px;border-left:2px dashed #0a0909;z-index:2}
.pk-body{position:relative;display:flex;flex-direction:column;padding:20px 22px 18px;overflow:hidden}
.pk-img{position:absolute;inset:0 0 0 40%;background-size:cover;background-position:center;opacity:.55;transition:opacity .5s ease,scale .8s var(--ease)}
.pk-img:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#100e0e 0%,#100e0ecc 30%,#100e0e33 100%)}
.pk-img.is-logo{background-size:cover}
.pk-voucher:hover .pk-img{opacity:.8;scale:1.05}
.pk-tags{position:relative;display:flex;flex-wrap:wrap;gap:6px}
.pk-tags span{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border:1px solid #ffffff2e;background:#0a0909b3;color:#cfc6c2;font-size:10px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.pk-tags .pk-tag-gold{border-color:#c9a96e80;color:#e6c98f}
.pk-tags .pk-tag-lock{border-color:#ef4b3f80;color:#ff9a90}
.pk-tags svg{width:11px;height:11px}
.pk-body h3{position:relative;margin:auto 0 0;padding-top:22px;font-size:24px;line-height:1.1;max-width:14ch}
.pk-addr{position:relative;margin:8px 0 0;color:#9c9490;font-size:13px;line-height:1.4;max-width:26ch}
.pk-addr span{color:#6f6764;white-space:nowrap}
.pk-cta{position:relative;display:inline-flex;align-items:center;gap:8px;margin-top:16px;padding-top:12px;border-top:1px solid var(--border);color:#e7dfdb;font-size:11.5px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.pk-cta svg{width:14px;height:14px;color:#ef4b3f;transition:transform .4s var(--ease)}
.pk-voucher:hover .pk-cta svg{transform:translate(3px,-3px)}

/* Partner CTA */
.pk-partner{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;flex-wrap:wrap;margin-top:90px;padding:44px;border:1px solid #5b292c;background:linear-gradient(120deg,#1d0d0f,#0c0a0a 70%)}
.pk-partner .eyebrow{margin:0}
.pk-partner h2{margin:12px 0 0;font-size:clamp(40px,5vw,70px);line-height:.9;max-width:16ch}
.pk-partner-btn{display:inline-flex;align-items:center;gap:12px;padding:18px 24px;background:#b3222d;color:#fff;font:800 12px/1 var(--font-body);letter-spacing:.12em;text-transform:uppercase;transition:background-color .3s ease,color .3s ease}
.pk-partner-btn svg{width:16px;height:16px;transition:transform .4s var(--ease)}
.pk-partner-btn:hover{background:#f3efec;color:#0a0909}
.pk-partner-btn:hover svg{transform:translate(3px,-3px)}

/* Offer pop-up (unchanged behaviour) */
.modal-backdrop{position:fixed;z-index:1000;inset:0;background:rgba(0,0,0,.78);backdrop-filter:blur(8px);display:grid;place-items:center;padding:28px;animation:window-fade-in .28s ease-out both}
          .place-modal{position:relative;width:min(1120px,100%);max-height:min(760px,92vh);min-height:620px;background:#090808;border:1px solid #3b3533;display:grid;grid-template-columns:minmax(0,1fr) minmax(380px,.9fr);overflow:hidden;box-shadow:0 30px 100px rgba(0,0,0,.55);animation:window-rise-in .38s cubic-bezier(.22,1,.36,1) both}
          .place-modal.no-map{width:min(760px,100%);grid-template-columns:1fr}
          @keyframes window-fade-in{from{opacity:0}to{opacity:1}}
          @keyframes window-rise-in{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}
          .modal-backdrop.closing{animation:window-fade-out .22s ease-in forwards;pointer-events:none}
          .modal-backdrop.closing .place-modal{animation:window-retreat-out .22s ease-in forwards}
          @keyframes window-fade-out{to{opacity:0}}
          @keyframes window-retreat-out{to{opacity:0;transform:translateY(10px) scale(.99)}}
          .close-modal{position:absolute;z-index:4;top:18px;right:18px;width:44px;height:44px;border:1px solid rgba(255,255,255,.28);border-radius:50%;background:rgba(9,8,8,.82);color:#fff;font-size:30px;line-height:1;cursor:pointer}
          .close-modal:hover{background:#c52028;border-color:#c52028}
          .detail-panel{padding:52px;overflow:auto}
          .detail-kicker,.detail-label{text-transform:uppercase;letter-spacing:.16em;font-size:12px;font-weight:800;color:#a29a96}
          .detail-saving{font-size:clamp(62px,8vw,104px);line-height:.86;color:#c52028;margin:28px 0 18px}
          .detail-panel h2{font-size:38px;line-height:1;margin:0 0 20px}
          .description{font-size:17px;line-height:1.65;color:#d3cdca;max-width:54ch;margin:0 0 32px}
          .detail-block{border-top:1px solid #393432;padding-top:16px}
          .detail-block p{font-size:15px;line-height:1.6;margin:8px 0 0;color:#ddd7d3}
          .detail-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:24px}
          .detail-actions{display:flex;gap:12px;margin-top:34px}
          .detail-actions a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;background:#c52028;border:1px solid #c52028;color:#fff;text-transform:uppercase;font-size:12px;font-weight:800;letter-spacing:.04em}
          .detail-actions .secondary-action{background:transparent;border-color:#4a4441}
          .detail-actions a:hover{background:#fff;border-color:#fff;color:#090808}
          
@media(max-width:900px){
  .pk-hero{grid-template-columns:1fr;gap:50px;padding-bottom:50px}
  .pk-steps{grid-template-columns:1fr}
  .pk-steps li{border-right:0;border-bottom:1px solid var(--border)}
  .pk-steps li:last-child{border-bottom:0}
  .pk-steps li:not(:last-child):after{right:auto;left:34px;top:auto;bottom:-9px;transform:rotate(135deg)}
}
@media(max-width:760px){
  .pk-title{font-size:clamp(64px,19vw,100px)}
  .pk-lede{font-size:16px}
  .pk-stats{width:100%}
  .pk-stats div{flex:1;padding:14px}
  .pk-stats dd{font-size:36px}
  .pk-grid{grid-template-columns:1fr;gap:12px}
  .pk-voucher{--notch:11px;grid-template-columns:104px 0 1fr;min-height:210px;
    -webkit-mask:radial-gradient(circle var(--notch) at 104px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--notch) at 104px 100%,#0000 98%,#000) bottom/100% 51% no-repeat;
    mask:radial-gradient(circle var(--notch) at 104px 0,#0000 98%,#000) top/100% 51% no-repeat,radial-gradient(circle var(--notch) at 104px 100%,#0000 98%,#000) bottom/100% 51% no-repeat}
  .pk-pct{font-size:52px}
  .pk-body h3{font-size:21px}
  .pk-bar{margin-top:64px}
  .pk-partner{padding:30px 22px;margin-top:64px}
  .pk-partner-btn{width:100%;justify-content:space-between}
  .modal-backdrop{padding:0;place-items:stretch}.place-modal{width:100%;max-height:none;min-height:100dvh;display:block;overflow:auto}.detail-panel{padding:76px 24px 32px}.detail-saving{font-size:64px;margin-top:22px}.detail-panel h2{font-size:31px}.detail-grid{grid-template-columns:1fr;gap:22px}.detail-actions{flex-direction:column}.detail-actions a{width:100%}.close-modal{position:fixed}
}
@media(prefers-reduced-motion:reduce){
  .pk-line>span,.pk-card,.pk-card-holo,.pk-voucher{animation:none}
}
`;
