// Get involved: friendly hero with jump cards, team tiles, Ramadan on the red field, and "Say salaam" (the old Contact page).
export const involvedStyles = String.raw`
.gi{--r:16px}
.gi-hero{padding:var(--s-8) 0 var(--section-y)}
.gi-title{font-size:clamp(56px,7.4vw,104px)}
.gi-lede{max-width:40ch;margin:var(--s-5) 0 0;color:var(--hx-muted);font-size:clamp(17px,1.4vw,19px);line-height:1.6}
.gi-ways{display:grid;gap:var(--s-3);margin:var(--s-6) 0 0;padding:0;list-style:none;max-width:460px}
.gi-way{display:flex;align-items:center;gap:var(--s-4);padding:14px 18px 14px 14px;border:1px solid var(--hx-line);border-radius:var(--r);background:var(--hx-raised);color:var(--hx-ink);transition:border-color .2s ease,transform .3s var(--ease-out),background-color .2s ease}
.gi-way>span:nth-child(2){display:grid;gap:2px;flex:1}
.gi-way strong{font:600 18px/1.2 var(--hx-display)}
.gi-way small{color:var(--hx-soft);font-size:14px}
.gi-way-ico{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:12px;background:#2a2020;color:var(--hx-red-text);transition:background-color .25s ease,color .25s ease,rotate .4s var(--ease-out)}
.gi-way-ico svg{width:20px;height:20px;stroke-width:1.75}
.gi-way-arrow{width:18px;height:18px;color:var(--hx-soft);transition:translate .3s var(--ease-out),color .2s ease}
.gi-way:active{transform:scale(.98)}
@media(hover:hover) and (pointer:fine){
  .gi-way:hover{border-color:#4a4545;transform:translateX(4px)}
  .gi-way:hover .gi-way-ico{background:var(--hx-red-btn);color:#fff;rotate:-8deg}
  .gi-way:hover .gi-way-arrow{translate:0 3px;color:var(--hx-ink)}
}
.gi-stack .wl-photo-1 img{object-position:50% 70%}

.gi-head{max-width:640px}
.gi-head p{margin:var(--s-4) 0 0;color:var(--hx-muted);font-size:17px;line-height:1.6}
.gi-h2{font-size:clamp(40px,5vw,68px)}

/* Teams */
.gi-teams{padding:var(--section-y) 0;border-top:1px solid var(--hx-line)}
.tp{margin-top:var(--s-7)}
.tp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-4);margin:0;padding:0;list-style:none}
.tp-tile{position:relative;appearance:none;width:100%;height:100%;display:flex;flex-direction:column;align-items:flex-start;gap:var(--s-2);padding:var(--s-6);border:1px solid var(--hx-line);border-radius:var(--r);background:var(--hx-raised);color:var(--hx-ink);text-align:left;cursor:pointer;transition:border-color .2s ease,background-color .25s ease,transform .3s var(--ease-out),box-shadow .3s var(--ease-out)}
.tp-tile:active{transform:scale(.97)}
.tp-ico{display:grid;place-items:center;width:48px;height:48px;margin-bottom:var(--s-3);border-radius:14px;background:#262323;color:var(--hx-gold);transition:background-color .25s ease,color .25s ease,rotate .45s var(--ease-out),scale .45s var(--ease-out)}
.tp-ico svg{width:22px;height:22px;stroke-width:1.75}
.tp-tile strong{font:600 24px/1.15 var(--hx-display)}
.tp-blurb{color:var(--hx-muted);font-size:15px;line-height:1.5}
.tp-check{position:absolute;top:var(--s-5);right:var(--s-5);display:grid;place-items:center;width:28px;height:28px;border:1px solid #4a4545;border-radius:50%;transition:background-color .2s ease,border-color .2s ease,scale .3s var(--ease-out)}
.tp-check svg{width:15px;height:15px;stroke-width:3;color:#fff;opacity:0;scale:.5;transition:opacity .15s ease,scale .3s var(--ease-out)}
.tp-tile[aria-pressed="true"]{border-color:var(--hx-red-text);background:#241b1b;box-shadow:0 18px 40px -24px #b8393a}
.tp-tile[aria-pressed="true"] .tp-check{background:var(--hx-red-btn);border-color:var(--hx-red-btn);scale:1.08}
.tp-tile[aria-pressed="true"] .tp-check svg{opacity:1;scale:1}
.tp-tile[aria-pressed="true"] .tp-ico{background:var(--hx-red-btn);color:#fff;rotate:-8deg}
@media(hover:hover) and (pointer:fine){
  .tp-tile:hover{border-color:#4a4545;transform:translateY(-4px)}
  .tp-tile:hover .tp-ico{scale:1.08;rotate:-8deg}
  .tp-tile[aria-pressed="true"]:hover{border-color:var(--hx-red-text)}
}
.tp-foot{position:sticky;bottom:var(--s-4);z-index:5;display:flex;align-items:center;justify-content:space-between;gap:var(--s-4) var(--s-6);margin-top:var(--s-5);padding:var(--s-3) var(--s-3) var(--s-3) var(--s-5);border:1px solid var(--hx-line);border-radius:999px;background:#1c1b1bf0;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);box-shadow:0 20px 40px -24px #000}
.tp-foot p{margin:0;color:var(--hx-muted);font-size:15px;line-height:1.4}
.tp-foot b{color:var(--hx-ink);font-weight:600}
.tp-foot p>*{display:inline-block;animation:hx-rise .35s var(--ease-out)}
.tp-foot .hx-btn{border-radius:999px;flex:none}

/* Ramadan on the red field */
.gi-ram-sub{max-width:52ch;margin:var(--s-4) 0 0;color:#f6e3ddd9;font-size:17px;line-height:1.6}
.gi-ram-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--s-4);margin-top:var(--s-7)}
.gi-soon{display:inline-flex;align-items:center;gap:var(--s-2);margin-top:auto;padding-top:var(--s-6);color:#f6ece0;font-size:15px;font-weight:600}
.gi-soon i{width:8px;height:8px;border-radius:50%;background:#f6ece0}

/* Say salaam */
.gi-say{padding:var(--section-y) 0}
.gi-say-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:var(--s-8);align-items:start}
.gi-say-head{position:sticky;top:calc(var(--pz-hdr,96px) + var(--s-5))}
.gi .ce{border-radius:var(--r)}
.gi-asks{display:flex;flex-wrap:wrap;gap:var(--s-2);margin:var(--s-5) 0 0;padding:0;list-style:none}
.gi-ask{display:inline-flex;align-items:center;gap:var(--s-2);padding:10px 16px;border:1px solid var(--hx-line);border-radius:999px;color:var(--hx-ink);font-size:14px;font-weight:600;transition:border-color .2s ease,background-color .2s ease,transform .25s var(--ease-out)}
.gi-ask svg{width:15px;height:15px;color:var(--hx-soft);transition:color .2s ease}
.gi-ask:active{transform:scale(.97)}
@media(hover:hover) and (pointer:fine){.gi-ask:hover{border-color:var(--hx-red-text);background:#241b1b;transform:translateY(-2px)}.gi-ask:hover svg{color:var(--hx-red-text)}}
.gi-say-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--s-3);margin-top:var(--s-6)}
.gi-card{position:relative;display:flex;flex-direction:column;gap:var(--s-2);padding:var(--s-5);border:1px solid var(--hx-line);border-radius:var(--r);background:var(--hx-raised);color:var(--hx-ink)}
.gi-card small{color:var(--hx-gold);font-size:13px;font-weight:600}
.gi-card strong{display:flex;align-items:center;gap:var(--s-2);font:600 18px/1.25 var(--hx-display)}
.gi-card strong svg{width:17px;height:17px;flex:none;color:var(--hx-soft)}
.gi-card p{margin:0;color:var(--hx-soft);font-size:14px;line-height:1.5}
.gi-card-arrow{position:absolute;top:var(--s-5);right:var(--s-5);width:17px;height:17px;color:var(--hx-soft);transition:translate .3s var(--ease-out),color .2s ease}
.gi-card-link{transition:border-color .2s ease,transform .3s var(--ease-out)}
@media(hover:hover) and (pointer:fine){.gi-card-link:hover{border-color:#4a4545;transform:translateY(-3px)}.gi-card-link:hover .gi-card-arrow{translate:2px -2px;color:var(--hx-ink)}}
.gi-socials{display:flex;gap:var(--s-2);margin:var(--s-1) 0;padding:0;list-style:none}
.gi-socials a{display:grid;place-items:center;width:40px;height:40px;border:1px solid var(--hx-line);border-radius:50%;color:var(--hx-ink);transition:background-color .2s ease,border-color .2s ease,transform .3s var(--ease-out)}
.gi-socials svg{width:16px;height:16px}
.gi-socials a:active{transform:scale(.92)}
@media(hover:hover) and (pointer:fine){.gi-socials a:hover{background:var(--hx-red-btn);border-color:var(--hx-red-btn);transform:translateY(-3px) rotate(-6deg)}}

@media(scripting:enabled) and (prefers-reduced-motion:no-preference){
  .tp-tile[aria-pressed="true"] .tp-check{animation:tp-pop .35s var(--ease-out)}
}
@keyframes tp-pop{0%{scale:.7}60%{scale:1.2}100%{scale:1.08}}
@media(prefers-reduced-motion:reduce){.tp-foot p>*{animation:none}.tp-tile,.tp-ico,.gi-way,.gi-way-ico{transition:border-color .2s ease,background-color .2s ease,color .2s ease}.tp-tile:hover,.gi-way:hover{transform:none}}

@media(max-width:960px){
  .tp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
  .gi-say-grid{grid-template-columns:1fr;gap:var(--s-6)}
  .gi-say-head{position:static}
  .gi-say-cards{grid-template-columns:1fr 1fr}
}
@media(max-width:760px){
  .gi-hero{padding-top:var(--s-6)}
  .gi-ways{max-width:none}
  .tp-grid{grid-template-columns:1fr 1fr;gap:var(--s-3)}
  .tp-tile{padding:var(--s-4)}
  .tp-ico{width:40px;height:40px;border-radius:12px;margin-bottom:var(--s-2)}
  .tp-tile strong{font-size:19px}
  .tp-blurb{font-size:13px}
  .tp-check{top:var(--s-4);right:var(--s-4);width:24px;height:24px}
  .tp-foot{border-radius:var(--r);padding:var(--s-3)}
  .tp-foot p{font-size:13px}
  .gi-ram-grid{grid-template-columns:1fr}
  .gi-say-cards{grid-template-columns:1fr}
  .gi .ce-addr{font-size:clamp(18px,5.4vw,24px);overflow-wrap:normal}
}
`;
