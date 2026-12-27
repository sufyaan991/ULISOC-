import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteFrame } from "@/components/site-frame";
import { homeWorldStyles } from "@/components/home/home-world-styles";
import { pageStyles } from "@/components/site/page-styles";
import { PageHero } from "@/components/site/page-hero";
import { involvedStyles } from "@/components/involved/involved-styles";
import { TeamPicker } from "@/components/involved/team-picker";
import {
  MAILING_LIST_URL,
  RAMADAN_APPEAL_URL,
  RAMADAN_VOLUNTEER_FORM_URL,
  SU_SOCIETY_URL,
  WHATSAPP_BROTHERS_URL,
  WHATSAPP_SISTERS_URL,
} from "@/lib/links";

export const metadata: Metadata = {
  title: "Get involved | Leicester ISoc",
  description: "Join a ULISOC team, volunteer at iftar in Ramadan, or support the Ramadan appeal.",
};

const loop = [
  { title: "Brothers’ group chat", note: "WhatsApp", href: WHATSAPP_BROTHERS_URL },
  { title: "Sisters’ group chat", note: "WhatsApp", href: WHATSAPP_SISTERS_URL },
  { title: "Mailing list", note: "Email", href: MAILING_LIST_URL },
  { title: "Students’ Union page", note: "Event tickets", href: SU_SOCIETY_URL },
];

export default function GetInvolved() {
  return (
    <SiteFrame active="involved" flush>
      <div className="hx gi">
        <style>{homeWorldStyles + pageStyles + involvedStyles}</style>
        <PageHero
          first="Get"
          second="involved."
          lede="Everything ISoc runs is organised by students. Join a team, help at iftar in Ramadan, or support the appeal."
          photo={{ src: "/images/events/iftar.jpg", alt: "Students sitting together on the floor sharing iftar on campus", caption: "Iftar on campus" }}
          badge={
            <span>
              <small>Six teams</small>
              <b>No experience needed</b>
            </span>
          }
        />

        <section className="wrap pz-sec" id="teams" aria-labelledby="teams-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="teams-title">
              Join a <span className="red">team.</span>
            </h2>
            <p className="pz-intro">Pick one or more and apply. You don’t need any experience.</p>
          </header>
          <div className="pz-body">
            <TeamPicker />
          </div>
        </section>

        <section className="wrap pz-sec" id="ramadan" aria-labelledby="ramadan-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="ramadan-title">
              Ramadan <span className="red">volunteers.</span>
            </h2>
            <p className="pz-intro">Help set up iftar, serve food and clear up afterwards. Come for one night or as many as you can.</p>
          </header>
          <div className="pz-body">
            <div className="pz-panel" data-reveal>
              <strong>Iftar on campus, every night of Ramadan</strong>
              <p>All hands welcome, whether you can help once or every night.</p>
              {RAMADAN_VOLUNTEER_FORM_URL ? (
                <a className="hx-btn hx-btn-red" href={RAMADAN_VOLUNTEER_FORM_URL} target="_blank" rel="noopener noreferrer">
                  Sign up to volunteer <ArrowUpRight aria-hidden="true" />
                </a>
              ) : (
                <p className="gi-status" role="status">
                  <i aria-hidden="true" />
                  Sign-ups open before Ramadan
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="wrap pz-sec" id="donate" aria-labelledby="donate-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="donate-title">
              Support the <span className="red">appeal.</span>
            </h2>
            <p className="pz-intro">Can’t give time? Donations pay for the free iftars students break their fast with on campus.</p>
          </header>
          <div className="pz-body">
            <div className="pz-panel" data-reveal>
              <strong>Ramadan 2027 appeal</strong>
              <p>Every donation goes towards iftar for students during Ramadan.</p>
              <a className="hx-btn hx-btn-red" href={RAMADAN_APPEAL_URL} target="_blank" rel="noopener noreferrer">
                Donate <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="wrap pz-sec" id="loop" aria-labelledby="loop-title">
          <header className="pz-side" data-reveal>
            <h2 className="pz-title" id="loop-title">
              Stay in <span className="red">the loop.</span>
            </h2>
            <p className="pz-intro">Jumu’ah venues, last-minute changes and event reminders go out here.</p>
          </header>
          <ul className="pz-body pz-list">
            {loop.map((l, i) => (
              <li key={l.title} data-reveal style={{ "--d": i } as CSSProperties}>
                <a
                  className="pz-list-row"
                  href={l.href}
                  target={l.href.startsWith("http") ? "_blank" : undefined}
                  rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  <strong>{l.title}</strong>
                  <span className="pz-list-links">
                    <small>{l.note}</small>
                    <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <aside className="wrap pz-fix" data-reveal>
          <p>
            <strong>Got a question first?</strong> Message the committee.
          </p>
          <Link className="hx-btn hx-btn-line" href="/contact">
            Contact us <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </div>
    </SiteFrame>
  );
}
