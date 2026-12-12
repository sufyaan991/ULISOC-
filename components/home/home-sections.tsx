import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { BookOpen, HandHeart, Mail, MessageCircle, Moon, Sparkles, UserPlus, Users, UtensilsCrossed } from "lucide-react";
import { MAILING_LIST_URL, SU_MEMBERSHIP_URL, WHATSAPP_REQUEST_URL } from "@/lib/links";

const d = (n: number) => ({ "--d": n }) as CSSProperties;
const external = { target: "_blank", rel: "noopener noreferrer" } as const;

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
      body: "Grounded, relaxed classes on the deen. Ask the questions you’ve always wanted to ask.",
      photo: { src: "/images/events/roots.jpg", alt: "Roots Academy logo", caption: "Roots Academy", square: true },
    },
    {
      icon: Users,
      when: "Termly",
      title: "Brothers’ events",
      body: "Sports, games nights and food. Come for the vibes, stay for the brotherhood.",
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
      body: "Socials, circles and trips built by sisters, for sisters. A space to unwind and connect.",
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
      body: "A week of challenges, bake sales and auctions raising thousands for children worldwide.",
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
      body: "Break your fast with hundreds of students. Nobody on campus should open their fast alone.",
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
        aside={<p>Whatever you’re looking for (faith, friendship or just a good time), there’s a place for you here.</p>}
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
            data-tilt
            data-spot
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

export function JoinPanels() {
  return (
    <section className="wrap join-block" aria-labelledby="join-title">
      <h2 className="display join-title" id="join-title" data-reveal>
        COME FOR THE EVENTS.
        <br />
        <span className="red">STAY FOR THE FAMILY.</span>
      </h2>
      <div className="join-grid">
        <a className="join-main" href={SU_MEMBERSHIP_URL} {...external} data-reveal data-spot>
          <span className="join-arch" aria-hidden="true" />
          <span className="join-icon">
            <UserPlus aria-hidden="true" />
          </span>
          <strong className="display">BECOME A MEMBER</strong>
          <span className="join-copy">Sign up through Leicester SU for £5. Your membership keeps every event running.</span>
          <span className="join-btn">
            Join on the SU site <b aria-hidden="true">→</b>
          </span>
        </a>
        <a className="join-card" href={WHATSAPP_REQUEST_URL} data-reveal style={d(1)} data-spot>
          <span className="join-card-head">
            <MessageCircle aria-hidden="true" /> Get in the group chats
          </span>
          <span className="join-copy">Email the committee and we’ll send you the right brothers’ or sisters’ WhatsApp chat.</span>
          <span className="join-link">
            Request the link <b aria-hidden="true">→</b>
          </span>
        </a>
        <a className="join-card" href={MAILING_LIST_URL} data-reveal style={d(2)} data-spot>
          <span className="join-card-head">
            <Mail aria-hidden="true" /> Join the mailing list
          </span>
          <span className="join-copy">The big announcements, straight to your inbox. No spam.</span>
          <span className="join-link">
            Subscribe <b aria-hidden="true">→</b>
          </span>
        </a>
      </div>
    </section>
  );
}

export function MemberPerks() {
  return (
    <section className="wrap member-perks" aria-label="Member perks">
      <div className="join-perks" data-reveal>
        <p className="eyebrow">Member perks</p>
        <ul>
          <li>Member prices on selected ISoc events</li>
          <li>
            Exclusive <Link href="/perks">student discounts</Link> at local spots
          </li>
          <li>A vote at the AGM and a say in what we do</li>
          <li>The best community on campus, in sha Allah</li>
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  const faqs = [
    {
      q: "Do I have to be Muslim to come along?",
      a: "Not at all. Our events are open to everyone. If you’re curious about Islam, come say salam. Nobody will put you on the spot.",
    },
    {
      q: "How do I become a member?",
      a: "Membership is £5 for the year and is bought through the Leicester SU website. Log in with your university account on our SU page and add ULISOC membership.",
    },
    {
      q: "Where do I buy event tickets?",
      a: "When we run a ticketed event, tickets go on sale through our Leicester SU society page and we announce it on Instagram. Some events have member prices, so it’s worth joining first.",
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
      a: "Absolutely. We’re always looking for volunteers. Message us on Instagram or get in touch through the contact page.",
    },
  ];
  return (
    <section className="wrap faq" aria-labelledby="faq-title">
      <SectionHead
        eyebrow="New here?"
        aside={
          <p>
            Still unsure? <Link href="/contact">Get in touch</Link> and a committee member will get back to you.
          </p>
        }
      >
        <span id="faq-title">
          GOOD
          <br />
          <span className="red">QUESTIONS</span>
        </span>
      </SectionHead>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <details key={f.q} data-reveal style={d(i % 3)}>
            <summary>
              <span className="faq-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="faq-q">{f.q}</span>
              <span className="faq-plus" aria-hidden="true" />
            </summary>
            <div className="faq-a">
              <p>{f.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
