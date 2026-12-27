export const aboutStyles = `
.hx.ab{--font-display:var(--hx-display);--border:var(--hx-line);overflow:hidden}

/* Reels sit between two framed sections */
.hx .rr{background:transparent;border-top:1px solid var(--hx-line);border-bottom:0}
.hx .rr-head{padding-top:var(--section-y)}
.hx :is(.rr-meta h3,.rr-theatre-side h3){font-family:var(--hx-display);font-weight:600;letter-spacing:-.01em;text-transform:none;line-height:1.05}
.hx :is(.rr-counter,.rr-theatre-nav) .display,.hx .rr-time,.hx .rr-stats dd{font-family:var(--hx-display);font-weight:500}

/* Committee */
.cm-frame{max-width:520px}
.cm-card{padding:12px;background:var(--hx-raised);border:1px solid var(--hx-line)}
.committee-carousel{width:100%;margin:0}
.committee-carousel [data-slot=carousel-item]{padding-left:0}
.committee-carousel [data-slot=carousel-content]>div{margin-left:0}
.committee-carousel img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;background:var(--hx-raised)}
.carousel-controls{display:grid;grid-template-columns:44px 1fr auto 44px;align-items:center;gap:16px;margin-top:12px}
.carousel-controls>button{width:44px;height:44px;border:1px solid var(--hx-line);background:var(--hx-ground);color:#fff;display:grid;place-items:center;cursor:pointer;transition:border-color .15s ease,transform .16s var(--ease-out)}
.carousel-controls>button:active{transform:scale(.95)}
.carousel-controls>button:not(:disabled):hover{border-color:#5a5656}
.carousel-controls>button:disabled{opacity:.3;cursor:not-allowed}
.carousel-controls svg{width:18px;stroke-width:1.5}
.carousel-controls span{font:500 20px/1 var(--hx-display);color:var(--hx-muted);font-variant-numeric:tabular-nums}
.carousel-dots{display:flex;gap:8px;justify-content:center}
.carousel-dots button{width:8px;height:8px;padding:0;border:0;border-radius:50%;background:#4a4748;cursor:pointer;transition:background-color .15s ease}
.carousel-dots button.active{background:var(--hx-gold)}
.hx .cm{margin-bottom:0}
@media(max-width:700px){
  .cm-frame{max-width:100%}
  .cm-card{padding:8px}
}
`;
