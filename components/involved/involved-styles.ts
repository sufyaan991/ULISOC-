export const involvedStyles = String.raw`
.tp-list{margin:0;padding:0;list-style:none;border-top:1px solid var(--hx-line)}
.tp-row{position:relative;isolation:isolate;appearance:none;width:100%;display:grid;grid-template-columns:24px minmax(0,13rem) minmax(0,1fr);align-items:center;gap:var(--s-5);padding:var(--s-5) 0;border:0;border-bottom:1px solid var(--hx-line);background:none;color:var(--hx-ink);text-align:left;cursor:pointer}
.tp-row:before{content:"";position:absolute;z-index:-1;inset:0 calc(var(--s-4) * -1);background:linear-gradient(90deg,#c4413f1f,#1c1b1b 60%);opacity:0;transform:scaleX(.96);transform-origin:left;transition:opacity .3s ease,transform .4s var(--ease-out)}
.tp-row[aria-pressed="true"]:before{opacity:1;transform:none}
.tp-row strong{font:500 clamp(22px,2.2vw,28px)/1.1 var(--hx-display);transition:transform .35s var(--ease-out)}
.tp-row[aria-pressed="true"] strong{transform:translateX(4px)}
.tp-blurb{color:var(--hx-muted);font-size:15px;line-height:1.5}
.tp-box{display:grid;place-items:center;width:24px;height:24px;border:1px solid #5a5656;transition:background-color .2s ease,border-color .2s ease}
.tp-box svg{width:16px;height:16px;color:#fff;stroke-width:2.5;opacity:0;transform:scale(.6);transition:opacity .15s ease,transform .25s var(--ease-out)}
.tp-row[aria-pressed="true"] .tp-box{background:var(--hx-red-btn);border-color:var(--hx-red-btn)}
.tp-row[aria-pressed="true"] .tp-box svg{opacity:1;transform:none}
.tp-row:active .tp-box{transform:scale(.9)}
@media(hover:hover) and (pointer:fine){.tp-row:hover .tp-box{border-color:var(--hx-ink)}}
.tp-foot{display:flex;align-items:center;justify-content:space-between;gap:var(--s-4) var(--s-6);flex-wrap:wrap;margin-top:var(--s-5)}
.tp-foot p{margin:0;color:var(--hx-muted);font-size:15px;line-height:1.5}
.tp-foot b{color:var(--hx-ink);font-weight:600}
.tp-foot p>*{display:inline-block;animation:hx-rise .35s var(--ease-out)}
.gi-status{display:inline-flex;align-items:center;gap:var(--s-2);margin-top:var(--s-5);color:var(--hx-gold);font-size:15px;font-weight:500}
.gi-status i{width:8px;height:8px;border-radius:50%;background:var(--hx-gold)}
@media(prefers-reduced-motion:reduce){.tp-foot p>*{animation:none}}
@media(max-width:760px){
  .tp-row{grid-template-columns:24px minmax(0,1fr);gap:var(--s-2) var(--s-4)}
  .tp-blurb{grid-column:2}
  .tp-foot .hx-btn{width:100%;justify-content:space-between}
}
`;
