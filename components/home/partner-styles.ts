export const partnerStyles = `
.pt .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.pt{padding:var(--section-y) 0}
.pt-head{display:flex;align-items:end;justify-content:space-between;gap:var(--col-gap);margin-bottom:var(--head-gap)}
.pt-head>p{max-width:360px;color:#b9b0ac;font-size:17px;line-height:1.65;margin:0}
.pt-rows{display:grid;gap:var(--s-4);-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.pt-row{overflow:hidden}
.pt-track{display:flex;width:max-content;animation:pt-scroll 42s linear infinite}
.pt-row.rev .pt-track{animation-direction:reverse;animation-duration:50s}
.pt-rows:hover .pt-track{animation-play-state:paused}
.pt-group{display:flex;flex:none;list-style:none;margin:0;padding:0}
.pt-tile{flex:none;width:232px;height:112px;margin:0 var(--s-2);display:grid;place-items:center;background:#f5f0ed;position:relative;overflow:hidden;transition:transform .35s cubic-bezier(.16,1,.3,1),box-shadow .35s}
.pt-tile.wide{width:272px}
.pt-tile:before{content:"";position:absolute;inset:0;background:linear-gradient(110deg,transparent 35%,#ffffffcc 50%,transparent 65%);transform:translateX(-120%);transition:transform .8s}
.pt-tile:hover{transform:translateY(-6px) rotate(-1deg);box-shadow:0 18px 36px #000a,0 0 0 2px #c9a96e}
.pt-tile:hover:before{transform:translateX(120%)}
.pt-tile img{max-width:72%;max-height:64px;object-fit:contain}
.pt-tile.tall img{max-height:92px}
.pt-word{display:flex;align-items:center;gap:10px;padding:0 18px;text-align:center}
.pt-word b{font-size:30px;line-height:.92;color:#0a0909;letter-spacing:.03em}
.pt-word b:first-letter{color:#b3222d}
@keyframes pt-scroll{to{transform:translateX(-50%)}}
@media(max-width:760px){
  .pt-head{display:block}
  .pt-head>p{margin-top:var(--s-5)}
  .pt-tile{width:168px;height:88px;margin:0 var(--s-1)}
  .pt-tile.wide{width:200px}
  .pt-tile img{max-height:48px}
  .pt-tile.tall img{max-height:66px}
  .pt-word b{font-size:23px}
  .pt-rows{gap:var(--s-2)}
}
@media(prefers-reduced-motion:reduce){
  .pt-track{animation:none}
  .pt-track{flex-wrap:wrap;width:auto;justify-content:center}
  .pt-group[aria-hidden]{display:none}
  .pt-row.rev{display:none}
  .pt-group{flex-wrap:wrap;justify-content:center;gap:12px 0}
}

`;
