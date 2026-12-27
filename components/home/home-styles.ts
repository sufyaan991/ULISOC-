// Home page styles, rendered inline so they always ship with the page HTML (no separately cached CSS file).
export const homeStyles = String.raw`
/* Home page. Scoped under .home so it wins over the dashboard's inline base styles. */
.home{--ease:cubic-bezier(.16,1,.3,1);--gold:#d4b27a;overflow-x:clip}
.home .section-title{font-size:clamp(58px,8vw,118px);line-height:.84}

/* Home page only (.home-index is not on /prayer, which shares this file).
   One 4px spacing scale. Sections own half the gap each, so two neighbours add up to 2 x --section-y:
   112px desktop, 88px tablet, 64px mobile. */
.home-index{--s-1:4px;--s-2:8px;--s-3:12px;--s-4:16px;--s-5:24px;--s-6:32px;--s-7:48px;--s-8:64px;--section-y:56px;--head-gap:var(--s-7);--col-gap:var(--s-7);--stack-gap:var(--s-6);--btn-h:52px;--ctl:44px}
.home.home-index .btn,.home-index :is(.feature-btn,.feature-link){min-height:48px;padding:0 var(--s-5);gap:var(--s-4);font-size:15px}

/* ---------- Hero ---------- */
.home .hero{position:relative;min-height:min(calc(100svh - 120px),880px);display:flex;align-items:center;padding:var(--s-8) 0 calc(var(--section-y) * 2)}
.hero-inner{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(320px,.85fr);gap:var(--col-gap);align-items:center}
.hero-eyebrow{margin:0 0 var(--s-5);color:#9c9692;font-size:15px;font-weight:500}
/* Sized from the copy column (cqi) as well as the viewport so "YOUR HOME" never wraps on wide laptops. */
.hero-copy{container-type:inline-size;animation:fade-up .45s var(--ease) both}
.hero-title{font-size:clamp(86px,min(13.2vw,27cqi),200px);line-height:.86;margin:0 0 var(--s-5)}
.hero-line{display:block;white-space:nowrap}
.hero-lede{max-width:520px;margin:0 0 var(--s-6);font-size:18px;line-height:1.6;color:#bcb6b1}
.hero-ctas{display:flex;flex-wrap:wrap;gap:var(--s-3)}

/* Buttons */
.home .btn{display:inline-flex;align-items:center;gap:16px;padding:0 24px;min-height:48px;font:500 15px/1 var(--font-body);transition:background-color .15s ease,border-color .15s ease,color .15s ease,transform .12s ease}
.home .btn:active{transform:scale(.98)}
.btn-red{background:#b8393a;color:#fff}
.btn-red:hover,.btn-red:focus-visible{background:#a33233}
.btn-ghost{border:1px solid #f2ede833;color:#f2ede8}
.btn-ghost:hover,.btn-ghost:focus-visible{border-color:#f2ede880}

/* Arch portal */
.hero-visual{position:relative;width:100%;max-width:420px;aspect-ratio:4/5;justify-self:end}
.arch-portal{position:absolute;inset:0;-webkit-mask-image:linear-gradient(#000 82%,transparent);mask-image:linear-gradient(#000 82%,transparent)}
.arch-portal svg{width:100%;height:100%;overflow:visible}
.arch-line{fill:none;stroke-linecap:round}
.arch-outer{stroke:#b8393a;stroke-width:2}
.arch-mid{stroke:#d4b27a;stroke-width:1.2;opacity:.7}
.arch-inner{stroke:#f2ede8;stroke-width:1;opacity:.3}
.arch-floor{stroke:#d4b27a;stroke-width:1;opacity:.3}
.arch-star{fill:#f2ede8;opacity:.7}
.lantern{fill:none;stroke:#d4b27a;stroke-width:1.2}
.lantern path:first-of-type{fill:#d4b27a1a}
.lantern-flame{fill:#e0a25a;stroke:none}
.arch-emblem{position:absolute;left:50%;top:70%;width:26%;translate:-50% -50%}

/* ---------- Marquee ---------- */
.marquee{position:relative;padding:0;overflow:hidden}
.marquee-band{position:relative;margin:0;overflow:hidden;background:#b8393a;padding:12px 0}
.marquee-track{display:flex;width:max-content;animation:marquee 60s linear infinite}
.marquee:hover .marquee-track{animation-play-state:paused}
.marquee-group{display:flex;flex:none}
.marquee-group span{text-transform:uppercase;display:inline-flex;align-items:center;font-family:var(--font-display);font-size:clamp(26px,3vw,40px);line-height:1;white-space:nowrap;color:#fff}
.marquee-group i{font-style:normal;font-size:.5em;margin:0 26px;color:#141414}

/* ---------- Prayer ---------- */
.home .prayer-section{padding:var(--section-y) 0}
.home.prayer-page .prayer-section{padding-top:0}
.home.prayer-page .info-grid{margin-top:90px;padding-top:90px}
.prayer-head{display:flex;justify-content:space-between;align-items:flex-end;gap:var(--s-5) var(--col-gap);flex-wrap:wrap;margin-bottom:var(--head-gap)}
.prayer-head .section-title{margin-top:0}
.prayer-pref{display:flex;align-items:center;gap:var(--s-3)}
.prayer-pref-label{color:#9c9692;font-size:14px;font-weight:500}
.prayer-unavailable{margin:0 0 var(--s-4);padding:var(--s-5);border:1px solid #2e2c2c;box-shadow:inset 3px 0 #b8393a;background:#100d0d;color:#d6d1cc;font-size:16px;line-height:1.6}
.prayer-links{display:flex;gap:var(--s-3);flex-wrap:wrap}
.prayer-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:var(--col-gap);align-items:stretch}

/* Next-prayer feature panel */
.prayer-feature{position:relative;display:flex;flex-direction:column;min-height:464px;padding:var(--s-6);background:#b8393a}
.feature-kicker{margin:0;color:#ffffffd9;font-size:15px;font-weight:500}
.feature-main{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:var(--s-4) var(--s-5);flex-wrap:wrap}
.feature-name h3{margin:0;font-size:clamp(90px,10vw,156px);line-height:.8;color:#fff}
.feature-ar{display:block;margin-top:var(--s-3);font-family:"Geeza Pro","Noto Naskh Arabic","Segoe UI",serif;font-size:30px;line-height:1;color:#d4b27a}
.feature-time{text-align:right}
.feature-time strong{display:block;font-size:clamp(58px,6vw,92px);line-height:.85;color:#fff;font-variant-numeric:tabular-nums}
.feature-time span{display:inline-block;margin-top:var(--s-3);color:#ffffffd9;font-size:14px;font-weight:500;font-variant-numeric:tabular-nums}
.feature-bar{margin:var(--s-5) 0;height:3px;background:#ffffff2e}
.feature-bar span{display:block;height:100%;background:#fff;transition:width 1s linear}
.feature-actions{display:flex;gap:var(--s-3);flex-wrap:wrap}
.feature-btn,.feature-link{display:inline-flex;align-items:center;gap:16px;padding:0 20px;min-height:48px;font:500 15px/1 var(--font-body);cursor:pointer;transition:background-color .15s ease,color .15s ease,border-color .15s ease}
.feature-btn{appearance:none;border:1px solid #f2ede8;background:#f2ede8;color:#141414}
.feature-btn:hover,.feature-btn:focus-visible{background:#fff;border-color:#fff}
.feature-link{border:1px solid #ffffff66;color:#fff}
.feature-link:hover,.feature-link:focus-visible{background:#ffffff1a;border-color:#fff}

/* Vertical prayer list with day rail */
.home .prayer-list{position:relative;list-style:none;margin:0;padding:0;display:grid;grid-template-rows:repeat(6,1fr)}
.prayer-rail{position:absolute;left:34px;top:0;bottom:0;width:1px;background:#2e2c2c}
.prayer-rail span{position:absolute;left:0;top:0;width:100%;height:100%;background:#b8393a;transform-origin:50% 0;transform:scaleY(var(--progress,0));transition:transform 1s linear}
.prayer-row{position:relative;display:grid;grid-template-columns:68px 24px minmax(0,1fr) auto auto;align-items:center;gap:0 var(--s-4);min-height:72px;padding-right:var(--s-5);border-bottom:1px solid #232222;transition:background-color .15s ease}
.prayer-row:last-child{border-bottom:0}
.prayer-row:hover{background:#1d1c1c}
.row-node{justify-self:center;width:9px;height:9px;rotate:45deg;background:#141414;border:1px solid #4a4748;position:relative;z-index:1}
.prayer-row.passed .row-node{background:#b8393a;border-color:#b8393a}
.prayer-row.active .row-node{width:13px;height:13px;background:#fff;border-color:#fff}
.row-icon{width:18px;height:18px;color:#9c9692;stroke-width:1.5}
.row-name{display:flex;flex-direction:column;font-size:16px;font-weight:500;color:#f2ede8}
.row-name small{margin-top:4px;font-size:13px;font-weight:400;color:#9c9692}
.row-ar{font-family:"Geeza Pro","Noto Naskh Arabic","Segoe UI",serif;font-size:18px;color:var(--gold)}
.row-time{font-family:var(--font-display);font-weight:400;font-size:42px;line-height:1;font-variant-numeric:tabular-nums;color:#f2ede8;min-width:2.6em;text-align:right}
.prayer-row.passed :is(.row-time,.row-name,.row-icon,.row-ar){opacity:.38}
.prayer-row.sunrise :is(.row-icon,.row-name){color:var(--gold)}
.prayer-row.active{background:#221f1f;box-shadow:inset 3px 0 #b8393a}
.prayer-row.active .row-name small{color:#e46f62}
.prayer-row.active .row-icon{color:#e46f62}
.prayer-row.active .row-time{color:#fff}
.home .jummah{margin-bottom:0}

/* ---------- Shared section heads ---------- */
.section-head{display:flex;justify-content:space-between;align-items:flex-end;gap:28px 60px;flex-wrap:wrap;margin-bottom:48px}
.section-head .section-title{margin-top:14px}
.section-aside p,.rooms-copy{max-width:380px;margin:0;color:#bcb6b1;font-size:16px;line-height:1.6}
.section-aside a{color:#fff;border-bottom:1px solid #b8393a}
@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
}

/* ---------- Week by week ---------- */
.home .week,.home .faq{padding-top:130px}
.home .prayer-section+.week{padding-top:150px}
.week-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.week-card{position:relative;min-height:0;padding:24px;display:flex;flex-direction:column;border:1px solid var(--border);background:#1c1b1b;transition:border-color .15s ease}
.week-card:hover{border-color:#4a4748}
.week-card-top{display:flex;justify-content:space-between;align-items:flex-start;height:196px}
.week-icon{width:40px;height:40px;display:grid;place-items:center;border:1px solid #2e2c2c;color:#9c9692}
.week-icon svg{width:18px;height:18px;stroke-width:1.5}
.week-num{font-family:var(--font-display);font-size:28px;color:#3a3838}
/* Polaroid photo pinned to a card: tilted at rest, straightens and lifts on hover. */
.week-polaroid{position:relative;z-index:2;width:128px;margin:-6px -6px 0 0;padding:6px 6px 0;background:#f2ede8;box-shadow:0 14px 30px #000a,0 2px 6px #0006;rotate:6deg;transform-origin:50% 0;transition:rotate .7s var(--ease),scale .7s var(--ease),translate .7s var(--ease),box-shadow .5s}
.polaroid-photo{position:relative;display:block;isolation:isolate;overflow:hidden}
.week-polaroid img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:var(--focus,50% 40%)}
/* Grey layer blended over the colour photo; fading its opacity is repainted reliably in every browser (filter changes are not in Safari). */
.polaroid-fade{position:absolute;inset:0;background:#808080;mix-blend-mode:saturation;opacity:.9;transition:opacity .7s ease;pointer-events:none}
.week-polaroid figcaption{padding:8px 4px;text-align:center;color:#2a1f1f;font-size:12px;font-weight:500}
.polaroid-tape{position:absolute;left:50%;top:-10px;width:54px;height:18px;translate:-50% 0;rotate:-4deg;background:#b8393acc;box-shadow:0 2px 4px #0004}

.week-card.has-photo:hover .polaroid-fade,.week-card.has-photo:focus-within .polaroid-fade{opacity:0}
.week-polaroid.landscape{width:184px;rotate:-5deg}
.week-polaroid.landscape img{aspect-ratio:16/10;object-position:var(--focus,62% 50%)}
.week-polaroid.square{width:142px;rotate:4deg}
.week-polaroid.square img{aspect-ratio:1}
@media(hover:none){.polaroid-fade{opacity:0}}
.week-when{margin:0;padding-top:16px;color:var(--gold);font-size:14px;font-weight:500}
.week-card h3{font-size:clamp(42px,4vw,56px);line-height:.9;margin:10px 0 12px}
.week-body{margin:0;color:#9c9692;font-size:15px;line-height:1.6}

/* ---------- Join ---------- */
.home .join-block{padding:var(--section-y) 0}
.join-title{margin:0 0 var(--head-gap);text-align:left;font-size:clamp(52px,7.4vw,108px);line-height:.88}
.join-grid{display:grid;grid-template-columns:1fr 1fr;gap:var(--col-gap)}
.join-copy{max-width:440px;font-size:17px;line-height:1.6;color:inherit;opacity:.88}
/* Open columns: no box, the grid gap does the separating. */
.join-card{display:flex;flex-direction:column;align-items:flex-start;gap:var(--s-4);color:#d6d1cc}
.join-card:hover .join-link,.join-card:focus-visible .join-link{text-decoration:underline;text-underline-offset:4px}
.join-card-head{text-transform:uppercase;display:flex;align-items:center;gap:var(--s-3);font-family:var(--font-display);font-size:clamp(32px,3vw,42px);line-height:1;color:#fff;}
.join-card-head svg{width:22px;height:22px;color:#9c9692;stroke-width:1.5;flex:none}
.join-card .join-copy{font-size:15px}
.join-link{display:inline-flex;align-items:center;gap:var(--s-2);color:#e46f62;font-size:15px;font-weight:500}

/* ---------- FAQ ---------- */
.faq-list{border-top:1px solid var(--border)}
.faq-list details{border-bottom:1px solid var(--border);interpolate-size:allow-keywords}
.faq-list details::details-content{height:0;overflow:clip;transition:height .5s var(--ease),content-visibility .5s allow-discrete}
.faq-list details[open]::details-content{height:auto}
.faq-list summary{display:grid;grid-template-columns:64px 1fr 32px;align-items:center;gap:12px;padding:24px 0;cursor:pointer;list-style:none;transition:color .15s}
.faq-list summary::-webkit-details-marker{display:none}
.faq-list summary:hover{color:#e46f62}
.faq-num{font-family:var(--font-display);font-size:22px;color:#b8393a}
.faq-q{font-size:clamp(18px,2vw,22px);font-weight:500;line-height:1.3}
.faq-plus{position:relative;width:22px;height:22px;justify-self:end;transition:transform .5s var(--ease)}
.faq-plus:before,.faq-plus:after{content:"";position:absolute;left:50%;top:50%;width:100%;height:2px;background:currentColor;translate:-50% -50%}
.faq-plus:after{rotate:90deg;transition:rotate .5s var(--ease)}
details[open] .faq-plus{transform:rotate(180deg);color:#e46f62}
details[open] .faq-plus:after{rotate:0deg}
.faq-a p{margin:0;padding:0 44px 28px 76px;max-width:840px;color:#bcb6b1;font-size:16px;line-height:1.7}

/* ---------- Where to pray ---------- */
.home .info-grid{padding:130px 0 40px;margin-top:130px}
.rooms-intro{align-self:start;position:sticky;top:110px}
.rooms-intro .section-title{margin:14px 0 26px}
.home .room-card{min-height:300px;transition:border-color .15s ease}
.home .room-card:hover{border-color:#4a4748}

/* ---------- Keyframes ---------- */
@keyframes fade-up{from{opacity:0;transform:translateY(8px)}}
@keyframes marquee{to{transform:translateX(-50%)}}

/* ---------- Responsive ---------- */
@media(max-width:1020px){
  .week-grid{grid-template-columns:1fr 1fr}
}
/* Home breakpoints: columns stack at 960px; mobile sizing at 760px (where the shared type sizes already switch). */
@media(max-width:960px){
  .home-index{--section-y:44px}
  .home .hero{min-height:auto;padding:var(--s-7) 0 var(--section-y)}
  .hero-inner{grid-template-columns:1fr;gap:var(--stack-gap)}
  .hero-visual{justify-self:center;max-width:320px}
  .prayer-layout{grid-template-columns:1fr;gap:var(--stack-gap)}
  .prayer-feature{min-height:0}
  .feature-main{margin-top:var(--s-7)}
}
@media(max-width:760px){
  .home .section-title{font-size:clamp(54px,15vw,84px)}
  .hero-title{font-size:clamp(68px,20vw,120px)}
  .hero-lede{font-size:16px}
  .hero-ctas .btn{flex:1 1 100%;justify-content:space-between}
  .home .hero{min-height:auto}
  .home-index{--section-y:32px;--head-gap:var(--s-6)}
  .home .hero{padding-top:var(--s-6)}
  .marquee{padding:24px 0}
  .prayer-feature{padding:var(--s-5)}
  .feature-name h3{font-size:clamp(72px,22vw,104px)}
  .feature-ar{font-size:24px}
  .feature-time strong{font-size:clamp(48px,15vw,68px)}
  .feature-actions>*{flex:1 1 100%;justify-content:space-between}
  .prayer-rail{left:24px}
  .prayer-row{grid-template-columns:48px 20px minmax(0,1fr) auto auto;gap:0 var(--s-3);min-height:64px;padding-right:var(--s-4)}
  .row-icon{width:17px;height:17px}
  .row-name{font-size:15px}
  .row-ar{font-size:15px}
  .row-time{font-size:32px}
  .marquee-band{padding:10px 0}
  .marquee-group i{margin:0 18px}
  .home .week,.home .faq{padding-top:90px}
  .week-grid,.join-grid{grid-template-columns:1fr}
  .join-grid{gap:var(--stack-gap)}
  .week-card{min-height:0}
  .week-card-top{height:auto}
  .week-when{padding-top:26px}
  .week-polaroid{width:112px}
  .week-polaroid.landscape{width:164px}
  .week-polaroid.square{width:126px}
  .faq-list summary{grid-template-columns:40px 1fr 24px;padding:22px 0}
  .faq-a p{padding:0 0 24px 52px}
  .home .info-grid{margin-top:90px;padding-top:90px}
  .rooms-intro{position:static}
  .home .room-card{min-height:230px}
}
@media(max-width:480px){
}
@media(prefers-reduced-motion:reduce){
  .home *,.home *:before,.home *:after{animation:none!important;transition:none!important}
  .home [data-reveal]{opacity:1!important}
}

/* Palette: cream headings, warm body text, nothing under 12px. */
.marquee{display:none!important}
.home .section-title,.home .join-title,.home .hero-title{color:#f2ede8}
.hero-lede{color:#bcb6b1}
.week-body,.section-aside p,.rooms-copy,.faq-a p{color:#bcb6b1}
.week-polaroid figcaption{font-size:12px}
.home .eyebrow{display:none!important}
`;
