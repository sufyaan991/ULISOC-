"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { Ticker } from "@/components/home/ticker";
import { ArrowUpRight, Lock } from "lucide-react";
import { RAMADAN_APPEAL_URL } from "@/lib/links";

export type RamadanDates = { start: Date; end: Date };

// First and last day of the next (or current) Ramadan from the Umm al-Qura calendar.
// Expected dates only: the actual start depends on the moon sighting.
export function findRamadan(from: Date): RamadanDates | null {
  const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  const month = (d: Date) => fmt.formatToParts(d).find((p) => p.type === "month")?.value;
  const d = new Date(Date.UTC(from.getUTCFullYear(), from.getUTCMonth(), from.getUTCDate(), 12));
  // If we're mid-Ramadan, walk back to its first day.
  while (month(d) === "9") d.setUTCDate(d.getUTCDate() - 1);
  let start: Date | null = null;
  for (let i = 0; i < 420; i++) {
    const m = month(d);
    if (!start && m === "9") start = new Date(d);
    if (start && m === "10") return { start: utcMidnight(start), end: utcMidnight(d) };
    d.setUTCDate(d.getUTCDate() + 1);
  }
  return null;
}
const utcMidnight = (d: Date) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));

export function RamadanAppeal() {
  const [now, setNow] = useState<Date | null>(null);
  const [dates, setDates] = useState<RamadanDates | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(() => {
      tick();
      setDates(findRamadan(new Date()));
    }, 0);
    const t = window.setInterval(tick, 1000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(t);
    };
  }, []);

  const nights = dates ? Math.round((dates.end.getTime() - dates.start.getTime()) / 86400000) : 30;
  const phase = !now || !dates ? "loading" : now < dates.start ? "before" : now < dates.end ? "during" : "after";
  const left = dates && now ? Math.max(0, dates.start.getTime() - now.getTime()) : 0;
  const units = [
    { label: "Days", value: Math.floor(left / 86400000) },
    { label: "Hours", value: Math.floor(left / 3600000) % 24 },
    { label: "Mins", value: Math.floor(left / 60000) % 60 },
    { label: "Secs", value: Math.floor(left / 1000) % 60 },
  ];
  const today = dates && now ? Math.floor((now.getTime() - dates.start.getTime()) / 86400000) + 1 : 0;
  const startLabel = dates?.start.toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
  const hijriYear = dates
    ? new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { year: "numeric", timeZone: "UTC" })
        .formatToParts(dates.start)
        .find((p) => p.type === "year")?.value
    : undefined;

  return (
    <section className="hx-sec rm" id="ramadan" aria-labelledby="rm-title">
      <style>{ramadanStyles}</style>
      <div className="wrap rm-inner">
        <div className="rm-copy">
          <h2 className="hx-title rm-title" id="rm-title" data-reveal>
            <span className="hx-line"><span>Iftar&apos;s</span></span>
            <span className="hx-line"><span className="hx-red">on us.</span></span>
          </h2>
          <p className="rm-lede" data-reveal>
            Our Ramadan 2027 appeal. We serve free iftar on campus for students fasting away from home. Your donation
            pays for the food.
          </p>

          {phase === "during" ? (
            <p className="rm-live" data-reveal>
              Ramadan is here · Day {today} of {nights}
            </p>
          ) : phase === "after" ? null : (
            <div className="rm-count" data-reveal>
              <p className="sr-only">Ramadan is expected to begin on {startLabel ?? "the new moon"}.</p>
              <div className="rm-units" aria-hidden="true">
                {units.map((u) => (
                  <span className="rm-unit" key={u.label}>
                    <b>{phase === "loading" ? "--" : <Ticker value={String(u.value).padStart(2, "0")} />}</b>
                    <small>{u.label}</small>
                  </span>
                ))}
              </div>
              <span className="rm-count-note">until Ramadan{startLabel ? ` · expected ${startLabel}` : ""}</span>
            </div>
          )}

          <div className="rm-actions" data-reveal>
            <a className="hx-btn hx-btn-cream" href={RAMADAN_APPEAL_URL} target="_blank" rel="noopener noreferrer">
              <span>Donate now</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <span className="rm-secure">
              <Lock aria-hidden="true" /> Secure giving on muslimgiving.org
            </span>
          </div>
        </div>

        <NightRosette nights={nights} phase={phase} today={today} hijriYear={hijriYear} />
      </div>
    </section>
  );
}

// The month as a compass ring: one star node per night, the last ten ringed in gold.
// Nights that have passed are gilded; tonight is red.
function NightRosette({ nights, phase, today, hijriYear }: { nights: number; phase: string; today: number; hijriYear?: string }) {
  const C = 200;
  const R = 160;
  return (
    <figure className="rm-rosette" data-reveal>
      <svg viewBox="0 0 400 400" fill="none" aria-hidden="true">
        <circle className="rm-ring" cx={C} cy={C} r={R} pathLength={1} />
        <circle className="rm-ring rm-ring-in" cx={C} cy={C} r={R - 46} pathLength={1} />
        {Array.from({ length: nights }, (_, i) => {
          const a = ((i / nights) * 360 - 90) * (Math.PI / 180);
          const x = C + R * Math.cos(a);
          const y = C + R * Math.sin(a);
          const lit = phase === "during" ? i < today - 1 : phase === "after";
          const isToday = phase === "during" && i === today - 1;
          const last = i >= nights - 10;
          const cls = `rm-night${lit ? " is-lit" : ""}${last ? " is-last" : ""}${isToday ? " is-today" : ""}`;
          const s = last ? 7 : 5;
          return (
            <g className={cls} key={i} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`}>
              <g className="rm-n" style={{ "--i": i } as CSSProperties}>
                <rect x={-s} y={-s} width={s * 2} height={s * 2} />
                <rect x={-s} y={-s} width={s * 2} height={s * 2} transform="rotate(45)" />
              </g>
            </g>
          );
        })}
        <path className="rm-arc" d={arc(C, R + 22, nights - 10, nights, nights)} pathLength={1} />
        <text className="rm-ar" x={C} y={C - 2} textAnchor="middle" lang="ar">
          رمضان
        </text>
        {hijriYear && (
          <text className="rm-year" x={C} y={C + 34} textAnchor="middle">
            {hijriYear} AH
          </text>
        )}
      </svg>
      <figcaption>
        <span>{nights} nights</span>
        <span className="rm-last">The last ten · Laylat al-Qadr</span>
      </figcaption>
    </figure>
  );
}

function arc(c: number, r: number, from: number, to: number, total: number) {
  const ang = (i: number) => ((i - 0.5) / total) * 2 * Math.PI - Math.PI / 2;
  const [a0, a1] = [ang(from), ang(to)];
  const p = (a: number) => `${(c + r * Math.cos(a)).toFixed(1)} ${(c + r * Math.sin(a)).toFixed(1)}`;
  return `M${p(a0)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`;
}

const ramadanStyles = String.raw`
.rm{position:relative;background:var(--hx-raised);border-bottom:1px solid var(--hx-line)}
.rm-inner{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:var(--col-gap);align-items:center}
.rm-gold{color:var(--hx-gold)}
.rm-lede{max-width:520px;margin:var(--s-5) 0 0;color:var(--hx-muted);font-size:17px;line-height:1.65}
.rm-count{margin-top:var(--s-6)}
.rm-units{display:flex;gap:var(--s-6)}
.rm-unit{display:flex;flex-direction:column;align-items:flex-start;min-width:64px}
.rm-unit b{font:500 52px/1 var(--hx-display);color:var(--hx-ink);font-variant-numeric:tabular-nums}
.rm-unit small{margin-top:var(--s-2);color:var(--hx-soft);font-size:13px;font-weight:500}
.rm-count-note{display:block;margin-top:var(--s-3);color:var(--hx-soft);font-size:14px}
.rm-live{margin:var(--s-6) 0 0;color:var(--hx-ink);font-size:18px;font-weight:500}
.rm-actions{display:flex;flex-wrap:wrap;align-items:center;gap:var(--s-4) var(--s-5);margin-top:var(--s-6)}
.rm-secure{display:inline-flex;align-items:center;gap:var(--s-2);color:var(--hx-soft);font-size:14px}
.rm-secure svg{width:16px;height:16px;stroke-width:1.5}

.rm-rosette{margin:0;justify-self:center;width:min(440px,100%)}
.rm-rosette svg{display:block;width:100%;height:auto;overflow:visible}
.rm-ring{stroke:var(--hx-red);stroke-opacity:.35;stroke-width:1}
.rm-ring-in{stroke-opacity:.18}
.rm-arc{stroke:var(--hx-red-text);stroke-width:1.5;stroke-linecap:round}
.rm-night rect{fill:var(--hx-raised);stroke:#4a4748;stroke-width:1}
.rm-night.is-last rect{stroke:var(--hx-red-text)}
.rm-night.is-lit rect{fill:var(--hx-gold);stroke:var(--hx-gold)}
.rm-night.is-today rect{fill:var(--hx-red);stroke:var(--hx-red)}
.rm-ar{font:500 54px/1 var(--hx-display);fill:var(--hx-ink)}
.rm-last{color:var(--hx-red-text)}
.rm-year{font:500 18px/1 var(--hx-body);fill:var(--hx-muted);letter-spacing:.04em}
.rm-rosette figcaption{display:flex;justify-content:space-between;gap:var(--s-4);margin-top:var(--s-4);color:var(--hx-soft);font-size:14px;font-weight:500}

/* The month lights up around the ring: rings draw, then the nights arrive in a wave that quickens. */
@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
  .hx .rm-rosette[data-reveal]:not(.is-in){opacity:1}
  .hx .rm-rosette[data-reveal].is-in{animation:none}
  .rm-ring,.rm-arc{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.4s var(--ease-io)}
  .rm-arc{transition-delay:1.1s;transition-duration:.8s}
  .rm-rosette.is-in :is(.rm-ring,.rm-arc){stroke-dashoffset:0}
  .rm-n{transform-box:fill-box;transform-origin:center;opacity:0;scale:.4;rotate:-45deg;transition:opacity .4s var(--ease-out),scale .6s var(--ease-out),rotate .8s var(--ease-out);transition-delay:calc(200ms + sqrt(var(--i)) * 110ms)}
  .rm-rosette.is-in .rm-n{opacity:1;scale:1;rotate:0deg}
  .rm-ar,.rm-year{opacity:0;filter:blur(6px);transition:opacity .8s var(--ease-out) .5s,filter .8s var(--ease-out) .5s}
  .rm-rosette.is-in :is(.rm-ar,.rm-year){opacity:1;filter:none}
}

@media(max-width:960px){
  .rm-inner{grid-template-columns:1fr;gap:var(--stack-gap)}
  .rm-rosette{width:min(340px,100%)}
}
@media(max-width:760px){
  .rm-lede{font-size:16px}
  .rm-units{gap:var(--s-4);justify-content:space-between}
  .rm-unit{min-width:0}
  .rm-unit b{font-size:40px}
  .rm-actions .hx-btn{width:100%;justify-content:space-between}
  .rm-rosette figcaption{flex-direction:column;gap:var(--s-1)}
}
`;
