// Home page styles, rendered inline so they always ship with the page HTML (no separately cached CSS file).
export const homeStyles = String.raw`
/* Home page. Scoped under .home so it wins over the dashboard's inline base styles. */
.home{--ease:cubic-bezier(.16,1,.3,1);--gold:#c9a96e;overflow-x:clip}
.home .section-title{font-size:clamp(58px,8vw,118px);line-height:.84}

/* ---------- Hero ---------- */
.home .hero{position:relative;isolation:isolate;min-height:min(calc(100svh - 82px),960px);display:flex;align-items:center;padding:64px 0 130px;overflow:hidden;border-bottom:1px solid var(--border)}
.hero-bg{position:absolute;inset:0;z-index:-1;pointer-events:none}
.hero-grid{position:absolute;inset:0;background-image:linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px);background-size:72px 72px;-webkit-mask-image:radial-gradient(ellipse 70% 65% at 65% 40%,#000 15%,transparent 75%);mask-image:radial-gradient(ellipse 70% 65% at 65% 40%,#000 15%,transparent 75%);animation:grid-pan 24s linear infinite}
.hero-callig{position:absolute;left:0;right:0;bottom:-40px;height:336px;background:url(/images/brand/hero-banner.png) repeat-x 0 0/1032px 336px;opacity:.075;translate:0 var(--py,0px);-webkit-mask-image:linear-gradient(to top,#000 20%,transparent);mask-image:linear-gradient(to top,#000 20%,transparent);animation:callig-drift 70s linear infinite}
.hero-glow{position:absolute;width:62vmax;height:62vmax;right:-18vmax;top:-24vmax;background:radial-gradient(closest-side,#b3222d5c,transparent);animation:glow-float 13s ease-in-out infinite alternate}
.hero-glow:after{content:"";position:absolute;width:70%;height:70%;left:-70%;top:85%;background:radial-gradient(closest-side,#c9a96e1f,transparent);animation:glow-float 17s ease-in-out infinite alternate-reverse}
.hero-spot{position:absolute;inset:0;background:radial-gradient(520px circle at var(--mx,70%) var(--my,35%),#b3222d26,transparent 55%);transition:background .2s}
.hero-arabic{position:absolute;right:-2vw;bottom:2vh;font-size:clamp(120px,21vw,340px);line-height:1;color:transparent;-webkit-text-stroke:1px #f3efec12;white-space:nowrap;direction:rtl;translate:0 var(--py,0px);font-family:"Geeza Pro","Noto Naskh Arabic","Segoe UI",serif}
.hero-inner{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(320px,.85fr);gap:48px;align-items:center}
.hero-eyebrow{display:flex;align-items:center;gap:12px;margin:0;animation:fade-up .9s var(--ease) .05s backwards}
.pulse-dot{position:relative;display:inline-block;width:8px;height:8px;border-radius:50%;background:#ef4b3f;flex:none}
.pulse-dot:after{content:"";position:absolute;inset:0;border-radius:50%;background:inherit;animation:pulse-ring 1.8s var(--ease) infinite}
.hero-title{font-size:clamp(86px,13.2vw,214px);line-height:.84;margin:22px 0 28px;letter-spacing:.005em}
.split-line{display:block;overflow:hidden;padding:.04em 0 .02em;margin-bottom:-.04em}
.split-line .char{display:inline-block;animation:char-in 1s var(--ease) calc(var(--i) * 42ms + 120ms) backwards}
.hero-lede{max-width:520px;margin:0 0 38px;font-size:18px;line-height:1.65;color:#b9b0ac;animation:fade-up 1s var(--ease) .75s backwards}
.hero-ctas{display:flex;flex-wrap:wrap;gap:12px;animation:fade-up 1s var(--ease) .9s backwards}

/* Buttons */
.home .btn{position:relative;isolation:isolate;overflow:hidden;display:inline-flex;align-items:center;gap:22px;padding:19px 26px;font:800 13px/1 var(--font-body);letter-spacing:.12em;text-transform:uppercase;transform:translate3d(var(--tx,0px),var(--ty,0px),0);transition:transform .4s var(--ease),color .35s ease,border-color .35s ease}
.home .btn:before{content:"";position:absolute;inset:0;z-index:-1;transform:scaleY(0);transform-origin:50% 100%;transition:transform .5s var(--ease)}
.home .btn:hover:before,.home .btn:focus-visible:before{transform:scaleY(1)}
.home .btn b{display:inline-block;transition:transform .4s var(--ease)}
.home .btn:hover b{transform:translate(3px,-3px) scale(1.15)}
.btn-red{background:#b3222d;color:#fff}
.btn-red:before{background:#f3efec}
.btn-red:hover,.btn-red:focus-visible{color:#0a0909}
.btn-red:after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(105deg,transparent 35%,#ffffff40 50%,transparent 65%);transform:translateX(-120%);animation:sheen 3.6s ease-in-out 2s infinite}
.btn-ghost{border:1px solid #f3efec4d;color:#f3efec}
.btn-ghost:before{background:#b3222d}
.btn-ghost:hover,.btn-ghost:focus-visible{border-color:#b3222d;color:#fff}

/* Arch portal */
.hero-visual{position:relative;width:100%;max-width:440px;aspect-ratio:4/5;justify-self:end;animation:fade-in 1.4s ease .3s backwards}
.hero-visual:before{content:"";position:absolute;inset:10% 0 0;background:radial-gradient(closest-side,#b3222d40,transparent);animation:breathe 7s ease-in-out infinite}
.arch-portal{position:absolute;inset:0;-webkit-mask-image:linear-gradient(#000 82%,transparent);mask-image:linear-gradient(#000 82%,transparent)}
.arch-portal svg{width:100%;height:100%;overflow:visible}
.arch-line{fill:none;stroke-linecap:round}
.arch-outer{stroke:#b3222d;stroke-width:2.2}
.arch-mid{stroke:#c9a96e;stroke-width:1.2;opacity:.8}
.arch-inner{stroke:#f3efec;stroke-width:1;opacity:.35}
.arch-floor{stroke:#c9a96e;stroke-width:1;opacity:.35}
.arch-star{fill:#f3efec;animation:twinkle 3.6s ease-in-out infinite}
.arch-moon-glow{animation:twinkle 6s ease-in-out infinite}
.lantern{fill:none;stroke:#c9a96e;stroke-width:1.2;transform-box:view-box;animation:lantern-sway 5s ease-in-out infinite}
.lantern-left{transform-origin:150px 80px}
.lantern-right{transform-origin:250px 80px;animation-duration:6.2s;animation-delay:-1.4s}
.lantern path:first-of-type{fill:#c9a96e1a}
.lantern-flame{fill:#ef8a3f;stroke:none;filter:drop-shadow(0 0 6px #ef8a3f);animation:flicker 1.8s ease-in-out infinite alternate}
.arch-emblem{position:absolute;left:50%;top:70%;width:26%;translate:-50% -50%;opacity:.95;filter:drop-shadow(0 0 24px #b3222dcc);animation:float 6s ease-in-out infinite}
@keyframes twinkle{50%{opacity:.2}}
@keyframes lantern-sway{0%,100%{rotate:-3deg}50%{rotate:3deg}}
@keyframes flicker{to{opacity:.6;r:3.4}}
.scroll-cue{position:absolute;left:50%;bottom:28px;width:1px;height:64px;background:#ffffff26;overflow:hidden}
.scroll-cue span{position:absolute;left:0;top:0;width:1px;height:40%;background:#ef4b3f;animation:scroll-line 2s var(--ease) infinite}

/* ---------- Marquee ---------- */
.marquee{position:relative;padding:0;overflow:hidden}
.marquee-band{position:relative;margin:0;overflow:hidden;background:#b3222d;padding:13px 0;box-shadow:0 18px 40px #0008}
.marquee-track{display:flex;width:max-content;animation:marquee 60s linear infinite}
.marquee:hover .marquee-track{animation-play-state:paused}
.marquee-group{display:flex;flex:none}
.marquee-group span{display:inline-flex;align-items:center;font-family:var(--font-display);font-size:clamp(26px,3vw,40px);line-height:1;text-transform:uppercase;white-space:nowrap;color:#fff}
.marquee-group i{font-style:normal;font-size:.5em;margin:0 26px;color:#0a0909}

/* ---------- Prayer ---------- */
.home .prayer-section{padding:100px 0 0}
.home.prayer-page .prayer-section{padding-top:0}
.home.prayer-page .info-grid{margin-top:90px;padding-top:90px}
.prayer-head{display:flex;justify-content:space-between;align-items:flex-end;gap:28px 40px;flex-wrap:wrap;margin-bottom:34px}
.prayer-head .section-title{margin-top:14px}
.prayer-pref{display:flex;align-items:center;gap:14px}
.prayer-pref-label{color:#8c8480;font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}
.prayer-unavailable{margin:0 0 14px;padding:24px 26px;border:1px solid #4e2024;box-shadow:inset 3px 0 #b3222d;background:#100d0d;color:#e9e1dc;font-size:16px;line-height:1.6}
.prayer-links{display:flex;gap:10px;flex-wrap:wrap}
.prayer-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:14px;align-items:stretch}

/* Next-prayer feature panel */
.prayer-feature{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;min-height:460px;padding:34px;border:1px solid #b3222d;background:linear-gradient(150deg,#b3222d,#6d1018 68%,#3a0a0e);box-shadow:0 30px 70px #b3222d30}
.feature-bg{position:absolute;inset:-20% -10%;z-index:-1;background:url(/images/brand/hero-banner.png) repeat 0 0/720px auto;opacity:.08;animation:callig-drift 90s linear infinite}
.prayer-feature:after{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(380px circle at var(--mx,80%) var(--my,20%),#ffffff1f,transparent 60%)}
.feature-kicker{display:flex;align-items:center;gap:10px;margin:0;color:#fff;font-size:11px;font-weight:800;letter-spacing:.2em;text-transform:uppercase}
.feature-kicker .pulse-dot{background:#fff}
.feature-main{margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;gap:18px 28px;flex-wrap:wrap}
.feature-name h3{margin:0;font-size:clamp(90px,10vw,156px);line-height:.8;color:#fff}
.feature-ar{display:block;margin-top:14px;font-family:"Geeza Pro","Noto Naskh Arabic","Segoe UI",serif;font-size:30px;line-height:1;color:#f3d9a8}
.feature-time{text-align:right}
.feature-time strong{display:block;font-size:clamp(58px,6vw,92px);line-height:.85;color:#fff;font-variant-numeric:tabular-nums}
.feature-time span{display:inline-block;margin-top:12px;padding:6px 9px;background:#0a0909;color:#fff;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.feature-bar{margin:28px 0 24px;height:3px;background:#ffffff2e}
.feature-bar span{display:block;height:100%;background:#fff;box-shadow:0 0 12px #fff9;transition:width 1s linear}
.feature-actions{display:flex;gap:10px;flex-wrap:wrap}
.feature-btn,.feature-link{display:inline-flex;align-items:center;gap:16px;padding:15px 18px;font:800 12px/1 var(--font-body);letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background-color .3s ease,color .3s ease,border-color .3s ease}
.feature-btn{appearance:none;border:1px solid #f3efec;background:#f3efec;color:#0a0909}
.feature-btn:hover,.feature-btn:focus-visible{background:#0a0909;border-color:#0a0909;color:#fff}
.feature-link{border:1px solid #ffffff66;color:#fff}
.feature-link:hover,.feature-link:focus-visible{background:#ffffff1a;border-color:#fff}
.feature-btn span,.feature-link span{transition:transform .4s var(--ease)}
.feature-btn:hover span{transform:translate(3px,-3px)}
.feature-link:hover span{transform:translateY(3px)}

/* Vertical prayer list with day rail */
.home .prayer-list{position:relative;list-style:none;margin:0;padding:0;display:grid;grid-template-rows:repeat(6,1fr);border:1px solid var(--border);background:#0d0b0b}
.prayer-rail{position:absolute;left:34px;top:0;bottom:0;width:1px;background:#2a2525}
.prayer-rail span{position:absolute;left:0;top:0;width:100%;height:calc(var(--progress,0) * 100%);background:linear-gradient(#5e0f15,#ef4b3f);transition:height 1s linear}
.prayer-row{position:relative;display:grid;grid-template-columns:68px 22px minmax(0,1fr) auto auto;align-items:center;gap:0 16px;min-height:74px;padding-right:24px;border-bottom:1px solid #1c1818;transition:background-color .3s ease}
.prayer-row:last-child{border-bottom:0}
.prayer-row:hover{background:#141011}
.row-node{justify-self:center;width:9px;height:9px;rotate:45deg;background:#0a0909;border:1px solid #4a3f3d;position:relative;z-index:1;transition:all .4s ease}
.prayer-row.passed .row-node{background:#b3222d;border-color:#b3222d}
.prayer-row.active .row-node{width:13px;height:13px;background:#fff;border-color:#fff;box-shadow:0 0 0 4px #b3222d66,0 0 16px #ef4b3f}
.row-icon{width:20px;height:20px;color:#ef4b3f;stroke-width:1.8}
.row-name{display:flex;flex-direction:column;font-size:14px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#f3efec}
.row-name small{margin-top:5px;font-size:10px;letter-spacing:.16em;color:#6f6764}
.row-ar{font-family:"Geeza Pro","Noto Naskh Arabic","Segoe UI",serif;font-size:18px;color:var(--gold)}
.row-time{font-family:var(--font-display);font-weight:400;font-size:42px;line-height:1;font-variant-numeric:tabular-nums;color:#f5f0ed;min-width:2.6em;text-align:right}
.prayer-row.passed :is(.row-time,.row-name,.row-icon,.row-ar){opacity:.38}
.prayer-row.sunrise :is(.row-icon,.row-name){color:var(--gold)}
.prayer-row.active{background:linear-gradient(90deg,#b3222d38,transparent 85%);box-shadow:inset 3px 0 #b3222d}
.prayer-row.active .row-name small{color:#ef4b3f}
.prayer-row.active .row-time{color:#fff}
.home .jummah{margin-bottom:0}

/* ---------- Shared section heads ---------- */
.section-head{display:flex;justify-content:space-between;align-items:flex-end;gap:28px 60px;flex-wrap:wrap;margin-bottom:48px}
.section-head .section-title{margin-top:14px}
.section-aside p,.rooms-copy{max-width:380px;margin:0;color:#a29a96;font-size:16px;line-height:1.65}
.section-aside a,.join-perks a{color:#fff;border-bottom:1px solid #b3222d}
@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
  .home .is-in .section-title{animation:wipe 1.15s cubic-bezier(.77,0,.18,1) .1s backwards}
}

/* ---------- Week by week ---------- */
.home .week,.home .faq{padding-top:130px}
.home .member-perks{padding-top:24px}
.home .prayer-section+.week{padding-top:150px}
.week-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.week-card{position:relative;isolation:isolate;overflow:hidden;min-height:0;padding:28px;display:flex;flex-direction:column;border:1px solid var(--border);background:linear-gradient(160deg,#151011,#0b0a0a);transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .25s ease-out,border-color .35s ease}
.week-card:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(340px circle at var(--mx,50%) var(--my,50%),#b3222d38,transparent 60%);opacity:0;transition:opacity .35s}
.week-card:after{content:"";position:absolute;left:0;right:0;bottom:0;height:3px;background:#b3222d;transform:scaleX(0);transform-origin:0 50%;transition:transform .6s var(--ease)}
.week-card:hover{border-color:#5a2226}
.week-card:hover:before{opacity:1}
.week-card:hover:after{transform:scaleX(1)}
.week-card-top{display:flex;justify-content:space-between;align-items:flex-start;height:196px}
.week-icon{width:52px;height:52px;display:grid;place-items:center;border:1px solid #4e2024;color:#ef4b3f;transition:background-color .4s ease,color .4s ease,transform .6s var(--ease)}
.week-icon svg{width:22px;height:22px}
.week-card:hover .week-icon{background:#b3222d;color:#fff;transform:rotate(-8deg) scale(1.06)}
.week-num{font-family:var(--font-display);font-size:28px;color:#3a3030;transition:color .4s}
.week-card:hover .week-num{color:#b3222d}
/* Polaroid photo pinned to a card: tilted at rest, straightens and lifts on hover. */
.week-polaroid{position:relative;z-index:2;width:128px;margin:-6px -6px 0 0;padding:6px 6px 0;background:#f3efec;box-shadow:0 14px 30px #000a,0 2px 6px #0006;rotate:6deg;transform-origin:50% 0;transition:rotate .7s var(--ease),scale .7s var(--ease),translate .7s var(--ease),box-shadow .5s;animation:sway 6s ease-in-out infinite}
.polaroid-photo{position:relative;display:block;isolation:isolate;overflow:hidden}
.week-polaroid img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;object-position:var(--focus,50% 40%)}
/* Grey layer blended over the colour photo; fading its opacity is repainted reliably in every browser (filter changes are not in Safari). */
.polaroid-fade{position:absolute;inset:0;background:#808080;mix-blend-mode:saturation;opacity:.9;transition:opacity .7s ease;pointer-events:none}
.week-polaroid figcaption{padding:7px 2px 9px;text-align:center;color:#2a1f1f;font-size:10.5px;font-weight:700;letter-spacing:.04em}
.polaroid-tape{position:absolute;left:50%;top:-10px;width:54px;height:18px;translate:-50% 0;rotate:-4deg;background:#b3222dcc;box-shadow:0 2px 4px #0004}
.week-card.has-photo:hover .week-polaroid{animation-play-state:paused;rotate:-2deg;scale:1.12;translate:-8px 6px;box-shadow:0 26px 50px #000c,0 0 0 1px #c9a96e}
.week-card.has-photo:hover .polaroid-fade,.week-card.has-photo:focus-within .polaroid-fade{opacity:0}
.week-card.has-photo:before{background:radial-gradient(340px circle at var(--mx,50%) var(--my,50%),#c9a96e2e,transparent 60%)}
.week-polaroid.landscape{width:184px;rotate:-5deg;animation-name:sway-left}
.week-polaroid.landscape img{aspect-ratio:16/10;object-position:var(--focus,62% 50%)}
.week-card.has-photo:hover .week-polaroid.landscape{rotate:1deg;translate:-6px 8px}
.week-polaroid.square{width:142px;rotate:4deg}
.week-polaroid.square img{aspect-ratio:1}
@keyframes sway{50%{rotate:3deg}}
@keyframes sway-left{50%{rotate:-2deg}}
@media(hover:none){.polaroid-fade{opacity:0}}
.week-when{margin:0;padding-top:14px;color:var(--gold);font-size:11px;font-weight:700;letter-spacing:.2em;text-transform:uppercase}
.week-card h3{font-size:clamp(42px,4vw,56px);line-height:.9;margin:10px 0 12px}
.week-body{margin:0;color:#a29a96;font-size:15px;line-height:1.6}

/* ---------- Join ---------- */
.home .join-block{padding:140px 0 60px}
.join-title{margin:0 0 50px;text-align:left;font-size:clamp(52px,7.4vw,108px);line-height:.88}
.join-grid{display:grid;grid-template-columns:1.25fr 1fr;grid-template-rows:1fr 1fr;gap:14px}
.join-main{grid-row:1/3;position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:18px;min-height:440px;padding:44px;background:linear-gradient(150deg,#c22a35,#8e1820 60%,#4a0d12);color:#fff}
.join-main:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(420px circle at var(--mx,30%) var(--my,40%),#ffffff24,transparent 60%)}
.join-arch{position:absolute;right:-40px;bottom:-30px;z-index:-1;width:300px;height:380px;border:2px solid #ffffff1f;border-bottom:0;border-radius:150px 150px 0 0;box-shadow:inset 0 0 0 22px #ffffff08,inset 0 0 0 24px #ffffff14;transition:transform .9s var(--ease)}
.join-main:hover .join-arch{transform:translate(-14px,-10px)}
.join-icon{width:52px;height:52px;display:grid;place-items:center;background:#0a0909;color:var(--gold)}
.join-icon svg{width:24px;height:24px}
.join-main strong{font-size:clamp(60px,6.4vw,96px);line-height:.86}
.join-copy{max-width:440px;font-size:17px;line-height:1.6;color:inherit;opacity:.88}
.join-btn{align-self:flex-start;display:inline-flex;align-items:center;gap:16px;margin-top:10px;padding:17px 22px;background:#f3efec;color:#0a0909;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;transition:background-color .3s,color .3s}
.join-main:hover .join-btn{background:#0a0909;color:#fff}
.join-btn b,.join-link b{transition:transform .4s var(--ease)}
.join-main:hover .join-btn b,.join-card:hover .join-link b{transform:translateX(5px)}
.join-card{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:32px 34px;border:1px solid var(--border);background:#0d0b0b;color:#d5ccca;transition:border-color .35s}
.join-card:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(320px circle at var(--mx,50%) var(--my,50%),#b3222d2e,transparent 60%);opacity:0;transition:opacity .35s}
.join-card:hover{border-color:#b3222d}
.join-card:hover:before{opacity:1}
.join-card-head{display:flex;align-items:center;gap:14px;font-family:var(--font-display);font-size:clamp(32px,3vw,42px);line-height:1;color:#fff;text-transform:uppercase}
.join-card-head svg{width:24px;height:24px;color:#ef4b3f;flex:none}
.join-card .join-copy{font-size:15px}
.join-link{display:inline-flex;align-items:center;gap:12px;color:#ef4b3f;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}
.join-perks{grid-column:1/-1;display:grid;grid-template-columns:auto 1fr;gap:20px 50px;align-items:center;border:1px solid var(--border);padding:24px 28px;background:#0d0b0b}
.join-perks .eyebrow{margin:0}
.join-perks ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:14px 28px}
.join-perks li{position:relative;padding-left:22px;color:#d5ccca;font-size:14px;line-height:1.5}
.join-perks li:before{content:"✦";position:absolute;left:0;color:#b3222d}

/* ---------- FAQ ---------- */
.faq-list{border-top:1px solid var(--border)}
.faq-list details{border-bottom:1px solid var(--border);interpolate-size:allow-keywords}
.faq-list details::details-content{height:0;overflow:clip;transition:height .5s var(--ease),content-visibility .5s allow-discrete}
.faq-list details[open]::details-content{height:auto}
.faq-list summary{display:grid;grid-template-columns:64px 1fr 32px;align-items:center;gap:12px;padding:26px 0;cursor:pointer;list-style:none;transition:color .3s}
.faq-list summary::-webkit-details-marker{display:none}
.faq-list summary:hover{color:#ef4b3f}
.faq-num{font-family:var(--font-display);font-size:22px;color:#b3222d}
.faq-q{font-size:clamp(18px,2vw,24px);font-weight:700;line-height:1.3}
.faq-plus{position:relative;width:22px;height:22px;justify-self:end;transition:transform .5s var(--ease)}
.faq-plus:before,.faq-plus:after{content:"";position:absolute;left:50%;top:50%;width:100%;height:2px;background:currentColor;translate:-50% -50%}
.faq-plus:after{rotate:90deg;transition:rotate .5s var(--ease)}
details[open] .faq-plus{transform:rotate(180deg);color:#ef4b3f}
details[open] .faq-plus:after{rotate:0deg}
.faq-a p{margin:0;padding:0 44px 28px 76px;max-width:840px;color:#b9b0ac;font-size:16px;line-height:1.7}

/* ---------- Where to pray ---------- */
.home .info-grid{padding:130px 0 40px;margin-top:130px}
.rooms-intro{align-self:start;position:sticky;top:110px}
.rooms-intro .section-title{margin:14px 0 26px}
.home .room-card{min-height:300px;transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .25s ease-out,border-color .35s ease}
.home .room-card:hover{transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));border-color:#b3222d}
.home .room-photo{transition:transform .9s var(--ease)}
.home .room-card:hover .room-photo{transform:scale(1.08)}
.home .room-open b{transition:transform .4s var(--ease)}
.home .room-card:hover .room-open b{transform:translate(3px,-3px)}

/* ---------- Keyframes ---------- */
@keyframes char-in{from{transform:translateY(112%) rotate(7deg);opacity:0}}
@keyframes fade-up{from{opacity:0;transform:translateY(24px)}}
@keyframes fade-in{from{opacity:0}}
@keyframes wipe{from{clip-path:inset(0 0 100% 0);transform:translateY(40px)}to{clip-path:inset(0 0 -10% 0)}}
@keyframes spin{to{rotate:360deg}}
@keyframes float{50%{translate:-50% calc(-50% - 10px)}}
@keyframes breathe{50%{transform:scale(1.12);opacity:.7}}
@keyframes glow-float{to{transform:translate3d(-8vmax,6vmax,0) scale(1.1)}}
@keyframes grid-pan{to{background-position:72px 72px,72px 72px}}
@keyframes callig-drift{to{background-position:-1032px 0}}
@keyframes pulse-ring{to{transform:scale(3.2);opacity:0}}
@keyframes sheen{0%{transform:translateX(-120%)}45%,100%{transform:translateX(120%)}}
@keyframes scroll-line{0%{transform:translateY(-100%)}100%{transform:translateY(260%)}}
@keyframes marquee{to{transform:translateX(-50%)}}
@keyframes draw{to{stroke-dashoffset:0}}
@media(prefers-reduced-motion:no-preference){
  .arch-line{stroke-dasharray:1;stroke-dashoffset:1;animation:draw 2.4s cubic-bezier(.65,0,.35,1) .2s forwards}
  .arch-mid{animation-delay:.5s}
  .arch-inner{animation-delay:.8s}
}


/* ---------- Responsive ---------- */
@media(max-width:1020px){
  .week-grid{grid-template-columns:1fr 1fr}
  .join-perks{grid-template-columns:1fr}
  .join-perks ul{grid-template-columns:1fr 1fr}
}
@media(max-width:860px){
  .home .hero{min-height:auto;padding:40px 0 110px}
  .hero-inner{grid-template-columns:1fr;gap:20px}
  .hero-visual{justify-self:center;max-width:320px;margin-top:10px}
}
@media(max-width:760px){
  .home .section-title{font-size:clamp(54px,15vw,84px)}
  .hero-title{font-size:clamp(68px,20vw,120px)}
  .hero-lede{font-size:16px}
  .hero-ctas .btn{flex:1 1 100%;justify-content:space-between}
  .marquee{padding:24px 0}
  .home .prayer-section{padding-top:80px}
  .prayer-layout{grid-template-columns:1fr;gap:10px}
  .prayer-feature{min-height:0;padding:24px}
  .feature-main{margin-top:40px}
  .feature-name h3{font-size:clamp(72px,22vw,104px)}
  .feature-ar{font-size:24px}
  .feature-time strong{font-size:clamp(48px,15vw,68px)}
  .feature-bar{margin:22px 0 18px}
  .feature-actions>*{flex:1 1 100%;justify-content:space-between}
  .prayer-rail{left:24px}
  .prayer-row{grid-template-columns:48px 18px minmax(0,1fr) auto auto;gap:0 12px;min-height:62px;padding-right:16px}
  .row-icon{width:17px;height:17px}
  .row-name{font-size:12px;letter-spacing:.12em}
  .row-ar{font-size:15px}
  .row-time{font-size:32px}
  .marquee-band{padding:10px 0}
  .marquee-group i{margin:0 18px}
  .home .week,.home .faq{padding-top:90px}
  .week-grid,.join-grid{grid-template-columns:1fr}
  .join-grid{grid-template-rows:auto}
  .join-main{grid-row:auto;min-height:0;padding:30px 24px}
  .join-card{padding:26px 22px}
  .home .join-block{padding:90px 0 40px}
  .join-title{margin-bottom:32px}
  .week-card{min-height:0}
  .week-card-top{height:auto}
  .week-when{padding-top:26px}
  .week-polaroid{width:112px}
  .week-polaroid.landscape{width:164px}
  .week-polaroid.square{width:126px}
  .join-perks ul{grid-template-columns:1fr}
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
`;
