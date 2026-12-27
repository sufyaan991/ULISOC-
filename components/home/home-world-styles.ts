// Home page world: "drawn by compass". Rendered inline on the home page only, so the unscoped
// chrome rules below (header, footer, launch bar) only restyle the home page.
// The Prayer page keeps using home-styles.ts.
export const homeWorldStyles = String.raw`
.hx{
  --hx-ground:#141414;--hx-raised:#1c1b1b;--hx-sunk:#0f0f0f;--hx-line:#2e2c2c;--hx-line-soft:#232222;
  --hx-red:#c4413f;--hx-red-text:#e46f62;--hx-red-btn:#b8393a;--hx-red-field:#8e2b2d;
  --hx-gold:#d4b27a;--hx-ink:#f2ede8;--hx-muted:#bcb6b1;--hx-soft:#9c9692;--hx-cream:#f2ede8;
  --hx-display:"Reem Kufi","Manrope",system-ui,sans-serif;--hx-body:var(--font-body);
  --ease-out:cubic-bezier(0.23,1,0.32,1);--ease-io:cubic-bezier(0.77,0,0.175,1);
  --s-1:4px;--s-2:8px;--s-3:12px;--s-4:16px;--s-5:24px;--s-6:32px;--s-7:48px;--s-8:64px;
  --section-y:96px;--head-gap:var(--s-7);--col-gap:var(--s-7);--stack-gap:var(--s-6);--ctl:44px;
  overflow-x:clip;background:var(--hx-ground);color:var(--hx-ink)
}
body:has(.hx),.shell:has(.hx){background:#141414}
.shell:has(.hx) .main{padding-bottom:0}
.hx ::selection{background:#c4413f66;color:#fff}
.hx .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.hx-sec{position:relative;padding:var(--section-y) 0}
.hx-red{color:var(--hx-red-text)}

/* ---------- Type ---------- */
.hx-title,.hx .section-title{margin:0;font:600 clamp(46px,6.2vw,84px)/1.04 var(--hx-display);letter-spacing:-.02em;text-transform:none;color:var(--hx-ink);text-wrap:balance}
.hx .display{font-family:var(--hx-display);font-weight:600;text-transform:none;letter-spacing:-.02em}
.hx .red{color:var(--hx-red-text)}
.hx-line{display:block;overflow:hidden;padding-bottom:.1em;margin-bottom:-.1em}
.hx-line>span{display:inline-block}

/* ---------- Buttons ---------- */
.hx-btn{display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:50px;padding:0 22px;font:600 15px/1 var(--hx-body);cursor:pointer;transition:background-color .2s ease,color .2s ease,border-color .2s ease,transform .16s var(--ease-out)}
.hx-btn svg{width:18px;height:18px;stroke-width:1.75;transition:translate .25s var(--ease-out)}
.hx-btn:active{transform:scale(.97)}
.hx-btn-cream{background:#f6ece0;color:#5e1c1e}
.hx-btn-cream:hover,.hx-btn-cream:focus-visible{background:#fff}
.hx-btn-line{border:1px solid #efe4d666;color:var(--hx-ink)}
.hx-btn-line:hover,.hx-btn-line:focus-visible{border-color:var(--hx-ink);background:#ffffff0f}
@media(hover:hover) and (pointer:fine){.hx-btn:hover svg{translate:3px 0}}

/* ---------- Hero ---------- */
.hx-hero{position:relative;display:flex;flex-direction:column;justify-content:center;min-height:min(calc(100svh - 120px),880px);padding-top:var(--s-8)}
.hx-hero-inner{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(300px,.8fr);gap:var(--col-gap);align-items:center;padding-bottom:var(--s-8)}
.hx-hero-title{margin:0 0 var(--s-5);font:600 clamp(54px,7.4vw,96px)/1.02 var(--hx-display);letter-spacing:-.025em;color:var(--hx-ink)}
.hx-hero-lede{max-width:500px;margin:0;font-size:19px;line-height:1.6;color:var(--hx-muted)}

/* Arch portal: the mihrab, night sky and two lanterns. */
.hx-hero-visual{position:relative;width:100%;max-width:420px;aspect-ratio:4/5;justify-self:end}
.arch-portal{position:absolute;inset:0;-webkit-mask-image:linear-gradient(#000 82%,transparent);mask-image:linear-gradient(#000 82%,transparent)}
.arch-portal svg{width:100%;height:100%;overflow:visible}
.arch-sky{fill:#17121a}
.arch-moon{fill:#d6b777}
.arch-line{fill:none;stroke-linecap:round}
.arch-outer{stroke:var(--hx-red);stroke-width:2}
.arch-mid{stroke:var(--hx-gold);stroke-width:1.2;opacity:.7}
.arch-inner{stroke:var(--hx-ink);stroke-width:1;opacity:.3}
.arch-floor{stroke:var(--hx-gold);stroke-width:1;opacity:.3}
.arch-star{fill:var(--hx-ink);opacity:.7}
.lantern{fill:none;stroke:var(--hx-gold);stroke-width:1.2}
.lantern path:first-of-type{fill:#c9a96e1a}
.lantern-glow{stroke:none}
.lantern-flame{fill:#e0a25a;stroke:none}
.arch-emblem{position:absolute;left:50%;top:70%;width:26%;translate:-50% -50%}

/* Primary action: one red bar, label plus the two chats. */
.hx-join{display:inline-flex;align-items:stretch;margin-top:var(--s-6);background:var(--hx-raised);border:1px solid #3d3a3a;color:var(--hx-ink);box-shadow:0 18px 40px -18px #000c}
.hx-join-label{display:flex;align-items:center;padding:0 20px;font-size:14px;font-weight:500;color:var(--hx-soft);border-right:1px solid #3d3a3a}
.hx-join-opt{position:relative;display:flex;align-items:center;min-height:56px;padding:0 26px;font-weight:600;font-size:16px;transition:background-color .2s ease,transform .16s var(--ease-out)}
.hx-join-opt{background:var(--hx-red-btn);color:#fff}
.hx-join-opt+.hx-join-opt{border-left:1px solid #ffffff2e}
.hx-join-opt:hover,.hx-join-opt:focus-visible{background:#c94546}
.hx-join-opt:active{transform:scale(.97)}
.hx-join-note{margin:var(--s-3) 0 0;font-size:14px;color:var(--hx-soft)}
.hx-hero-links{display:flex;gap:var(--s-5);margin-top:var(--s-5)}
.hx-hero-links a{display:inline-flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:var(--hx-ink);text-decoration:underline;text-decoration-color:#efe4d644;text-underline-offset:5px;transition:text-decoration-color .2s ease}
.hx-hero-links a:hover{text-decoration-color:var(--hx-red-text)}
.hx-hero-links svg{width:16px;height:16px;stroke-width:1.75}

/* Live strip along the foot of the hero. Gold marks the one live, active value. */
.hx-live{position:relative;z-index:1;display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--hx-line)}
.hx-live-item{display:flex;flex-direction:column;gap:6px;padding:var(--s-5) var(--s-5) var(--s-5) 0;transition:background-color .2s ease}
.hx-live-item+.hx-live-item{padding-left:var(--s-5);border-left:1px solid var(--hx-line)}
.hx-live-item>span{font-size:13px;font-weight:500;color:var(--hx-soft)}
.hx-live-item strong{font:500 clamp(22px,2.2vw,30px)/1.1 var(--hx-display);color:var(--hx-ink);font-variant-numeric:tabular-nums;min-height:1.1em}
.hx-live-item.is-next strong{color:var(--hx-gold)}
@media(hover:hover) and (pointer:fine){.hx-live-item:hover strong{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:6px}}

/* Ticker: changed characters turn over in depth. */
.tk{display:inline-block}
.tk-row{display:inline-flex}
.tk-c{position:relative;display:inline-block;white-space:pre}
.tk-in{display:inline-block;animation:tk-in .55s var(--ease-out) both}
.tk-out{position:absolute;left:0;top:0;animation:tk-out .45s var(--ease-out) forwards}
@keyframes tk-in{from{opacity:0;transform:translateY(60%) scale(.9);filter:blur(3px)}}
@keyframes tk-out{to{opacity:0;transform:translateY(-60%) scale(.9);filter:blur(3px)}}

/* ---------- Prayer (compact dashboard, restyled) ---------- */
.hx .prayer-section{padding:var(--section-y) 0}
.hx .prayer-head{display:flex;justify-content:space-between;align-items:flex-end;gap:var(--s-5) var(--col-gap);flex-wrap:wrap;margin-bottom:var(--head-gap)}
.hx .prayer-head>div:first-child{display:flex;flex-direction:column-reverse}
.hx .date-lockup{display:flex;flex-wrap:wrap;gap:var(--s-2) var(--s-4);margin-top:var(--s-4)}
.hx .date-lockup .eyebrow{margin:0;color:var(--hx-soft);font-size:15px;font-weight:500}
.hx .date-lockup .islamic-date{color:var(--hx-muted)}
.hx .prayer-pref{display:flex;align-items:center;gap:var(--s-3)}
.hx .prayer-pref-label{color:var(--hx-soft);font-size:14px;font-weight:500}
.hx .choice-list{background:var(--hx-sunk)!important;border:1px solid var(--hx-line)}
.hx .choice{color:var(--hx-muted)}
.hx .choice[data-state="active"],.hx .choice[data-active]{background:var(--hx-red-btn)!important;color:#fff!important}
.hx .prayer-unavailable{margin:0 0 var(--s-4);padding:var(--s-5);border:1px solid var(--hx-line);background:var(--hx-raised);color:var(--hx-ink);font-size:16px;line-height:1.6}
.hx .prayer-links,.hx .feature-actions{display:flex;gap:var(--s-3);flex-wrap:wrap}
.hx .prayer-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:var(--col-gap);align-items:stretch}
.hx .prayer-feature{position:relative;display:flex;flex-direction:column;min-height:440px;padding:var(--s-6);overflow:hidden;background:var(--hx-raised);border:1px solid var(--hx-line);isolation:isolate}
/* A quiet compass figure behind the next prayer, the same construction as the hero. */
.hx .prayer-feature:before{content:"";position:absolute;z-index:-1;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48'%3E%3Cg stroke='%23d4b27a' stroke-opacity='.3' fill='none'%3E%3Ccircle r='24'/%3E%3Ccircle cx='48' r='24'/%3E%3Ccircle cy='48' r='24'/%3E%3Ccircle cx='48' cy='48' r='24'/%3E%3Ccircle cx='24' cy='24' r='24'/%3E%3C/g%3E%3C/svg%3E") 0 0/48px 48px repeat;-webkit-mask-image:radial-gradient(90% 120% at 100% 0,#000,transparent 70%);mask-image:radial-gradient(90% 120% at 100% 0,#000,transparent 70%);transition:background-position 1.6s var(--ease-out)}
.hx .feature-kicker{margin:0;color:var(--hx-soft);font-size:15px;font-weight:500}
.hx .feature-main{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:var(--s-4) var(--s-5);flex-wrap:wrap}
.hx .feature-name h3{margin:0;font:600 clamp(72px,8vw,112px)/.95 var(--hx-display);letter-spacing:-.02em;color:var(--hx-gold)}
.hx .feature-ar{display:block;margin-top:var(--s-3);font:500 30px/1 var(--hx-display);color:var(--hx-muted)}
.hx .feature-time{text-align:right}
.hx .feature-time strong{display:block;font:500 clamp(52px,5.4vw,80px)/.95 var(--hx-display);color:var(--hx-ink);font-variant-numeric:tabular-nums}
.hx .feature-time span{display:inline-block;margin-top:var(--s-3);color:var(--hx-soft);font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}
.hx .feature-bar{margin:var(--s-5) 0;height:2px;background:var(--hx-line)}
.hx .feature-bar span{display:block;height:100%;background:var(--hx-gold);transition:width 1s linear}
.hx :is(.feature-btn,.feature-link){display:inline-flex;align-items:center;gap:14px;min-height:50px;padding:0 22px;font:600 15px/1 var(--hx-body);cursor:pointer;border:1px solid #efe4d666;background:none;color:var(--hx-ink);transition:background-color .2s ease,border-color .2s ease,transform .16s var(--ease-out)}
.hx :is(.feature-btn,.feature-link):hover,.hx :is(.feature-btn,.feature-link):focus-visible{border-color:var(--hx-ink);background:#ffffff0f}
.hx :is(.feature-btn,.feature-link):active{transform:scale(.97)}
.hx .prayer-list{position:relative;list-style:none;margin:0;padding:0;display:grid;grid-template-rows:repeat(6,1fr);border-top:1px solid var(--hx-line);border-bottom:1px solid var(--hx-line)}
.hx .prayer-rail{position:absolute;left:34px;top:0;bottom:0;width:1px;background:var(--hx-line)}
.hx .prayer-rail span{position:absolute;inset:0;background:var(--hx-red);transform-origin:50% 0;transform:scaleY(var(--progress,0));transition:transform 1.6s var(--ease-io)}
.hx .prayer-row{position:relative;display:grid;grid-template-columns:68px 24px minmax(0,1fr) auto auto;align-items:center;gap:0 var(--s-4);min-height:72px;padding-right:var(--s-5);border-bottom:1px solid var(--hx-line-soft);transition:background-color .2s ease}
.hx .prayer-row:last-child{border-bottom:0}
.hx .row-node{justify-self:center;width:9px;height:9px;rotate:45deg;background:var(--hx-ground);border:1px solid #4a4748;position:relative;z-index:1}
.hx .prayer-row.passed .row-node{background:var(--hx-red);border-color:var(--hx-red)}
.hx .prayer-row.active .row-node{width:13px;height:13px;background:var(--hx-gold);border-color:var(--hx-gold);box-shadow:0 0 0 5px #d4b27a26}
.hx .row-icon{width:18px;height:18px;color:var(--hx-soft);stroke-width:1.5}
.hx .row-name{display:flex;flex-direction:column;font-size:16px;font-weight:500;color:var(--hx-ink)}
.hx .row-name small{margin-top:4px;font-size:13px;font-weight:400;color:var(--hx-soft)}
.hx .row-ar{font:500 18px/1 var(--hx-display);color:var(--hx-gold);opacity:.8}
.hx .row-time{font:500 34px/1 var(--hx-display);font-variant-numeric:tabular-nums;color:var(--hx-ink);min-width:2.8em;text-align:right}
.hx .prayer-row.passed :is(.row-time,.row-name,.row-ar){color:var(--hx-soft);opacity:1}
.hx .prayer-row.passed .row-name small{color:var(--hx-soft)}
.hx .prayer-row.passed .row-ar{opacity:1}
.hx .prayer-row.passed .row-icon{opacity:.5}
.hx .prayer-row.sunrise :is(.row-icon,.row-name){color:var(--hx-muted)}
.hx .prayer-row.active{background:#221f1f}
.hx .prayer-row.active :is(.row-icon,.row-time){color:var(--hx-gold)}
.hx .prayer-row.active .row-name small{color:var(--hx-gold)}
@media(hover:hover) and (pointer:fine){.hx .prayer-row:hover{background:#1d1c1c}.hx .prayer-row.active:hover{background:#221f1f}}

/* ---------- Events (laptop + phone) ---------- */
.ev-head p{color:var(--hx-muted);font-size:17px;line-height:1.6;margin:var(--s-5) 0 0;max-width:360px}

/* ---------- New here? ---------- */
.faq-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:var(--col-gap);align-items:start}
.faq-head p{margin:var(--s-5) 0 0;max-width:340px;color:var(--hx-muted);font-size:17px;line-height:1.6}
.faq-head a,.faq-a a{color:var(--hx-ink);text-decoration:underline;text-decoration-color:var(--hx-red-text);text-underline-offset:4px}
.faq-list{border-top:1px solid var(--hx-line)}
.faq-list details{border-bottom:1px solid var(--hx-line);interpolate-size:allow-keywords}
.faq-list details::details-content{height:0;overflow:clip;transition:height .35s var(--ease-out),content-visibility .35s allow-discrete}
.faq-list details[open]::details-content{height:auto}
.faq-list summary{display:grid;grid-template-columns:1fr 24px;align-items:center;gap:var(--s-4);padding:var(--s-5) 0;cursor:pointer;list-style:none}
.faq-list summary::-webkit-details-marker{display:none}
.faq-q{font-size:clamp(17px,1.6vw,20px);font-weight:500;line-height:1.35;color:var(--hx-ink);transition:color .2s ease}
@media(hover:hover) and (pointer:fine){.faq-list summary:hover .faq-q{color:var(--hx-red-text)}}
.faq-plus{position:relative;width:16px;height:16px;justify-self:end;color:var(--hx-soft)}
.faq-plus:before,.faq-plus:after{content:"";position:absolute;left:0;top:50%;width:100%;height:1.5px;background:currentColor;translate:0 -50%}
.faq-plus:after{rotate:90deg;transition:rotate .3s var(--ease-out)}
details[open] .faq-plus:after{rotate:0deg}
.faq-a p{margin:0;padding:0 40px var(--s-5) 0;max-width:640px;color:var(--hx-muted);font-size:16px;line-height:1.7}

/* ---------- Join close ---------- */
@property --hx-r{syntax:"<percentage>";inherits:false;initial-value:0%}
.hx-join-block{position:relative;overflow:hidden;isolation:isolate;background:var(--hx-red-field);color:#f6ece0;padding:calc(var(--section-y) * 1.25) 0}
.hx-tiling{position:absolute;z-index:-1;inset:0;color:#f6ece0;opacity:.13}
.hx-tiling svg{display:block}
.hx-join-title{color:#f6ece0;max-width:14ch;margin-bottom:var(--s-7)}
.hx-join-title .hx-line:last-child>span{color:#f7c6b8}
.hx-join-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--col-gap)}
.hx-join-card{display:flex;flex-direction:column;align-items:flex-start;gap:var(--s-4);padding-top:var(--s-5);border-top:1px solid #f6ece044}
.hx-join-card h3{display:flex;align-items:center;gap:var(--s-3);margin:0;font:500 clamp(28px,2.6vw,36px)/1.1 var(--hx-display)}
.hx-join-card h3 svg{width:24px;height:24px;stroke-width:1.5;color:#f6ece0;flex:none}
.hx-join-card p{margin:0;max-width:420px;color:#f1d9cc;font-size:16px;line-height:1.6}
.hx-join-actions{display:flex;flex-wrap:wrap;gap:var(--s-3);margin-top:var(--s-2)}
.hx-join-block .hx-btn-line{border-color:#f6ece080;color:#f6ece0}
.hx-join-block .hx-btn-line:hover,.hx-join-block .hx-btn-line:focus-visible{border-color:#f6ece0;background:#ffffff14}

/* ---------- Chrome (home only) ---------- */
.shell:has(.hx) .launch-bar{background:#0f0f0f;border-bottom-color:#232222;color:#9c9692}
.shell:has(.hx) .header{background:#141414f5;border-bottom-color:#232222}
.shell:has(.hx) .official-name strong{font-family:"Reem Kufi",sans-serif;font-weight:500;font-size:22px;letter-spacing:.02em}
.shell:has(.hx) .official-name small{color:#9c9692}
.shell:has(.hx) .nav{color:#aaa4a0}
.shell:has(.hx) .nav a:after{content:"";position:absolute;left:0;right:0;bottom:-2px;height:2px;background:#d4b27a;transform:scaleX(0);transform-origin:left;transition:transform .3s cubic-bezier(0.23,1,0.32,1)}
.shell:has(.hx) .nav a[aria-current="page"]:after{transform:scaleX(1);background:#d4b27a}
@media(hover:hover) and (pointer:fine){.shell:has(.hx) .nav a:hover:after{transform:scaleX(1)}}
.shell:has(.hx) .footer{border-top-color:#232222;color:#9c9692;background:#0f0f0f}
.shell:has(.hx) .footer-brand{font-family:"Reem Kufi",sans-serif;font-weight:500;font-size:22px;letter-spacing:.02em;color:#f2ede8}
.shell:has(.hx) .social-links a{border-color:#2e2c2c;color:#aaa4a0}
.shell:has(.hx) .committee-link{color:#aaa4a0;border-bottom-color:#4a4748}

/* ================= Motion ================= */
@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
  /* Generic reveal inside the home world: rise out of a slight blur. */
  .hx [data-reveal].is-in{animation:hx-rise .8s var(--ease-out) calc(var(--d,0) * 90ms) backwards}

  /* Headlines rise out of their own baseline, the second line a beat behind. */
  .hx .hx-title[data-reveal]:not(.is-in){opacity:1}
  .hx .hx-title[data-reveal].is-in{animation:none}
  .hx-title .hx-line>span{translate:0 108%;transition:translate 1s var(--ease-out)}
  .hx-title .hx-line+.hx-line>span{transition-delay:90ms}
  .hx-title.is-in .hx-line>span{translate:0 0}

  /* Hero entrance (plays on load, no script needed). */
  .hx-hero-title .hx-line>span{animation:hx-line-up 1s var(--ease-out) .1s backwards}
  .hx-hero-title .hx-line+.hx-line>span{animation-delay:.19s}
  .hx-hero-lede{animation:hx-rise .8s var(--ease-out) .38s backwards}
  .hx-join{animation:hx-rise .8s var(--ease-out) .5s backwards}
  .hx-join-note,.hx-hero-links{animation:hx-fade .8s var(--ease-out) .62s backwards}
  .hx-live{animation:hx-fade .9s var(--ease-out) .74s backwards}
  .hx-live:before{content:"";position:absolute;left:0;right:0;top:-1px;height:1px;background:var(--hx-gold);transform-origin:left;animation:hx-sweep 1.6s var(--ease-io) .8s both}

  /* Arch: the three arches draw in from the floor, the sky and moon settle, the lanterns light and keep swaying. */
  .arch-line{stroke-dasharray:1;stroke-dashoffset:1;animation:arch-draw 1.8s var(--ease-io) forwards}
  .arch-mid{animation-delay:.18s}
  .arch-inner{animation-delay:.36s}
  .arch-sky,.arch-floor{animation:hx-fade 1.2s ease .5s backwards}
  .arch-moon{transform-box:fill-box;transform-origin:center;animation:arch-moon 1.4s var(--ease-out) .9s backwards}
  .arch-star{animation:hx-fade .8s ease 1.2s backwards,arch-twinkle 4s ease-in-out 2s infinite}
  .lantern{transform-box:view-box;animation:hx-fade 1s ease 1.3s backwards,lantern-sway 6s ease-in-out 2.3s infinite}
  .lantern-left{transform-origin:150px 80px}
  .lantern-right{transform-origin:250px 80px;animation-delay:1.45s,2.9s;animation-duration:1s,7s}
  .lantern-flame{transform-box:fill-box;transform-origin:center;animation:flame 2.4s ease-in-out 2s infinite}
  .lantern-glow{transform-box:fill-box;transform-origin:center;animation:glow 2.4s ease-in-out 2s infinite}
  .arch-emblem{animation:hx-rise 1s var(--ease-out) 1.5s backwards}

  /* Prayer rail fills from the top when the list arrives. */
  .hx .prayer-list:not(.is-in) .prayer-rail span{transform:scaleY(0)}

  /* Close: the pattern spreads out from the centre until it tiles the whole field. */
  .hx .hx-tiling[data-reveal]:not(.is-in){opacity:.13}
  .hx .hx-tiling[data-reveal].is-in{animation:none}
  .hx-tiling{-webkit-mask-image:radial-gradient(circle at 70% 40%,#000 var(--hx-r),#0000 calc(var(--hx-r) + 18%));mask-image:radial-gradient(circle at 70% 40%,#000 var(--hx-r),#0000 calc(var(--hx-r) + 18%));transition:--hx-r 2.6s var(--ease-out)}
  .hx-tiling.is-in{--hx-r:130%}

  /* As the hero scrolls away, the arch sinks back a little. */
  @supports (animation-timeline:view()){
    .arch-portal{animation:arch-leave linear both;animation-timeline:view();animation-range:exit 0% exit 90%}
  }
}
@keyframes hx-rise{from{opacity:0;transform:translateY(14px);filter:blur(4px)}}
@keyframes hx-fade{from{opacity:0}}
@keyframes hx-out{to{opacity:0}}
@keyframes hx-line-up{from{transform:translateY(108%)}}
@keyframes hx-sweep{from{transform:scaleX(0)}to{transform:scaleX(1);opacity:0}}
@keyframes arch-draw{to{stroke-dashoffset:0}}
@keyframes arch-moon{from{opacity:0;transform:translateY(14px) scale(.9)}}
@keyframes arch-twinkle{0%,100%{opacity:.7}50%{opacity:.25}}
@keyframes lantern-sway{0%,100%{rotate:-2.2deg}50%{rotate:2.2deg}}
@keyframes flame{0%,100%{scale:1;opacity:1}40%{scale:.82;opacity:.85}70%{scale:1.08;opacity:1}}
@keyframes glow{0%,100%{scale:1;opacity:.9}50%{scale:1.15;opacity:.6}}
@keyframes arch-leave{to{opacity:.35;transform:translateY(40px) scale(.96)}}

/* Reduced motion: no movement, keep gentle fades where they explain a change. */
@media(prefers-reduced-motion:reduce){
  .hx *,.hx *:before,.hx *:after{animation-duration:.01ms!important;animation-delay:0s!important;transition-duration:.01ms!important;transition-delay:0s!important}
  .hx [data-reveal]{opacity:1!important}
  .tk-in{animation:hx-fade .2s ease both!important}
}

/* ================= Responsive ================= */
@media(max-width:960px){
  .hx{--section-y:72px}
  .hx-hero{min-height:auto;padding-top:var(--s-7)}
  .hx-hero-inner{grid-template-columns:1fr;gap:var(--stack-gap)}
  .hx-hero-visual{order:-1;justify-self:center;max-width:280px}
  .hx .prayer-layout,.ev-grid,.faq-grid{grid-template-columns:1fr;gap:var(--stack-gap)}
  .hx .prayer-feature{min-height:0}
  .hx .feature-main{margin-top:var(--s-7)}
}
@media(max-width:760px){
  .hx{--section-y:56px;--head-gap:var(--s-6)}
  .hx-hero-inner{padding-bottom:var(--s-7)}
  .hx-hero-visual{max-width:220px}
  .hx-hero-title{font-size:clamp(48px,13.5vw,72px)}
  .hx-hero-lede{font-size:16px}
  .hx-join{display:grid;grid-template-columns:1fr 1fr;width:100%}
  .hx-join-label{grid-column:1/-1;min-height:40px;border-right:0;border-bottom:1px solid #3d3a3a}
  .hx-join-opt{justify-content:center}
  .hx-join-opt+.hx-join-opt{border-left:1px solid #ffffff2e}
  .hx-live{grid-template-columns:1fr;width:calc(100% - 24px)}
  .hx-live-item,.hx-live-item+.hx-live-item{flex-direction:row;justify-content:space-between;align-items:baseline;padding:var(--s-4) 0;border-left:0;border-top:1px solid var(--hx-line-soft)}
  .hx-live-item:first-child{border-top:0}
  .hx-live-item strong{font-size:22px}
  .hx .prayer-feature{padding:var(--s-5)}
  .hx .feature-name h3{font-size:clamp(64px,19vw,96px)}
  .hx .feature-ar{font-size:24px}
  .hx .feature-time strong{font-size:clamp(44px,13vw,64px)}
  .hx .feature-actions>*{flex:1 1 100%;justify-content:space-between}
  .hx .prayer-rail{left:24px}
  .hx .prayer-row{grid-template-columns:48px 20px minmax(0,1fr) auto auto;gap:0 var(--s-3);min-height:64px;padding-right:var(--s-4)}
  .hx .row-name{font-size:15px}
  .hx .row-ar{font-size:15px}
  .hx .row-time{font-size:28px}
  .hx-join-grid{grid-template-columns:1fr;gap:var(--stack-gap)}
  .hx-join-actions .hx-btn{flex:1 1 100%;justify-content:space-between}
}
`;
