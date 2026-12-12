import type { CSSProperties } from "react";
import { ArrowUpRight, Footprints, MapPin } from "lucide-react";
import { PRAYER_FEEDBACK_URL, SU_MEMBERSHIP_URL } from "@/lib/links";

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

// Each card gets its own little route doodle from campus to the mosque.
const routes = [
  "M14 70 C 40 70, 46 30, 76 34 S 112 18, 126 22",
  "M14 70 C 34 50, 60 64, 80 44 S 110 40, 126 18",
  "M14 70 C 50 72, 60 20, 92 30 S 118 28, 126 16",
];
const pinY = [22, 18, 16];

export function PrayerGuide() {
  return (
    <>
      <section className="wrap mq" aria-labelledby="mq-title">
        <div className="mq-head" data-reveal>
          <div>
            <p className="eyebrow">Off campus</p>
            <h2 className="display section-title" id="mq-title">
              MOSQUES NEAR
              <br />
              <span className="red">CAMPUS</span>
            </h2>
          </div>
          <p className="mq-head-copy">For Jumu’ah in the holidays, Taraweeh in Ramadan, or when you just want the full masjid feel.</p>
        </div>
        <ol className="mq-grid">
          {mosques.map((m, i) => (
            <li className="mq-card" key={m.name} data-reveal data-spot style={{ "--d": i } as CSSProperties}>
              <svg className="mq-route" viewBox="0 0 140 86" aria-hidden="true">
                <path d={routes[i]} className="mq-route-path" pathLength={1} />
                <circle cx="14" cy="70" r="4" className="mq-route-start" />
                <g className="mq-route-pin" transform={`translate(126 ${pinY[i]})`}>
                  <path d="M0 0 C -7 -8, -7 -16, 0 -18 C 7 -16, 7 -8, 0 0 Z" />
                  <circle cx="0" cy="-11" r="2.4" />
                </g>
                <text x="14" y="84" className="mq-route-label">
                  UoL
                </text>
              </svg>
              <span className="mq-num display" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{m.name}</h3>
              <div className="mq-actions">
                <a className="mq-link" href={m.maps} target="_blank" rel="noreferrer">
                  <MapPin aria-hidden="true" /> Google Maps <ArrowUpRight aria-hidden="true" className="mq-arrow" />
                </a>
                <a className="mq-link" href={m.walk} target="_blank" rel="noreferrer">
                  <Footprints aria-hidden="true" /> Walk from campus <ArrowUpRight aria-hidden="true" className="mq-arrow" />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap pg-cta" data-reveal>
        <span className="pg-cta-ar" lang="ar" aria-hidden="true">
          حي على الصلاة
        </span>
        <div>
          <p className="pg-cta-kicker">Spot a wrong time, or a room that&apos;s moved?</p>
          <h2 className="display">TELL US. WE FIX IT FAST.</h2>
        </div>
        <div className="pg-cta-actions">
          <a className="btn btn-ghost pg-cta-ghost" href={PRAYER_FEEDBACK_URL}>
            Email the committee <span aria-hidden="true">→</span>
          </a>
          <a className="btn btn-red pg-cta-red" data-magnet href={SU_MEMBERSHIP_URL} target="_blank" rel="noopener noreferrer">
            Become a member <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </>
  );
}
