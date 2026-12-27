// Shared layout for inner pages (Prayer, Perks, About, Get involved, Contact).
// Loaded after homeWorldStyles inside a .hx root. One hero, one section frame:
// heading + intro in a sticky left column (.pz-side), content on the right (.pz-body).
export const pageStyles = String.raw`
.hx .red{color:var(--hx-red-text)}

/* ---------- Page hero ---------- */
.pg-hero{padding:var(--s-8) 0 calc(var(--section-y) + 8px)}
.pg-hero-inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:var(--s-7) 56px;align-items:center}
.pg-title{margin:0;font:600 clamp(56px,7.4vw,96px)/1.02 var(--hx-display);letter-spacing:-.025em;color:var(--hx-ink)}
.pg-line{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}
.pg-line>span{display:inline-block}
.pg-lede{max-width:42ch;margin:var(--s-5) 0 0;color:var(--hx-muted);font-size:18px;line-height:1.6}
.pg-arch{position:relative;margin:0;padding:0 0 0 18px}
.pg-arch-outline{position:absolute;left:4px;top:-14px;width:calc(100% - 18px);height:100%;overflow:visible;pointer-events:none}
.pg-arch-outline path{fill:none;stroke:var(--hx-gold);stroke-width:1.2;opacity:.55;stroke-dasharray:1;stroke-dashoffset:0}
.pg-arch-frame{position:relative;display:block;aspect-ratio:1102/640;clip-path:url(#pg-arch-clip);overflow:hidden;background:var(--hx-raised)}
.pg-arch-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 50%}
.pg-arch-shade{position:absolute;inset:0;background:linear-gradient(0deg,#141414e0 0%,#14141433 38%,transparent 62%)}
.pg-arch-curtain{position:absolute;inset:0;background:var(--hx-ground);transform:translateY(-101%)}
.pg-arch-caption{position:absolute;right:24px;bottom:20px;color:#f2ede8d9;font-size:13px;font-weight:500}
.pg-badge{position:absolute;left:0;bottom:-24px;display:flex;align-items:center;gap:var(--s-4);padding:12px 20px 12px 16px;background:var(--hx-raised);border:1px solid var(--hx-line);box-shadow:0 18px 40px -18px #000c;color:var(--hx-ink);font-size:15px;font-weight:500}
.pg-badge small{display:block;color:var(--hx-gold);font-size:13px;font-weight:500}
.pg-badge b{font:500 22px/1 var(--hx-display);color:var(--hx-ink)}

/* ---------- Section frame ---------- */
.pz-sec{position:relative;display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:var(--s-6) var(--s-8);padding:var(--section-y) 0;scroll-margin-top:calc(var(--pz-hdr,82px) + 40px)}
.pz-sec:before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:var(--hx-line);transform-origin:left}
.pz-nav+.pz-sec:before{display:none}
.pz-side{position:sticky;top:calc(var(--pz-hdr,82px) + var(--pz-bar,0px) + var(--s-6));align-self:start}
.pz-title{margin:0;font:600 clamp(40px,4.2vw,56px)/1.04 var(--hx-display);letter-spacing:-.02em;color:var(--hx-ink)}
.pz-title .red{display:block}
.pz-meta{margin:var(--s-4) 0 0;color:var(--hx-soft);font-size:15px;font-weight:500;line-height:1.6}
.pz-intro{max-width:34ch;margin:var(--s-4) 0 0;color:var(--hx-muted);font-size:16px;line-height:1.6}
.pz-side-link{display:inline-flex;gap:var(--s-2);margin-top:var(--s-5);padding-bottom:2px;border-bottom:1px solid var(--hx-line);color:var(--hx-ink);font-size:15px;font-weight:500;transition:border-color .2s ease}
.pz-side-link span{transition:translate .25s var(--ease-out)}
@media(hover:hover) and (pointer:fine){.pz-side-link:hover{border-color:var(--hx-red-text)}.pz-side-link:hover span{translate:3px 0}}
.pz-sub{margin:var(--s-7) 0 var(--s-3);color:var(--hx-soft);font:500 15px/1.4 var(--hx-body)}
.pz-body>.pz-sub:first-child{margin-top:0}
.pz-arrow{width:14px!important;height:14px!important;color:var(--hx-soft)}
.pz-note{margin-top:var(--s-4);color:var(--hx-soft);font-size:14px;line-height:1.6}
.pz-note p{margin:0}

/* Rows: a ruled list where each row is a name plus actions */
.pz-list{margin:0;padding:0;list-style:none;border-top:1px solid var(--hx-line);align-self:start}
.pz-list-row{position:relative;isolation:isolate;display:flex;align-items:center;justify-content:space-between;gap:var(--s-3) var(--s-5);flex-wrap:wrap;padding:var(--s-5) 0}
.pz-list-row:after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:var(--hx-line);transform-origin:left}
.pz-list-row strong{font:500 clamp(22px,2.2vw,28px)/1.1 var(--hx-display);color:var(--hx-ink)}
.pz-list-row p{flex-basis:100%;margin:0;color:var(--hx-muted);font-size:15px;line-height:1.6}
.pz-list-links{display:flex;gap:var(--s-5);flex-wrap:wrap}
.pz-list-links>*{appearance:none;border:0;background:none;display:inline-flex;align-items:center;gap:var(--s-2);min-height:36px;padding:0;color:var(--hx-ink);font:500 14px/1 var(--hx-body);white-space:nowrap;cursor:pointer;transition:color .2s ease}
.pz-list-links svg{width:16px;height:16px;stroke-width:1.6;color:var(--hx-soft)}
@media(hover:hover) and (pointer:fine){.pz-list-links>*:hover{color:var(--hx-red-text)}}
/* A whole row that is one link */
a.pz-list-row{color:inherit;transition:transform .16s var(--ease-out)}
a.pz-list-row:before{content:"";position:absolute;z-index:-1;inset:0 calc(var(--s-4) * -1);background:linear-gradient(90deg,#c4413f14,#1c1b1b 45%);transform:scaleX(0);transform-origin:left;transition:transform .45s var(--ease-out)}
a.pz-list-row strong{transition:transform .35s var(--ease-out)}
a.pz-list-row:active{transform:scale(.995)}
a.pz-list-row .pz-arrow{width:18px!important;height:18px!important;transition:translate .25s var(--ease-out),color .2s ease}
@media(hover:hover) and (pointer:fine){a.pz-list-row:hover:before{transform:scaleX(1)}a.pz-list-row:hover strong{transform:translateX(var(--s-3))}a.pz-list-row:hover .pz-arrow{translate:3px -3px;color:var(--hx-red-text)}}
.pz-list-row small{color:var(--hx-soft);font-size:15px;font-weight:500}

/* Boxed panel (one per section at most) */
.pz-panel{position:relative;isolation:isolate;overflow:hidden;padding:var(--s-7) var(--s-6);border:1px solid var(--hx-line);background:var(--hx-raised)}
.pz-panel:before{content:"";position:absolute;z-index:-1;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' fill='none' stroke-width='1'%3E%3Cg stroke='%23d4b27a' stroke-opacity='.32'%3E%3Ccircle cx='0' cy='0' r='24'/%3E%3Ccircle cx='48' cy='0' r='24'/%3E%3Ccircle cx='0' cy='48' r='24'/%3E%3Ccircle cx='48' cy='48' r='24'/%3E%3Ccircle cx='24' cy='24' r='24'/%3E%3C/g%3E%3Ccircle cx='24' cy='24' r='2' fill='%23c4413f' fill-opacity='.5' stroke='none'/%3E%3C/svg%3E") 0 0/48px 48px repeat;-webkit-mask-image:radial-gradient(120% 120% at 100% 0,#000,transparent 70%);mask-image:radial-gradient(120% 120% at 100% 0,#000,transparent 70%);transition:background-position 1.6s var(--ease-out),opacity .4s ease;opacity:.8}
@media(hover:hover) and (pointer:fine){.pz-panel:hover:before{background-position:-24px 24px;opacity:1}}
.pz-panel>strong{display:block;font:500 26px/1.2 var(--hx-display);color:var(--hx-ink)}
.pz-panel>p{margin:var(--s-3) 0 0;color:var(--hx-muted);line-height:1.6}
.pz-panel .hx-btn{margin-top:var(--s-5)}

/* Closing line */
.pz-fix{display:flex;align-items:center;justify-content:space-between;gap:var(--s-4) var(--s-6);flex-wrap:wrap;margin-bottom:var(--s-8);padding:var(--s-6);border:1px solid var(--hx-line);background:var(--hx-raised)}
.pz-fix p{margin:0;color:var(--hx-muted);font-size:16px;line-height:1.6}
.pz-fix strong{color:var(--hx-ink);font-weight:600}

/* Buttons used on inner pages */
.hx-btn-red{background:var(--hx-red-btn);color:#fff}
.hx-btn-red:hover,.hx-btn-red:focus-visible{background:#c94546}
.hx-btn-line{border:1px solid var(--hx-line);color:var(--hx-ink)}
.hx-btn-line:hover,.hx-btn-line:focus-visible{border-color:#5a5656;background:#ffffff08}


/* ---------- Motion ----------
   Hero (first view): title lines rise, the arch outline draws, a curtain lifts off the photo, the badge lands.
   Sections (on scroll): divider draws left to right, heading wipes up, intro follows, rows stagger in and their rules draw. */
@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
  .pg-line>span{animation:hx-line-up 1s var(--ease-out) calc(.1s + var(--d,0) * 90ms) backwards}
  .pg-lede{animation:hx-rise .9s var(--ease-out) .35s backwards}
  .pg-arch-outline path{animation:pg-draw 1.6s var(--ease-io) .2s backwards}
  .pg-arch-curtain{animation:pg-curtain 1.1s var(--ease-io) .25s backwards}
  .pg-arch-frame img{animation:pg-settle 1.8s var(--ease-out) .25s backwards}
  .pg-arch-caption{animation:hx-fade .6s ease .9s backwards}
  .pg-badge{animation:hx-rise .8s var(--ease-out) .85s backwards}

  .motion-ready .pz-sec:before{transform:scaleX(0);transition:transform 1.2s var(--ease-io)}
  .motion-ready .pz-sec:has(.is-in):before{transform:scaleX(1)}

  .hx .pz-side[data-reveal].is-in{animation:none}
  .hx .pz-side[data-reveal]:not(.is-in){opacity:1}
  .motion-ready .pz-side:not(.is-in)>*{opacity:0}
  .pz-side.is-in .pz-title{animation:pz-wipe .9s var(--ease-out) backwards}
  .pz-side.is-in .pz-title .red{animation:pz-wipe .9s var(--ease-out) 90ms backwards}
  .pz-side.is-in>:not(.pz-title){animation:hx-rise .8s var(--ease-out) backwards}
  .pz-side.is-in>:nth-child(2){animation-delay:.18s}
  .pz-side.is-in>:nth-child(3){animation-delay:.26s}
  .pz-side.is-in>:nth-child(n+4){animation-delay:.34s}

  .motion-ready :is([data-reveal]:not(.is-in)>.pz-list-row,.pz-list-row[data-reveal]:not(.is-in)):after{transform:scaleX(0)}
  :is(.is-in>.pz-list-row,.pz-list-row.is-in):after{animation:pz-rule 1s var(--ease-io) calc(.1s + var(--d,0) * 90ms) backwards}

  @supports (animation-timeline:view()){
    .pg-arch-frame img{animation:pg-settle 1.8s var(--ease-out) .25s backwards,pg-drift linear both;animation-timeline:auto,view();animation-range:normal,exit 0% exit 100%}
  }
}
@keyframes pg-draw{from{stroke-dashoffset:1}}
@keyframes pg-curtain{from{transform:translateY(0)}}
@keyframes pg-settle{from{transform:scale(1.14)}}
@keyframes pg-drift{to{transform:translateY(8%) scale(1.08)}}
@keyframes pz-wipe{from{clip-path:inset(0 0 100% 0);transform:translateY(.4em)}to{clip-path:inset(0 0 -20% 0)}}
@keyframes pz-rule{from{transform:scaleX(0)}}
@media(prefers-reduced-motion:reduce){
  .pg-arch-curtain{display:none}
  .pz-side>*{opacity:1!important}
}

@media(max-width:960px){
  .pg-hero-inner{grid-template-columns:1fr}
  .pg-arch{max-width:640px}
  .pz-sec{grid-template-columns:1fr;gap:var(--s-6)}
  .pz-side{position:static}
}
@media(max-width:760px){
  .pg-hero{padding:var(--s-6) 0 var(--section-y)}
  .pg-title{font-size:clamp(48px,13.5vw,72px)}
  .pg-lede{font-size:16px}
  .pg-arch{padding-left:10px}
  .pg-arch-outline{left:0;top:-10px;width:calc(100% - 10px)}
  .pg-arch-caption{display:none}
  .pz-title{font-size:clamp(38px,11vw,48px)}
  .pz-list-row{flex-direction:column;align-items:flex-start}
  a.pz-list-row{flex-direction:row;align-items:center}
  .pz-fix{padding:var(--s-5)}
  .pz-fix .hx-btn{width:100%;justify-content:space-between}
}
`;
