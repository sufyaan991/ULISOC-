// Friendlier home layer: greeting, floating chips, welcome band, photo stack, polaroid fan, join cards.
// Rounded corners and soft shadows here on purpose: these are the warm, hand-placed moments of the page.
export const homeFriendlyStyles = String.raw`
.hx{--r:16px}

/* Hero greeting + chips around the arch */
.hx-greet{display:flex;align-items:baseline;gap:var(--s-3);margin:0 0 var(--s-4);color:var(--hx-soft);font-size:15px;font-weight:500}
.hx-greet span{font:500 22px/1 var(--hx-display);color:var(--hx-gold)}
.hx-chip{position:absolute;z-index:2;display:inline-flex;align-items:center;gap:var(--s-2);padding:10px 16px 10px 12px;border:1px solid #3a3737;border-radius:999px;background:#1f1d1dee;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:0 14px 30px -14px #000;color:var(--hx-ink);font-size:14px;font-weight:600;white-space:nowrap}
.hx-chip svg{width:16px;height:16px;stroke-width:1.75;color:var(--hx-gold)}
.hx-chip-tl{left:-26%;top:12%}
.hx-chip-r{right:-16%;top:40%}
.hx-chip-bl{left:-30%;bottom:26%}
.hx-chip-br{right:-4%;bottom:10%}

/* Welcome band: three drifting rows */
.wb{position:relative;overflow:hidden;padding:var(--s-5) 0;border-block:1px solid var(--hx-line);background:#171616;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.wb-row{display:flex;width:max-content}
.wb-track{display:flex;flex:none}
.wb-item{display:inline-flex;align-items:center;gap:var(--s-5);padding-right:var(--s-5);white-space:nowrap;font:500 clamp(20px,2.2vw,30px)/1.6 var(--hx-display);color:var(--hx-muted)}
.wb-word{display:inline-block;transition:color .2s ease,transform .25s var(--ease-out)}
.wb-item i{font-style:normal;font-size:.45em;color:var(--hx-red-text);display:inline-block;transition:transform .4s var(--ease-out),color .2s ease}
.wb-key .wb-word{color:var(--hx-red-text)}
.wb-key i{color:var(--hx-gold)}
@media(hover:hover) and (pointer:fine){
  .wb-item:hover .wb-word{color:var(--hx-ink);transform:translateY(-3px)}
  .wb-key:hover .wb-word{color:var(--hx-gold)}
  .wb-item:hover i{transform:rotate(180deg) scale(1.6);color:var(--hx-gold)}
}

/* Welcome: statement + photo stack */
.wl{padding:var(--section-y) 0}
.wl-inner{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:var(--s-8);align-items:center}
.wl-kicker{display:inline-flex;align-items:center;gap:var(--s-2);margin:0 0 var(--s-5);padding:8px 14px;border:1px solid #d4b27a4d;border-radius:999px;color:var(--hx-gold);font-size:14px;font-weight:600}
.wl-kicker svg{width:15px;height:15px}
.wl-statement{margin:0;font:500 clamp(30px,3.3vw,46px)/1.25 var(--hx-display);letter-spacing:-.015em;color:var(--hx-ink);text-wrap:pretty}
.wl-statement em{font-style:normal;color:var(--hx-red-text)}
.wl-key{padding:0 .08em;margin:0 -.08em;-webkit-box-decoration-break:clone;box-decoration-break:clone;background:linear-gradient(var(--hx-gold),var(--hx-gold)) 0 100%/100% 3px no-repeat;transition:background-size .5s var(--ease-out),color .3s ease;cursor:default}
@media(hover:hover) and (pointer:fine){.wl-key:hover{background-size:100% 100%;color:var(--hx-ground)}}
@media(prefers-reduced-motion:no-preference){
  .motion-ready .wl-statement:not(.is-in) .wl-key{background-size:0% 3px}
  .wl-statement.is-in .wl-key{transition:background-size .9s var(--ease-io) .7s,color .3s ease}
  .wl-statement.is-in .wl-key:hover{transition:background-size .5s var(--ease-out),color .3s ease .05s}
}
.wl-link{display:inline-flex;align-items:center;gap:var(--s-2);margin-top:var(--s-6);padding-bottom:3px;border-bottom:1px solid var(--hx-line);color:var(--hx-ink);font-size:16px;font-weight:600;transition:border-color .2s ease}
.wl-link svg{width:18px;height:18px;transition:translate .25s var(--ease-out)}
@media(hover:hover) and (pointer:fine){.wl-link:hover{border-color:var(--hx-red-text)}.wl-link:hover svg{translate:3px 0}}
.wl-stack{position:relative;height:480px}
.wl-photo{position:absolute;margin:0;overflow:hidden;border-radius:var(--r);box-shadow:0 30px 60px -30px #000,0 0 0 1px #ffffff14;rotate:var(--rot);transition:rotate .5s var(--ease-out),scale .5s var(--ease-out),box-shadow .5s var(--ease-out)}
.wl-photo img{display:block;width:100%;height:100%;object-fit:cover}
.wl-photo figcaption{position:absolute;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:#141414d9;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:var(--hx-ink);font-size:13px;font-weight:600}
.wl-photo-0{--rot:-5deg;left:0;top:40px;width:60%;aspect-ratio:4/3;z-index:2}
.wl-photo-1{--rot:6deg;right:0;top:0;width:50%;aspect-ratio:4/5;z-index:1}
.wl-photo-2{--rot:-2deg;left:24%;bottom:0;width:56%;aspect-ratio:16/10;z-index:3}
.wl-photo-1 figcaption{top:12px;bottom:auto}
@media(hover:hover) and (pointer:fine){.wl-photo:hover{rotate:0deg;scale:1.04;z-index:4;box-shadow:0 40px 70px -30px #000,0 0 0 1px #ffffff26}}

/* Who turns up: polaroid fan + hadith */
.wt{padding:var(--section-y) 0;border-top:1px solid var(--hx-line);overflow:hidden}
.wt-inner{display:flex;flex-direction:column;align-items:center;text-align:center}
.wt-title{font-size:clamp(36px,4.6vw,64px)}
.wt-sub{max-width:44ch;margin:var(--s-4) 0 0;color:var(--hx-muted);font-size:18px;line-height:1.6}
.wt-fan{display:flex;justify-content:center;align-items:flex-start;margin:var(--s-8) 0 var(--s-7);padding:0 var(--s-6)}
.wt-card{flex:none;width:210px;margin:0 -12px;padding:10px 10px 0;border-radius:6px;background:#f2ede8;box-shadow:0 26px 50px -24px #000;rotate:calc(var(--i) * 7deg);translate:0 calc(max(var(--i), var(--i) * -1) * 16px);transition:translate .45s var(--ease-out),rotate .45s var(--ease-out),scale .45s var(--ease-out)}
.wt-card img{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:3px}
.wt-card figcaption{padding:12px 4px 14px;color:#2a2424;font:500 16px/1.2 var(--hx-display)}
.wt-card:nth-child(3){z-index:3}
.wt-card:nth-child(2),.wt-card:nth-child(4){z-index:2}
@media(hover:hover) and (pointer:fine){.wt-card:hover{z-index:5;rotate:0deg;translate:0 -18px;scale:1.06}}
.wt-quote{max-width:640px;margin:0;padding:var(--s-6) var(--s-7);border:1px solid var(--hx-line);border-radius:var(--r);background:var(--hx-raised)}
.wt-quote p{margin:0;color:var(--hx-ink);font:500 clamp(19px,1.8vw,23px)/1.5 var(--hx-display)}
.wt-quote cite{display:block;margin-top:var(--s-4);color:var(--hx-gold);font-size:14px;font-style:normal;font-weight:600}

/* Join cards on the red field */
.jc{position:relative;isolation:isolate;padding:var(--section-y) 0;background:var(--hx-red-field);overflow:hidden}
.jc:before{content:"";position:absolute;z-index:-1;inset:0;opacity:.12;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'%3E%3Cg stroke='%23f6ece4' fill='none'%3E%3Ccircle r='32'/%3E%3Ccircle cx='64' r='32'/%3E%3Ccircle cy='64' r='32'/%3E%3Ccircle cx='64' cy='64' r='32'/%3E%3Ccircle cx='32' cy='32' r='32'/%3E%3C/g%3E%3C/svg%3E") 0 0/120px 120px;-webkit-mask-image:radial-gradient(ellipse at 50% 0%,#000,transparent 75%);mask-image:radial-gradient(ellipse at 50% 0%,#000,transparent 75%)}
.jc-title{color:#f6ece0}
.jc-soft{color:#f7c6b8}
.jc-grid{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr) minmax(0,1fr);gap:var(--s-4);margin-top:var(--s-7)}
.jc-card{display:flex;flex-direction:column;align-items:flex-start;padding:var(--s-6);border:1px solid #ffffff26;border-radius:var(--r);background:#ffffff0f;color:#f6ece0;transition:transform .35s var(--ease-out),background-color .3s ease}
@media(hover:hover) and (pointer:fine){.jc-card:hover{transform:translateY(-4px);background:#ffffff17}}
.jc-ico{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#f6ece0;color:var(--hx-red-field)}
.jc-ico svg{width:20px;height:20px;stroke-width:1.75}
.jc-card h3{margin:var(--s-5) 0 0;font:600 26px/1.15 var(--hx-display);letter-spacing:-.01em}
.jc-card p{margin:var(--s-3) 0 0;color:#f6e3ddd9;font-size:16px;line-height:1.55}
.jc-actions{display:flex;flex-wrap:wrap;gap:var(--s-3);margin-top:auto;padding-top:var(--s-6)}
.jc-btn-line{border:1px solid #f6ece080;color:#f6ece0}
.jc-btn-line:hover,.jc-btn-line:focus-visible{border-color:#f6ece0;background:#ffffff14}
.jc-link{display:inline-flex;align-items:center;gap:var(--s-2);margin-top:auto;padding-top:var(--s-6);color:#f6ece0;font-weight:600;font-size:16px}
.jc-link svg{width:18px;height:18px;transition:translate .25s var(--ease-out)}
@media(hover:hover) and (pointer:fine){.jc-link:hover svg{translate:4px 0}}

/* ---------- Motion ---------- */
@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
  .hx-greet{animation:hx-rise .8s var(--ease-out) .05s backwards}
  .hx-chip{animation:chip-in .7s var(--ease-out) calc(1.5s + var(--i) * 130ms) backwards,chip-float 6s ease-in-out calc(2.2s + var(--i) * .9s) infinite}
  .wb-track{animation:wb-roll 50s linear infinite}
  @media(hover:hover) and (pointer:fine){.wb:hover .wb-track{animation-play-state:paused}}

  .hx .wl-stack[data-reveal].is-in{animation:none}
  .motion-ready .wl-stack:not(.is-in) .wl-photo{opacity:0}
  .wl-stack.is-in .wl-photo{animation:photo-land 1s var(--ease-out) calc(var(--i) * 140ms) backwards}

  .hx .wt-fan[data-reveal].is-in{animation:none}
  .motion-ready .wt-fan:not(.is-in) .wt-card{opacity:0}
  .wt-fan.is-in .wt-card{animation:fan-deal 1s var(--ease-out) calc(.1s + (var(--i) + 2) * 90ms) backwards}

  .hx .jc-title[data-reveal]:not(.is-in){opacity:1}
}
@keyframes chip-in{from{opacity:0;transform:scale(.85) translateY(8px)}}
@keyframes chip-float{0%,100%{translate:0 0}50%{translate:0 -7px}}
@keyframes wb-roll{to{transform:translateX(-100%)}}
@keyframes photo-land{from{opacity:0;translate:0 48px;rotate:0deg;scale:.9}}
@keyframes fan-deal{from{opacity:0;rotate:0deg;translate:calc(var(--i) * -110%) 40px}}
@media(prefers-reduced-motion:reduce){.wb-track{animation:none}.wb-word,.wb-item i{transition:color .2s ease}.wb-item:hover .wb-word,.wb-item:hover i{transform:none}}

/* ---------- Responsive ---------- */
@media(max-width:1180px){.hx-chip-tl{left:-12%}.hx-chip-bl{left:-16%}.hx-chip-r{right:-8%}}
@media(max-width:960px){
  .hx-chip-tl{left:-30%}.hx-chip-bl{left:-34%}.hx-chip-r{right:-30%}.hx-chip-br{right:-24%}
  .wl-inner{grid-template-columns:1fr;gap:var(--s-7)}
  .wl-stack{height:420px;max-width:560px}
  .jc-grid{grid-template-columns:1fr}
}
@media(max-width:760px){
  .hx-chip{font-size:12px;padding:7px 12px 7px 9px}
  .hx-chip svg{width:13px;height:13px}
  .hx-chip-tl{left:-40%;top:8%}
  .hx-chip-br{right:-38%;bottom:12%}
  .hx-chip-r,.hx-chip-bl{display:none}
  .wb-item{font-size:18px}
  .wl-stack{height:330px}
  .wt-fan{margin:var(--s-7) 0 var(--s-6)}
  .wt-card{width:150px;margin:0 -14px;padding:7px 7px 0}
  .wt-card:first-child,.wt-card:last-child{display:none}
  .wt-card figcaption{font-size:11px;padding:8px 2px 10px}
  .wt-quote{padding:var(--s-5)}
  .wt-sub{font-size:16px}
}
`;
