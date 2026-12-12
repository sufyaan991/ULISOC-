export const aboutStyles = `
.ab{overflow:hidden}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}

/* ---------- committee ---------- */
.cm{position:relative;isolation:isolate;padding:84px 0 110px;border-bottom:1px solid var(--border)}
.cm-bg{position:absolute;inset:0;z-index:-1;pointer-events:none;overflow:hidden}
.cm-glow{position:absolute;width:780px;height:780px;right:-120px;top:-160px;border-radius:50%;background:radial-gradient(circle,#b3222d55,#b3222d11 45%,transparent 70%);filter:blur(10px);animation:cm-breathe 9s ease-in-out infinite}
.cm-ghost{position:absolute;left:-14px;bottom:-40px;font-size:clamp(160px,24vw,340px);line-height:.8;color:transparent;-webkit-text-stroke:1px #c9a96e1c;letter-spacing:.02em;animation:cm-drift 22s ease-in-out infinite alternate}
.cm-pattern{position:absolute;inset:0;width:100%;height:100%;color:#c9a96e;opacity:.06;-webkit-mask-image:radial-gradient(ellipse at 75% 40%,#000,transparent 65%);mask-image:radial-gradient(ellipse at 75% 40%,#000,transparent 65%)}
.cm-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,520px);gap:72px;align-items:center}
.cm-eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 22px}
.cm-eyebrow span{width:34px;height:1px;background:#c9a96e;transform-origin:left;animation:cm-rule 1s .2s cubic-bezier(.16,1,.3,1) both}
.cm-title{font-size:clamp(70px,10vw,150px);line-height:.86;margin:0 0 28px;letter-spacing:.01em}
.cm-line{display:block;overflow:hidden;padding-bottom:.04em}
.cm-line>span{display:inline-block;animation:cm-up 1.1s cubic-bezier(.16,1,.3,1) both}
.cm-line+.cm-line>span{animation-delay:.12s}
.cm-title .red{background:linear-gradient(100deg,#b3222d 0%,#ef4b3f 40%,#c9a96e 50%,#ef4b3f 60%,#b3222d 100%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cm-up 1.1s .12s cubic-bezier(.16,1,.3,1) both,cm-sheen 6s 1.4s ease-in-out infinite}
.cm-lede{max-width:440px;font-size:18px;line-height:1.65;color:#b9b0ac;margin:0 0 30px;animation:cm-fade 1s .35s both}
.cm-hint{display:inline-flex;align-items:center;gap:12px;font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#8d8480;animation:cm-fade 1s .5s both}
.cm-hand{display:grid;place-items:center;width:40px;height:40px;border:1px solid #c9a96e55;border-radius:50%;color:#c9a96e;font-size:13px;letter-spacing:0;animation:cm-nudge 2.4s ease-in-out infinite}

.cm-frame{position:relative;width:100%;max-width:520px;justify-self:end;animation:cm-in 1.2s .15s cubic-bezier(.16,1,.3,1) both}
.cm-star{position:absolute;width:130%;left:-15%;top:-12%;fill:none;stroke:#c9a96e;stroke-width:.35;stroke-dasharray:2 2.4;opacity:.45;z-index:-1;animation:cm-spin 60s linear infinite}
.cm-stack{position:absolute;inset:0 0 72px;border:1px solid #3a2f2d;background:linear-gradient(160deg,#1a1011,#0d0b0b);z-index:-1;transition:transform .6s cubic-bezier(.16,1,.3,1)}
.cm-stack.s1{transform:rotate(-5deg) translate(-18px,8px)}
.cm-stack.s2{transform:rotate(4deg) translate(16px,4px);border-color:#b3222d55}
.cm-frame:hover .cm-stack.s1{transform:rotate(-8deg) translate(-30px,10px)}
.cm-frame:hover .cm-stack.s2{transform:rotate(7deg) translate(28px,6px)}
.cm-card{position:relative;padding:14px;background:#0f0c0c;border:1px solid #3a2f2d;box-shadow:0 40px 80px #000a,0 0 0 1px #00000080}
.cm-corner{position:absolute;width:26px;height:26px;border:2px solid #c9a96e;z-index:2;pointer-events:none}
.cm-corner.tl{top:-8px;left:-8px;border-right:0;border-bottom:0}
.cm-corner.tr{top:-8px;right:-8px;border-left:0;border-bottom:0}
.cm-corner.bl{bottom:-8px;left:-8px;border-right:0;border-top:0}
.cm-corner.br{bottom:-8px;right:-8px;border-left:0;border-top:0}

.committee-carousel{width:100%;margin:0}
.committee-carousel [data-slot=carousel-item]{padding-left:0}
.committee-carousel [data-slot=carousel-content]>div{margin-left:0}
.committee-carousel img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;background:#130b0b}
.carousel-controls{display:grid;grid-template-columns:44px 1fr auto 44px;align-items:center;gap:16px;margin-top:14px}
.carousel-controls>button{width:44px;height:44px;border:1px solid #463b39;background:#100e0e;color:#fff;display:grid;place-items:center;cursor:pointer;transition:background .2s,border-color .2s,transform .2s}
.carousel-controls>button:not(:disabled):hover{background:#b3222d;border-color:#b3222d;transform:translateY(-2px)}
.carousel-controls>button:disabled{opacity:.3;cursor:not-allowed}
.carousel-controls svg{width:18px}
.carousel-controls span{font-family:var(--font-display);font-size:20px;color:#c9a96e;letter-spacing:.06em}
.carousel-dots{display:flex;gap:7px;justify-content:center}
.carousel-dots button{width:7px;height:7px;padding:0;border:0;border-radius:99px;background:#514746;cursor:pointer;transition:width .35s cubic-bezier(.16,1,.3,1),background .3s}
.carousel-dots button.active{background:#ef4b3f;width:22px}

/* ---------- partners ---------- */
.pt{padding:110px 0 96px}
.pt-head{display:flex;align-items:end;justify-content:space-between;gap:40px;margin-bottom:54px}
.pt-head>p{max-width:360px;color:#b9b0ac;font-size:17px;line-height:1.65;margin:0}
.pt-rows{display:grid;gap:18px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.pt-row{overflow:hidden}
.pt-track{display:flex;width:max-content;animation:pt-scroll 42s linear infinite}
.pt-row.rev .pt-track{animation-direction:reverse;animation-duration:50s}
.pt-rows:hover .pt-track{animation-play-state:paused}
.pt-group{display:flex;flex:none;list-style:none;margin:0;padding:0}
.pt-tile{flex:none;width:230px;height:112px;margin:0 9px;display:grid;place-items:center;background:#f5f0ed;border-radius:14px;position:relative;overflow:hidden;transition:transform .35s cubic-bezier(.16,1,.3,1),box-shadow .35s}
.pt-tile.wide{width:270px}
.pt-tile:before{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#ffffffcc 50%,transparent 65%);transform:translateX(-120%);transition:transform .8s}
.pt-tile:hover{transform:translateY(-6px) rotate(-1deg);box-shadow:0 18px 36px #000a,0 0 0 2px #c9a96e}
.pt-tile:hover:before{transform:translateX(120%)}
.pt-tile img{max-width:72%;max-height:64px;object-fit:contain}
.pt-tile.tall img{max-height:92px}
.pt-word{display:flex;align-items:center;gap:10px;padding:0 18px;text-align:center}
.pt-word b{font-size:30px;line-height:.92;color:#0a0909;letter-spacing:.03em}
.pt-word b:first-letter{color:#b3222d}

/* ---------- keyframes ---------- */
@keyframes cm-up{from{transform:translateY(105%)}to{transform:none}}
@keyframes cm-fade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes cm-in{from{opacity:0;transform:translateY(40px) rotate(3deg)}to{opacity:1;transform:none}}
@keyframes cm-rule{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes cm-sheen{0%,100%{background-position:100% 0}50%{background-position:0 0}}
@keyframes cm-breathe{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
@keyframes cm-drift{from{transform:translateX(0)}to{transform:translateX(40px)}}
@keyframes cm-spin{to{rotate:360deg}}
@keyframes cm-nudge{0%,100%{transform:translateX(0)}30%{transform:translateX(-4px)}60%{transform:translateX(4px)}}
@keyframes pt-scroll{to{transform:translateX(-50%)}}

/* ---------- responsive ---------- */
@media(max-width:960px){
  .cm-grid{grid-template-columns:minmax(0,1fr);gap:48px}
  .cm-frame{justify-self:center}
}
@media(max-width:700px){
  .cm{padding:48px 0 80px}
  .cm-title{font-size:clamp(64px,19vw,96px)}
  .cm-lede{font-size:16px}
  .cm-hint{display:none}
  .cm-frame{max-width:100%;padding:0 6px}
  .cm-star{width:150%;left:-25%;top:-6%}
  .cm-stack.s1{transform:rotate(-3deg) translate(-6px,6px)}
  .cm-stack.s2{transform:rotate(2.5deg) translate(6px,4px)}
  .cm-card{padding:10px}
  .pt{padding:76px 0 84px}
  .pt-head{display:block;margin-bottom:36px}
  .pt-head>p{margin-top:18px}
  .pt-tile{width:170px;height:86px;margin:0 6px;border-radius:12px}
  .pt-tile.wide{width:200px}
  .pt-tile img{max-height:48px}
  .pt-tile.tall img{max-height:66px}
  .pt-word b{font-size:23px}
  .pt-rows{gap:12px}
}
@media(prefers-reduced-motion:reduce){
  .cm-glow,.cm-ghost,.cm-star,.cm-hand,.pt-track,.cm-title .red{animation:none}
  .pt-track{flex-wrap:wrap;width:auto;justify-content:center}
  .pt-group[aria-hidden]{display:none}
  .pt-row.rev{display:none}
  .pt-group{flex-wrap:wrap;justify-content:center;gap:12px 0}
}
`;
