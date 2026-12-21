"use client";

import {useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent, type MouseEvent, type PointerEvent} from "react";
import {ArrowLeft, ArrowRight, Expand, Pause, Play, Volume2, VolumeX, X} from "lucide-react";
import {formatDuration, reelCategories, reelPoster, reels, reelSrc, type ReelCategory} from "@/components/about/reels-data";

type Filter = "All" | ReelCategory;
const filters: Filter[] = ["All", ...reelCategories];
const VISIBLE = 3; // cards drawn either side of the active one

type NetInfo = {saveData?: boolean; effectiveType?: string; addEventListener?: (t: string, f: () => void) => void; removeEventListener?: (t: string, f: () => void) => void};
const net = () => (typeof navigator === "undefined" ? undefined : (navigator as Navigator & {connection?: NetInfo}).connection);
const smallScreen = "(max-width: 700px)";
// Phones, data saver and slow connections get the light 540p encode so playback starts fast and does not stall.
function subscribeLite(cb: () => void) {
  const mq = window.matchMedia(smallScreen);
  mq.addEventListener("change", cb);
  net()?.addEventListener?.("change", cb);
  return () => { mq.removeEventListener("change", cb); net()?.removeEventListener?.("change", cb); };
}
function getLite() {
  const c = net();
  return window.matchMedia(smallScreen).matches || !!c?.saveData || /(^|-)2g|3g/.test(c?.effectiveType ?? "");
}

export function ReelRoom() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [theatre, setTheatre] = useState(false);
  const lite = useSyncExternalStore(subscribeLite, getLite, () => false);

  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const theatreVideoRef = useRef<HTMLVideoElement>(null);
  const drag = useRef<{x: number; moved: boolean} | null>(null);
  const swiped = useRef(false);
  const reduceMotion = useRef(false);

  const list = useMemo(() => (filter === "All" ? reels : reels.filter(r => r.category === filter)), [filter]);
  const count = list.length;
  const current = list[Math.min(active, count - 1)];
  const totalMinutes = Math.round(reels.reduce((t, r) => t + r.duration, 0) / 60);

  const go = useCallback((i: number) => setActive(((i % count) + count) % count), [count]);
  const next = useCallback(() => go(active + 1), [go, active]);
  const prev = useCallback(() => go(active - 1), [go, active]);

  const pickFilter = (f: Filter) => {
    setFilter(f);
    setActive(0);
    setPaused(false);
  };

  // Only play while the section is on screen.
  useEffect(() => {
    reduceMotion.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {threshold: 0.35});
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
    if (inView && !paused && !theatre && !reduceMotion.current) v.play().catch(() => {});
    else v.pause();
  }, [inView, paused, muted, theatre, current]);

  // Keep the active thumbnail centred in the film strip without moving the page.
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.querySelector<HTMLElement>(`[data-i="${active}"]`);
    if (!strip || !thumb) return;
    strip.scrollTo({left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.clientWidth / 2, behavior: "smooth"});
  }, [active, filter]);

  const onTime = () => {
    const v = videoRef.current;
    if (v && barRef.current && v.duration) barRef.current.style.transform = `scaleX(${v.currentTime / v.duration})`;
  };

  const openTheatre = () => {
    setTheatre(true);
    dialogRef.current?.showModal();
  };
  const closeTheatre = () => dialogRef.current?.close();

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    else if (e.key === " " && e.target === e.currentTarget) { e.preventDefault(); setPaused(p => !p); }
  };

  const onPointerDown = (e: PointerEvent) => { drag.current = {x: e.clientX, moved: false}; };
  const onPointerMove = (e: PointerEvent) => { if (drag.current && Math.abs(e.clientX - drag.current.x) > 8) drag.current.moved = true; };
  const onPointerUp = (e: PointerEvent) => {
    const d = drag.current;
    drag.current = null;
    swiped.current = !!d?.moved;
    if (!d || !d.moved) return;
    const dx = e.clientX - d.x;
    if (dx < -40) next();
    else if (dx > 40) prev();
  };
  // Swallow the click that ends a swipe so it does not also select a card.
  const onClickCapture = (e: MouseEvent) => { if (swiped.current) { e.stopPropagation(); swiped.current = false; } };
  const onCardClick = (i: number) => {
    if (i === active) setPaused(p => !p);
    else go(i);
  };

  return <section className="rr" ref={sectionRef} aria-labelledby="rr-title">
    <div className="rr-ambient" aria-hidden="true">
      <img key={current.slug} src={reelPoster(current.slug)} alt=""/>
    </div>
    <div className="rr-grain" aria-hidden="true"/>

    <div className="wrap rr-head">
      <div>
        <p className="eyebrow rr-eyebrow"><span/>Our year, on film</p>
        <h2 className="display rr-title" id="rr-title">THE REEL <span className="red">ROOM</span></h2>
      </div>
      <div className="rr-intro">
        <p>Iftars for hundreds, talks that filled the theatre, sunrise hikes and late-night henna. Pull up a seat and scroll through the moments that made this society.</p>
        <dl className="rr-stats">
          <div><dt>Films</dt><dd>{reels.length}</dd></div>
          <div><dt>Minutes</dt><dd>{totalMinutes}</dd></div>
          <div><dt>Memories</dt><dd>∞</dd></div>
        </dl>
      </div>
    </div>

    <div className="wrap">
      <div className="rr-filters" role="tablist" aria-label="Filter videos by category">
        {filters.map(f => <button key={f} type="button" role="tab" aria-selected={filter === f} className={filter === f ? "on" : ""} onClick={() => pickFilter(f)}>
          {f}<sup>{f === "All" ? reels.length : reels.filter(r => r.category === f).length}</sup>
        </button>)}
      </div>
    </div>

    <div
      className="rr-stage"
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="ULISOC videos. Use left and right arrow keys to browse."
      onKeyDown={onKey}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { drag.current = null; }}
      onClickCapture={onClickCapture}
    >
      <div className="rr-track">
        {list.map((r, i) => {
          let o = i - active;
          if (o > count / 2) o -= count;
          if (o < -count / 2) o += count;
          const a = Math.abs(o);
          if (a > VISIBLE) return null;
          const isActive = o === 0;
          return <article
            key={`${filter}-${r.slug}`}
            className={`rr-card${isActive ? " is-active" : ""}`}
            style={{"--o": o, "--a": a} as CSSProperties}
            aria-hidden={!isActive}
            aria-label={isActive ? `${r.title}, ${active + 1} of ${count}` : undefined}
          >
            <button type="button" className="rr-hit" tabIndex={isActive ? 0 : -1} onClick={() => onCardClick(i)} aria-label={isActive ? (paused ? `Play ${r.title}` : `Pause ${r.title}`) : `Show ${r.title}`}/>
            {isActive
              ? <video
                  ref={videoRef}
                  key={r.slug}
                  src={reelSrc(r.slug, lite)}
                  poster={reelPoster(r.slug)}
                  muted={muted}
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  onTimeUpdate={onTime}
                  onEnded={next}
                />
              : <img src={reelPoster(r.slug)} alt="" loading="lazy" draggable={false}/>}
            <div className="rr-shade"/>
            {isActive && <div className="rr-bar" aria-hidden="true"><span ref={barRef}/></div>}
            <div className="rr-meta">
              <span className="rr-tag">{r.category}</span>
              <h3 className="display">{r.title}</h3>
              {isActive && <p>{r.blurb}</p>}
              <span className="rr-time">{formatDuration(r.duration)}</span>
            </div>
            {isActive && <>
              <span className={`rr-state${paused ? " show" : ""}`} aria-hidden="true">{paused ? <Play/> : <Pause/>}</span>
              <div className="rr-tools">
                <button type="button" onClick={() => setMuted(m => !m)} aria-label={muted ? "Turn sound on" : "Mute"} aria-pressed={!muted}>{muted ? <VolumeX/> : <Volume2/>}</button>
                <button type="button" onClick={openTheatre} aria-label={`Watch ${r.title} full screen`}><Expand/></button>
              </div>
            </>}
          </article>;
        })}
      </div>

      <button type="button" className="rr-nav prev" onClick={prev} aria-label="Previous video"><ArrowLeft/></button>
      <button type="button" className="rr-nav next" onClick={next} aria-label="Next video"><ArrowRight/></button>
    </div>

    <div className="wrap rr-counter" aria-live="polite">
      <span className="display">{String(active + 1).padStart(2, "0")}</span>
      <i/>
      <span className="display">{String(count).padStart(2, "0")}</span>
      <b>{current.title}</b>
    </div>

    <div className="rr-strip-wrap">
      <div className="rr-strip" ref={stripRef} aria-label="All videos">
        {list.map((r, i) => <button key={`${filter}-${r.slug}`} type="button" data-i={i} className={i === active ? "on" : ""} onClick={() => go(i)} aria-label={`Play ${r.title}`} aria-current={i === active ? "true" : undefined}>
          <img src={reelPoster(r.slug)} alt="" loading="lazy" draggable={false}/>
          <span>{String(i + 1).padStart(2, "0")}</span>
        </button>)}
      </div>
    </div>

    <dialog className="rr-theatre" ref={dialogRef} onClose={() => setTheatre(false)} onClick={e => { if (e.target === e.currentTarget) closeTheatre(); }} aria-label={`${current.title} video`}>
      {theatre && <div className="rr-theatre-in">
        <video ref={theatreVideoRef} key={current.slug} src={reelSrc(current.slug, lite)} poster={reelPoster(current.slug)} controls playsInline autoPlay onEnded={next}/>
        <div className="rr-theatre-side">
          <span className="rr-tag">{current.category}</span>
          <h3 className="display">{current.title}</h3>
          <p>{current.blurb}</p>
          <div className="rr-theatre-nav">
            <button type="button" onClick={prev} aria-label="Previous video"><ArrowLeft/></button>
            <span className="display">{String(active + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <button type="button" onClick={next} aria-label="Next video"><ArrowRight/></button>
          </div>
        </div>
        <button type="button" className="rr-close" onClick={closeTheatre} aria-label="Close video"><X/></button>
      </div>}
    </dialog>
  </section>;
}
