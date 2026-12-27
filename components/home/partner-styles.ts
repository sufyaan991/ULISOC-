export const partnerStyles = `
.pt{padding:var(--s-7) 0;border-block:1px solid var(--hx-line)}
.pt-head{display:flex;align-items:baseline;justify-content:space-between;gap:var(--s-5);margin-bottom:var(--s-6)}
.pt-head h2{margin:0;font:600 22px/1.2 var(--hx-display);color:var(--hx-ink)}
.pt-head p{margin:0;max-width:440px;color:var(--hx-soft);font-size:15px;line-height:1.5;text-align:right}
/* Edges fade so logos roll in and out rather than being cut. */
.pt-marquee{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,#0000,#000 8%,#000 92%,#0000);mask-image:linear-gradient(90deg,#0000,#000 8%,#000 92%,#0000)}
.pt-track{display:flex;width:max-content;animation:pt-roll 48s linear infinite}
.pt-marquee:hover .pt-track{animation-play-state:paused}
.pt-row{display:flex;align-items:center;gap:var(--s-8);margin:0;padding:0 var(--s-8) 0 0;list-style:none}
.pt-logo{flex:none;display:grid;place-items:center;height:64px}
.pt-logo img{display:block;height:var(--h,40px);width:auto;max-width:180px;object-fit:contain;opacity:.9;transition:opacity .2s ease}
.pt-logo.is-lift img{filter:brightness(1.5)}
@media(hover:hover) and (pointer:fine){.pt-logo img:hover{opacity:1}}
@keyframes pt-roll{to{transform:translateX(-50%)}}
@media(prefers-reduced-motion:reduce){
  .pt-track{animation:none;width:auto;justify-content:center}
  .pt-track .pt-row+.pt-row{display:none}
  .pt-row{flex-wrap:wrap;justify-content:center;gap:var(--s-5) var(--s-7);padding:0 20px}
  .pt-marquee{-webkit-mask-image:none;mask-image:none}
}
@media(max-width:760px){
  .pt-head{display:block}
  .pt-head p{margin-top:var(--s-2);text-align:left}
  .pt-row{gap:var(--s-7);padding-right:var(--s-7)}
  .pt-logo{height:52px}
  .pt-logo img{height:calc(var(--h,40px) * .8)}
}
`;
