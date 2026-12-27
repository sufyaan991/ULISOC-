// Ayah of the day. Arabic set in Amiri Quran (self-hosted, Arabic subset only), everything else in the home world.
export const ayahStyles = String.raw`
@font-face{font-family:"Amiri Quran";src:url("/fonts/amiri-quran-arabic.woff2") format("woff2");font-display:swap;unicode-range:U+0600-06FF,U+0750-077F,U+0870-0891,U+0897-08E1,U+08E3-08FF,U+200C-200E,U+FB50-FDFF,U+FE70-FE74,U+FE76-FEFC}
.ay{position:relative;padding:var(--section-y) 0;border-top:1px solid var(--hx-line);overflow:hidden;isolation:isolate}
.ay-inner{position:relative;display:flex;flex-direction:column;align-items:center;text-align:center}
.ay-star{position:absolute;z-index:-1;left:50%;top:50%;width:min(720px,120vw);height:auto;translate:-50% -50%;overflow:visible}
.ay-star g{transform-origin:100px 100px;animation:ay-spin 90s linear infinite;animation-play-state:paused}
.ay.is-playing .ay-star g{animation-play-state:running}
.ay-star :is(rect,circle){fill:none;stroke-width:.4;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:0}
.ay-star .p{stroke:#d4b27a;opacity:.16}
.ay-star circle:not(.p){stroke:#c4413f;opacity:.14}
.ay-head{display:flex;align-items:baseline;gap:var(--s-3);color:var(--hx-soft);font-size:15px;font-weight:500}
.ay-label{margin:0;font:500 15px/1.4 var(--hx-body);color:var(--hx-gold)}
.ay-date:before{content:"·";margin-right:var(--s-3)}
.ay-card{margin:var(--s-6) 0 0;max-width:900px}
.ay-ar{margin:0;font:400 clamp(30px,4.2vw,52px)/2 "Amiri Quran","Amiri","Geeza Pro","Noto Naskh Arabic",serif;color:var(--hx-ink);text-wrap:balance}
.ay-w{display:inline-block;margin:0 .14em}
.ay-progress{display:block;width:min(280px,60%);height:1px;margin:var(--s-5) auto 0;background:var(--hx-line);overflow:hidden}
.ay-progress span{display:block;height:100%;background:var(--hx-gold);transform-origin:right;transition:transform .3s linear}
.ay-en{max-width:52ch;margin:var(--s-5) auto 0;color:var(--hx-muted);font:400 clamp(18px,1.7vw,22px)/1.6 var(--hx-display);letter-spacing:-.005em;text-wrap:pretty}
.ay-ref{margin-top:var(--s-4);color:var(--hx-soft);font-size:14px;font-weight:500}
.ay-actions{display:flex;gap:var(--s-3);margin-top:var(--s-6)}
.ay-btn{appearance:none;display:inline-flex;align-items:center;gap:var(--s-2);min-height:44px;padding:0 18px;border:1px solid var(--hx-line);background:transparent;color:var(--hx-ink);font:600 14px/1 var(--hx-body);cursor:pointer;transition:border-color .2s ease,background-color .2s ease,color .2s ease,transform .16s var(--ease-out)}
.ay-btn svg{width:16px;height:16px;stroke-width:1.75}
.ay-btn:active{transform:scale(.97)}
@media(hover:hover) and (pointer:fine){.ay-btn:hover{border-color:#5a5656;background:#ffffff08}}
.ay-listen[aria-pressed="true"]{border-color:var(--hx-gold);color:var(--hx-gold)}
.ay-listen svg{fill:currentColor}
.ay-credit{margin:var(--s-5) 0 0;color:var(--hx-soft);font-size:12px}

/* Words arrive right to left, one after another, then the meaning, then the reference. */
@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
  .motion-ready .ay-card[data-reveal]:not(.is-in){opacity:1}
  .hx .ay-card[data-reveal].is-in{animation:none}
  .motion-ready .ay-card:not(.is-in) :is(.ay-w,.ay-en,.ay-ref,.ay-progress){opacity:0}
  .ay-card.is-in .ay-w{animation:ay-word .8s var(--ease-out) calc(var(--i) * 70ms) backwards}
  .ay-card.is-in .ay-progress{animation:hx-fade .6s ease calc(var(--n,10) * 70ms + .2s) backwards}
  .ay-card.is-in .ay-en{animation:hx-rise .9s var(--ease-out) calc(var(--n,10) * 70ms + .25s) backwards}
  .ay-card.is-in .ay-ref{animation:hx-fade .7s ease calc(var(--n,10) * 70ms + .5s) backwards}
  .motion-ready .ay:not(:has(.ay-head.is-in)) .ay-star :is(rect,circle){stroke-dashoffset:1}
  .ay-star :is(rect,circle){transition:stroke-dashoffset 2.4s var(--ease-io)}
}
@keyframes ay-word{from{opacity:0;transform:translateY(.35em);filter:blur(6px)}}
@keyframes ay-spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.ay-star g{animation:none}}
@media(max-width:760px){
  .ay-ar{line-height:1.9}
  .ay-actions{width:100%}
  .ay-btn{flex:1;justify-content:center}
}
`;
