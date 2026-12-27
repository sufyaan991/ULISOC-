"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { MoonStar } from "lucide-react";
import { nextPrayer } from "@/lib/london-clock";

export type NavKey = "home" | "perks" | "about" | "involved";

const links: { key: NavKey; href: string; label: string }[] = [
  { key: "home", href: "/", label: "Home" },
  { key: "perks", href: "/perks", label: "Perks" },
  { key: "about", href: "/about", label: "About Us" },
  { key: "involved", href: "/get-involved", label: "Get involved" },
];

// Next salah, live: the header's corner chip on every page.
function SalahChip() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const first = window.setTimeout(() => setNow(new Date()), 0);
    const t = window.setInterval(() => setNow(new Date()), 30000);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(t);
    };
  }, []);
  const next = now ? nextPrayer(now) : null;
  return (
    <Link className={now ? "salah is-on" : "salah"} href="/#prayer" aria-label={next ? `Next prayer: ${next.name} at ${next.time}` : "Prayer times"}>
      <MoonStar aria-hidden="true" />
      <span className="salah-name">{next ? next.name : "Salah"}</span>
      <strong>{next ? next.time : "--:--"}</strong>
    </Link>
  );
}

export function SiteNav({ active }: { active: NavKey }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const wrap = useRef<HTMLDivElement>(null);
  const [lastPath, setLastPath] = useState(pathname);
  // Close the menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <>
      <style>{navStyles}</style>
      <nav className="nav" aria-label="Main navigation">
        {links.map((l) => (
          <Link key={l.key} href={l.href} aria-current={active === l.key ? "page" : undefined}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="snav-end" ref={wrap}>
        <SalahChip />
        <button
          type="button"
          className="snav-btn"
          aria-expanded={open}
          aria-controls="snav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <div className={open ? "snav-menu is-open" : "snav-menu"} id="snav-menu">
          <ul>
            {links.map((l, i) => (
              <li key={l.key} style={{ "--i": i } as CSSProperties}>
                <Link href={l.href} aria-current={active === l.key ? "page" : undefined} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
                  {l.label}
                  <span aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

const navStyles = String.raw`
.snav-end{position:relative;display:flex;align-items:center;justify-content:flex-end;gap:10px}
.salah{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px 0 12px;border:1px solid #2e2c2c;border-radius:999px;background:#141313;color:#bcb6b1;font-size:13px;font-weight:500;white-space:nowrap;transition:border-color .2s ease,color .2s ease}
.salah svg{width:15px;height:15px;color:#d4b27a;stroke-width:1.75}
.salah strong{color:#f2ede8;font-weight:600;font-variant-numeric:tabular-nums}
.salah.is-on strong,.salah.is-on .salah-name{animation:salah-in .4s cubic-bezier(.23,1,.32,1)}
@media(hover:hover) and (pointer:fine){.salah:hover{border-color:#d4b27a66;color:#f2ede8}}
@keyframes salah-in{from{opacity:0;transform:translateY(4px)}}
.snav-btn{display:none}
.snav-menu{display:none}
@media(min-width:721px){.snav-end{justify-self:end}}
@media(max-width:720px){
  .header-inner{position:relative}
  .header .nav{display:none}
  .footer{padding-bottom:32px}
  .salah{height:36px;padding:0 12px 0 10px;font-size:12px}
  .snav-btn{appearance:none;display:grid;place-content:center;gap:5px;width:40px;height:36px;padding:0;border:1px solid #2e2c2c;border-radius:10px;background:#141313;cursor:pointer;transition:transform .16s ease}
  .snav-btn:active{transform:scale(.94)}
  .snav-btn span{display:block;width:16px;height:1.5px;border-radius:2px;background:#f2ede8;transition:transform .3s cubic-bezier(.77,0,.175,1)}
  .snav-btn[aria-expanded="true"] span:first-child{transform:translateY(3.25px) rotate(45deg)}
  .snav-btn[aria-expanded="true"] span:last-child{transform:translateY(-3.25px) rotate(-45deg)}
  .snav-menu{display:block;position:absolute;z-index:50;top:calc(100% + 12px);right:0;width:min(280px,calc(100vw - 24px));padding:6px;border:1px solid #2e2c2c;border-radius:16px;background:#1a1919f7;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 24px 48px -16px #000;transform-origin:top right;opacity:0;transform:scale(.96) translateY(-6px);visibility:hidden;transition:opacity .18s ease,transform .2s cubic-bezier(.23,1,.32,1),visibility 0s linear .2s}
  .snav-menu.is-open{opacity:1;transform:none;visibility:visible;transition:opacity .18s ease,transform .22s cubic-bezier(.23,1,.32,1),visibility 0s}
  .snav-menu ul{margin:0;padding:0;list-style:none}
  .snav-menu a{display:flex;align-items:center;justify-content:space-between;padding:14px 14px;border-radius:10px;color:#bcb6b1;font-size:16px;font-weight:500}
  .snav-menu a span{color:#5f5a57;transition:transform .2s cubic-bezier(.23,1,.32,1)}
  .snav-menu a[aria-current="page"]{background:#262323;color:#f2ede8}
  .snav-menu a[aria-current="page"] span{color:#d4b27a}
  .snav-menu a:active{background:#2a2727}
  .snav-menu li{opacity:0;transform:translateY(-4px);transition:opacity .2s ease,transform .25s cubic-bezier(.23,1,.32,1)}
  .snav-menu.is-open li{opacity:1;transform:none;transition-delay:calc(40ms + var(--i) * 35ms)}
}
@media(max-width:720px){.official-name strong{white-space:nowrap}.shell .header .official-name strong,.shell:has(.hx) .header .official-name strong{font-size:19px}}
@media(max-width:440px){.salah-name,.salah svg{display:none}.salah{padding:0 11px}.shell .header .official-name strong,.shell:has(.hx) .header .official-name strong{font-size:17px}.header .official-name small{font-size:9px}.header .official-logo img{width:36px;height:30px}}
@media(prefers-reduced-motion:reduce){
  .snav-menu,.snav-menu.is-open{transform:none}
  .snav-menu li,.snav-menu.is-open li{transform:none;transition:opacity .15s ease}
  .salah.is-on strong,.salah.is-on .salah-name{animation:none}
}
`;
