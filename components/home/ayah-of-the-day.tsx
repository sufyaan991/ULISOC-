"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, Shuffle } from "lucide-react";
import { ayahAudio, ayat } from "@/lib/ayat";
import { ayahStyles } from "@/components/home/ayah-styles";

// The day's ayah (picked on the server by London date), with recitation and "another one".
export function AyahOfTheDay({ initial, dateLabel }: { initial: number; dateLabel: string }) {
  const [index, setIndex] = useState(initial);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ayah = ayat[index];
  const isToday = index === initial;

  useEffect(() => () => audioRef.current?.pause(), []);

  const stop = () => {
    audioRef.current?.pause();
    audioRef.current = null;
    setPlaying(false);
    setProgress(0);
  };
  const toggle = () => {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }
    if (!audioRef.current) {
      const a = new Audio(ayahAudio(ayah.n));
      a.addEventListener("timeupdate", () => a.duration && setProgress(a.currentTime / a.duration));
      a.addEventListener("ended", () => {
        setPlaying(false);
        setProgress(1);
        audioRef.current = null;
      });
      a.addEventListener("error", () => setPlaying(false));
      audioRef.current = a;
    }
    audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  };
  const another = () => {
    stop();
    let next = index;
    while (next === index) next = Math.floor(Math.random() * ayat.length);
    setIndex(next);
  };
  const words = ayah.ar.split(" ");

  return (
    <section className={playing ? "ay is-playing" : "ay"} aria-labelledby="ay-title">
      <style>{ayahStyles}</style>
      <div className="wrap ay-inner">
        <svg className="ay-star" viewBox="0 0 200 200" aria-hidden="true">
          <g>
            <circle className="p" cx="140.0" cy="100.0" r="40" pathLength={1} />
            <circle className="p" cx="128.3" cy="128.3" r="40" pathLength={1} />
            <circle className="p" cx="100.0" cy="140.0" r="40" pathLength={1} />
            <circle className="p" cx="71.7" cy="128.3" r="40" pathLength={1} />
            <circle className="p" cx="60.0" cy="100.0" r="40" pathLength={1} />
            <circle className="p" cx="71.7" cy="71.7" r="40" pathLength={1} />
            <circle className="p" cx="100.0" cy="60.0" r="40" pathLength={1} />
            <circle className="p" cx="128.3" cy="71.7" r="40" pathLength={1} />
            <circle cx="100" cy="100" r="80" pathLength={1} />
            <circle cx="100" cy="100" r="96" pathLength={1} />
          </g>
        </svg>
        <header className="ay-head" data-reveal>
          <h2 className="ay-label" id="ay-title">
            {isToday ? "Ayah of the day" : "Another ayah"}
          </h2>
          {isToday && <span className="ay-date">{dateLabel}</span>}
        </header>
        <figure className="ay-card" data-reveal key={index}>
          <blockquote className="ay-ar" lang="ar" dir="rtl">
            {words.map((w, i) => (
              <span className="ay-w" key={i} style={{ "--i": Math.min(i, 22) } as CSSProperties}>
                {w}
              </span>
            ))}
          </blockquote>
          <span className="ay-progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress})` }} />
          </span>
          <p className="ay-en" style={{ "--n": Math.min(words.length, 22) } as CSSProperties}>
            {ayah.en.replace(/[,;]\s*$/, ".")}
          </p>
          <figcaption className="ay-ref" style={{ "--n": Math.min(words.length, 22) } as CSSProperties}>
            Qur’an {ayah.ref} · Surah {ayah.surah}
          </figcaption>
        </figure>
        <div className="ay-actions" data-reveal>
          <button type="button" className="ay-btn ay-listen" onClick={toggle} aria-pressed={playing}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            {playing ? "Pause" : "Listen"}
          </button>
          <button type="button" className="ay-btn" onClick={another}>
            <Shuffle aria-hidden="true" />
            Another
          </button>
        </div>
        <p className="ay-credit">Translation: Saheeh International. Recitation: Mishary Alafasy.</p>
      </div>
    </section>
  );
}
