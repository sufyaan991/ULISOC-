"use client";

import {useEffect, useRef, useState} from "react";
import {ChevronLeft, ChevronRight, Pause, Play} from "lucide-react";
import {aboutEvents as events} from "@/components/home/events";

const STEP = 4200;

function Shot({src, alt, active}: {src: string; alt: string; active: boolean}) {
  return <figure className={active ? "ev-shot is-on" : "ev-shot"} aria-hidden={!active}>
    <img className="ev-shot-bg" src={src} alt="" loading="lazy"/>
    <img className="ev-shot-img" src={src} alt={active ? alt : ""} loading="lazy"/>
  </figure>;
}

export function EventDevices() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const n = events.length;
  const p = (i + Math.ceil(n / 2)) % n;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {threshold: 0.25});
    io.observe(el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => { if (reduce) setPlaying(false); }, 0);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    const id = setInterval(() => setI(v => (v + 1) % n), STEP);
    return () => clearInterval(id);
  }, [playing, visible, n, i]);

  const go = (d: number) => setI(v => (v + d + n) % n);
  const cur = events[i];

  return <div className={visible ? "ev-stage is-in" : "ev-stage"} ref={root}>
    <div className="ev-orbit" aria-hidden="true"/>
    <div className="ev-devices" data-tilt>
    <div className="ev-laptop">
      <div className="ev-lid">
        <div className="ev-screen">
          <span className="ev-glare" aria-hidden="true"/>
          <div className="ev-bar" aria-hidden="true">
            <span className="ev-dots"><i/><i/><i/></span>
            <span className="ev-url">ULISOC · Events</span>
            <span className="ev-live"><b/>On campus</span>
          </div>
          <div className="ev-view">
            {events.map((e, k) => <Shot key={e.src} src={e.src} alt={e.alt} active={k === i}/>)}
            <div className="ev-caption" key={i}>
              <span className="ev-tag">{cur.tag}</span>
              <strong className="display">{cur.title}</strong>
            </div>
            <div className="ev-count display" aria-hidden="true">{String(i + 1).padStart(2, "0")}<small>/{String(n).padStart(2, "0")}</small></div>
          </div>
        </div>
      </div>
      <div className="ev-base" aria-hidden="true"><span/></div>
    </div>

    <div className="ev-phone" aria-hidden="true">
      <div className="ev-notch"/>
      <div className="ev-phone-screen">
        <span className="ev-glare" aria-hidden="true"/>
        <div className="ev-stories">{events.map((e, k) => <span key={k === p ? `${e.src}-${i}` : e.src} className={k < p ? "done" : k === p ? (playing && visible ? "run" : "done") : ""} style={k === p ? {animationDuration: `${STEP}ms`} : undefined}/>)}</div>
        {events.map((e, k) => <Shot key={e.src} src={e.src} alt="" active={k === p}/>)}
        <div className="ev-phone-cap"><img src="/images/brand/isoc-emblem.png" alt=""/><span>ulisoc</span><em>{events[p].title}</em></div>
      </div>
    </div>
    </div>

    <div className="ev-controls">
      <button type="button" onClick={() => go(-1)} aria-label="Previous event photo"><ChevronLeft aria-hidden="true"/></button>
      <div className="ev-thumbs" role="tablist" aria-label="Event photos">
        {events.map((e, k) => <button key={e.src} type="button" role="tab" aria-selected={k === i} aria-label={e.title} className={k === i ? "on" : ""} onClick={() => setI(k)}><img src={e.src} alt="" loading="lazy"/></button>)}
      </div>
      <button type="button" onClick={() => go(1)} aria-label="Next event photo"><ChevronRight aria-hidden="true"/></button>
      <button type="button" className="ev-play" onClick={() => setPlaying(v => !v)} aria-label={playing ? "Pause slideshow" : "Play slideshow"}>{playing ? <Pause aria-hidden="true"/> : <Play aria-hidden="true"/>}</button>
    </div>
  </div>;
}
