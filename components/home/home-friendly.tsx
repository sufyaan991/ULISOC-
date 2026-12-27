import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Sparkles } from "lucide-react";
import { MAILING_LIST_URL, WHATSAPP_BROTHERS_URL, WHATSAPP_SISTERS_URL } from "@/lib/links";

const d = (i: number) => ({ "--d": i }) as CSSProperties;

// Three drifting rows: Arabic greetings, then what actually happens here.
export function WelcomeBand() {
  const en = ["Brothers’ halaqah", "Sisters’ halaqah", "Roots classes", "Brothers’ socials", "Sisters’ socials", "Charity campaigns", "Ramadan iftaar", "Taraweeh"];
  return (
    <section className="wb" aria-label="What we do">
      <div className="wb-row" aria-hidden="true">
        {[0, 1].map((k) => (
          <span className="wb-track" key={k}>
            {[...en, ...en].map((t, i) => (
              <span key={i} className="wb-item">
                <span className="wb-word">{t}</span>
                <i>✦</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </section>
  );
}

// Who we are, said plainly, next to a little stack of real photos.
export function Welcome() {
  const photos = [
    { src: "/images/prayer/khutbah-sports-hall.jpg", alt: "Students listening to the Jumu’ah khutbah in the sports hall", cap: "Jumu’ah, sports hall" },
    { src: "/images/events/sisters-henna.jpg", alt: "Sisters showing henna designs at a ULISOC henna stall", cap: "Sisters’ henna stall" },
    { src: "/images/events/brothers-circle.jpg", alt: "Brothers sitting together in a circle at a ULISOC gathering", cap: "Brothers’ circle" },
  ];
  return (
    <section className="wl" aria-labelledby="wl-title">
      <div className="wrap wl-inner">
        <div className="wl-copy">
          <p className="wl-kicker" data-reveal>
            <Sparkles aria-hidden="true" /> Welcome to ULISOC
          </p>
          <h2 className="wl-statement" id="wl-title" data-reveal style={d(1)}>
            A student-run community for Muslims at Leicester, <em>and anyone curious.</em> Prayer, classes, socials and charity.{" "}
            <em className="wl-key">A&nbsp;dedicated space for all.</em>
          </h2>
          <Link className="wl-link" href="/about" data-reveal style={d(2)}>
            Meet the committee <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="wl-stack" data-reveal>
          {photos.map((p, i) => (
            <figure className={`wl-photo wl-photo-${i}`} key={p.src} style={{ "--i": i } as CSSProperties}>
              <img src={p.src} alt={p.alt} loading="lazy" />
              <figcaption>{p.cap}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// A fanned pile of event photos and a hadith on friendship.
export function WhoTurnsUp() {
  const pics = [
    { src: "/images/events/iftar.jpg", cap: "Iftar on campus", alt: "Students sharing iftar on the floor on campus" },
    { src: "/images/events/sisters-henna.jpg", cap: "Henna for charity", alt: "Sisters showing henna designs" },
    { src: "/images/events/jummah.jpg", cap: "Jumu’ah", alt: "Brothers lined up for Jumu’ah prayer" },
    { src: "/images/events/charity-week-dinner.jpg", cap: "Charity Week dinner", alt: "Members celebrating at the Charity Week dinner" },
    { src: "/images/events/brothers-circle.jpg", cap: "Brothers’ circle", alt: "Brothers sitting in a circle" },
  ];
  return (
    <section className="wt" aria-labelledby="wt-title">
      <div className="wrap wt-inner">
        <h2 className="hx-title wt-title" id="wt-title" data-reveal>
          <span className="hx-line">
            <span>Freshers, finalists, brothers, sisters.</span>
          </span>
          <span className="hx-line">
            <span className="hx-red">There’s room for you.</span>
          </span>
        </h2>
        <p className="wt-sub" data-reveal style={d(1)}>
          Muslim or not, first event or fiftieth. Come along and say salaam.
        </p>
        <div className="wt-fan" data-reveal>
          {pics.map((p, i) => (
            <figure className="wt-card" key={p.src} style={{ "--i": i - 2 } as CSSProperties}>
              <img src={p.src} alt={p.alt} loading="lazy" />
              <figcaption>{p.cap}</figcaption>
            </figure>
          ))}
        </div>
        <blockquote className="wt-quote" data-reveal>
          <p>“A man follows the religion of his friend; so each one should consider whom he makes his friend.”</p>
          <cite>The Prophet ﷺ · Sunan Abi Dawud 4833</cite>
        </blockquote>
      </div>
    </section>
  );
}

// Closing: three ways in, as cards on the red field.
export function JoinCards() {
  return (
    <section className="jc" aria-labelledby="jc-title">
      <div className="wrap">
        <h2 className="hx-title jc-title" id="jc-title" data-reveal>
          <span className="hx-line">
            <span>Come for the events.</span>
          </span>
          <span className="hx-line">
            <span className="jc-soft">Stay for the family.</span>
          </span>
        </h2>
        <div className="jc-grid">
          <article className="jc-card jc-card-main" data-reveal>
            <span className="jc-ico">
              <MessageCircle aria-hidden="true" />
            </span>
            <h3>Get in the group chats</h3>
            <p>Email the committee and we’ll send you the right brothers’ or sisters’ WhatsApp chat.</p>
            <div className="jc-actions">
              <a className="hx-btn hx-btn-cream" href={WHATSAPP_BROTHERS_URL}>
                Brothers’ chat <ArrowRight aria-hidden="true" />
              </a>
              <a className="hx-btn jc-btn-line" href={WHATSAPP_SISTERS_URL}>
                Sisters’ chat <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </article>
          <article className="jc-card" data-reveal style={d(1)}>
            <span className="jc-ico">
              <Mail aria-hidden="true" />
            </span>
            <h3>Join the mailing list</h3>
            <p>Event announcements by email.</p>
            <a className="jc-link" href={MAILING_LIST_URL}>
              Email us to join <ArrowRight aria-hidden="true" />
            </a>
          </article>
          <article className="jc-card" data-reveal style={d(2)}>
            <span className="jc-ico">
              <Sparkles aria-hidden="true" />
            </span>
            <h3>Help run things</h3>
            <p>Join a team or volunteer at iftar in Ramadan.</p>
            <Link className="jc-link" href="/get-involved">
              Get involved <ArrowRight aria-hidden="true" />
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
