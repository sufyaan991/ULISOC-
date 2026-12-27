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
