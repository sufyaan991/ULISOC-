import type { CSSProperties } from "react";
import { ArrowUpRight, Footprints, MapPin } from "lucide-react";
import { PRAYER_FEEDBACK_URL } from "@/lib/links";

// Mosques near the University of Leicester. Links search Google Maps by name, so no addresses to keep up to date.
const ORIGIN = "University of Leicester, University Road, Leicester";
const mosques = [
  { name: "Markaz Quba", query: "Markaz Quba Islamic Centre Leicester LE2 0NQ" },
  { name: "Muslim Welfare House", query: "Muslim Welfare House Leicester" },
  { name: "Leicester Central Mosque", query: "Leicester Central Mosque Conduit Street" },
].map((m) => ({
  ...m,
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.query)}`,
  walk: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(ORIGIN)}&destination=${encodeURIComponent(m.query)}&travelmode=walking`,
}));

export function PrayerGuide() {
  return (
    <>
      <section className="wrap pz-sec" id="mosques" aria-labelledby="mq-title">
        <header className="pz-side" data-reveal>
          <h2 className="pz-title" id="mq-title">
            Mosques <span className="red">nearby.</span>
          </h2>
          <p className="pz-intro">For Jumu’ah in the holidays, Taraweeh in Ramadan, or when you just want the full masjid feel.</p>
        </header>
        <ul className="pz-body pz-list">
          {mosques.map((m, i) => (
            <li className="pz-list-row" key={m.name} data-reveal style={{ "--d": i } as CSSProperties}>
              <strong>{m.name}</strong>
              <span className="pz-list-links">
                <a href={m.maps} target="_blank" rel="noreferrer">
                  <MapPin aria-hidden="true" /> Map <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                </a>
                <a href={m.walk} target="_blank" rel="noreferrer">
                  <Footprints aria-hidden="true" /> Walking route <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <aside className="wrap pz-fix" data-reveal>
        <p>
          <strong>Spot a wrong time, or a room that&apos;s moved?</strong>{" "}Tell us and we&apos;ll fix it.
        </p>
        <a className="hx-btn hx-btn-line" href={PRAYER_FEEDBACK_URL}>
          Email the committee <span aria-hidden="true">→</span>
        </a>
      </aside>
    </>
  );
}
