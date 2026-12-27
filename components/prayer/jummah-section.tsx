import type { CSSProperties } from "react";
import { ArrowUpRight, Info, MapPin } from "lucide-react";
import { WHATSAPP_REQUEST_URL } from "@/lib/links";
import type { JummahSchedule } from "@/lib/jummah";
import { DirectionsVideo } from "@/components/prayer/directions-video";

// Kept here (not imported from lib/jummah) so this file doesn't pull in the database client.
const venues = {
  "sports-hall": {
    name: "Charles Wilson Sports Hall",
    detail: "Charles Wilson Building, University Road",
    sisters: "Space is available for sisters at the back of the sports hall.",
    maps: "https://www.google.com/maps/search/?api=1&query=Charles+Wilson+Building+University+of+Leicester",
    photo: "/images/campus/charles-wilson-building.png",
    credit: null,
    // Temporary walkthrough (same placeholder as the prayer room pop-up) until a real one is filmed.
    video: { src: "/videos/prayer-room-placeholder.mp4", poster: undefined },
  },
  "studio-013": {
    name: "Percy Gee Building · Studio 0.13",
    detail: "Ground floor, SU Square (Atrium), behind Starbucks",
    sisters: "Sisters should use the Charles Wilson prayer room for Zuhr.",
    maps: "https://www.google.com/maps/search/?api=1&query=Percy+Gee+Building+University+of+Leicester",
    photo: "/images/prayer/percy-gee-building.jpg",
    // CC BY-SA 2.0 requires the credit to stay with the photo.
    credit: {
      text: "Photo: Pierre Marshall, CC BY-SA 2.0",
      href: "https://commons.wikimedia.org/wiki/File:New_Percy_Gee_building_-_geograph.org.uk_-_6949940.jpg",
    },
    // Walkthrough from the SU atrium to Studio 0.13.
    video: { src: "/videos/percy-gee-directions.mp4", poster: "/images/prayer/percy-gee-directions-poster.jpg" },
  },
} as const;
type Venue = (typeof venues)[keyof typeof venues];

export function londonToday() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}
export function nextFriday(today: string) {
  const d = new Date(`${today}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + ((5 - d.getUTCDay() + 7) % 7));
  return d.toISOString().slice(0, 10);
}
export function formatFriday(date: string) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}
// Standard weekly times, shown whenever the committee hasn't published a specific Friday in /admin/jummah.
export const usualTimes = {
  first: { adhan: "12:15", khutbah: "12:20", salah: "12:30" },
  second: { adhan: "13:15", khutbah: "13:20", salah: "13:25" },
};
const isTime = (value: string) => /^\d{1,2}:\d{2}$/.test(value.trim());

export function JummahSection({ schedule }: { schedule: JummahSchedule | null }) {
  const today = londonToday();
  const date = schedule?.fridayDate ?? nextFriday(today);
  const isToday = date === today;
  const noCampus = schedule?.venue === "no-campus";
  const venue: Venue | null = schedule && !noCampus ? (venues[schedule.venue as keyof typeof venues] ?? null) : null;
  const services = schedule
    ? [
        {
          name: "1st",
          salah: schedule.firstSalah,
          steps: [
            { label: "Adhan", time: schedule.firstAdhan },
            ...(schedule.firstTalk ? [{ label: "Talk", time: schedule.firstTalk }] : []),
            { label: "Khutbah", time: schedule.firstKhutbah },
            { label: "Salah", time: schedule.firstSalah },
          ],
        },
        {
          name: "2nd",
          salah: schedule.secondSalah,
          steps: [
            { label: "Adhan", time: schedule.secondAdhan },
            { label: "Khutbah", time: schedule.secondKhutbah },
            { label: "Salah", time: schedule.secondSalah },
          ],
        },
      ]
    : [
        {
          name: "1st",
          salah: usualTimes.first.salah,
          steps: [
            { label: "Adhan", time: usualTimes.first.adhan },
            { label: "Khutbah", time: usualTimes.first.khutbah },
            { label: "Salah", time: usualTimes.first.salah },
          ],
        },
        {
          name: "2nd",
          salah: usualTimes.second.salah,
          steps: [
            { label: "Adhan", time: usualTimes.second.adhan },
            { label: "Khutbah", time: usualTimes.second.khutbah },
            { label: "Salah", time: usualTimes.second.salah },
          ],
        },
      ];

  // One row per step, one column per service; a step only one service has shows a dash in the other.
  const labels = Array.from(new Set(services.flatMap((sv) => sv.steps.map((st) => st.label))));
  const shownVenues: Venue[] = venue ? [venue] : Object.values(venues);
  return (
    <section className="wrap pz-sec" id="jummah" aria-labelledby="jummah-title">
      <header className="pz-side" data-reveal>
        <h2 className="pz-title" id="jummah-title">
          Friday <span className="red">Jumu’ah.</span>
        </h2>
        <p className="pz-meta">
          {isToday ? <span className="jm-today">Today</span> : "This Friday"} · {formatFriday(date)}
        </p>
        <p className="pz-intro">
          Two Jumu’ahs on campus every Friday in term, so you can make it between lectures. Brothers and sisters welcome.
        </p>
        {!schedule && (
          <p className="pz-note">In the university holidays, check the WhatsApp chats before you come.</p>
        )}
        <a className="pz-side-link" href={WHATSAPP_REQUEST_URL}>
          Join the WhatsApp group chats <span aria-hidden="true">→</span>
        </a>
      </header>

      <div className="pz-body">
        {noCampus ? (
          <div className="pz-notice" data-reveal>
            <strong>No on-campus Jumu’ah this week</strong>
            <span>Jumu’ah returns when term starts. Pray at your local masjid in the meantime.</span>
          </div>
        ) : (
          <table className="pz-jt" data-reveal>
            <caption className="sr-only">Jumu’ah times</caption>
            <thead>
              <tr>
                <td />
                {services.map((sv) => (
                  <th scope="col" key={sv.name}>
                    {sv.name} Jumu’ah
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {labels.map((label) => (
                <tr key={label} className={label === "Salah" ? "is-salah" : undefined}>
                  <th scope="row">{label}</th>
                  {services.map((sv) => {
                    const t = sv.steps.find((st) => st.label === label)?.time;
                    return (
                      <td key={sv.name} className={t && !isTime(t) ? "is-text" : undefined}>
                        {t ?? "–"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {!noCampus && (
          <div className="pz-venues">
            <h3 className="pz-sub" data-reveal>
              {venue ? "Where this week" : "Usually held at"}
            </h3>
            <ul>
              {shownVenues.map((v, i) => (
                <li className="pz-venue" key={v.name} data-reveal style={{ "--d": i } as CSSProperties}>
                  <span className="pz-venue-photo">
                    <img src={v.photo} alt="" loading="lazy" />
                  </span>
                  <span className="pz-venue-body">
                    <strong>{v.name}</strong>
                    <span>{v.detail}</span>
                    <small>{v.sisters}</small>
                    {v.credit && (
                      <a className="pz-credit" href={v.credit.href} target="_blank" rel="noopener noreferrer">
                        {v.credit.text}
                      </a>
                    )}
                  </span>
                  <span className="pz-venue-links">
                    <a href={v.maps} target="_blank" rel="noreferrer">
                      <MapPin aria-hidden="true" /> Map <ArrowUpRight aria-hidden="true" className="pz-arrow" />
                    </a>
                    {v.video && (
                      <DirectionsVideo
                        src={v.video.src}
                        poster={v.video.poster}
                        title={`Walking to ${v.name}`}
                        className="pz-venue-video"
                      />
                    )}
                  </span>
                </li>
              ))}
            </ul>
            {!venue && (
              <p className="pz-note" data-reveal>
                We confirm the venue on the WhatsApp group chats each week.
              </p>
            )}
          </div>
        )}

        {(venue || schedule?.announcement) && (
          <div className="pz-note" data-reveal>
            {schedule?.announcement && (
              <p className="jm-announce">
                <Info aria-hidden="true" />
                {schedule.announcement}
              </p>
            )}
            {venue && <p>Khutbah and salah times are approximate. Try to arrive ten minutes early.</p>}
          </div>
        )}
      </div>
    </section>
  );
}

// Home page: Jumu'ah as one strip inside the prayer times section.
export function JummahStrip({ schedule }: { schedule: JummahSchedule | null }) {
  const today = londonToday();
  const date = schedule?.fridayDate ?? nextFriday(today);
  const isToday = date === today;
  const noCampus = schedule?.venue === "no-campus";
  const venue: Venue | null = schedule && !noCampus ? (venues[schedule.venue as keyof typeof venues] ?? null) : null;
  const times = schedule
    ? [
        { name: "1st Jumu’ah", khutbah: schedule.firstKhutbah, salah: schedule.firstSalah },
        { name: "2nd Jumu’ah", khutbah: schedule.secondKhutbah, salah: schedule.secondSalah },
      ]
    : [
        { name: "1st Jumu’ah", khutbah: usualTimes.first.khutbah, salah: usualTimes.first.salah },
        { name: "2nd Jumu’ah", khutbah: usualTimes.second.khutbah, salah: usualTimes.second.salah },
      ];
  const places: Venue[] = venue ? [venue] : Object.values(venues);
  return (
    <div className="js" id="jummah" data-reveal>
      <div className="js-head">
        <p className="js-kicker">{isToday ? "Jumu’ah today" : "Friday Jumu’ah"}</p>
        <strong className="js-date">{formatFriday(date)}</strong>
        {!schedule && !noCampus && <span className="js-note">Usual times. In the holidays, check the group chats first.</span>}
      </div>
      {noCampus ? (
        <p className="js-off">No on-campus Jumu’ah this week. Pray at your local masjid.</p>
      ) : (
        <>
          <ul className="js-times">
            {times.map((t) => (
              <li key={t.name}>
                <small>{t.name}</small>
                <strong>{t.salah}</strong>
                <span>Khutbah {t.khutbah}</span>
              </li>
            ))}
          </ul>
          <ul className="js-places">
            {places.map((v) => (
              <li key={v.name}>
                <a href={v.maps} target="_blank" rel="noreferrer">
                  <MapPin aria-hidden="true" />
                  <span>{v.name}</span>
                  <ArrowUpRight aria-hidden="true" className="js-arrow" />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      {schedule?.announcement && (
        <p className="js-announce">
          <Info aria-hidden="true" />
          {schedule.announcement}
        </p>
      )}
    </div>
  );
}

export const jummahStripStyles = String.raw`
.js{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1fr) minmax(0,1.1fr);gap:var(--s-6);align-items:center;margin-top:var(--s-5);padding:var(--s-6);border:1px solid var(--hx-line);border-radius:16px;background:var(--hx-raised)}
.js-kicker{margin:0 0 var(--s-2);color:var(--hx-gold);font-size:14px;font-weight:600}
.js-date{display:block;color:var(--hx-ink);font:500 clamp(24px,2.4vw,30px)/1.15 var(--hx-display)}
.js-note{display:block;margin-top:var(--s-2);color:var(--hx-soft);font-size:14px;line-height:1.5}
.js-times{display:flex;gap:var(--s-6);margin:0;padding:0 var(--s-6);list-style:none;border-inline:1px solid var(--hx-line)}
.js-times li{display:grid;gap:2px}
.js-times small{color:var(--hx-soft);font-size:13px;font-weight:600}
.js-times strong{color:var(--hx-ink);font:500 clamp(30px,3vw,40px)/1.1 var(--hx-display);font-variant-numeric:tabular-nums}
.js-times span{color:var(--hx-muted);font-size:14px}
.js-places{display:grid;gap:var(--s-2);margin:0;padding:0;list-style:none}
.js-places a{display:flex;align-items:center;gap:var(--s-3);padding:12px 14px;border:1px solid var(--hx-line);border-radius:12px;color:var(--hx-ink);font-size:15px;font-weight:600;transition:border-color .2s ease,transform .3s var(--ease-out)}
.js-places a>svg:first-child{width:17px;height:17px;flex:none;color:var(--hx-red-text)}
.js-places span{flex:1}
.js-arrow{width:16px;height:16px;color:var(--hx-soft);transition:translate .3s var(--ease-out),color .2s ease}
.js-places a:active{transform:scale(.98)}
@media(hover:hover) and (pointer:fine){.js-places a:hover{border-color:#4a4545}.js-places a:hover .js-arrow{translate:2px -2px;color:var(--hx-ink)}}
.js-off{margin:0;grid-column:span 2;color:var(--hx-muted);font-size:16px}
.js-announce{grid-column:1/-1;display:flex;gap:var(--s-2);margin:0;color:var(--hx-muted);font-size:14px}
.js-announce svg{width:16px;height:16px;flex:none;color:var(--hx-gold)}
@media(max-width:960px){
  .js{grid-template-columns:1fr;gap:var(--s-5);padding:var(--s-5)}
  .js-times{padding:var(--s-5) 0;border-inline:0;border-block:1px solid var(--hx-line)}
  .js-off{grid-column:auto}
}
`;
