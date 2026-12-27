// Prayer page styles. Loaded after homeStyles + homeWorldStyles, inside the .hx world.
// Structure: hero, a sticky "on this page" bar, then every section uses one frame:
// heading and intro in a sticky left column (.pz-side), content on the right (.pz-body).
export const prayerStyles = String.raw`
.hx.prayer-page{--font-display:var(--hx-display);--border:var(--hx-line);--text-red:var(--hx-red-text)}
.hx.prayer-page .red{color:var(--hx-red-text)}

/* ---------- Hero ---------- */
.hx .ph{position:relative;padding:var(--s-8) 0 calc(var(--s-8) + 24px)}
.ph-inner{display:grid;grid-template-columns:1fr 1.05fr;gap:56px;align-items:center}
.hx .ph-title{margin:0;font:600 clamp(56px,7.4vw,96px)/1.02 var(--hx-display);letter-spacing:-.025em;text-transform:none}
.hx .ph-line{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}
.hx .ph-line>span{display:inline-block}
.hx .ph-lede{max-width:430px;margin:var(--s-5) 0 0;color:var(--hx-muted);font-size:18px;line-height:1.6}
.ph-arch{position:relative;margin:0;padding:0 0 0 18px}
.ph-arch-outline{position:absolute;left:4px;top:-14px;width:calc(100% - 18px);height:100%;overflow:visible;pointer-events:none}
.ph-arch-outline path{fill:none;stroke:#d4b27a;stroke-width:1.2;opacity:.6;stroke-dasharray:6 6}
.ph-arch-frame{position:relative;display:block;aspect-ratio:1102/640;clip-path:url(#ph-arch-clip);overflow:hidden;background:var(--hx-raised)}
.ph-arch-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 60%}
.ph-arch-shade{position:absolute;inset:0;background:linear-gradient(0deg,#141414e6 0%,#14141440 34%,transparent 60%)}
.ph-arch-caption{position:absolute;right:24px;bottom:20px;color:#f2ede8d9;font-size:13px;font-weight:500}
.ph-next{position:absolute;left:0;bottom:-24px;display:flex;align-items:center;gap:12px;padding:12px 20px 12px 16px;background:var(--hx-raised);border:1px solid var(--hx-line);box-shadow:0 18px 40px -18px #000c}
.ph-next-text{display:flex;flex-direction:column;gap:4px}
.ph-next-text small{color:var(--hx-gold);font-size:13px;font-weight:500}
.ph-next-text b{color:var(--hx-ink);font-size:16px;font-weight:500}
.ph-next-time{font:500 22px/1 var(--hx-display);color:var(--hx-gold)}

/* ---------- On this page ---------- */
.pz-nav{position:sticky;top:var(--pz-hdr,82px);z-index:30;background:#141414f0;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-block:1px solid var(--hx-line)}
.pz-nav-inner{display:flex;align-items:center;justify-content:space-between;gap:var(--s-5)}
.pz-nav ul{display:flex;gap:var(--s-6);margin:0;padding:0;list-style:none;overflow-x:auto;scrollbar-width:none}
.pz-nav ul::-webkit-scrollbar{display:none}
.pz-nav ul a{position:relative;display:block;padding:var(--s-4) 0;color:var(--hx-soft);font-size:15px;font-weight:500;white-space:nowrap;transition:color .2s ease}
.pz-nav ul a:after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:2px;background:var(--hx-gold);transform:scaleX(0);transform-origin:left;transition:transform .35s var(--ease-out)}
.pz-nav ul a[aria-current]{color:var(--hx-ink)}
.pz-nav ul a[aria-current]:after{transform:scaleX(1)}
.pz-nav-tt{display:inline-flex;align-items:center;gap:var(--s-2);color:var(--hx-muted);font-size:15px;font-weight:500;white-space:nowrap;transition:color .2s ease}
.pz-nav-tt svg{width:16px;height:16px;stroke-width:1.6}
@media(hover:hover) and (pointer:fine){.pz-nav ul a:hover,.pz-nav-tt:hover{color:var(--hx-ink)}}

/* ---------- Section frame (base in pageStyles) ---------- */
.hx.prayer-page{--pz-bar:53px}
.pz-side .prayer-pref{margin-top:var(--s-5)}
.jm-today{display:inline-block;padding:2px 8px;margin-right:2px;background:var(--hx-red-btn);color:#fff}

/* Today */
.pz-more{appearance:none;border:0;background:none;display:inline-flex;gap:var(--s-2);margin-top:var(--s-4);padding:var(--s-2) 0;color:var(--hx-muted);font:500 15px/1 var(--hx-body);cursor:pointer;transition:color .2s ease}
.pz-more:disabled{opacity:.5;cursor:default}
@media(hover:hover) and (pointer:fine){.pz-more:hover{color:var(--hx-ink)}}

/* Jumu'ah times */
.pz-jt{width:100%;border-collapse:collapse;border-top:1px solid var(--hx-line)}
.pz-jt :is(th,td){padding:var(--s-4) 0;border-bottom:1px solid var(--hx-line-soft);text-align:right;vertical-align:baseline}
.pz-jt thead :is(th,td){padding:var(--s-4) 0 var(--s-3);color:var(--hx-soft);font-size:14px;font-weight:500;border-bottom-color:var(--hx-line)}
.pz-jt thead th{width:34%}
.pz-jt tbody th{text-align:left;color:var(--hx-muted);font-size:16px;font-weight:500}
.pz-jt tbody td{font:500 34px/1 var(--hx-display);font-variant-numeric:tabular-nums;color:var(--hx-ink)}
.pz-jt tbody td.is-text{font:500 15px/1.4 var(--hx-body)}
.pz-jt tr.is-salah th{color:var(--hx-ink)}
.pz-jt tr.is-salah td{color:var(--hx-gold)}
.pz-jt tbody tr:last-child :is(th,td){border-bottom:0}
.pz-notice{display:flex;flex-direction:column;gap:var(--s-2);padding:var(--s-6);border:1px solid var(--hx-line);background:var(--hx-raised)}
.pz-notice strong{font:500 24px/1.2 var(--hx-display)}
.pz-notice span{color:var(--hx-muted)}

/* Venues */
.pz-venues ul{margin:0;padding:0;list-style:none;border-top:1px solid var(--hx-line)}
.pz-venue{display:grid;grid-template-columns:136px minmax(0,1fr) auto;gap:var(--s-5);align-items:center;padding:var(--s-4) 0;border-bottom:1px solid var(--hx-line)}
.pz-venue-photo{display:block;aspect-ratio:4/3;overflow:hidden;background:var(--hx-raised)}
.pz-venue-photo img{display:block;width:100%;height:100%;object-fit:cover}
.pz-venue-body{display:flex;flex-direction:column;gap:4px;min-width:0}
.pz-venue-body strong{font:500 22px/1.15 var(--hx-display);color:var(--hx-ink)}
.pz-venue-body span{color:var(--hx-muted);font-size:15px}
.pz-venue-body small{margin-top:var(--s-1);color:var(--hx-soft);font-size:14px;line-height:1.5}
.pz-credit{color:var(--hx-soft);font-size:12px}
.pz-credit:hover{color:var(--hx-ink);text-decoration:underline}
.pz-venue-links{display:flex;flex-direction:column;align-items:flex-end;gap:var(--s-2)}
.pz-venue-links>*{appearance:none;border:0;background:none;display:inline-flex;align-items:center;gap:var(--s-2);min-height:36px;padding:0;color:var(--hx-ink);font:500 14px/1 var(--hx-body);white-space:nowrap;cursor:pointer;transition:color .2s ease}
 .pz-venue-links svg{width:16px;height:16px;stroke-width:1.6;color:var(--hx-soft)}
.pz-venue-video svg{width:13px!important;height:13px!important;fill:currentColor}
@media(hover:hover) and (pointer:fine){.pz-venue-links>*:hover{color:var(--hx-red-text)}}
.pz-note p+p{margin-top:var(--s-2)}
.pz-note .jm-announce{display:flex;gap:var(--s-3);color:var(--hx-ink);font-size:16px;font-weight:500}
.pz-note .jm-announce svg{flex:none;width:18px;height:18px;margin-top:3px;color:var(--hx-gold)}

/* Rooms */
.hx .room-card{background:var(--hx-raised)}
.hx .room-card strong{font-family:var(--hx-display);font-weight:600;letter-spacing:-.01em;text-transform:none}
.home .room-chips{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 14px}
.room-chip{padding:5px 9px;border:1px solid #ffffff40;background:#141414b3;color:#d6d1cc;font-size:12px;font-weight:500;backdrop-filter:blur(4px)}
.room-chip.is-yes{border-color:#d4b27a99;color:#d4b27a}
.room-chip.is-no{border-color:#e46f6280;color:#f0a093}

/* ---------- Walkthrough video ---------- */
.dv-backdrop{position:fixed;z-index:100000;inset:0;display:grid;place-items:center;padding:24px;background:#000d;backdrop-filter:blur(8px);animation:window-fade-in .28s ease-out both}
.dv-sheet{position:relative;display:flex;flex-direction:column;gap:12px;animation:window-rise-in .38s cubic-bezier(.22,1,.36,1) both}
.dv-title{margin:0;padding-right:56px;color:#f2ede8;font-size:13px;font-weight:500}
.dv-sheet video{display:block;height:min(78dvh,760px);aspect-ratio:9/16;max-width:calc(100vw - 48px);object-fit:contain;background:#000;border:1px solid var(--hx-line,#2e2c2c);box-shadow:0 30px 90px #000}
.dv-close{position:absolute;right:0;top:-8px;width:42px;height:42px;display:grid;place-items:center;border:1px solid #ffffff47;border-radius:50%;background:#0f0f0f;color:#fff;cursor:pointer}
.dv-close svg{width:20px;height:20px}
.dv-close:hover{background:#b8393a}
@keyframes window-fade-in{from{opacity:0}to{opacity:1}}
@keyframes window-rise-in{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}

/* Room detail and monthly timetable render outside the page (portals), so they get the faces directly. */
.room-detail,.monthly-sheet{--font-display:"Reem Kufi","Manrope",system-ui,sans-serif}
:is(.room-detail,.monthly-sheet) :is(.display,h2){text-transform:none;font-weight:600;letter-spacing:-.02em}

@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
  .hx .ph-line>span{animation:hx-line-up 1s var(--ease-out) calc(.1s + var(--d,0) * 90ms) backwards}
  .hx .ph-arch{animation:hx-rise 1s var(--ease-out) .3s backwards}
  .hx .ph-next{animation:hx-rise .8s var(--ease-out) .7s backwards}
}
@media(max-width:960px){
  .ph-inner{grid-template-columns:1fr;gap:56px}
  .ph-arch{max-width:640px}
}
@media(max-width:760px){
  .hx .ph{padding:var(--s-6) 0 calc(var(--s-8) + 16px)}
  .hx .ph-title{font-size:clamp(48px,13.5vw,72px)}
  .hx .ph-lede{font-size:16px}
  .ph-arch{padding-left:10px}
  .ph-arch-outline{left:0;top:-10px;width:calc(100% - 10px)}
  .ph-arch-caption{display:none}
  .pz-nav-tt{display:none}
  .pz-nav ul{gap:var(--s-5)}
  .pz-jt tbody td{font-size:28px}
  .pz-venue{grid-template-columns:96px minmax(0,1fr);gap:var(--s-4);align-items:start}
  .pz-venue-links{grid-column:1/-1;flex-direction:row;gap:var(--s-5)}
}
`;
