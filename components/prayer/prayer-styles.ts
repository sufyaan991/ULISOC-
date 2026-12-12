// Prayer page styles (hero + Jumu'ah), rendered inline with the page like homeStyles.
export const prayerStyles = String.raw`
/* ---------- Spacing between page blocks ---------- */
.home.prayer-page .prayer-section{padding-top:110px}
.home.prayer-page .info-grid{margin-top:110px;padding-top:110px}

/* ---------- Hero ---------- */
.ph{position:relative;isolation:isolate;overflow:hidden;padding:72px 0 96px;border-bottom:1px solid var(--border)}
.ph-bg{position:absolute;inset:0;z-index:-1;pointer-events:none}
.ph-glow{position:absolute;width:56vmax;height:56vmax;left:-20vmax;bottom:-30vmax;background:radial-gradient(closest-side,#b3222d47,transparent);animation:glow-float 14s ease-in-out infinite alternate}
.ph-ar{position:absolute;left:-1vw;top:-4vh;font-size:clamp(130px,20vw,320px);line-height:1;color:transparent;-webkit-text-stroke:1px #f3efec10;white-space:nowrap;translate:0 var(--py,0px)}
.ph-inner{display:grid;grid-template-columns:1fr 1.05fr;gap:56px;align-items:center}
.ph-title{margin:18px 0 0;font-size:clamp(76px,9.4vw,150px);white-space:nowrap;line-height:.82;letter-spacing:.005em}
.ph-line{display:block;overflow:hidden;padding-bottom:.04em}
.ph-line>span{display:block;animation:ph-rise 1.1s var(--ease) both;animation-delay:calc(.15s + var(--d,0) * .12s)}
@keyframes ph-rise{from{transform:translateY(105%)}to{transform:none}}
.ph-lede{max-width:430px;margin:28px 0 0;color:#bdb4b0;font-size:17px;line-height:1.65}
.ph-jumps{display:flex;flex-wrap:wrap;gap:10px;margin-top:34px}
.ph-jumps a{display:inline-flex;align-items:center;gap:10px;padding:13px 16px;border:1px solid #ffffff2e;color:#f3efec;font:800 11.5px/1 var(--font-body);letter-spacing:.12em;text-transform:uppercase;transition:border-color .3s ease,background-color .3s ease,color .3s ease}
.ph-jumps a svg{width:15px;height:15px;color:#ef4b3f;transition:color .3s ease,transform .4s var(--ease)}
.ph-jumps a .ph-jump-arrow{width:13px;height:13px;color:#8c8480}
.ph-jumps a:hover,.ph-jumps a:focus-visible{background:#b3222d;border-color:#b3222d;color:#fff}
.ph-jumps a:hover svg,.ph-jumps a:focus-visible svg{color:#fff}
.ph-jumps a:hover .ph-jump-arrow{transform:translateY(3px)}

/* Arch photo */
.ph-arch{position:relative;margin:0;padding:0 0 0 18px;translate:0 var(--py,0px);animation:ph-drop 1.1s var(--ease) .35s both}
.ph-arch:before{content:"";position:absolute;inset:8% -6% -8% 6%;z-index:-1;background:radial-gradient(closest-side,#b3222d66,transparent);filter:blur(10px);animation:glow-float 10s ease-in-out infinite alternate}
.ph-arch-outline{position:absolute;left:4px;top:-14px;width:calc(100% - 18px);height:100%;overflow:visible;pointer-events:none}
.ph-arch-outline path{fill:none;stroke:#c9a96e;stroke-width:1.2;opacity:.7;stroke-dasharray:6 6;animation:ph-dash 30s linear infinite}
@keyframes ph-dash{to{stroke-dashoffset:-240}}
.ph-arch-frame{position:relative;display:block;aspect-ratio:1102/640;clip-path:url(#ph-arch-clip);overflow:hidden;background:#140f0f}
.ph-arch-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 60%;animation:ph-kenburns 22s ease-in-out infinite alternate}
@keyframes ph-kenburns{from{scale:1.04;translate:0 0}to{scale:1.14;translate:-2% 1%}}
.ph-arch-shade{position:absolute;inset:0;background:linear-gradient(0deg,#0a0909e6 0%,#0a090940 34%,transparent 60%),linear-gradient(90deg,#b3222d26,transparent 40%)}
.ph-arch-caption{position:absolute;right:22px;bottom:20px;color:#f3efecd9;font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.ph-next{position:absolute;left:0;bottom:-22px;display:flex;align-items:center;gap:14px;padding:14px 20px 14px 16px;background:#0a0909f2;border:1px solid #c9a96e66;box-shadow:0 18px 40px #000b,inset 3px 0 #b3222d;animation:ph-drop 1s var(--ease) .9s both}
.ph-next-dot{width:9px;height:9px;border-radius:50%;background:#ef4b3f;box-shadow:0 0 0 0 #ef4b3f99;animation:ph-ping 2s ease-out infinite}
@keyframes ph-ping{to{box-shadow:0 0 0 12px #ef4b3f00}}
.ph-next-text{display:flex;flex-direction:column;gap:4px}
.ph-next-text small{color:#c9a96e;font-size:10.5px;font-weight:800;letter-spacing:.18em;text-transform:uppercase}
.ph-next-text b{color:#f3efec;font-size:16px;font-weight:700}
.ph-next-time{font-family:var(--font-display);font-size:24px;font-weight:400;line-height:.8;color:#fff;vertical-align:-2px}
@keyframes ph-drop{from{opacity:0;transform:translateY(40px) scale(.96)}to{opacity:1;transform:none}}

/* ---------- Jumu'ah ---------- */
.jm{padding-top:110px;margin-top:110px;border-top:1px solid var(--border)}
.ph+.jm{margin-top:0;border-top:0}
.jm-head{display:flex;justify-content:space-between;align-items:flex-end;gap:30px 60px;flex-wrap:wrap}
.jm-head .section-title{margin:14px 0 0}
.jm-head-copy{max-width:360px;margin:0;color:#aaa;font-size:16px;line-height:1.65}
.jm-today{display:inline-block;padding:3px 8px;margin-right:4px;background:#b3222d;color:#fff;letter-spacing:.14em}
.jm-banner{position:relative;isolation:isolate;overflow:hidden;margin-top:48px;min-height:300px;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:34px;border:1px solid var(--border)}
.jm-banner img{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:50% 45%;scale:1.02;transition:scale 1.2s var(--ease)}
.jm-banner:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,#0a0909f2 0%,#0a0909b3 45%,#0a090933 100%),linear-gradient(0deg,#0a0909cc,transparent 60%)}
.jm-banner:hover img{scale:1.06}
.jm-banner-ar{position:absolute;right:28px;top:6px;z-index:-1;font-size:clamp(90px,12vw,170px);line-height:1;color:transparent;-webkit-text-stroke:1px #f3efec40}
.jm-banner-copy{display:flex;flex-direction:column;gap:8px;max-width:520px}
.jm-banner-copy strong{font-size:clamp(24px,2.6vw,34px);line-height:1.1}
.jm-banner-copy>span:last-child{color:#cfc6c2}
.jm-pill{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;margin-bottom:6px;padding:7px 11px;border:1px solid #c9a96e80;color:#c9a96e;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase}
.jm-pill svg{width:13px;height:13px}
.jm-directions{flex:none;display:inline-flex;align-items:center;gap:12px;padding:15px 18px;background:#f3efec;color:#0a0909;font:800 12px/1 var(--font-body);letter-spacing:.12em;text-transform:uppercase;transition:background-color .3s ease,color .3s ease}
.jm-directions svg{width:16px;height:16px;transition:transform .4s var(--ease)}
.jm-directions:hover,.jm-directions:focus-visible{background:#b3222d;color:#fff}
.jm-directions:hover svg{transform:translate(3px,-3px)}

.jm-services{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px}
.jm-service{position:relative;isolation:isolate;overflow:hidden;padding:30px;border:1px solid var(--border);background:linear-gradient(150deg,#151011,#0c0a0a);transition:border-color .4s ease,transform .5s var(--ease)}
.jm-service:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(420px circle at var(--mx,50%) var(--my,0%),#b3222d2e,transparent 60%);opacity:0;transition:opacity .4s ease}
.jm-service:hover{border-color:#6b2a2e;transform:translateY(-3px)}
.jm-service:hover:before{opacity:1}
.jm-service-head{display:grid;grid-template-columns:auto 1fr auto;align-items:end;gap:4px 14px;padding-bottom:22px;border-bottom:1px solid var(--border)}
.jm-num{font-size:74px;line-height:.78;color:#ef4b3f}
.jm-service-label{font-size:13px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#cfc6c2;padding-bottom:4px}
.jm-salah{display:flex;flex-direction:column;align-items:flex-end;gap:6px}
.jm-salah small{color:#c9a96e;font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.jm-salah strong{font-size:58px;line-height:.8;font-weight:400;font-variant-numeric:tabular-nums}
.jm-steps{position:relative;list-style:none;margin:22px 0 0;padding:0}
.jm-steps:before{content:"";position:absolute;left:5px;top:12px;bottom:12px;border-left:1px dashed #ffffff2e}
.jm-steps li{position:relative;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:16px;padding:11px 0}
.jm-step-node{width:11px;height:11px;border:1px solid #8c8480;background:#0c0a0a;rotate:45deg}
.jm-step-label{color:#aaa;font-weight:600}
.jm-step-time{font-family:var(--font-display);font-size:30px;line-height:1;font-weight:400;font-variant-numeric:tabular-nums}
.jm-step-text{font-weight:700;text-align:right;max-width:240px}
.jm-steps li.is-salah .jm-step-node{background:#b3222d;border-color:#ef4b3f;box-shadow:0 0 0 4px #b3222d33}
.jm-steps li.is-salah .jm-step-label{color:#fff}
.jm-steps li.is-salah .jm-step-time{color:#ef4b3f}

.jm-usual{margin-top:14px}
.jm-usual-title{margin:34px 0 14px;color:#8c8480;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase}
.jm-usual-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.jm-usual-card{position:relative;display:flex;flex-direction:column;border:1px solid var(--border);background:#100e0e;overflow:hidden;transition:border-color .3s ease,transform .5s var(--ease)}
.jm-usual-photo{position:relative;display:block;aspect-ratio:16/8;overflow:hidden}
.jm-usual-photo img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 40%;filter:saturate(.8) brightness(.85);transition:scale .9s var(--ease),filter .6s ease}
.jm-usual-photo:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,#100e0e 0%,transparent 55%)}
.jm-usual-card:hover .jm-usual-photo img{scale:1.05;filter:none}
.jm-usual-body{display:flex;flex-direction:column;gap:6px;padding:4px 24px 24px;margin-top:-28px;position:relative}
.jm-usual-body strong{font-size:22px}
.jm-usual-body span{color:#bdb4b0}
.jm-usual-body small{margin-top:8px;color:#8c8480;font-size:13px;line-height:1.5}
.jm-usual-link{display:inline-flex;align-items:center;gap:8px;align-self:flex-start;margin-top:14px;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#ef4b3f;transition:color .3s ease}
.jm-usual-link svg{width:14px;height:14px;transition:transform .4s var(--ease)}
.jm-usual-link:hover{color:#fff}
.jm-usual-link:hover svg{transform:translate(3px,-3px)}
.jm-credit{position:absolute;right:8px;top:8px;padding:3px 7px;background:#0a0909b3;color:#cfc6c2;font-size:10px;letter-spacing:.02em}
.jm-credit:hover{color:#fff;text-decoration:underline}
.jm-usual-card:hover{border-color:#6b2a2e;transform:translateY(-3px)}
.jm-insta{margin-top:20px}
.jm-join{display:inline-flex;align-items:center;gap:6px;margin-left:4px;color:#e6c98f;font-weight:800;white-space:nowrap;border-bottom:1px solid #c9a96e80;transition:color .3s ease,border-color .3s ease}
.jm-join span{transition:transform .4s var(--ease)}
.jm-join:hover{color:#fff;border-color:#fff}
.jm-join:hover span{transform:translateX(3px)}

.jm-notes{display:flex;flex-direction:column;gap:12px;margin-top:22px;padding:22px 24px;border-left:3px solid #b3222d;background:#100e0e}
.jm-notes p{display:flex;align-items:flex-start;gap:12px;margin:0;color:#cfc6c2;line-height:1.55}
.jm-notes svg{flex:none;width:18px;height:18px;margin-top:2px;color:#c9a96e}
.jm-notes .jm-announce{color:#fff;font-weight:700}
.jm-notes .jm-small{color:#8c8480;font-size:13px}

/* ---------- Walkthrough video ---------- */
.jm-usual-body{flex:1}
.jm-usual-actions{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:auto;padding-top:18px}
.jm-video-btn{padding:9px 13px!important;border:1px solid #c9a96e80!important;transition:background-color .3s ease,color .3s ease,border-color .3s ease}
.jm-video-btn:hover{background:#c9a96e;color:#0a0909;border-color:#c9a96e!important}
.jm-usual-actions .jm-usual-link{margin-top:0;align-self:center}
.jm-video-btn{appearance:none;border:0;background:none;padding:0;cursor:pointer;font-family:inherit;color:#e6c98f}
.jm-video-btn svg{fill:currentColor}
.jm-video-btn:hover svg{transform:scale(1.15)}
.jm-banner-actions{flex:none;display:flex;flex-wrap:wrap;gap:10px}
.jm-directions-ghost{appearance:none;border:1px solid #f3efec80;background:#0a090980;color:#f3efec;cursor:pointer}
.jm-directions-ghost svg{fill:currentColor;width:14px;height:14px}
.dv-backdrop{position:fixed;z-index:100000;inset:0;display:grid;place-items:center;padding:24px;background:#000d;backdrop-filter:blur(8px);animation:window-fade-in .28s ease-out both}
.dv-sheet{position:relative;display:flex;flex-direction:column;gap:12px;animation:window-rise-in .38s cubic-bezier(.22,1,.36,1) both}
.dv-title{margin:0;padding-right:56px;color:#f3efec;font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.dv-sheet video{display:block;height:min(78dvh,760px);aspect-ratio:9/16;max-width:calc(100vw - 48px);object-fit:contain;background:#000;border:1px solid #5b292c;box-shadow:inset 4px 0 #b3222d,0 30px 90px #000}
.dv-close{position:absolute;right:0;top:-8px;width:42px;height:42px;display:grid;place-items:center;border:1px solid #ffffff47;border-radius:50%;background:#0b0909;color:#fff;cursor:pointer}
.dv-close svg{width:20px;height:20px}
.dv-close:hover{background:#b3222d}
@keyframes window-fade-in{from{opacity:0}to{opacity:1}}
@keyframes window-rise-in{from{opacity:0;transform:translateY(14px) scale(.985)}to{opacity:1;transform:none}}

/* ---------- Room card fact chips ---------- */
.home .room-chips{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 14px}
.room-chip{padding:5px 9px;border:1px solid #ffffff40;background:#0a0909b3;color:#eee5e2;font-size:10.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;backdrop-filter:blur(4px)}
.room-chip.is-yes{border-color:#c9a96e99;color:#e6c98f}
.room-chip.is-no{border-color:#ef4b3f80;color:#ff8a80}

/* ---------- Mosques near campus ---------- */
.mq{margin-top:110px;padding-top:110px;border-top:1px solid var(--border)}
.mq-head{display:flex;justify-content:space-between;align-items:flex-end;gap:30px 60px;flex-wrap:wrap}
.mq-head .section-title{margin:14px 0 0}
.mq-head-copy{max-width:340px;margin:0;color:#aaa;font-size:16px;line-height:1.65}
.mq-grid{list-style:none;margin:48px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.mq-card{position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;padding:26px 26px 24px;min-height:300px;border:1px solid var(--border);background:linear-gradient(150deg,#151011,#0c0a0a);transition:border-color .4s ease,transform .5s var(--ease)}
.mq-card:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(380px circle at var(--mx,50%) var(--my,0%),#b3222d2e,transparent 60%);opacity:0;transition:opacity .4s ease}
.mq-card:hover{border-color:#6b2a2e;transform:translateY(-4px)}
.mq-card:hover:before{opacity:1}
.mq-num{position:absolute;right:16px;top:-4px;z-index:-1;font-size:110px;line-height:1;color:transparent;-webkit-text-stroke:1px #f3efec1a}
.mq-route{width:100%;max-width:220px;height:auto;overflow:visible}
.mq-route-path{fill:none;stroke:#ef4b3f;stroke-width:1.6;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;opacity:.85}
.mq-card.is-in .mq-route-path{animation:mq-draw 1.6s var(--ease) calc(.3s + var(--d,0) * .15s) forwards}
@keyframes mq-draw{to{stroke-dashoffset:0}}
.mq-card:hover .mq-route-path{opacity:1;stroke-width:2.2}
.mq-route-start{fill:#0a0909;stroke:#f3efec;stroke-width:1.4}
.mq-route-pin{fill:#b3222d;transition:transform .5s var(--ease)}
.mq-route-pin circle{fill:#f3efec}
.mq-card:hover .mq-route-pin{animation:mq-bounce .9s var(--ease) infinite alternate}
@keyframes mq-bounce{to{translate:0 -4px}}
.mq-route-label{fill:#8c8480;font:700 7px var(--font-body);letter-spacing:.12em;text-transform:uppercase}
.mq-card h3{margin:auto 0 0;padding-top:30px;font-size:clamp(22px,2.2vw,28px);line-height:1.1}
.mq-actions{display:flex;flex-direction:column;margin-top:18px;border-top:1px solid var(--border)}
.mq-link{display:flex;align-items:center;gap:10px;padding:13px 0;border-bottom:1px solid var(--border);color:#e7dfdb;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;transition:color .3s ease,padding .4s var(--ease)}
.mq-link:last-child{border-bottom:0;padding-bottom:0}
.mq-link svg{width:16px;height:16px;color:#ef4b3f}
.mq-link .mq-arrow{margin-left:auto;width:15px;height:15px;color:#8c8480;transition:transform .4s var(--ease),color .3s ease}
.mq-link:hover{color:#fff;padding-left:6px}
.mq-link:hover .mq-arrow{transform:translate(3px,-3px);color:#ef4b3f}

/* ---------- Closing call to action ---------- */
.pg-cta{position:relative;isolation:isolate;overflow:hidden;margin-top:14px;margin-bottom:20px;padding:54px 44px;display:flex;align-items:flex-end;justify-content:space-between;gap:30px;flex-wrap:wrap;border:1px solid #5b292c;background:linear-gradient(120deg,#1d0d0f,#0c0a0a 70%)}
.pg-cta-ar{position:absolute;right:-10px;top:50%;translate:0 -50%;z-index:-1;font-size:clamp(70px,10vw,150px);line-height:1;color:transparent;-webkit-text-stroke:1px #ef4b3f2e;white-space:nowrap}
.pg-cta-kicker{margin:0 0 10px;color:#e6c98f;font-weight:700}
.pg-cta h2{margin:0;font-size:clamp(46px,6vw,84px);line-height:.88}
.pg-cta-actions{display:flex;flex-wrap:wrap;gap:12px}

/* ---------- Responsive ---------- */
@media(max-width:1000px){
  .mq-grid{grid-template-columns:1fr 1fr}
}
@media(max-width:900px){
  .ph-inner{grid-template-columns:1fr;gap:56px}
  .ph-arch{max-width:640px}
}
@media(max-width:760px){
  .home.prayer-page .prayer-section{padding-top:72px}
  .home.prayer-page .info-grid{margin-top:72px;padding-top:72px}
  .ph{padding:36px 0 64px}
  .ph-title{font-size:clamp(70px,22vw,110px)}
  .ph-lede{font-size:16px}
  .ph-jumps a{flex:1 1 auto;justify-content:center}
  .ph-arch{padding-left:10px}
  .ph-arch-outline{left:0;top:-10px;width:calc(100% - 10px)}
  .ph-next{bottom:-26px;padding:11px 16px 11px 13px}
  .ph-arch-caption{display:none}
  .jm{margin-top:72px;padding-top:72px}
  .ph+.jm{margin-top:0}
  .jm-banner{flex-direction:column;align-items:flex-start;justify-content:flex-end;min-height:340px;padding:22px}
  .jm-banner-ar{right:14px;top:10px;font-size:84px}
  .jm-banner:before{background:linear-gradient(0deg,#0a0909f7 15%,#0a090999 60%,#0a090940)}
  .jm-services,.jm-usual-grid{grid-template-columns:1fr}
  .jm-service{padding:22px}
  .jm-num{font-size:60px}
  .jm-salah strong{font-size:48px}
  .jm-step-time{font-size:26px}
  .mq{margin-top:72px;padding-top:72px}
  .mq-grid{grid-template-columns:1fr;margin-top:32px}
  .mq-card{min-height:0;padding:22px}
  .mq-route{max-width:180px}
  .pg-cta{padding:36px 22px}
  .pg-cta-actions,.pg-cta-actions .btn{width:100%}
  .pg-cta-actions .btn{justify-content:space-between}
}
@media(prefers-reduced-motion:reduce){
  .ph-line>span,.ph-arch,.ph-arch:before,.ph-arch-frame img,.ph-arch-outline path,.ph-next,.ph-next-dot,.ph-glow{animation:none}
  .mq-route-path{animation:none!important;stroke-dashoffset:0}
}
`;
