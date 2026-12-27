import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { SiteFrame } from "@/components/site-frame";
import { homeWorldStyles } from "@/components/home/home-world-styles";
import { pageStyles } from "@/components/site/page-styles";
import { PageHero } from "@/components/site/page-hero";
import { contactStyles } from "@/components/contact/contact-styles";
import { CopyEmail } from "@/components/contact/copy-email";
import {
  EMAIL_URL,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  MAILING_LIST_URL,
  PRAYER_FEEDBACK_URL,
  SU_SOCIETY_URL,
  TIKTOK_URL,
  WHATSAPP_BROTHERS_URL,
  WHATSAPP_SISTERS_URL,
  YOUTUBE_URL,
} from "@/lib/links";

export const metadata: Metadata = {
  title: "Contact | Leicester ISoc",
  description: "Email the ULISOC committee, get added to the WhatsApp group chats, and find us on campus and online.",
};

const EMAIL = "ulisocsec@gmail.com";
const ADDRESS = "Percy Gee Building, University Road, Leicester LE1 7RH";

const asks = [
  { title: "Brothers’ group chat", note: "Ask for the WhatsApp link", href: WHATSAPP_BROTHERS_URL },
  { title: "Sisters’ group chat", note: "Ask for the WhatsApp link", href: WHATSAPP_SISTERS_URL },
  { title: "Mailing list", note: "Get event emails", href: MAILING_LIST_URL },
  { title: "Wrong prayer time or room", note: "Tell us and we’ll fix it", href: PRAYER_FEEDBACK_URL },
  {
    title: "List your business on Perks",
    note: "Offer students a discount",
    href: "mailto:ulisocsec@gmail.com?subject=Becoming%20a%20ULISOC%20perks%20partner",
  },
];

const socials = [
  { name: "Instagram", handle: "@ulisoc", href: INSTAGRAM_URL, Icon: FaInstagram },
  { name: "TikTok", handle: "@ulisoc", href: TIKTOK_URL, Icon: FaTiktok },
  { name: "YouTube", handle: "@ulisoc", href: YOUTUBE_URL, Icon: FaYoutube },
  { name: "Facebook", handle: "/ulisoc", href: FACEBOOK_URL, Icon: FaFacebookF },
];

export default function Contact() {
  return (
    <SiteFrame active="contact" flush>
      <div className="hx ct">
        <style>{homeWorldStyles + pageStyles + contactStyles}</style>
        <PageHero
          first="Say"
          second="salaam."
          lede="Questions, ideas, or something we should know about? Email the committee and someone will get back to you."
          photo={{ src: "/images/events/brothers-circle.jpg", alt: "Brothers sitting together in a circle at a ULISOC gathering", caption: "Brothers’ circle" }}
          badge={
            <span>
              <small>On Instagram</small>
              <b>@ulisoc</b>
            </span>
          }
        />

        <section className="wrap pz-sec" aria-labelledby="email-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="email-title">
              Email <span className="red">us.</span>
            </h2>
            <p className="pz-intro">One inbox for everything. Pick a subject below and the email is written for you.</p>
          </header>
          <div className="pz-body">
            <div data-reveal>
              <CopyEmail email={EMAIL} />
              <a className="ct-open" href={EMAIL_URL}>
                <Mail aria-hidden="true" /> Open in your email app
              </a>
            </div>
            <h3 className="pz-sub" data-reveal>
              Common requests
            </h3>
            <ul className="pz-list">
              {asks.map((a, i) => (
                <li key={a.title} data-reveal style={{ "--d": i } as CSSProperties}>
                  <a className="pz-list-row" href={a.href}>
                    <strong>{a.title}</strong>
                    <span className="ct-social">
                      <small>{a.note}</small>
                      <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="wrap pz-sec" aria-labelledby="follow-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="follow-title">
              Follow <span className="red">along.</span>
            </h2>
            <p className="pz-intro">Event announcements go on Instagram first. Talks and videos go on YouTube.</p>
          </header>
          <ul className="pz-body pz-list">
            {socials.map(({ name, handle, href, Icon }, i) => (
              <li key={name} data-reveal style={{ "--d": i } as CSSProperties}>
                <a className="pz-list-row" href={href} target="_blank" rel="noopener noreferrer">
                  <span className="ct-social">
                    <Icon aria-hidden="true" />
                    <strong>{name}</strong>
                  </span>
                  <span className="ct-social">
                    <small>{handle}</small>
                    <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap pz-sec" aria-labelledby="find-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="find-title">
              Find <span className="red">us.</span>
            </h2>
            <p className="pz-intro">We’re a Students’ Union society, based in the Percy Gee Building.</p>
          </header>
          <ul className="pz-body pz-list">
            <li data-reveal>
              <a
                className="pz-list-row"
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="ct-social">
                  <MapPin aria-hidden="true" />
                  <strong>Percy Gee Building</strong>
                </span>
                <span className="ct-social">
                  <small>University Road, LE1 7RH</small>
                  <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                </span>
              </a>
            </li>
            <li data-reveal style={{ "--d": 1 } as CSSProperties}>
              <a className="pz-list-row" href={SU_SOCIETY_URL} target="_blank" rel="noopener noreferrer">
                <strong>Our Students’ Union page</strong>
                <span className="ct-social">
                  <small>Event tickets</small>
                  <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                </span>
              </a>
            </li>
            <li data-reveal style={{ "--d": 2 } as CSSProperties}>
              <Link className="pz-list-row" href="/prayer">
                <strong>Prayer rooms on campus</strong>
                <span className="ct-social">
                  <small>Times, rooms and Jumu’ah</small>
                  <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                </span>
              </Link>
            </li>
          </ul>
        </section>

        <aside className="wrap pz-fix" data-reveal>
          <p>
            <strong>Want to help run things?</strong> Join a team or volunteer in Ramadan.
          </p>
          <Link className="hx-btn hx-btn-line" href="/get-involved">
            Get involved <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </div>
    </SiteFrame>
  );
}
