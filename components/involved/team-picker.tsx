"use client";
import { useState, type CSSProperties } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { GET_INVOLVED_FORM_URL } from "@/lib/links";

const EMAIL = "ulisocsec@gmail.com";
const teams = [
  { id: "volunteer", name: "Volunteers", blurb: "Set up, serve and help on the day at events" },
  { id: "media", name: "Media", blurb: "Photos, video, design and Instagram" },
  { id: "tech", name: "Tech", blurb: "This website and our digital tools" },
  { id: "education", name: "Education", blurb: "Talks, Roots and study circles" },
  { id: "finance", name: "Finance", blurb: "Budgets, fundraising and Charity Week" },
  { id: "socials", name: "Socials", blurb: "Events, trips and get-togethers" },
];

const mailto = (subject: string, body: string) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

// Pick any number of teams; the apply link becomes a pre-filled email (or the form, once it exists).
export function TeamPicker() {
  const [picked, setPicked] = useState<string[]>([]);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  const names = teams.filter((t) => picked.includes(t.id)).map((t) => t.name);
  const href =
    GET_INVOLVED_FORM_URL ||
    mailto(
      names.length ? `Joining a ULISOC team: ${names.join(", ")}` : "Joining a ULISOC team",
      `Assalamu alaykum,\n\nI'd like to help with ${names.length ? names.join(", ") : "ULISOC"}.\n\nName:\nCourse and year:\nPhone (for WhatsApp):\n`,
    );
  return (
    <div className="tp">
      <ul className="tp-list" aria-label="Teams">
        {teams.map((t, i) => {
          const on = picked.includes(t.id);
          return (
            <li key={t.id} data-reveal style={{ "--d": i } as CSSProperties}>
              <button type="button" className="tp-row" aria-pressed={on} onClick={() => toggle(t.id)}>
                <span className="tp-box" aria-hidden="true">
                  <Check />
                </span>
                <strong>{t.name}</strong>
                <span className="tp-blurb">{t.blurb}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="tp-foot" data-reveal>
        <p aria-live="polite">
          {names.length ? (
            <span key={names.join()}>
              Applying for <b>{names.join(", ")}</b>
            </span>
          ) : (
            <span>Not sure yet? Apply anyway and tell us what you’d like to do.</span>
          )}
        </p>
        <a className="hx-btn hx-btn-red" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
          Apply <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
