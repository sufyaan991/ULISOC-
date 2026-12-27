import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, HandHeart, Mail, MapPin, MessageCircle, Sparkles, Ticket, Users } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { SiteFrame } from "@/components/site-frame";
import { homeWorldStyles } from "@/components/home/home-world-styles";
import { homeFriendlyStyles } from "@/components/home/home-friendly-styles";
import { pageStyles } from "@/components/site/page-styles";
import { involvedStyles } from "@/components/involved/involved-styles";
import { contactStyles } from "@/components/contact/contact-styles";
import { TeamPicker } from "@/components/involved/team-picker";
import { CopyEmail } from "@/components/contact/copy-email";
import {
  FACEBOOK_URL,
  INSTAGRAM_URL,
  MAILING_LIST_URL,
  PRAYER_FEEDBACK_URL,
  RAMADAN_APPEAL_URL,
  RAMADAN_VOLUNTEER_FORM_URL,
  SU_SOCIETY_URL,
  TIKTOK_URL,
  WHATSAPP_BROTHERS_URL,
  WHATSAPP_SISTERS_URL,
  YOUTUBE_URL,
} from "@/lib/links";

export const metadata: Metadata = {
  title: "Get involved | Leicester ISoc",
  description: "Join a ULISOC team, volunteer at iftar in Ramadan, support the appeal, or get in touch with the committee.",
};

const EMAIL = "ulisocsec@gmail.com";
const ADDRESS = "Percy Gee Building, University Road, Leicester LE1 7RH";
const d = (n: number) => ({ "--d": n }) as CSSProperties;

const photos = [
  { src: "/images/reels/bake-sale.jpg", alt: "Homemade desserts laid out on a ULISOC charity bake sale table", cap: "Charity bake sale" },
  { src: "/images/events/sisters-henna.jpg", alt: "Sisters showing henna designs at a ULISOC henna stall", cap: "Henna for charity" },
  { src: "/images/events/brothers-circle.jpg", alt: "Brothers sitting together in a circle at a ULISOC gathering", cap: "Brothers’ circle" },
];

const ways = [
  { href: "#teams", Icon: Users, title: "Join a team", note: "Six teams, no experience needed" },
  { href: "#ramadan", Icon: HandHeart, title: "Help in Ramadan", note: "Volunteer at iftar or donate" },
  { href: "#contact", Icon: MessageCircle, title: "Say salaam", note: "Join the group chats, email or follow us" },
];

const socials = [
  { name: "Instagram", href: INSTAGRAM_URL, Icon: FaInstagram },
  { name: "TikTok", href: TIKTOK_URL, Icon: FaTiktok },
  { name: "YouTube", href: YOUTUBE_URL, Icon: FaYoutube },
  { name: "Facebook", href: FACEBOOK_URL, Icon: FaFacebookF },
];

const asks = [
  { label: "Brothers’ group chat", href: WHATSAPP_BROTHERS_URL },
  { label: "Sisters’ group chat", href: WHATSAPP_SISTERS_URL },
  { label: "Mailing list", href: MAILING_LIST_URL },
  { label: "Wrong prayer time or room", href: PRAYER_FEEDBACK_URL },
  { label: "List your business on Perks", href: "mailto:ulisocsec@gmail.com?subject=Becoming%20a%20ULISOC%20perks%20partner" },
];

export default function GetInvolved() {
  return (
    <SiteFrame active="involved" flush>
      <div className="hx gi">
        <style>{homeWorldStyles + pageStyles + homeFriendlyStyles + contactStyles + involvedStyles}</style>

        <section className="gi-hero" aria-labelledby="gi-title">
          <div className="wrap wl-inner">
            <div className="gi-copy">
              <p className="wl-kicker" data-reveal>
                <Sparkles aria-hidden="true" /> Run by students
              </p>
              <h1 className="hx-title gi-title" id="gi-title" data-reveal>
                <span className="hx-line">
                  <span>Get</span>
                </span>
                <span className="hx-line">
                  <span className="hx-red">involved.</span>
                </span>
              </h1>
              <p className="gi-lede" data-reveal style={d(1)}>
                Every event, iftar and class is organised by students. Pick how you want to help.
              </p>
              <ul className="gi-ways">
                {ways.map(({ href, Icon, title, note }, i) => (
                  <li key={href} data-reveal style={d(2 + i)}>
                    <a className="gi-way" href={href}>
                      <span className="gi-way-ico">
                        <Icon aria-hidden="true" />
                      </span>
                      <span>
                        <strong>{title}</strong>
                        <small>{note}</small>
                      </span>
                      <ArrowRight aria-hidden="true" className="gi-way-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="wl-stack gi-stack" data-reveal>
              {photos.map((p, i) => (
                <figure className={`wl-photo wl-photo-${i}`} key={p.src} style={{ "--i": i } as CSSProperties}>
                  <img src={p.src} alt={p.alt} />
                  <figcaption>{p.cap}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="gi-teams" id="teams" aria-labelledby="teams-title">
          <div className="wrap">
            <header className="gi-head">
              <h2 className="hx-title gi-h2" id="teams-title" data-reveal>
                <span className="hx-line">
                  <span>
                    Pick a <span className="hx-red">team.</span>
                  </span>
                </span>
              </h2>
              <p data-reveal style={d(1)}>Tap the ones you like, then apply. Not sure? Apply anyway and tell us what you’d enjoy.</p>
            </header>
            <TeamPicker />
          </div>
        </section>

        <section className="jc gi-ram" id="ramadan" aria-labelledby="ram-title">
          <div className="wrap">
            <h2 className="hx-title jc-title gi-h2" id="ram-title" data-reveal>
              <span className="hx-line">
                <span>Ramadan on campus.</span>
              </span>
            </h2>
            <p className="gi-ram-sub" data-reveal style={d(1)}>
              Free iftar for students every night. It only happens because people give time or money.
            </p>
            <div className="gi-ram-grid">
              <article className="jc-card" data-reveal style={d(2)}>
                <span className="jc-ico">
                  <HandHeart aria-hidden="true" />
                </span>
                <h3>Volunteer at iftar</h3>
                <p>Set up, serve food and clear away. Come for one night or as many as you can.</p>
                {RAMADAN_VOLUNTEER_FORM_URL ? (
                  <div className="jc-actions">
                    <a className="hx-btn hx-btn-cream" href={RAMADAN_VOLUNTEER_FORM_URL} target="_blank" rel="noopener noreferrer">
                      Sign up <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <p className="gi-soon" role="status">
                    <i aria-hidden="true" /> Sign-ups open before Ramadan
                  </p>
                )}
              </article>
              <article className="jc-card" data-reveal style={d(3)}>
                <span className="jc-ico">
                  <Ticket aria-hidden="true" />
                </span>
                <h3>Support the appeal</h3>
                <p>Can’t give time? Donations to the Ramadan 2027 appeal pay for the iftars.</p>
                <div className="jc-actions">
                  <a className="hx-btn hx-btn-cream" href={RAMADAN_APPEAL_URL} target="_blank" rel="noopener noreferrer">
                    Donate <ArrowUpRight aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="gi-say" id="contact" aria-labelledby="say-title">
          <div className="wrap gi-say-grid">
            <header className="gi-head gi-say-head">
              <h2 className="hx-title gi-h2" id="say-title" data-reveal>
                <span className="hx-line">
                  <span>
                    Say <span className="hx-red">salaam.</span>
                  </span>
                </span>
              </h2>
              <p data-reveal style={d(1)}>One inbox for everything. Tap the address to copy it, or pick a request and the email writes itself.</p>
            </header>

            <div className="gi-say-main">
              <div data-reveal style={d(1)}>
                <CopyEmail email={EMAIL} />
              </div>
              <ul className="gi-asks" aria-label="Common requests">
                {asks.map((a, i) => (
                  <li key={a.label} data-reveal style={d(2 + i * 0.5)}>
                    <a className="gi-ask" href={a.href}>
                      <Mail aria-hidden="true" />
                      {a.label}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="gi-say-cards">
                <div className="gi-card" data-reveal style={d(3)}>
                  <small>Follow along</small>
                  <ul className="gi-socials">
                    {socials.map(({ name, href, Icon }) => (
                      <li key={name}>
                        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`ULISOC on ${name}`} title={name}>
                          <Icon aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p>Events go on Instagram first.</p>
                </div>
                <a
                  className="gi-card gi-card-link"
                  data-reveal
                  style={d(4)}
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <small>Find us</small>
                  <strong>
                    <MapPin aria-hidden="true" /> Percy Gee Building
                  </strong>
                  <p>University Road, LE1 7RH</p>
                  <ArrowUpRight aria-hidden="true" className="gi-card-arrow" />
                </a>
                <a className="gi-card gi-card-link" data-reveal style={d(5)} href={SU_SOCIETY_URL} target="_blank" rel="noopener noreferrer">
                  <small>Event tickets</small>
                  <strong>
                    <Ticket aria-hidden="true" /> Students’ Union page
                  </strong>
                  <p>Tickets for paid events are sold here.</p>
                  <ArrowUpRight aria-hidden="true" className="gi-card-arrow" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </SiteFrame>
  );
}
