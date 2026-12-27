import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, BookOpen, HandHeart, Mail, MessageCircle, Moon, Sparkles, Users, UtensilsCrossed } from "lucide-react";
import { MAILING_LIST_URL, SU_TICKETS_URL, WHATSAPP_BROTHERS_URL, WHATSAPP_SISTERS_URL } from "@/lib/links";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

const greetings = [
  "أهلاً وسهلاً",
  "Assalamu alaykum",
  "Jumu’ah every Friday",
  "السلام عليكم",
  "Roots classes",
  "Charity Week",
  "Free iftars",
  "Brothers & sisters",
  "مرحباً بكم",
  "Your home on campus",
];

export function Marquee() {
  const row = () => (
    <div className="marquee-band">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy === 1 || undefined}>
            {greetings.map((g) => (
              <span key={g}>
                {g}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <section className="marquee" aria-label="Welcome">
      {row()}
    </section>
  );
}

function SectionHead({ eyebrow, children, aside }: { eyebrow?: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="section-head" data-reveal>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="display section-title">{children}</h2>
      </div>
      {aside && <div className="section-aside">{aside}</div>}
    </div>
  );
}

type WeekItem = {
  icon: typeof Moon;
  when: string;
  title: string;
  body: string;
  photo?: { src: string; alt: string; caption: string; landscape?: boolean; square?: boolean; focus?: string };
};

export function WeekByWeek() {
  const items: WeekItem[] = [
    {
      icon: Moon,
      when: "Every Friday",
      title: "Jumu’ah",
      body: "Two congregations on campus with talks before the khutbah. Space for sisters every week.",
      photo: {
        src: "/images/events/jummah.jpg",
        alt: "Brothers lined up for Jumu’ah prayer on campus",
        caption: "Jumu’ah on campus",
        landscape: true,
      },
    },
    {
      icon: BookOpen,
      when: "Weekly",
      title: "Roots",
      body: "Classes on the deen with Roots Academy, with time for your questions.",
      photo: { src: "/images/events/roots.jpg", alt: "Roots Academy logo", caption: "Roots Academy", square: true },
    },
    {
      icon: Users,
      when: "Termly",
      title: "Brothers’ events",
      body: "Sports, games nights and food with the brothers.",
      photo: {
        src: "/images/events/brothers-circle.jpg",
        alt: "Brothers sitting together in a circle at a ULISOC gathering",
        caption: "Brothers’ circle",
        landscape: true,
        focus: "45% 60%",
      },
    },
    {
      icon: Sparkles,
      when: "Termly",
      title: "Sisters’ events",
      body: "Socials, circles and trips run by sisters, for sisters.",
      photo: {
        src: "/images/events/sisters-henna.jpg",
        alt: "Sisters showing henna designs at a ULISOC charity henna stall",
        caption: "Henna for charity",
      },
    },
    {
      icon: HandHeart,
      when: "Every year",
      title: "Charity Week",
      body: "A week of challenges, bake sales and auctions raising money for children worldwide.",
      photo: {
        src: "/images/events/charity-week-dinner.jpg",
        alt: "ULISOC members celebrating together at a Charity Week dinner",
        caption: "Charity Week dinner",
        focus: "50% 64%",
      },
    },
    {
      icon: UtensilsCrossed,
      when: "Every Ramadan",
      title: "Free iftars",
      body: "Free iftar on campus with other students, every night of Ramadan.",
      photo: {
        src: "/images/events/iftar.jpg",
        alt: "Students sitting together on the floor sharing iftar on campus",
        caption: "Iftar together",
      },
    },
  ];
  return (
    <section className="wrap week" id="week" aria-labelledby="week-title">
      <SectionHead
        aside={<p>Prayer, classes, socials and charity. All welcome.</p>}
      >
        <span id="week-title">
          WHAT WE
          <br />
          <span className="red">GET UP TO</span>
        </span>
      </SectionHead>
      <div className="week-grid">
        {items.map(({ icon: Icon, ...item }, i) => (
          <article
            className={item.photo ? "week-card has-photo" : "week-card"}
            key={item.title}
            data-reveal
            style={d(i % 3)}
           
           
          >
            <div className="week-card-top">
              <span className="week-icon">
                <Icon aria-hidden="true" />
              </span>
              {item.photo ? (
                <figure className={`week-polaroid${item.photo.landscape ? " landscape" : item.photo.square ? " square" : ""}`}>
                  <span className="polaroid-tape" aria-hidden="true" />
                  <span className="polaroid-photo">
                    <img
                      src={item.photo.src}
                      alt={item.photo.alt}
                      width={item.photo.landscape ? 176 : 140}
                      height={item.photo.landscape ? 110 : item.photo.square ? 140 : 160}
                      style={item.photo.focus ? ({ "--focus": item.photo.focus } as CSSProperties) : undefined}
                      loading="lazy"
                    />
                    <span className="polaroid-fade" aria-hidden="true" />
                  </span>
                  <figcaption>{item.photo.caption}</figcaption>
                </figure>
              ) : (
                <span className="week-num">{String(i + 1).padStart(2, "0")}</span>
              )}
            </div>
            <p className="week-when">{item.when}</p>
            <h3 className="display">{item.title}</h3>
            <p className="week-body">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// The close: a soft red field where the star pattern finally tiles the whole surface,
// individuals become one pattern. Two ways in: the group chats and the mailing list.
export function JoinPanels() {
  return (
    <section className="hx-join-block" aria-labelledby="join-title">
      <div className="hx-tiling" data-reveal aria-hidden="true">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="hx-girih" width="60" height="60" patternUnits="userSpaceOnUse">
              <g fill="none" stroke="currentColor" strokeWidth="1">
                <circle cx="0" cy="0" r="30" />
                <circle cx="60" cy="0" r="30" />
                <circle cx="0" cy="60" r="30" />
                <circle cx="60" cy="60" r="30" />
                <circle cx="30" cy="30" r="30" />
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hx-girih)" />
        </svg>
      </div>
      <div className="wrap hx-join-inner">
        <h2 className="hx-title hx-join-title" id="join-title" data-reveal>
          <span className="hx-line"><span>Come for the events.</span></span>
          <span className="hx-line"><span>Stay for the family.</span></span>
        </h2>
        <div className="hx-join-grid">
          <div className="hx-join-card" data-reveal>
            <h3>
              <MessageCircle aria-hidden="true" /> Join the group chats
            </h3>
            <p>Email the committee and we&rsquo;ll send you the right brothers&rsquo; or sisters&rsquo; WhatsApp chat.</p>
            <div className="hx-join-actions">
              <a className="hx-btn hx-btn-cream" href={WHATSAPP_BROTHERS_URL}>
                <span>Brothers&rsquo; chat</span> <ArrowRight aria-hidden="true" />
              </a>
              <a className="hx-btn hx-btn-line" href={WHATSAPP_SISTERS_URL}>
                <span>Sisters&rsquo; chat</span> <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="hx-join-card" data-reveal style={d(1)}>
            <h3>
              <Mail aria-hidden="true" /> Join the mailing list
            </h3>
            <p>Event announcements by email.</p>
            <div className="hx-join-actions">
              <a className="hx-btn hx-btn-line" href={MAILING_LIST_URL}>
                <span>Email us to join</span> <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// "New here?": the questions people actually ask before turning up.
export function Faq() {
  const faqs: { q: string; a: ReactNode }[] = [
    {
      q: "Do I have to be Muslim to come along?",
      a: "Not at all. Our events are open to everyone. If you’re curious about Islam, come say salam. Nobody will put you on the spot.",
    },
    {
      q: "Where do I buy event tickets?",
      a: (
        <>
          When we run a ticketed event, tickets go on sale through our{" "}
          <a href={SU_TICKETS_URL} target="_blank" rel="noopener noreferrer">Leicester SU society page</a> and we announce it
          on Instagram.
        </>
      ),
    },
    {
      q: "Is there space for sisters at Jumu’ah?",
      a: "Yes. Sisters have space at Jumu’ah every week. Check our Instagram for this week’s venue and where sisters should go.",
    },
    {
      q: "How do I get into the WhatsApp group chats?",
      a: "Email ulisocsec@gmail.com and the committee will send you the right link for brothers or sisters.",
    },
    {
      q: "Can I help run events or join the committee?",
      a: (
        <>
          Yes. Pick a team and apply on the <Link href="/get-involved">Get involved page</Link>, or volunteer at iftar in
          Ramadan.
        </>
      ),
    },
  ];
  return (
    <section className="hx-sec faq" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-head">
          <h2 className="hx-title" id="faq-title" data-reveal>
            <span className="hx-line"><span>New</span></span>
            <span className="hx-line"><span className="hx-red">here?</span></span>
          </h2>
          <p data-reveal>
            Still unsure? <Link href="/get-involved#contact">Get in touch</Link> and a committee member will get back to you.
          </p>
        </div>
        <div className="faq-list" data-reveal>
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                <span className="faq-q">{f.q}</span>
                <span className="faq-plus" aria-hidden="true" />
              </summary>
              <div className="faq-a">
                <p>{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
