export const eventShowcaseStyles = `
.ev{position:relative;padding:110px 0 120px;border-bottom:1px solid var(--border);background:radial-gradient(ellipse 60% 50% at 70% 55%,#b3222d1f,transparent 70%)}
.ev-grid{display:grid;grid-template-columns:minmax(0,.62fr) minmax(0,1.38fr);gap:56px;align-items:center}
.ev .section-title{font-size:clamp(48px,5.4vw,80px)}
.ev-head p:last-child{color:#b9b0ac;font-size:17px;line-height:1.65;margin:22px 0 0;max-width:340px}
.ev-stage{position:relative;padding:0 0 0;perspective:1600px}
.ev-orbit{position:absolute;width:86%;aspect-ratio:1;left:7%;top:50%;translate:0 -54%;border-radius:50%;border:1px dashed #c9a96e40;z-index:-1;animation:ev-spin 80s linear infinite}
.ev-orbit:before{content:"";position:absolute;width:10px;height:10px;border-radius:50%;background:#c9a96e;top:-5px;left:50%;box-shadow:0 0 18px #c9a96e}

.ev-devices{position:relative;padding-bottom:40px;transform-style:preserve-3d;transform:rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg));transition:transform .6s cubic-bezier(.16,1,.3,1)}
.ev-devices:after{content:"";position:absolute;left:4%;right:16%;bottom:8px;height:40px;border-radius:50%;background:radial-gradient(ellipse,#000e,transparent 70%);filter:blur(8px);z-index:-1}
.ev-laptop{position:relative;width:84%;transform-origin:50% 100%;transform:rotateX(24deg) translateY(50px);opacity:0;transition:transform 1.3s cubic-bezier(.16,1,.3,1),opacity .9s}
.ev-laptop:before{content:"";position:absolute;inset:6% 4% 10%;background:radial-gradient(ellipse,#ef4b3f40,transparent 70%);filter:blur(50px);z-index:-1;opacity:.9}
.ev-stage.is-in .ev-laptop{transform:none;opacity:1}
.ev-lid{position:relative;padding:3px;border-radius:22px 22px 8px 8px;background:linear-gradient(160deg,#77716f,#3a3637 30%,#2a2728 70%,#5c5658);box-shadow:0 40px 80px #000c,0 0 0 1px #00000099}
.ev-screen{position:relative;padding:18px 12px 12px;border-radius:19px 19px 6px 6px;background:#050505;box-shadow:inset 0 0 0 1px #ffffff10}
.ev-screen:before{content:"";position:absolute;top:6px;left:50%;width:6px;height:6px;translate:-50% 0;border-radius:50%;background:radial-gradient(circle at 35% 35%,#3c4a66,#0a0d14 70%);box-shadow:0 0 0 1px #1a1a1a}
.ev-glare{position:absolute;inset:0;z-index:5;pointer-events:none;border-radius:inherit;background:linear-gradient(115deg,transparent 30%,#ffffff14 42%,#ffffff05 50%,transparent 58%);background-size:250% 100%;background-position:120% 0;transition:background-position 2.4s .4s cubic-bezier(.16,1,.3,1)}
.ev-stage.is-in .ev-glare{background-position:-20% 0}
.ev-bar{border-radius:5px 5px 0 0;display:flex;align-items:center;gap:12px;padding:9px 12px;background:#151213;border-bottom:1px solid #2a2425;font-size:11px}
.ev-dots{display:flex;gap:6px}.ev-dots i{width:9px;height:9px;border-radius:50%;background:#3a3334}.ev-dots i:first-child{background:#ef4b3f}.ev-dots i:nth-child(2){background:#c9a96e}
.ev-url{flex:1;text-align:center;color:#8d8480;background:#0b0909;border-radius:99px;padding:4px 12px;letter-spacing:.06em;max-width:260px;margin:0 auto}
.ev-live{display:flex;align-items:center;gap:6px;color:#c9a96e;font-weight:800;letter-spacing:.12em;text-transform:uppercase;font-size:9px}
.ev-live b{width:7px;height:7px;border-radius:50%;background:#ef4b3f;animation:ev-pulse 1.6s infinite}
.ev-view{position:relative;aspect-ratio:16/10;overflow:hidden;border-radius:0 0 4px 4px;background:#0a0909}
.ev-shot{position:absolute;inset:0;margin:0;opacity:0;transition:opacity 1s ease}
.ev-shot.is-on{opacity:1}
.ev-shot img{position:absolute;inset:0;width:100%;height:100%}
.ev-shot-bg{object-fit:cover;filter:blur(26px) brightness(.45) saturate(1.2);transform:scale(1.25)}
.ev-shot-img{object-fit:contain;transform:scale(1)}
.ev-shot.is-on .ev-shot-img{animation:ev-ken 6s ease-out both}
.ev-view:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,#000c);pointer-events:none}
.ev-caption{position:absolute;left:22px;bottom:18px;z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:8px;animation:ev-cap .8s cubic-bezier(.16,1,.3,1) both}
.ev-tag{background:#b3222d;color:#fff;font-size:10px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;padding:5px 9px}
.ev-caption strong{font-size:clamp(28px,3.6vw,48px);line-height:.9;color:#fff;text-shadow:0 4px 24px #000}
.ev-count{position:absolute;left:18px;top:14px;z-index:2;font-size:30px;color:#fff;text-shadow:0 2px 14px #000}
.ev-count small{font-size:16px;color:#c9a96e}
.ev-base{position:relative;height:18px;margin:0 -8%;background:linear-gradient(180deg,#8a8486 0,#575254 8%,#3b3739 30%,#232022 70%,#141213);border-radius:3px 3px 22px 22px/3px 3px 16px 16px;box-shadow:inset 0 1px #ffffff40,0 20px 30px #000c}
.ev-base span{position:absolute;left:50%;top:0;width:15%;height:7px;translate:-50% 0;background:linear-gradient(180deg,#1d1b1c,#2f2c2d);border-radius:0 0 10px 10px;box-shadow:inset 0 -1px #ffffff1a}

.ev-phone{position:absolute;right:0;bottom:6px;width:26%;aspect-ratio:9/19.3;padding:3px;border-radius:42px;background:linear-gradient(140deg,#8d8789,#3b3738 25%,#262324 60%,#6a6466);box-shadow:-30px 40px 70px #000d,0 0 0 1px #000;opacity:0;transform:translate(60px,30px) rotate(14deg) translateZ(60px);transition:transform 1.4s .25s cubic-bezier(.16,1,.3,1),opacity 1s .25s}
.ev-phone:before,.ev-phone:after{content:"";position:absolute;width:3px;border-radius:2px;background:linear-gradient(90deg,#4a4547,#8d8789)}
.ev-phone:before{right:-3px;top:26%;height:14%}
.ev-phone:after{left:-3px;top:20%;height:9%;box-shadow:0 44px 0 #6a6466}
.ev-stage.is-in .ev-phone{opacity:1;transform:rotate(-5deg) translateZ(60px);animation:ev-float 6s 1.8s ease-in-out infinite}
.ev-notch{position:absolute;z-index:6;top:14px;left:50%;translate:-50% 0;width:32%;height:16px;border-radius:99px;background:#000;box-shadow:inset -10px 0 0 -6px #0f1626}
.ev-phone-screen{position:relative;width:100%;height:100%;border-radius:39px;border:6px solid #050505;overflow:hidden;background:#000;box-shadow:inset 0 0 0 1px #ffffff12}
.ev-phone-screen .ev-shot-img{object-fit:cover}
.ev-phone-screen:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#0009,transparent 22%,transparent 70%,#000b);pointer-events:none}
.ev-stories{position:absolute;z-index:3;top:38px;left:10px;right:10px;display:flex;gap:3px}
.ev-stories span{flex:1;height:2px;border-radius:2px;background:#ffffff40;overflow:hidden;position:relative}
.ev-stories span:after{content:"";position:absolute;inset:0;background:#fff;transform:scaleX(0);transform-origin:left}
.ev-stories span.done:after{transform:scaleX(1)}
.ev-stories span.run:after{animation:ev-story linear forwards;animation-duration:inherit}
.ev-phone-cap{position:absolute;z-index:3;left:12px;right:12px;bottom:16px;display:grid;grid-template-columns:auto 1fr;align-items:center;column-gap:7px;color:#fff;font-size:10px;font-weight:800}
.ev-phone-cap img{grid-row:span 2;width:24px;height:24px;border-radius:50%;background:#0a0909;border:1.5px solid #ef4b3f;object-fit:contain;padding:2px}
.ev-phone-cap em{font-style:normal;font-weight:500;color:#ddd;font-size:10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}

.ev-controls{display:flex;align-items:center;gap:10px;margin:22px 0 0;width:86%;justify-content:center}
.ev-controls>button{flex:none;width:40px;height:40px;display:grid;place-items:center;border:1px solid #463b39;background:#100e0e;color:#fff;cursor:pointer;transition:background .2s,border-color .2s}
.ev-controls>button:hover{background:#b3222d;border-color:#b3222d}
.ev-controls svg{width:17px}
.ev-play{border-radius:50%}
.ev-grid>*,.cm-grid>*{min-width:0}
.ev-thumbs{min-width:0;display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding:4px}
.ev-thumbs::-webkit-scrollbar{display:none}
.ev-thumbs button{flex:none;width:52px;height:38px;padding:0;border:1px solid #3a2f2d;background:#000;cursor:pointer;opacity:.5;transition:opacity .3s,transform .3s,border-color .3s}
.ev-thumbs button img{width:100%;height:100%;object-fit:cover;display:block}
.ev-thumbs button:hover{opacity:.85}
.ev-thumbs button.on{opacity:1;border-color:#ef4b3f;transform:translateY(-3px);box-shadow:0 6px 16px #b3222d55}

@keyframes ev-ken{from{transform:scale(1)}to{transform:scale(1.06)}}
@keyframes ev-cap{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
@keyframes ev-pulse{0%{box-shadow:0 0 0 0 #ef4b3f99}100%{box-shadow:0 0 0 8px #ef4b3f00}}
@keyframes ev-float{0%,100%{transform:rotate(-5deg) translateY(0) translateZ(60px)}50%{transform:rotate(-3deg) translateY(-12px) translateZ(60px)}}
@keyframes ev-story{to{transform:scaleX(1)}}
@keyframes ev-spin{to{rotate:360deg}}
@media(max-width:960px){
  .ev-grid{grid-template-columns:minmax(0,1fr);gap:48px}
  .ev-head p:last-child{max-width:520px}
}
@media(max-width:700px){
  .ev{padding:76px 0 84px}
  .ev-laptop{width:92%}
  .ev-lid{padding:2px;border-radius:13px 13px 5px 5px}
  .ev-screen{padding:11px 6px 6px;border-radius:11px 11px 4px 4px}
  .ev-screen:before{top:4px;width:4px;height:4px}
  .ev-bar{padding:6px 8px;gap:8px}
  .ev-url{font-size:9px;padding:3px 8px}
  .ev-live{display:none}
  .ev-caption{left:12px;bottom:10px;gap:5px}
  .ev-tag{font-size:8px;padding:3px 6px}
  .ev-count{font-size:20px;left:10px;top:8px}.ev-count small{font-size:12px}
  .ev-base{height:11px}
  .ev-phone{width:31%;right:-2%;bottom:4px;border-radius:24px;padding:2px}
  .ev-phone:after{height:7%;box-shadow:none}
  .ev-phone-screen{border-radius:22px;border-width:4px}
  .ev-notch{top:8px;height:9px;width:30%}
  .ev-stories{top:22px;left:7px;right:7px}
  .ev-phone-cap{left:7px;right:7px;bottom:9px;font-size:8px}
  .ev-phone-cap img{width:16px;height:16px}
  .ev-phone-cap em{font-size:8px}
  .ev-controls{width:100%;margin-top:18px;gap:6px}
  .ev-thumbs button{width:42px;height:32px}
}
@media(prefers-reduced-motion:reduce){
  .ev-orbit{animation:none}
  .ev-devices{transform:none}
  .ev-stage.is-in .ev-phone{animation:none}
  .ev-shot.is-on .ev-shot-img{animation:none}
}
`;
