export const contactStyles = `
.ct{overflow:hidden;padding-bottom:40px}
.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.ct [id]{scroll-margin-top:100px}

/* hero */
.ct-hero{position:relative;isolation:isolate;padding:72px 0 56px}
.ct-hero-bg{position:absolute;inset:0;z-index:-1;pointer-events:none}
.ct-orb{position:absolute;width:620px;height:620px;right:-140px;top:-220px;border-radius:50%;background:radial-gradient(circle,#b3222d4d,transparent 65%);animation:ct-breathe 8s ease-in-out infinite}
.ct-grid{position:absolute;inset:0;background-image:linear-gradient(#ffffff08 1px,transparent 1px),linear-gradient(90deg,#ffffff08 1px,transparent 1px);background-size:56px 56px;-webkit-mask-image:radial-gradient(ellipse at 70% 20%,#000,transparent 60%);mask-image:radial-gradient(ellipse at 70% 20%,#000,transparent 60%)}
.ct-crumb{margin:0 0 20px}.ct-crumb span{color:#5d5351;margin:0 6px}
.ct-title{font-size:clamp(64px,10vw,140px);line-height:.86;margin:0 0 26px}
.ct-l{display:block;overflow:hidden;padding-bottom:.03em}
.ct-l>span{display:inline-block;animation:ct-up 1s cubic-bezier(.16,1,.3,1) both}
.ct-l+.ct-l>span{animation-delay:.1s}
.ct-lede{max-width:560px;font-size:18px;line-height:1.65;color:#b9b0ac;margin:0 0 30px;animation:ct-fade .9s .3s both}
.ct-jump{display:flex;flex-wrap:wrap;gap:10px;animation:ct-fade .9s .45s both}
.ct-jump a{padding:10px 16px;border:1px solid #3a2f2d;border-radius:99px;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#d5ccca;transition:background .2s,border-color .2s,color .2s,transform .2s}
.ct-jump a:hover{background:#b3222d;border-color:#b3222d;color:#fff;transform:translateY(-2px)}

/* feature: teams + ramadan */
.ct-feature{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:20px;margin:10px 0 0}
.gi{position:relative;padding:34px;border:1px solid #3a2f2d;background:radial-gradient(500px circle at var(--mx,50%) var(--my,0%),#b3222d22,transparent 60%),linear-gradient(160deg,#151011,#0c0b0b);overflow:hidden}
.gi:before{content:"";position:absolute;inset:0 0 auto;height:3px;background:linear-gradient(90deg,#b3222d,#ef4b3f,#c9a96e)}
.gi-head h2{font-size:clamp(46px,5.4vw,74px);line-height:.88;margin:6px 0 14px}
.gi-head>p:last-child{color:#a29a96;margin:0 0 26px;max-width:460px;line-height:1.6}
.gi-teams{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
.gi-team{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:14px;padding:18px 16px 16px;text-align:left;border:1px solid #352b2a;background:#0f0c0c;color:#f5f0ed;cursor:pointer;transition:border-color .25s,background .25s,transform .25s cubic-bezier(.16,1,.3,1),box-shadow .25s}
.gi-team:hover{transform:translateY(-3px);border-color:#5a4542}
.gi-team.on{border-color:#ef4b3f;background:linear-gradient(160deg,#2a1214,#140c0d);box-shadow:0 12px 30px #b3222d33}
.gi-ico{display:grid;place-items:center;width:42px;height:42px;border:1px solid #4a3a38;color:#ef4b3f;transition:background .25s,color .25s,border-color .25s,transform .4s cubic-bezier(.16,1,.3,1)}
.gi-ico svg{width:20px;height:20px}
.gi-team.on .gi-ico{background:#b3222d;color:#fff;border-color:#b3222d;transform:rotate(-8deg) scale(1.06)}
.gi-txt b{display:block;font-size:26px;line-height:1;margin-bottom:6px}
.gi-txt small{display:block;color:#998f8b;font-size:13px;line-height:1.4}
.gi-tick{position:absolute;top:12px;right:12px;width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:#ef4b3f;color:#fff;transform:scale(0);transition:transform .35s cubic-bezier(.34,1.56,.64,1)}
.gi-tick svg{width:13px;height:13px;stroke-width:3}
.gi-team.on .gi-tick{transform:scale(1)}
.gi-foot{display:flex;align-items:center;gap:14px;margin-top:22px;padding-top:20px;border-top:1px solid #2a2222;flex-wrap:wrap}
.gi-sel{flex:1;min-width:200px;margin:0;color:#a29a96;font-size:14px;line-height:1.5}
.gi-sel b{color:#c9a96e;font-weight:800}
.gi-clear{display:inline-flex;align-items:center;gap:6px;background:none;border:0;color:#8d8480;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
.gi-clear svg{width:14px}
.gi-clear:hover{color:#fff}
.gi-apply{display:inline-flex;align-items:center;gap:10px;padding:16px 22px;background:#b3222d;color:#fff;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;transition:background .2s,transform .2s,box-shadow .2s}
.gi-apply svg{width:18px;transition:transform .25s}
.gi-apply:hover{background:#ef4b3f;transform:translateY(-2px);box-shadow:0 12px 26px #b3222d55}
.gi-apply:hover svg{transform:translate(3px,-3px)}

.rv{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;padding:34px;min-height:420px;border:1px solid #c9a96e55;background:linear-gradient(180deg,#0b1020 0%,#1a0f1c 55%,#2a0f12 100%);overflow:hidden}
.rv-sky{position:absolute;inset:0;z-index:-1}
.rv-sky i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;opacity:.3;animation:ct-twinkle 3s ease-in-out infinite}
.rv-moon{position:absolute;z-index:-1;top:26px;right:26px;width:110px;fill:#c9a96e;filter:drop-shadow(0 0 30px #c9a96e88);animation:ct-moon 7s ease-in-out infinite}
.rv-eye{display:flex;align-items:center;gap:8px;color:#c9a96e!important;margin:0}
.rv-eye svg{width:14px}
.rv h2{font-size:clamp(44px,4.6vw,64px);line-height:.88;margin:10px 0 14px;color:#fff}
.rv>p:not(.eyebrow){color:#d4c7bd;line-height:1.6;margin:0 0 24px;max-width:360px}
.rv-btn{align-self:flex-start;display:inline-flex;align-items:center;gap:10px;padding:16px 22px;background:linear-gradient(100deg,#c9a96e,#e8d3a3,#c9a96e);background-size:200% 100%;color:#1a0f0f;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;transition:background-position .5s,transform .2s,box-shadow .2s}
.rv-btn svg{width:18px}
.rv-soon{align-self:flex-start;display:inline-flex;align-items:center;gap:12px;padding:15px 20px;border:1.5px dashed #c9a96e;color:#e8d3a3;font-size:13px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;background:#c9a96e14}
.rv-soon i{width:8px;height:8px;border-radius:50%;background:#c9a96e;animation:rv-blink 1.6s ease-in-out infinite}
@keyframes rv-blink{0%,100%{opacity:.3;box-shadow:0 0 0 0 #c9a96e88}50%{opacity:1;box-shadow:0 0 0 6px #c9a96e00}}
.rv-btn:hover{background-position:100% 0;transform:translateY(-2px);box-shadow:0 12px 30px #c9a96e55}

/* section heads */
.ct-shead{margin:0 0 28px}.ct-shead .eyebrow{margin:0}
.ct-shead h2{font-size:clamp(46px,6vw,84px);line-height:.88;margin:6px 0 0}
.sl,.js,.hp{padding:70px 0 0}

/* bento */
.bento{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:minmax(190px,auto);gap:12px}
.bt{--c:#ef4b3f;position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:space-between;gap:16px;padding:22px;border:1px solid #2f2726;background:#0e0b0b;color:#f5f0ed;overflow:hidden;transition:transform .4s cubic-bezier(.16,1,.3,1),border-color .3s,box-shadow .4s}
.bt:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(120% 90% at 100% 0%,color-mix(in srgb,var(--c) 30%,transparent),transparent 60%);opacity:.35;transition:opacity .4s}
.bt:hover{transform:translateY(-5px);border-color:color-mix(in srgb,var(--c) 70%,transparent);box-shadow:0 24px 50px -20px color-mix(in srgb,var(--c) 60%,transparent)}
.bt:hover:before{opacity:1}
.bt-top{display:flex;justify-content:space-between;align-items:flex-start}
.bt-ico{display:grid;place-items:center;width:50px;height:50px;border-radius:14px;background:color-mix(in srgb,var(--c) 18%,#0e0b0b);color:var(--c);font-size:24px;transition:transform .5s cubic-bezier(.34,1.56,.64,1),background .3s,color .3s}
.bt:hover .bt-ico{transform:rotate(-10deg) scale(1.1);background:var(--c);color:#fff}
.bt-arr{width:22px;color:#5d5351;transition:transform .3s,color .3s}
.bt:hover .bt-arr{color:#fff;transform:translate(4px,-4px)}
.bt-copy b{display:block;font-size:30px;line-height:.95;margin-bottom:6px}
.bt-copy small{display:block;color:#9a908c;font-size:14px;line-height:1.45}
.bt-wa{--c:#25d366;grid-column:span 2;grid-row:span 2}
.bt-wa .bt-copy b{font-size:clamp(34px,3.4vw,48px)}
.wa-chat{display:flex;flex-direction:column;gap:8px;margin:auto 0;padding:18px;border-radius:18px;background:#0b141a;border:1px solid #1f2c33;max-width:380px}
.wa-b{margin:0;max-width:85%;padding:9px 12px;border-radius:12px;font-size:14px;line-height:1.3;opacity:0;transform:translateY(8px) scale(.96);animation:wa-pop 9s infinite}
.wa-b.in{align-self:flex-start;background:#202c33;color:#e9edef;border-top-left-radius:3px}
.wa-b.out{align-self:flex-end;background:#005c4b;color:#e9edef;border-top-right-radius:3px}
.wa-b:nth-child(2){animation-delay:.9s}.wa-b:nth-child(3){animation-delay:1.8s}
.wa-typing{align-self:flex-start;display:flex;gap:4px;margin:0;padding:10px 12px;border-radius:12px;background:#202c33;opacity:0;animation:wa-pop 9s 2.7s infinite}
.wa-typing i{width:6px;height:6px;border-radius:50%;background:#8696a0;animation:wa-dot 1s infinite}
.wa-typing i:nth-child(2){animation-delay:.15s}.wa-typing i:nth-child(3){animation-delay:.3s}
.bt-ig{--c:#e1306c;grid-column:span 2}
.bt-ig:after{content:"";position:absolute;inset:0;z-index:-2;padding:1px;background:linear-gradient(135deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:0;transition:opacity .4s}
.bt-ig:hover:after{opacity:1}
.bt-ig{flex-direction:row;flex-wrap:wrap;align-items:flex-end}
.bt-ig .bt-top{width:100%}
.bt-ig .bt-copy{flex:1;min-width:150px}
.ig-grid{display:grid;grid-template-columns:repeat(3,64px);gap:6px;order:3}
.ig-grid img{width:64px;height:64px;object-fit:cover;border-radius:8px;filter:grayscale(.6);transition:filter .4s,transform .4s cubic-bezier(.16,1,.3,1)}
.bt-ig:hover .ig-grid img{filter:none}
.bt-ig:hover .ig-grid img:nth-child(1){transform:rotate(-6deg) translateY(-6px)}
.bt-ig:hover .ig-grid img:nth-child(2){transform:translateY(-10px)}
.bt-ig:hover .ig-grid img:nth-child(3){transform:rotate(6deg) translateY(-6px)}
.bt-tt{--c:#25f4ee}
.bt-tt:hover .bt-ico{background:#111;color:#fff;text-shadow:none;filter:drop-shadow(-2px -2px 0 #25f4ee) drop-shadow(2px 2px 0 #fe2c55)}
.bt-yt{--c:#ff0033}
.bt-yt:hover .bt-ico{animation:yt-pulse 1.2s infinite}
.bt-fb{--c:#1877f2}
.bt-ml{--c:#c9a96e;grid-column:span 3;flex-direction:row;align-items:center;gap:26px}
.bt-ml .bt-copy{flex:1}
.ml-env{position:relative;flex:none;width:86px;height:58px;border:2px solid #c9a96e;border-radius:6px;background:#15110d}
.ml-flap{position:absolute;inset:-2px -2px auto;height:36px;background:linear-gradient(to bottom right,transparent 49%,#c9a96e 49%,#c9a96e 51%,transparent 51%) left/50% 100% no-repeat,linear-gradient(to bottom left,transparent 49%,#c9a96e 49%,#c9a96e 51%,transparent 51%) right/50% 100% no-repeat;transform-origin:top;transition:transform .5s cubic-bezier(.16,1,.3,1);z-index:2}
.ml-letter{position:absolute;left:10px;right:10px;top:8px;height:40px;background:#f5f0ed;border-radius:3px;transition:transform .5s cubic-bezier(.16,1,.3,1);background-image:linear-gradient(#c9a96e 2px,transparent 2px);background-size:100% 8px;background-position:0 8px;background-clip:content-box;padding:4px 8px;box-sizing:border-box}
.bt-ml:hover .ml-flap{transform:rotateX(180deg)}
.bt-ml:hover .ml-letter{transform:translateY(-26px)}
.ml-btn{flex:none;display:inline-flex;align-items:center;gap:8px;padding:14px 18px;background:#c9a96e;color:#1a0f0f;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;transition:transform .3s}
.ml-btn svg{width:16px}
.bt-ml:hover .ml-btn{transform:translateX(4px)}

/* join & support */
.js-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.js-card{position:relative;isolation:isolate;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);align-items:center;gap:20px;min-height:300px;padding:28px;overflow:hidden;color:#fff;transition:transform .45s cubic-bezier(.16,1,.3,1),box-shadow .45s}
.js-card:hover{transform:translateY(-6px)}
.js-mem{background:linear-gradient(135deg,#b3222d,#5e0f15);box-shadow:0 30px 60px -30px #b3222d}
.js-mem:hover{box-shadow:0 40px 70px -26px #ef4b3f}
.js-don{background:linear-gradient(135deg,#d8bb84,#9b7c45);color:#1a0f0f;box-shadow:0 30px 60px -30px #c9a96e}
.js-don:hover{box-shadow:0 40px 70px -26px #e8d3a3}
.js-card:before{content:"";position:absolute;inset:0;z-index:-1;background:repeating-linear-gradient(45deg,#ffffff08 0 2px,transparent 2px 14px)}
.js-visual{display:grid;place-items:center;perspective:800px}
.mini-card{position:relative;width:min(100%,220px);aspect-ratio:1.586;padding:16px;border-radius:14px;background:linear-gradient(135deg,#1a0d0e,#0a0909);border:1px solid #ffffff2a;box-shadow:0 20px 40px #0009;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;transform:rotateY(-18deg) rotateX(8deg) rotate(-4deg);transition:transform .7s cubic-bezier(.16,1,.3,1)}
.js-mem:hover .mini-card{transform:rotateY(10deg) rotateX(-4deg) rotate(2deg) scale(1.04)}
.mini-card img{position:absolute;top:14px;left:14px;width:30px;height:30px;object-fit:contain}
.mini-card b{font-size:26px;line-height:1;color:#fff}
.mini-card small{font-size:9px;letter-spacing:.18em;color:#c9a96e;font-weight:800}
.mc-chip{position:absolute;top:16px;right:16px;width:30px;height:22px;border-radius:5px;background:linear-gradient(135deg,#e8d3a3,#9b7c45)}
.mc-holo{position:absolute;inset:0;background:linear-gradient(115deg,transparent 30%,#ef4b3f44 45%,#c9a96e55 50%,#4f5bd544 55%,transparent 70%);background-size:250% 100%;background-position:100% 0;transition:background-position 1s;mix-blend-mode:screen}
.js-mem:hover .mc-holo{background-position:0 0}
.lantern{width:96px;color:#1a0f0f;animation:lantern-swing 4s ease-in-out infinite;transform-origin:50% 0}
.lantern .flame{fill:#fff3c4;filter:drop-shadow(0 0 10px #fff3c4);animation:flame 1.4s ease-in-out infinite alternate}
.js-tag{display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;opacity:.85}
.js-tag svg{width:14px}
.js-copy b{display:block;font-size:clamp(38px,3.8vw,54px);line-height:.9;margin:10px 0 12px}
.js-copy p{margin:0 0 20px;font-size:15px;line-height:1.55;opacity:.85}
.js-cta{display:inline-flex;align-items:center;gap:8px;padding:12px 16px;border:1.5px solid currentColor;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;transition:background .25s,color .25s}
.js-cta svg{width:16px;transition:transform .25s}
.js-mem:hover .js-cta{background:#fff;color:#b3222d;border-color:#fff}
.js-don:hover .js-cta{background:#1a0f0f;color:#e8d3a3;border-color:#1a0f0f}
.js-card:hover .js-cta svg{transform:translate(3px,-3px)}

/* handy stuff */
.hp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.hp-tile{position:relative;isolation:isolate;display:flex;flex-direction:column;min-height:240px;padding:24px;border:1px solid #2f2726;background:#0e0b0b;color:#f5f0ed;overflow:hidden;transition:border-color .3s,transform .4s cubic-bezier(.16,1,.3,1)}
.hp-tile:before{content:"";position:absolute;inset:auto 0 0;height:0;z-index:-1;background:linear-gradient(0deg,#b3222d,#7e161e);transition:height .5s cubic-bezier(.16,1,.3,1)}
.hp-tile:hover{border-color:#b3222d;transform:translateY(-4px)}
.hp-tile:hover:before{height:100%}
.hp-n{position:absolute;right:16px;top:6px;font-size:96px;line-height:1;color:transparent;-webkit-text-stroke:1px #3a2f2d;transition:-webkit-text-stroke-color .3s,transform .5s cubic-bezier(.16,1,.3,1)}
.hp-tile:hover .hp-n{-webkit-text-stroke-color:#ffffff55;transform:translateY(-6px)}
.hp-ico{display:grid;place-items:center;width:46px;height:46px;border:1px solid #4a3a38;color:#ef4b3f;margin-bottom:auto;transition:border-color .3s,color .3s}
.hp-ico svg{width:20px}
.hp-tile:hover .hp-ico{border-color:#fff8;color:#fff}
.hp-tile b{font-size:30px;line-height:.95;margin:30px 0 8px}
.hp-tile small{color:#9a908c;font-size:14px;line-height:1.5;max-width:300px;transition:color .3s}
.hp-tile:hover small{color:#f3d9d6}
.hp-arr{position:absolute;right:20px;bottom:20px;width:20px;color:#5d5351;transition:color .3s,transform .3s}
.hp-tile:hover .hp-arr{color:#fff;transform:translate(3px,-3px)}

/* say salaam */
.salaam{position:relative;margin:90px 0 0;padding:70px 0 20px;text-align:center;border-top:1px solid var(--border)}
.sa-marquee{position:absolute;left:50%;top:-1px;width:100vw;translate:-50% 0;overflow:hidden;background:#b3222d;padding:9px 0}
.sa-marquee>div{display:flex;width:max-content;animation:sa-scroll 30s linear infinite}
.sa-marquee span{font-family:var(--font-display);font-size:20px;letter-spacing:.06em;color:#fff;white-space:nowrap}
.salaam .eyebrow{margin:36px 0 6px}
.sa-title{font-size:clamp(70px,13vw,190px);line-height:.85;margin:0 0 24px;background:linear-gradient(180deg,#f5f0ed 40%,#5d5351);-webkit-background-clip:text;background-clip:text;color:transparent}
.sa-email{display:inline-flex;flex-direction:column;align-items:center;gap:8px;padding:18px 30px;border:1px dashed #5d5351;background:none;color:#f5f0ed;cursor:pointer;transition:border-color .3s,background .3s,transform .3s}
.sa-email span{font-family:inherit;font-weight:800;font-size:clamp(26px,3.8vw,48px);line-height:1.1;letter-spacing:-.01em;transition:color .3s}
.sa-email em{display:inline-flex;align-items:center;gap:7px;font-style:normal;font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#8d8480}
.sa-email em svg{width:14px}
.sa-email:hover{border-color:#ef4b3f;background:#140c0d;transform:scale(1.02)}
.sa-email:hover span{color:#ef4b3f}
.sa-email.ok{border-color:#3f8f5a;border-style:solid;background:#0f1a12}
.sa-email.ok em{color:#5fd08a}
.sa-open{display:flex;align-items:center;justify-content:center;gap:8px;margin:20px auto 0;width:max-content;color:#a29a96;font-size:13px;font-weight:700;border-bottom:1px solid #3a2f2d;padding-bottom:3px;transition:color .2s,border-color .2s}
.sa-open svg{width:15px}
.sa-open:hover{color:#fff;border-color:#ef4b3f}

@keyframes ct-up{from{transform:translateY(105%)}to{transform:none}}
@keyframes ct-fade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
@keyframes ct-breathe{0%,100%{transform:scale(1);opacity:.8}50%{transform:scale(1.1);opacity:1}}
@keyframes ct-twinkle{0%,100%{opacity:.15}50%{opacity:.9}}
@keyframes wa-pop{0%,4%{opacity:0;transform:translateY(8px) scale(.96)}10%,85%{opacity:1;transform:none}95%,100%{opacity:0;transform:translateY(-4px)}}
@keyframes wa-dot{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-3px);opacity:1}}
@keyframes yt-pulse{0%{box-shadow:0 0 0 0 #ff003399}100%{box-shadow:0 0 0 14px #ff003300}}
@keyframes lantern-swing{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(5deg)}}
@keyframes flame{from{opacity:.7;transform:scaleY(.9)}to{opacity:1;transform:scaleY(1.08)}}
@keyframes sa-scroll{to{transform:translateX(-50%)}}
@keyframes ct-moon{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-8px) rotate(0)}}

@media(max-width:960px){
  .ct-feature{grid-template-columns:minmax(0,1fr)}
  .rv{min-height:340px}
  .bento{grid-template-columns:repeat(2,minmax(0,1fr))}
  .bt-ml{grid-column:span 2}
  .js-grid{grid-template-columns:minmax(0,1fr)}
}
@media(max-width:700px){
  .ct-hero{padding:44px 0 36px}
  .ct-title{font-size:clamp(56px,16vw,88px)}
  .ct-lede{font-size:16px}
  .ct-jump{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-right:-12px;padding-right:12px}
  .ct-jump::-webkit-scrollbar{display:none}
  .ct-jump a{white-space:nowrap}
  .gi,.rv{padding:24px 20px}
  .gi-teams{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
  .gi-team{padding:14px 12px;gap:10px}
  .gi-ico{width:36px;height:36px}
  .gi-txt b{font-size:22px}
  .gi-txt small{font-size:12px}
  .gi-apply{width:100%;justify-content:center}
  .rv-moon{width:80px;top:18px;right:18px}
  .rv-btn,.rv-soon{align-self:stretch;justify-content:center}
  .sl,.js,.hp{padding-top:56px}
  .bento{gap:8px;grid-auto-rows:minmax(150px,auto)}
  .bt{padding:16px;gap:12px}
  .bt-ico{width:42px;height:42px;font-size:20px;border-radius:12px}
  .bt-copy b{font-size:24px}
  .bt-copy small{font-size:12px}
  .bt-wa{grid-row:auto}
  .bt-wa .bt-copy b{font-size:32px}
  .ig-grid{grid-template-columns:repeat(3,52px)}.ig-grid img{width:52px;height:52px}
  .bt-ml{flex-direction:column;align-items:flex-start;gap:14px}
  .ml-btn{align-self:stretch;justify-content:center}
  .js-card{grid-template-columns:minmax(0,1fr);padding:22px;min-height:0}
  .js-visual{justify-items:start}
  .mini-card{width:180px}
  .lantern{width:70px}
  .hp-grid{grid-template-columns:minmax(0,1fr)}
  .hp-tile{min-height:190px}
  .sa-email{padding:16px 14px;width:100%}
  .sa-email span{font-size:clamp(22px,7.4vw,34px)}
}
@media(prefers-reduced-motion:reduce){
  .ct-orb,.rv-sky i,.rv-moon,.ct-l>span,.ct-lede,.ct-jump,.lantern,.lantern .flame,.sa-marquee>div,.wa-typing i{animation:none}
  .wa-b,.wa-typing{animation:none;opacity:1;transform:none}
}
`;
