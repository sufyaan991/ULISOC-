import type { CSSProperties } from "react";
import { ArrowUpRight, Info, MapPin, Users } from "lucide-react";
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

  return (
    <section className="wrap jm" id="jummah" aria-labelledby="jummah-title">
      <div className="jm-head" data-reveal>
        <div>
          <p className="eyebrow">
            {isToday ? <span className="jm-today">Today</span> : "This Friday"} · {formatFriday(date)}
          </p>
          <h2 className="display section-title" id="jummah-title">
            FRIDAY
            <br />
            <span className="red">JUMU’AH</span>
          </h2>
        </div>
        <p className="jm-head-copy">
          Two Jumu’ahs on campus every Friday in term, so you can make it between lectures. Brothers and sisters welcome.
        </p>
      </div>

      <div className="jm-banner" data-reveal>
        <img src="/images/events/jummah.jpg" alt="Students praying Jumu’ah on campus" />
        <span className="jm-banner-ar" lang="ar" aria-hidden="true">
          الجمعة
        </span>
        <div className="jm-banner-copy">
          {venue ? (
            <>
              <span className="jm-pill">
                <MapPin aria-hidden="true" /> This week
              </span>
              <strong>{venue.name}</strong>
              <span>{venue.detail}</span>
            </>
          ) : noCampus ? (
            <>
              <span className="jm-pill">University holidays</span>
              <strong>No on-campus Jumu’ah this week</strong>
              <span>Jumu’ah returns when term starts. Pray at your local masjid in the meantime.</span>
            </>
          ) : (
            <>
              <span className="jm-pill">Every Friday in term</span>
              <strong>Two Jumu’ahs on campus</strong>
              <span>
                Usually in the Charles Wilson Sports Hall or Percy Gee Studio 0.13. We confirm the venue on the WhatsApp group chats
                each week.{" "}
                <a className="jm-join" href={WHATSAPP_REQUEST_URL}>
                  Join now <span aria-hidden="true">→</span>
                </a>
              </span>
            </>
          )}
        </div>
        {venue && (
          <span className="jm-banner-actions">
            {venue.video && (
              <DirectionsVideo
                src={venue.video.src}
                poster={venue.video.poster}
                title={`Walking to ${venue.name}`}
                className="jm-directions jm-directions-ghost"
              />
            )}
            <a className="jm-directions" href={venue.maps} target="_blank" rel="noreferrer">
              Map <ArrowUpRight aria-hidden="true" />
            </a>
          </span>
        )}
      </div>

      {!noCampus && (
        <div className="jm-services">
          {services.map((service, i) => (
            <article className="jm-service" key={service.name} data-reveal data-spot style={{ "--d": i } as CSSProperties}>
              <header className="jm-service-head">
                <span className="jm-num display">{service.name}</span>
                <span className="jm-service-label">Jumu’ah</span>
                <span className="jm-salah">
                  <small>Salah</small>
                  <strong className="display">{service.salah}</strong>
                </span>
              </header>
              <ol className="jm-steps">
                {service.steps.map((step) => (
                  <li key={step.label} className={step.label === "Salah" ? "is-salah" : undefined}>
                    <span className="jm-step-node" aria-hidden="true" />
                    <span className="jm-step-label">{step.label}</span>
                    <b className={isTime(step.time) ? "jm-step-time" : "jm-step-text"}>{step.time}</b>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      )}
      {!venue && !noCampus && (
        <div className="jm-usual">
          <p className="jm-usual-title" data-reveal>
            Usually held at
          </p>
          <div className="jm-usual-grid">
            {Object.values(venues).map((v, i) => (
              <article className="jm-usual-card" key={v.name} data-reveal style={{ "--d": i } as CSSProperties}>
                <a className="jm-usual-photo" href={v.maps} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                  <img src={v.photo} alt="" loading="lazy" />
                </a>
                <div className="jm-usual-body">
                  <strong>{v.name}</strong>
                  <span>{v.detail}</span>
                  <small>{v.sisters}</small>
                  <span className="jm-usual-actions">
                    <a className="jm-usual-link" href={v.maps} target="_blank" rel="noreferrer">
                      Map <ArrowUpRight aria-hidden="true" />
                    </a>
                    {v.video && (
                      <DirectionsVideo
                        src={v.video.src}
                        poster={v.video.poster}
                        title={`Walking to ${v.name}`}
                        className="jm-usual-link jm-video-btn"
                      />
                    )}
                  </span>
                </div>
                {v.credit && (
                  <a className="jm-credit" href={v.credit.href} target="_blank" rel="noopener noreferrer">
                    {v.credit.text}
                  </a>
                )}
              </article>
            ))}
          </div>
          <a className="feature-link jm-insta" href={WHATSAPP_REQUEST_URL} data-reveal>
            Join the WhatsApp group chats <span aria-hidden="true">→</span>
          </a>
        </div>
      )}

      {(venue || schedule?.announcement) && (
        <div className="jm-notes" data-reveal>
          {schedule?.announcement && (
            <p className="jm-announce">
              <Info aria-hidden="true" />
              {schedule.announcement}
            </p>
          )}
          {venue && (
            <p>
              <Users aria-hidden="true" />
              {venue.sisters}
            </p>
          )}
          {venue && <p className="jm-small">Khutbah and salah times are approximate. Try to arrive ten minutes early.</p>}
        </div>
      )}
    </section>
  );
}
