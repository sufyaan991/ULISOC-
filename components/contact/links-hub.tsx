"use client";

import {useState, type ComponentType} from "react";
import Link from "next/link";
import {ArrowUpRight, BookOpen, Camera, Check, Code2, Copy, HandHeart, HeartHandshake, Mail, MapPin, Moon, PartyPopper, PiggyBank, Sparkles, Tag, UserPlus, X} from "lucide-react";
import {FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp, FaYoutube} from "react-icons/fa6";
import {EMAIL_URL, FACEBOOK_URL, GET_INVOLVED_FORM_URL, INSTAGRAM_URL, MAILING_LIST_URL, PRAYER_FEEDBACK_URL, RAMADAN_APPEAL_URL, RAMADAN_VOLUNTEER_FORM_URL, SU_MEMBERSHIP_URL, TIKTOK_URL, WHATSAPP_REQUEST_URL, YOUTUBE_URL} from "@/lib/links";

const EMAIL = "ulisocsec@gmail.com";
type Icon = ComponentType<{className?: string; "aria-hidden"?: boolean}>;

const teams: {id: string; name: string; blurb: string; icon: Icon}[] = [
  {id: "volunteer", name: "Volunteer", blurb: "Set up, serve, help out on the day", icon: HandHeart},
  {id: "media", name: "Media", blurb: "Photos, video, design, Instagram", icon: Camera},
  {id: "tech", name: "Tech", blurb: "This website and our digital tools", icon: Code2},
  {id: "education", name: "Education", blurb: "Talks, Roots and study circles", icon: BookOpen},
  {id: "finance", name: "Finance", blurb: "Budgets, fundraising, Charity Week", icon: PiggyBank},
  {id: "socials", name: "Socials", blurb: "Events, trips and getting people together", icon: PartyPopper},
];

const mailto = (subject: string, body = "") => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

function Out({href, className, children, label}: {href: string; className: string; children: React.ReactNode; label?: string}) {
  if (href.startsWith("/")) return <Link className={className} href={href} aria-label={label}>{children}</Link>;
  const ext = href.startsWith("http");
  return <a className={className} href={href} aria-label={label} target={ext ? "_blank" : undefined} rel={ext ? "noopener noreferrer" : undefined}>{children}</a>;
}

export function LinksHub() {
  const [picked, setPicked] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const toggle = (id: string) => setPicked(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);
  const pickedNames = teams.filter(t => picked.includes(t.id)).map(t => t.name);
  const applyHref = GET_INVOLVED_FORM_URL || mailto(
    pickedNames.length ? `I want to get involved: ${pickedNames.join(", ")}` : "I want to get involved with ULISOC",
    `Assalamu alaykum,\n\nI'd like to join the ${pickedNames.length ? pickedNames.join(", ") : "ULISOC"} team${pickedNames.length > 1 ? "s" : ""}.\n\nName:\nCourse and year:\nPhone (for WhatsApp):\n`);

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { window.location.href = EMAIL_URL; }
  };

  return <>
    <section className="ct-feature" id="involved" aria-labelledby="gi-title">
      <div className="gi" data-spot>
        <div className="gi-head">
          <p className="eyebrow">Get involved</p>
          <h2 className="display" id="gi-title">PICK YOUR<br/><span className="red">TEAM.</span></h2>
          <p>Choose one or more, then hit apply. No experience needed, just time and niyyah.</p>
        </div>
        <div className="gi-teams" role="group" aria-label="Teams">
          {teams.map(({id, name, blurb, icon: I}) => {
            const on = picked.includes(id);
            return <button key={id} type="button" className={on ? "gi-team on" : "gi-team"} aria-pressed={on} onClick={() => toggle(id)}>
              <span className="gi-ico"><I aria-hidden/></span>
              <span className="gi-txt"><b className="display">{name}</b><small>{blurb}</small></span>
              <span className="gi-tick" aria-hidden="true"><Check/></span>
            </button>;
          })}
        </div>
        <div className="gi-foot">
          <p className="gi-sel" aria-live="polite">{pickedNames.length ? <>Applying for <b>{pickedNames.join(" · ")}</b></> : "No team picked yet. You can still apply and tell us later."}</p>
          {picked.length > 0 && <button type="button" className="gi-clear" onClick={() => setPicked([])}><X aria-hidden="true"/>Clear</button>}
          <Out href={applyHref} className="gi-apply">Apply now<ArrowUpRight aria-hidden="true"/></Out>
        </div>
      </div>

      <div className="rv" aria-labelledby="rv-title">
        <div className="rv-sky" aria-hidden="true">{Array.from({length: 18}, (_, i) => <i key={i} style={{left: `${(i * 37) % 100}%`, top: `${(i * 53) % 70}%`, animationDelay: `${(i % 6) * .5}s`}}/>)}</div>
        <svg className="rv-moon" viewBox="0 0 100 100" aria-hidden="true"><path d="M62 10a42 42 0 1 0 28 66A36 36 0 1 1 62 10z"/></svg>
        <p className="eyebrow rv-eye"><Moon aria-hidden="true"/>Ramadan</p>
        <h2 className="display" id="rv-title">RAMADAN<br/>VOLUNTEERS</h2>
        <p>Setting up iftars, serving food, clearing up after. Every night of Ramadan, all hands welcome, and the reward is yours.</p>
        {RAMADAN_VOLUNTEER_FORM_URL
          ? <Out href={RAMADAN_VOLUNTEER_FORM_URL} className="rv-btn">Sign up to volunteer<ArrowUpRight aria-hidden="true"/></Out>
          : <span className="rv-soon" role="status"><i aria-hidden="true"/>Sign-ups coming soon</span>}
      </div>
    </section>

    <section className="sl" id="updated" aria-labelledby="sl-title">
      <div className="ct-shead">
        <p className="eyebrow">Stay updated</p>
        <h2 className="display" id="sl-title">STAY IN<br/><span className="red">THE LOOP.</span></h2>
      </div>
      <div className="bento">
        <Out href={WHATSAPP_REQUEST_URL} className="bt bt-wa">
          <div className="bt-top"><span className="bt-ico"><FaWhatsapp aria-hidden/></span><ArrowUpRight className="bt-arr" aria-hidden/></div>
          <div className="wa-chat" aria-hidden="true">
            <p className="wa-b in">Assalamu alaykum 👋</p>
            <p className="wa-b in">This week&apos;s Jumu&apos;ah venue is up</p>
            <p className="wa-b out">JazakAllah khair!</p>
            <p className="wa-typing"><i/><i/><i/></p>
          </div>
          <div className="bt-copy"><b className="display">WhatsApp group chats</b><small>Where the venue, last-minute changes and event reminders go. Ask and we&apos;ll add you.</small></div>
        </Out>
        <Out href={INSTAGRAM_URL} className="bt bt-ig">
          <div className="bt-top"><span className="bt-ico"><FaInstagram aria-hidden/></span><ArrowUpRight className="bt-arr" aria-hidden/></div>
          <div className="ig-grid" aria-hidden="true">{["/images/events/iftar.jpg", "/images/events/sisters-henna.jpg", "/images/events/brothers-circle.jpg"].map(src => <img key={src} src={src} alt="" loading="lazy"/>)}</div>
          <div className="bt-copy"><b className="display">@ulisoc</b><small>Events and announcements land here first.</small></div>
        </Out>
        <Out href={TIKTOK_URL} className="bt bt-tt"><div className="bt-top"><span className="bt-ico"><FaTiktok aria-hidden/></span><ArrowUpRight className="bt-arr" aria-hidden/></div><div className="bt-copy"><b className="display">TikTok</b><small>@ulisoc</small></div></Out>
        <Out href={YOUTUBE_URL} className="bt bt-yt"><div className="bt-top"><span className="bt-ico"><FaYoutube aria-hidden/></span><ArrowUpRight className="bt-arr" aria-hidden/></div><div className="bt-copy"><b className="display">YouTube</b><small>Talks and event videos</small></div></Out>
        <Out href={FACEBOOK_URL} className="bt bt-fb"><div className="bt-top"><span className="bt-ico"><FaFacebookF aria-hidden/></span><ArrowUpRight className="bt-arr" aria-hidden/></div><div className="bt-copy"><b className="display">Facebook</b><small>/ulisoc</small></div></Out>
        <Out href={MAILING_LIST_URL} className="bt bt-ml">
          <span className="ml-env" aria-hidden="true"><span className="ml-flap"/><span className="ml-letter"/></span>
          <div className="bt-copy"><b className="display">Mailing list</b><small>One email when something&apos;s actually happening. No spam, promise.</small></div>
          <span className="ml-btn">Sign me up<ArrowUpRight aria-hidden/></span>
        </Out>
      </div>
    </section>

    <section className="js" id="join" aria-labelledby="js-title">
      <div className="ct-shead">
        <p className="eyebrow">Join &amp; support</p>
        <h2 className="display" id="js-title">BE PART<br/><span className="red">OF IT.</span></h2>
      </div>
      <div className="js-grid">
        <Out href={SU_MEMBERSHIP_URL} className="js-card js-mem">
          <div className="js-visual" aria-hidden="true">
            <div className="mini-card"><span className="mc-holo"/><img src="/images/brand/isoc-emblem.png" alt=""/><b className="display">ULISOC</b><small>MEMBER · 2026/27</small><i className="mc-chip"/></div>
          </div>
          <div className="js-copy"><span className="js-tag"><UserPlus aria-hidden/>Membership</span><b className="display">BECOME A MEMBER</b><p>Sign up on the Students&apos; Union site. Your card unlocks discounts around Leicester.</p><span className="js-cta">Join now<ArrowUpRight aria-hidden/></span></div>
        </Out>
        <Out href={RAMADAN_APPEAL_URL} className="js-card js-don">
          <div className="js-visual" aria-hidden="true">
            <svg className="lantern" viewBox="0 0 60 120"><path d="M30 2v14" stroke="currentColor" strokeWidth="2"/><path d="M18 16h24l6 14H12z" fill="currentColor"/><path d="M14 30h32c4 18 4 42 0 60H14c-4-18-4-42 0-60z" fill="none" stroke="currentColor" strokeWidth="2.5"/><path d="M24 34c-3 16-3 36 0 52M36 34c3 16 3 36 0 52" fill="none" stroke="currentColor" strokeWidth="1.5" opacity=".6"/><ellipse className="flame" cx="30" cy="62" rx="6" ry="10"/><path d="M12 90h36l-6 12H18z" fill="currentColor"/></svg>
          </div>
          <div className="js-copy"><span className="js-tag"><HeartHandshake aria-hidden/>Ramadan appeal</span><b className="display">FEED A FAST</b><p>Your donation puts free iftars on the table for students breaking their fast on campus.</p><span className="js-cta">Donate<ArrowUpRight aria-hidden/></span></div>
        </Out>
      </div>
    </section>

    <section className="hp" id="help" aria-labelledby="hp-title">
      <div className="ct-shead">
        <p className="eyebrow">On campus &amp; help</p>
        <h2 className="display" id="hp-title">HANDY<br/><span className="red">STUFF.</span></h2>
      </div>
      <div className="hp-grid">
        {[
          {n: "01", href: "/prayer", icon: MapPin, t: "Prayer times & rooms", s: "Jumu'ah, every prayer space on campus and the monthly timetable."},
          {n: "02", href: "/perks", icon: Tag, t: "Member perks", s: "Every discount your card gets you around Leicester."},
          {n: "03", href: PRAYER_FEEDBACK_URL, icon: Sparkles, t: "Report a problem", s: "Wrong time, broken link, locked room? Tell us and we'll fix it."},
        ].map(({n, href, icon: I, t, s: sub}) => <Out key={n} href={href} className="hp-tile">
          <span className="hp-n display">{n}</span>
          <span className="hp-ico"><I aria-hidden/></span>
          <b className="display">{t}</b><small>{sub}</small>
          <ArrowUpRight className="hp-arr" aria-hidden/>
        </Out>)}
      </div>
    </section>

    <section className="salaam" aria-labelledby="sa-title">
      <div className="sa-marquee" aria-hidden="true"><div>{Array.from({length: 6}, (_, k) => <span key={k}>SAY SALAAM ✦ ASK US ANYTHING ✦ COLLABS ✦ QUESTIONS ✦ IDEAS ✦&nbsp;</span>)}</div></div>
      <p className="eyebrow">Or just</p>
      <h2 className="display sa-title" id="sa-title">SAY SALAAM.</h2>
      <button type="button" className={copied ? "sa-email ok" : "sa-email"} onClick={copy} aria-label={`Copy ${EMAIL}`}>
        <span>{EMAIL}</span>
        <em>{copied ? <><Check aria-hidden/>Copied to clipboard</> : <><Copy aria-hidden/>Tap to copy</>}</em>
      </button>
      <a className="sa-open" href={EMAIL_URL}><Mail aria-hidden="true"/>Open in your email app</a>
    </section>
  </>;
}
