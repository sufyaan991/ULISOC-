// Contact page: only what the shared page styles don't cover.
export const contactStyles = String.raw`
.ce{position:relative;overflow:hidden;isolation:isolate;appearance:none;width:100%;display:flex;align-items:center;justify-content:space-between;gap:var(--s-4);padding:var(--s-5) var(--s-6);border:1px solid var(--hx-line);background:var(--hx-raised);color:var(--hx-ink);cursor:pointer;text-align:left;transition:border-color .2s ease,transform .16s var(--ease-out)}
.ce:active{transform:scale(.99)}
.ce-addr{font:500 clamp(24px,3vw,36px)/1.1 var(--hx-display);letter-spacing:-.01em;overflow-wrap:anywhere}
.ce-state{flex:none;display:inline-flex;align-items:center;gap:var(--s-2);color:var(--hx-muted);font-size:14px;font-weight:500}
.ce-state svg{width:16px;height:16px}
.ce.is-done .ce-state{color:var(--hx-gold)}
.ce:after{content:"";position:absolute;z-index:-1;inset:0;background:linear-gradient(100deg,transparent 30%,#d4b27a26 50%,transparent 70%);transform:translateX(-100%)}
.ce.is-done:after{animation:ce-sweep .9s var(--ease-out)}
.ce-state svg{transition:transform .3s var(--ease-out)}
.ce.is-done .ce-state svg{animation:ce-pop .35s var(--ease-out)}
@keyframes ce-sweep{to{transform:translateX(100%)}}
@keyframes ce-pop{from{transform:scale(.6);opacity:0}}
@media(prefers-reduced-motion:reduce){.ce.is-done:after,.ce.is-done .ce-state svg{animation:none}}
@media(hover:hover) and (pointer:fine){.ce:hover{border-color:#5a5656}}
.ct-open{display:inline-flex;align-items:center;gap:var(--s-2);margin-top:var(--s-4);color:var(--hx-muted);font-size:15px;font-weight:500;transition:color .2s ease}
.ct-open svg{width:16px;height:16px}
@media(hover:hover) and (pointer:fine){.ct-open:hover{color:var(--hx-ink)}}
.ct-social{display:inline-flex;align-items:center;gap:var(--s-4)}
.ct-social svg{width:20px;height:20px;color:var(--hx-soft)}
`;
