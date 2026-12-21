// Styles for "The Reel Room" (components/about/reel-room.tsx).
// Kept cheap on purpose: no backdrop-filter or filters over the playing video, no per-frame repaints.
export const reelStyles = `
.rr{position:relative;isolation:isolate;overflow:hidden;background:#070606;border-bottom:1px solid var(--border);padding-bottom:0}
.rr-ambient{position:absolute;inset:0;z-index:-2;pointer-events:none;overflow:hidden}
.rr-ambient img{position:absolute;left:35%;top:35%;width:30%;height:30%;object-fit:cover;filter:blur(12px) saturate(1.5) brightness(.45);transform:scale(3.8);animation:rr-amb 1.2s ease both}
.rr-ambient::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 55%,transparent 0,#070606cc 55%,#070606 85%),linear-gradient(#070606 0,transparent 22%,transparent 78%,#070606 100%)}
.rr-grain{position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.06;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}

.rr-head{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:56px;align-items:end;padding-top:84px}
.rr-eyebrow{display:flex;align-items:center;gap:12px;margin:0 0 20px;color:#c9a96e}
.rr-eyebrow span{width:34px;height:1px;background:#c9a96e}
.rr-title{font-size:clamp(64px,9vw,136px);margin:0;letter-spacing:.01em}
.rr-title .red{color:transparent;-webkit-text-stroke:1.5px #ef4b3f}
.rr-intro p{margin:0 0 26px;max-width:470px;font-size:17px;line-height:1.65;color:#b9b0ac}
.rr-stats{display:flex;margin:0;border:1px solid #2f2828;width:max-content;background:#0d0b0bee}
.rr-stats div{padding:12px 22px;border-left:1px solid #2f2828}
.rr-stats div:first-child{border-left:0}
.rr-stats dt{font-size:10px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#8d8480}
.rr-stats dd{margin:4px 0 0;font-family:var(--font-display);font-size:34px;line-height:1;color:#f3efec}

.rr-filters{display:flex;flex-wrap:wrap;gap:8px;margin:46px 0 0}
.rr-filters button{padding:10px 16px 10px 18px;border:1px solid #3a3131;background:#0f0c0c;color:#cfc6c2;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;cursor:pointer;transition:background .25s,border-color .25s,color .25s,transform .25s}
.rr-filters button sup{margin-left:6px;font-size:9px;color:#c9a96e;letter-spacing:0}
.rr-filters button:hover{border-color:#c9a96e;transform:translateY(-2px)}
.rr-filters button.on{background:#b3222d;border-color:#b3222d;color:#fff}
.rr-filters button.on sup{color:#ffd9b8}
.rr-filters button:focus-visible,.rr-stage:focus-visible,.rr-strip button:focus-visible,.rr-hit:focus-visible,.rr-tools button:focus-visible,.rr-nav:focus-visible{outline:2px solid #c9a96e;outline-offset:3px}

/* stage + coverflow */
.rr-stage{--w:clamp(250px,25vw,330px);--gap:calc(var(--w) * .62);position:relative;height:calc(var(--w) * 16 / 9 + 70px);margin-top:34px;perspective:1600px;touch-action:pan-y;user-select:none;outline:none}
.rr-track{position:absolute;inset:0;transform-style:preserve-3d}
.rr-card{position:absolute;left:50%;top:35px;width:var(--w);aspect-ratio:9/16;margin-left:calc(var(--w) / -2);overflow:hidden;background:#130b0b;border:1px solid #3a2f2d;backface-visibility:hidden;
  transform:translateX(calc(var(--o) * var(--gap))) translateZ(calc(var(--a) * -170px)) rotateY(calc(var(--o) * -16deg)) scale(calc(1 - var(--a) * .06));
  z-index:calc(10 - var(--a));transition:transform .75s cubic-bezier(.2,.9,.2,1),border-color .6s;box-shadow:0 30px 60px #000c}
.rr-card::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:#070606;opacity:calc(var(--a) * .22);transition:opacity .6s}
.rr-card.is-active{border-color:#c9a96e;box-shadow:0 50px 100px #000e,0 0 0 1px #c9a96e55,0 0 80px #b3222d40}
.rr-card video,.rr-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;pointer-events:none}
.rr-hit{position:absolute;inset:0;z-index:3;border:0;padding:0;background:transparent;cursor:pointer}
.rr-shade{position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(180deg,#000a 0,transparent 18%,transparent 48%,#000000e6 100%)}
.rr-card:not(.is-active) .rr-shade{background:linear-gradient(180deg,transparent 40%,#000d 100%)}
.rr-bar{position:absolute;top:12px;left:12px;right:12px;height:3px;background:#ffffff33;z-index:4;overflow:hidden}
.rr-bar span{display:block;height:100%;background:linear-gradient(90deg,#ef4b3f,#c9a96e);transform:scaleX(0);transform-origin:left;transition:transform .25s linear}
.rr-meta{position:absolute;left:0;right:0;bottom:0;z-index:2;padding:18px 18px 20px;pointer-events:none}
.rr-tag{display:inline-block;padding:4px 8px;margin-bottom:10px;background:#b3222d;color:#fff;font-size:9px;font-weight:800;letter-spacing:.18em;text-transform:uppercase}
.rr-meta h3{margin:0;font-size:clamp(26px,2.4vw,34px);line-height:.95;color:#fff;text-shadow:0 2px 20px #000}
.rr-card:not(.is-active) .rr-meta h3{font-size:22px}
.rr-meta p{margin:10px 0 0;font-size:13px;line-height:1.5;color:#e2d9d5;max-width:94%;animation:rr-fade .6s .2s both}
.rr-time{position:absolute;top:-10px;right:18px;font-family:var(--font-display);font-size:16px;color:#c9a96e;letter-spacing:.06em}
.rr-card:not(.is-active) .rr-time{top:auto;bottom:22px}
.rr-state{position:absolute;left:50%;top:50%;z-index:2;width:74px;height:74px;margin:-37px 0 0 -37px;display:grid;place-items:center;border-radius:50%;background:#000a;border:1px solid #ffffff55;color:#fff;opacity:0;transform:scale(.7);transition:opacity .3s,transform .3s;pointer-events:none}
.rr-state.show{opacity:1;transform:none}
.rr-state svg{width:28px;height:28px}
.rr-tools{position:absolute;top:26px;right:12px;z-index:4;display:flex;flex-direction:column;gap:8px}
.rr-tools button{width:40px;height:40px;display:grid;place-items:center;border:1px solid #ffffff40;border-radius:50%;background:#000a;color:#fff;cursor:pointer;transition:background .2s,transform .2s}
.rr-tools button:hover{background:#b3222d;transform:scale(1.08)}
.rr-tools button[aria-pressed=true]{background:#c9a96e;color:#120d0d;border-color:#c9a96e}
.rr-tools svg{width:17px}
.rr-nav{position:absolute;top:50%;z-index:20;width:54px;height:54px;margin-top:-27px;display:grid;place-items:center;border:1px solid #463b39;background:#0f0c0cee;color:#fff;cursor:pointer;transition:background .2s,border-color .2s,transform .2s}
.rr-nav:hover{background:#b3222d;border-color:#b3222d}
.rr-nav.prev{left:max(20px,calc(50% - var(--w) / 2 - 330px))}
.rr-nav.next{right:max(20px,calc(50% - var(--w) / 2 - 330px))}
.rr-nav.prev:hover{transform:translateX(-3px)}
.rr-nav.next:hover{transform:translateX(3px)}
.rr-nav svg{width:20px}

.rr-counter{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:20px;color:#c9a96e}
.rr-counter .display{font-size:26px;letter-spacing:.06em}
.rr-counter i{width:60px;height:1px;background:#c9a96e66}
.rr-counter b{margin-left:10px;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#8d8480;max-width:40vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

/* film strip */
.rr-strip-wrap{position:relative;margin-top:36px;background:#0d0b0b;border-top:1px solid #2a2525}
.rr-strip-wrap::before,.rr-strip-wrap::after{content:"";position:absolute;top:0;bottom:0;width:80px;z-index:2;pointer-events:none}
.rr-strip-wrap::before{left:0;background:linear-gradient(90deg,#0d0b0b,transparent)}
.rr-strip-wrap::after{right:0;background:linear-gradient(-90deg,#0d0b0b,transparent)}
.rr-strip{display:flex;gap:10px;padding:16px 50vw;overflow-x:auto;scrollbar-width:none}
.rr-strip::-webkit-scrollbar{display:none}
.rr-strip button{position:relative;flex:0 0 auto;width:64px;aspect-ratio:9/16;padding:0;border:1px solid #2f2828;background:#130b0b;cursor:pointer;overflow:hidden;opacity:.45;transition:opacity .3s,transform .4s cubic-bezier(.2,.9,.2,1),border-color .3s}
.rr-strip button:hover{opacity:.85}
.rr-strip button.on{opacity:1;border-color:#ef4b3f;transform:translateY(-4px) scale(1.12)}
.rr-strip img{width:100%;height:100%;object-fit:cover;display:block}
.rr-strip span{position:absolute;left:4px;bottom:3px;font-family:var(--font-display);font-size:13px;color:#fff;text-shadow:0 1px 6px #000}

/* theatre */
.rr-theatre{padding:0;border:0;background:transparent;max-width:100vw;max-height:100vh;width:100vw;height:100vh;color:var(--foreground)}
.rr-theatre::backdrop{background:#050404f5}
.rr-theatre[open]{animation:rr-fade .35s both}
.rr-theatre-in{position:relative;height:100%;display:flex;align-items:center;justify-content:center;gap:48px;padding:40px}
.rr-theatre video{height:min(86vh,calc((100vw - 80px) * 16 / 9));max-width:calc(100vw - 80px);aspect-ratio:9/16;background:#000;border:1px solid #3a2f2d}
.rr-theatre-side{max-width:320px}
.rr-theatre-side h3{font-size:56px;margin:0 0 14px}
.rr-theatre-side p{color:#b9b0ac;line-height:1.6;margin:0 0 28px}
.rr-theatre-nav{display:flex;align-items:center;gap:16px}
.rr-theatre-nav button,.rr-close{width:48px;height:48px;display:grid;place-items:center;border:1px solid #463b39;background:#100e0e;color:#fff;cursor:pointer;transition:background .2s}
.rr-theatre-nav button:hover,.rr-close:hover{background:#b3222d;border-color:#b3222d}
.rr-theatre-nav .display{font-size:22px;color:#c9a96e;letter-spacing:.06em}
.rr-theatre svg{width:20px}
.rr-close{position:absolute;top:22px;right:22px}

@keyframes rr-amb{from{opacity:0}to{opacity:1}}
@keyframes rr-fade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}

@media(max-width:960px){
  .rr-head{grid-template-columns:minmax(0,1fr);gap:26px;padding-top:64px}
  .rr-stage{--w:clamp(220px,40vw,300px);--gap:calc(var(--w) * .55)}
  .rr-theatre-in{flex-direction:column;gap:18px;padding:20px}
  .rr-theatre video{height:min(74vh,calc((100vw - 40px) * 16 / 9))}
  .rr-theatre-side{text-align:center;max-width:none}
  .rr-theatre-side h3{font-size:34px;margin:0}
  .rr-theatre-side p{display:none}
  .rr-theatre-nav{justify-content:center;margin-top:10px}
}
@media(max-width:700px){
  .rr-head{padding-top:48px}
  .rr-title{font-size:clamp(58px,17vw,90px)}
  .rr-intro p{font-size:15px}
  .rr-stats div{padding:10px 16px}
  .rr-stats dd{font-size:28px}
  .rr-filters{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:34px -20px 0;padding:2px 20px 6px}
  .rr-filters::-webkit-scrollbar{display:none}
  .rr-filters button{flex:0 0 auto}
  .rr-stage{--w:min(68vw,290px);--gap:calc(var(--w) * .78)}
  .rr-card{transform:translateX(calc(var(--o) * var(--gap))) translateZ(calc(var(--a) * -200px)) rotateY(calc(var(--o) * -10deg)) scale(calc(1 - var(--a) * .1))}
  .rr-nav{display:none}
  .rr-counter b{display:none}
  .rr-strip button{width:52px}
}
@media(prefers-reduced-motion:reduce){
  .rr-ambient img,.rr-meta p{animation:none}
  .rr-card{transition:none}
}
`;
