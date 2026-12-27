"use client";
import { useState, type CSSProperties } from "react";
import { ArrowUpRight, BookOpen, Camera, Check, Code2, HandHeart, PartyPopper, Wallet, type LucideIcon } from "lucide-react";
import { GET_INVOLVED_FORM_URL } from "@/lib/links";

const EMAIL = "ulisocsec@gmail.com";
const teams: { id: string; name: string; blurb: string; Icon: LucideIcon }[] = [
  { id: "volunteer", name: "Volunteers", blurb: "Set up, serve and help out on the day", Icon: HandHeart },
  { id: "media", name: "Media", blurb: "Photos, video, design and Instagram", Icon: Camera },
  { id: "education", name: "Education", blurb: "Halaqahs, Roots classes and talks", Icon: BookOpen },
  { id: "socials", name: "Socials", blurb: "Socials, trips and get-togethers", Icon: PartyPopper },
  { id: "finance", name: "Finance", blurb: "Budgets and charity campaigns", Icon: Wallet },
  { id: "tech", name: "Tech", blurb: "This website and our digital tools", Icon: Code2 },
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
      <ul className="tp-grid" aria-label="Teams">
        {teams.map(({ id, name, blurb, Icon }, i) => {
          const on = picked.includes(id);
          return (
            <li key={id} data-reveal style={{ "--d": i * 0.6 } as CSSProperties}>
              <button type="button" className="tp-tile" aria-pressed={on} onClick={() => toggle(id)}>
                <span className="tp-ico" aria-hidden="true">
                  <Icon />
                </span>
                <span className="tp-check" aria-hidden="true">
                  <Check />
                </span>
                <strong>{name}</strong>
                <span className="tp-blurb">{blurb}</span>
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
              {GET_INVOLVED_FORM_URL && ". Choose the same on the form."}
            </span>
          ) : (
            <span>{GET_INVOLVED_FORM_URL ? "Applications go through a short Google Form." : "Nothing picked yet. That’s fine too."}</span>
          )}
        </p>
        <a className="hx-btn hx-btn-red" href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
          Apply <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
