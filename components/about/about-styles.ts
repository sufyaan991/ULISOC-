// About: friendly hero, committee as turn-over cards, reels, prayer rooms.
export const aboutStyles = String.raw`
.hx.ab{--font-display:var(--hx-display);--border:var(--hx-line);--r:16px;overflow:hidden}
.ab-hero{padding:var(--s-8) 0 var(--section-y)}
.ab-title{font-size:clamp(56px,7.4vw,104px)}
.ab-lede{max-width:42ch;margin:var(--s-5) 0 0;color:var(--hx-muted);font-size:clamp(17px,1.4vw,19px);line-height:1.6}
.ab-jump{display:flex;flex-wrap:wrap;gap:var(--s-2);margin:var(--s-6) 0 0;padding:0;list-style:none}
.ab-jump a{display:inline-flex;align-items:center;gap:var(--s-2);padding:10px 16px;border:1px solid var(--hx-line);border-radius:999px;color:var(--hx-ink);font-size:14px;font-weight:600;transition:border-color .2s ease,background-color .2s ease,transform .25s var(--ease-out)}
.ab-jump svg{width:15px;height:15px;color:var(--hx-gold)}
.ab-jump a:active{transform:scale(.97)}
@media(hover:hover) and (pointer:fine){.ab-jump a:hover{border-color:var(--hx-red-text);background:#241b1b;transform:translateY(-2px)}}

/* Committee: names list + slide deck */
.cmt{padding:var(--section-y) 0;border-top:1px solid var(--hx-line)}
.cmt-inner{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr);gap:var(--s-8);align-items:center}
.cmt-title{font-size:clamp(44px,5.4vw,76px)}
.cmt-intro{max-width:40ch;margin:var(--s-4) 0 0;color:var(--hx-muted);font-size:17px;line-height:1.6}
.cmt-names{display:grid;grid-template-columns:1fr 1fr;gap:0 var(--s-5);margin:var(--s-6) 0 0;padding:0;list-style:none}
.cmt-names button{appearance:none;position:relative;width:100%;display:grid;grid-template-columns:28px 1fr;align-items:baseline;gap:0 var(--s-2);padding:12px 0;border:0;border-bottom:1px solid var(--hx-line);background:none;color:var(--hx-muted);text-align:left;cursor:pointer;transition:color .2s ease}
.cmt-names button:after{content:"";position:absolute;left:0;bottom:-1px;width:100%;height:1px;background:var(--hx-gold);transform:scaleX(0);transform-origin:left;transition:transform .45s var(--ease-out)}
.cmt-n{color:var(--hx-soft);font-size:12px;font-weight:600;font-variant-numeric:tabular-nums;transition:color .2s ease}
.cmt-names strong{font:500 17px/1.25 var(--hx-display);transition:transform .3s var(--ease-out)}
.cmt-names small{grid-column:2;color:var(--hx-soft);font-size:12px}
.cmt-names button[aria-current]{color:var(--hx-ink)}
.cmt-names button[aria-current]:after{transform:scaleX(1)}
.cmt-names button[aria-current] .cmt-n{color:var(--hx-gold)}
.cmt-names button[aria-current] strong{transform:translateX(3px)}
@media(hover:hover) and (pointer:fine){.cmt-names button:hover{color:var(--hx-ink)}}
.cmt-stage{display:flex;flex-direction:column;align-items:center}
.cmt-deck{position:relative;width:min(100%,440px);aspect-ratio:4/5;margin-right:56px;outline:0;touch-action:pan-y;user-select:none;-webkit-user-select:none}
.cmt-deck:focus-visible{outline:2px solid var(--hx-gold);outline-offset:8px;border-radius:var(--r)}
.cmt-slide{position:absolute;inset:0;margin:0;overflow:hidden;border-radius:var(--r);background:var(--hx-raised);box-shadow:0 30px 60px -28px #000,0 0 0 1px #ffffff14;z-index:calc(20 - var(--abs));transform:translateX(calc(var(--off) * 26px)) translateY(calc(var(--abs) * 6px)) rotate(calc(var(--off) * 3deg)) scale(calc(1 - var(--abs) * .05));transform-origin:50% 100%;transition:transform .55s var(--ease-out),opacity .4s ease,filter .4s ease;filter:brightness(calc(1 - var(--abs) * .22))}
.cmt-slide img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.cmt-slide:not(.is-front){cursor:pointer}
.cmt-slide[data-gone]{opacity:0;pointer-events:none}
.cmt-slide[data-gone=left]{transform:translateX(-70%) rotate(-12deg) scale(.92)}
@media(hover:hover) and (pointer:fine){.cmt-slide:not(.is-front):not([data-gone]):hover{filter:brightness(calc(1.05 - var(--abs) * .18))}}
.cmt-controls{display:grid;grid-template-columns:44px 1fr auto 44px;align-items:center;gap:var(--s-4);width:min(100%,440px);margin:var(--s-6) 56px 0 0}
.cmt-controls button{display:grid;place-items:center;width:44px;height:44px;border:1px solid var(--hx-line);border-radius:50%;background:none;color:var(--hx-ink);cursor:pointer;transition:border-color .2s ease,transform .16s ease,opacity .2s ease}
.cmt-controls button svg{width:18px;height:18px}
.cmt-controls button:active:not(:disabled){transform:scale(.94)}
.cmt-controls button:disabled{opacity:.3;cursor:default}
@media(hover:hover) and (pointer:fine){.cmt-controls button:not(:disabled):hover{border-color:var(--hx-ink)}}
.cmt-progress{height:2px;background:var(--hx-line);overflow:hidden;border-radius:2px}
.cmt-progress span{display:block;height:100%;background:var(--hx-gold);transform-origin:left;transition:transform .55s var(--ease-out)}
.cmt-count{color:var(--hx-soft);font:500 15px/1 var(--hx-display);font-variant-numeric:tabular-nums}
.cmt-count b{display:inline-block;color:var(--hx-ink);font-weight:500;animation:hx-rise .35s var(--ease-out)}
@media(prefers-reduced-motion:reduce){
  .cmt-slide{transition:opacity .25s ease,filter .25s ease}
  .cmt-count b{animation:none}
}

/* Reels */
.hx .rr{background:transparent;border-top:1px solid var(--hx-line);border-bottom:0}
.hx .rr-head{padding-top:var(--section-y)}
.hx :is(.rr-meta h3,.rr-theatre-side h3){font-family:var(--hx-display);font-weight:600;letter-spacing:-.01em;text-transform:none;line-height:1.05}
.hx :is(.rr-counter,.rr-theatre-nav) .display,.hx .rr-time,.hx .rr-stats dd{font-family:var(--hx-display);font-weight:500}

@media(max-width:960px){
  .cmt-inner{grid-template-columns:minmax(0,1fr);gap:var(--s-7)}
  .cmt-side,.cmt-stage{min-width:0}
}
@media(max-width:640px){
  .ab-hero{padding-top:var(--s-6)}
  .cmt-names{display:flex;gap:var(--s-2);overflow-x:auto;margin-inline:calc(var(--s-4) * -1);padding:0 var(--s-4) var(--s-2);scrollbar-width:none}
  .cmt-names::-webkit-scrollbar{display:none}
  .cmt-names li{flex:none}
  .cmt-names button{display:flex;gap:var(--s-2);padding:8px 14px;border:1px solid var(--hx-line);border-radius:999px}
  .cmt-names button:after,.cmt-names small,.cmt-n{display:none}
  .cmt-names strong{font-size:14px}
  .cmt-names button[aria-current]{border-color:var(--hx-gold);background:#2a2418}
  .cmt-names button[aria-current] strong{transform:none}
  .cmt-deck{width:calc(100% - 40px);margin-right:40px}
  .cmt-slide{transform:translateX(calc(var(--off) * 14px)) translateY(calc(var(--abs) * 4px)) rotate(calc(var(--off) * 2deg)) scale(calc(1 - var(--abs) * .04))}
  .cmt-controls{width:100%;margin-right:0}
}
`;
