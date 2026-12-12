"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { RAMADAN_APPEAL_URL } from "@/lib/links";

type RamadanDates = { start: Date; end: Date };

// First and last day of the next (or current) Ramadan from the Umm al-Qura calendar.
// Expected dates only: the actual start depends on the moon sighting.
function findRamadan(from: Date): RamadanDates | null {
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

// Deterministic star field so server and client markup match.
const stars = Array.from({ length: 46 }, (_, i) => ({
  x: (i * 37.7) % 100,
  y: (i * 61.3) % 92,
  s: 1 + ((i * 7) % 3),
  d: ((i * 13) % 50) / 10,
}));
const embers = Array.from({ length: 16 }, (_, i) => ({ x: 6 + ((i * 53) % 88), d: ((i * 17) % 90) / 10, t: 7 + ((i * 5) % 6) }));

export function RamadanAppeal() {
  const [now, setNow] = useState<Date | null>(null);
  const [dates, setDates] = useState<RamadanDates | null>(null);
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLElement>(null);
  // Title slides in the first time the section scrolls into view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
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

  return (
    <section ref={ref} className={on ? "rm is-on" : "rm"} aria-labelledby="rm-title">
      <style>{ramadanStyles}</style>
      <div className="rm-sky" aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="rm-star"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animationDelay: `${s.d}s` } as CSSProperties}
          />
        ))}
        <span className="rm-shoot" />
        <span className="rm-shoot rm-shoot-2" />
        {embers.map((e, i) => (
          <span
            key={i}
            className="rm-ember"
            style={{ left: `${e.x}%`, animationDelay: `${e.d}s`, animationDuration: `${e.t}s` }}
          />
        ))}
        <span className="rm-haze" />
        <span className="rm-ar" lang="ar">
          رمضان كريم
        </span>
      </div>

      <div className="wrap rm-inner">
        <div className="rm-copy">
          <p className="rm-eyebrow" data-reveal>
            <span className="rm-dot" />
            Ramadan 2027 appeal
          </p>
          <h2 className="display rm-title" id="rm-title">
            <span className="rm-line" style={{ "--d": 0 } as CSSProperties}>
              <span>IFTAR&apos;S</span>
            </span>
            <span className="rm-line" style={{ "--d": 1 } as CSSProperties}>
              <span className="rm-gold">ON US.</span>
            </span>
          </h2>
          <p className="rm-lede" data-reveal>
            This Ramadan, students across campus will be fasting miles from home, between lectures, deadlines and exams. Our
            free iftars make sure none of them breaks their fast alone. Your donation puts the food on the table.
          </p>

          {phase === "during" ? (
            <p className="rm-live" data-reveal>
              <span className="rm-dot" /> Ramadan is here · Day {today} of {nights}
            </p>
          ) : phase === "after" ? null : (
            <div className="rm-count" data-reveal aria-label={`Ramadan is expected to begin on ${startLabel ?? "the new moon"}`}>
              {units.map((u) => (
                <span className="rm-unit" key={u.label}>
                  <b className="display">{phase === "loading" ? "--" : String(u.value).padStart(2, "0")}</b>
                  <small>{u.label}</small>
                </span>
              ))}
              <span className="rm-count-note">until Ramadan{startLabel ? ` · expected ${startLabel}` : ""}</span>
            </div>
          )}

          <div className="rm-actions" data-reveal>
            <a className="rm-donate" href={RAMADAN_APPEAL_URL} target="_blank" rel="noopener noreferrer" data-magnet>
              <span>Donate now</span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <span className="rm-secure">
              <Lock aria-hidden="true" /> Secure giving on muslimgiving.org
            </span>
          </div>
        </div>

        <div className="rm-visual" aria-hidden="true">
          <span className="rm-ring rm-ring-1" />
          <span className="rm-ring rm-ring-2" />
          <span className="rm-ring rm-ring-3" />
          <svg className="rm-moon" viewBox="0 0 200 200">
            <defs>
              <radialGradient id="rm-moon-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#f6dfa8" stopOpacity=".55" />
                <stop offset="60%" stopColor="#c9a96e" stopOpacity=".12" />
                <stop offset="100%" stopColor="#c9a96e" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="rm-moon-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff3d1" />
                <stop offset="55%" stopColor="#e8c983" />
                <stop offset="100%" stopColor="#b08a4a" />
              </linearGradient>
              <mask id="rm-crescent">
                <rect width="200" height="200" fill="#fff" />
                <circle cx="128" cy="82" r="66" fill="#000" />
              </mask>
            </defs>
            <circle cx="100" cy="100" r="100" fill="url(#rm-moon-glow)" className="rm-moon-glow" />
            <circle cx="100" cy="100" r="72" fill="url(#rm-moon-fill)" mask="url(#rm-crescent)" />
          </svg>
          <svg className="rm-star-big" viewBox="0 0 40 40">
            <path d="M20 0 L24 16 L40 20 L24 24 L20 40 L16 24 L0 20 L16 16 Z" />
          </svg>
          <div className="rm-lantern rm-lantern-1">
            <Lantern />
          </div>
          <div className="rm-lantern rm-lantern-2">
            <Lantern />
          </div>
        </div>
      </div>

      <div className="wrap rm-nights" data-reveal>
        <p className="rm-nights-label">
          <span>{nights} nights</span>
          <span className="rm-nights-gold">The last ten · Laylat al-Qadr</span>
        </p>
        <ol className="rm-night-row" style={{ "--n": nights } as CSSProperties}>
          {Array.from({ length: nights }, (_, i) => {
            const lit = phase === "during" ? i < today : phase === "after";
            const lastTen = i >= nights - 10;
            return (
              <li
                key={i}
                className={`rm-night${lit ? " is-lit" : ""}${lastTen ? " is-last" : ""}${phase === "during" && i === today - 1 ? " is-today" : ""}`}
                style={{ "--i": i } as CSSProperties}
                title={`Night ${i + 1}`}
              />
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Lantern() {
  return (
    <svg viewBox="0 0 60 150">
      <line x1="30" y1="0" x2="30" y2="40" className="rm-l-cord" />
      <path d="M22 40 h16 l4 10 h-24 z" className="rm-l-cap" />
      <path d="M18 50 h24 l6 18 v34 l-6 16 h-24 l-6 -16 v-34 z" className="rm-l-body" />
      <path d="M24 56 h12 l3 12 v32 l-3 12 h-12 l-3 -12 v-32 z" className="rm-l-glass" />
      <ellipse cx="30" cy="86" rx="6" ry="10" className="rm-l-flame" />
      <path d="M22 118 h16 l-3 10 h-10 z" className="rm-l-cap" />
      <circle cx="30" cy="134" r="3" className="rm-l-cap" />
    </svg>
  );
}

const ramadanStyles = String.raw`
.rm{position:relative;isolation:isolate;overflow:hidden;padding:120px 0 70px;background:radial-gradient(120% 90% at 75% 0%,#1c1410 0%,#0d0a0a 45%,#0a0909 100%);border-bottom:1px solid var(--border)}
.rm-sky{position:absolute;inset:0;z-index:-1;pointer-events:none}
.rm-star{position:absolute;border-radius:50%;background:#f6e7c4;opacity:.25;animation:rm-twinkle 4s ease-in-out infinite}
@keyframes rm-twinkle{0%,100%{opacity:.15;transform:scale(.8)}50%{opacity:.9;transform:scale(1.2)}}
.rm-shoot{position:absolute;top:12%;left:58%;width:160px;height:1px;background:linear-gradient(90deg,#f6dfa8,transparent);rotate:-24deg;opacity:0;animation:rm-shoot 9s ease-in 2s infinite}
.rm-shoot-2{top:30%;left:20%;width:110px;animation-delay:6.5s;animation-duration:11s}
@keyframes rm-shoot{0%,90%{opacity:0;translate:0 0}92%{opacity:1}100%{opacity:0;translate:-260px 120px}}
.rm-ember{position:absolute;bottom:-10px;width:3px;height:3px;border-radius:50%;background:#e8c983;box-shadow:0 0 8px #e8c983;opacity:0;animation:rm-rise 9s linear infinite}
@keyframes rm-rise{0%{opacity:0;transform:translate(0,0)}10%{opacity:.8}100%{opacity:0;transform:translate(30px,-620px)}}
.rm-haze{position:absolute;width:70vmax;height:70vmax;right:-22vmax;top:-30vmax;background:radial-gradient(closest-side,#c9a96e26,transparent);animation:glow-float 14s ease-in-out infinite alternate}
.rm-ar{position:absolute;left:-2vw;bottom:-3vw;font-size:clamp(110px,17vw,280px);line-height:1;color:transparent;-webkit-text-stroke:1px #c9a96e1f;white-space:nowrap}

.rm-inner{display:grid;grid-template-columns:1.15fr 1fr;gap:40px;align-items:center}
.rm-eyebrow{display:inline-flex;align-items:center;gap:10px;margin:0;padding:8px 14px;border:1px solid #c9a96e66;color:#e8c983;font-size:12px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}
.rm-dot{width:7px;height:7px;border-radius:50%;background:#e8c983;box-shadow:0 0 0 0 #e8c983aa;animation:rm-ping 2s ease-out infinite}
@keyframes rm-ping{to{box-shadow:0 0 0 10px #e8c98300}}
.rm-title{margin:22px 0 0;font-size:clamp(70px,10vw,150px);line-height:.84}
.rm-line{display:block;overflow:hidden;padding-bottom:.05em}
.rm-line>span{display:block;transform:translateY(105%);transition:transform 1.1s var(--ease,cubic-bezier(.16,1,.3,1));transition-delay:calc(var(--d,0) * .12s)}
.rm.is-on .rm-line>span{transform:none}
.rm-gold{background:linear-gradient(100deg,#b08a4a 0%,#f6dfa8 30%,#c9a96e 45%,#fff3d1 55%,#b08a4a 75%,#e8c983 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:rm-sheen 6s linear infinite}
@keyframes rm-sheen{to{background-position:-250% 0}}
.rm-lede{max-width:490px;margin:26px 0 0;color:#cbbfae;font-size:17px;line-height:1.65}

.rm-count{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px;margin-top:34px}
.rm-unit{display:flex;flex-direction:column;align-items:center;min-width:78px;padding:14px 10px 10px;border:1px solid #c9a96e40;background:linear-gradient(180deg,#1a1410,#0e0b0b);position:relative;overflow:hidden}
.rm-unit:before{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#0a0909}
.rm-unit b{font-size:48px;line-height:.9;font-weight:400;color:#f6e7c4;font-variant-numeric:tabular-nums}
.rm-unit small{margin-top:6px;color:#9c8f80;font-size:10px;font-weight:800;letter-spacing:.18em;text-transform:uppercase}
.rm-count-note{flex-basis:100%;color:#9c8f80;font-size:13px}
.rm-live{display:inline-flex;align-items:center;gap:10px;margin:30px 0 0;color:#f6e7c4;font-size:18px;font-weight:800}

.rm-actions{display:flex;flex-wrap:wrap;align-items:center;gap:16px 22px;margin-top:34px}
.rm-donate{position:relative;isolation:isolate;overflow:hidden;display:inline-flex;align-items:center;gap:18px;padding:21px 30px;background:linear-gradient(100deg,#c9a96e,#f0d59b 50%,#c9a96e);background-size:200% 100%;color:#120d08;font:900 14px/1 var(--font-body);letter-spacing:.14em;text-transform:uppercase;box-shadow:0 0 0 0 #e8c98366,0 18px 40px #c9a96e33;transform:translate3d(var(--tx,0px),var(--ty,0px),0);transition:transform .4s cubic-bezier(.16,1,.3,1),background-position .6s ease,box-shadow .4s ease;animation:rm-halo 2.6s ease-out infinite}
.rm-donate:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(105deg,transparent 35%,#ffffffa0 50%,transparent 65%);transform:translateX(-120%);animation:sheen 3.2s ease-in-out 1s infinite}
.rm-donate svg{width:20px;height:20px;transition:transform .4s cubic-bezier(.16,1,.3,1)}
.rm-donate:hover,.rm-donate:focus-visible{background-position:100% 0;box-shadow:0 0 0 1px #fff3d1,0 22px 60px #c9a96e66}
.rm-donate:hover svg{transform:translate(4px,-4px) rotate(8deg)}
@keyframes rm-halo{0%{box-shadow:0 0 0 0 #e8c98366,0 18px 40px #c9a96e33}100%{box-shadow:0 0 0 18px #e8c98300,0 18px 40px #c9a96e33}}
.rm-secure{display:inline-flex;align-items:center;gap:8px;color:#9c8f80;font-size:13px}
.rm-secure svg{width:14px;height:14px}

.rm-visual{position:relative;height:clamp(360px,36vw,500px)}
.rm-moon{position:absolute;left:50%;top:48%;width:clamp(240px,26vw,360px);translate:-50% -50%;filter:drop-shadow(0 0 40px #e8c98355);animation:rm-bob 8s ease-in-out infinite}
.rm-moon-glow{transform-origin:center;transform-box:fill-box;animation:rm-glow 5s ease-in-out infinite}
@keyframes rm-bob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-14px) rotate(3deg)}}
@keyframes rm-glow{0%,100%{opacity:.7;scale:.95}50%{opacity:1;scale:1.06}}
.rm-ring{position:absolute;left:50%;top:48%;border:1px solid #c9a96e2e;border-radius:50%;translate:-50% -50%;animation:rm-spin 40s linear infinite}
.rm-ring-1{width:clamp(300px,32vw,440px);aspect-ratio:1;border-style:dashed}
.rm-ring-2{width:clamp(360px,38vw,520px);aspect-ratio:1;border-color:#b3222d33;animation-duration:60s;animation-direction:reverse}
.rm-ring-3{width:clamp(420px,44vw,600px);aspect-ratio:1;border-color:#c9a96e14}
.rm-ring-1:after,.rm-ring-2:after{content:"";position:absolute;top:-4px;left:50%;width:8px;height:8px;border-radius:50%;background:#e8c983;box-shadow:0 0 12px #e8c983}
.rm-ring-2:after{background:#ef4b3f;box-shadow:0 0 12px #ef4b3f}
@keyframes rm-spin{to{rotate:360deg}}
.rm-star-big{position:absolute;right:16%;top:18%;width:30px;fill:#fff3d1;filter:drop-shadow(0 0 10px #f6dfa8);animation:rm-twinkle 3s ease-in-out infinite}
.rm-lantern{position:absolute;top:-130px;width:60px;transform-origin:50% 0;animation:rm-swing 5s ease-in-out infinite}
.rm-lantern-1{left:12%;height:270px}
.rm-lantern-2{right:6%;width:46px;height:230px;animation-delay:-2.2s;animation-duration:6s}
.rm-lantern svg{position:absolute;bottom:0;width:100%;overflow:visible}
@keyframes rm-swing{0%,100%{rotate:-5deg}50%{rotate:5deg}}
.rm-l-cord{stroke:#c9a96e88;stroke-width:1.2}
.rm-l-cap{fill:#c9a96e}
.rm-l-body{fill:#2a1a10;stroke:#c9a96e;stroke-width:1.5}
.rm-l-glass{fill:#f0b44a33;stroke:#c9a96e88}
.rm-l-flame{fill:#ffcf6b;filter:drop-shadow(0 0 10px #ffb43a);animation:rm-flicker .18s ease-in-out infinite alternate}
@keyframes rm-flicker{from{opacity:.8;transform:scaleY(.92)}to{opacity:1;transform:scaleY(1.05)}}
.rm-l-flame{transform-origin:center;transform-box:fill-box}

.rm-nights{margin-top:56px;padding-top:28px;border-top:1px solid #c9a96e26}
.rm-nights-label{display:flex;justify-content:space-between;gap:16px;margin:0 0 16px;color:#9c8f80;font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase}
.rm-nights-gold{color:#e8c983}
.rm-night-row{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(var(--n,30),1fr);gap:6px}
.rm-night{height:34px;border:1px solid #c9a96e33;background:#14100d;clip-path:polygon(50% 0,100% 22%,100% 100%,0 100%,0 22%);animation:rm-wave 4s ease-in-out infinite;animation-delay:calc(var(--i) * .08s)}
.rm-night.is-last{border-color:#e8c983;background:linear-gradient(180deg,#4a3519,#21180f);box-shadow:inset 0 -2px #e8c98399}
.rm-night.is-last:not(.is-lit){animation-name:rm-wave-gold}
@keyframes rm-wave-gold{0%,100%{opacity:.6}50%{opacity:1;filter:brightness(1.6)}}
.rm-night.is-lit{background:linear-gradient(180deg,#f6dfa8,#c9a96e);animation:none;box-shadow:0 0 14px #e8c98355}
.rm-night.is-today{background:#ef4b3f}
@keyframes rm-wave{0%,100%{opacity:.45}50%{opacity:1;background:#3a2a17}}

@media(max-width:900px){
  .rm-inner{grid-template-columns:1fr}
  .rm-visual{order:-1;height:300px;margin-bottom:-30px}
  .rm-moon{width:220px}
  .rm-ring-1{width:280px}.rm-ring-2{width:330px}.rm-ring-3{width:380px}
  .rm-lantern{top:-150px}
}
@media(max-width:760px){
  .rm{padding:70px 0 54px}
  .rm-title{font-size:clamp(64px,19vw,100px)}
  .rm-lede{font-size:16px}
  .rm-unit{min-width:0;flex:1}
  .rm-unit b{font-size:38px}
  .rm-donate{width:100%;justify-content:space-between}
  .rm-night-row{grid-template-columns:repeat(15,1fr)}
  .rm-night{height:26px}
  .rm-nights-label{flex-direction:column;gap:6px}
}
@media(prefers-reduced-motion:reduce){
  .rm *,.rm *:before,.rm *:after{animation:none!important}
  .rm-line>span{transform:none;transition:none}
}
`;
