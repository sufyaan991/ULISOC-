"use client";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { committee } from "@/lib/committee";

// The Instagram "Meet the committee" slides as a deck: the cover first, then one slide per member.
const slides = [
  { key: "cover", src: "/images/committee/1.jpg", name: "The committee", role: "2026/27", alt: "Meet the ULISOC committee 2026/27" },
  ...committee.map((m) => ({
    key: m.name,
    src: m.slide,
    name: m.name,
    role: m.role,
    alt: `${m.name}, ${m.role}. Course: ${m.course}. Fun fact: ${m.fact}. Aim: ${m.aim} Favourite ayah: “${m.ayah}” (${m.ref}).`,
  })),
];

export function Committee() {
  const [index, setIndex] = useState(0);
  const drag = useRef<{ x: number; id: number } | null>(null);
  const last = slides.length - 1;
  const names = useRef<HTMLOListElement>(null);
  const go = (i: number) => {
    const next = Math.max(0, Math.min(last, i));
    setIndex(next);
    // On phones the names are a scrolling row of chips: keep the current one in view.
    const list = names.current;
    const chip = next > 0 ? (list?.children[next - 1] as HTMLElement | undefined) : undefined;
    if (list && chip && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
    }
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };
  const onDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, id: e.pointerId };
  };
  const onUp = (e: PointerEvent) => {
    if (!drag.current || drag.current.id !== e.pointerId) return;
    const dx = e.clientX - drag.current.x;
    drag.current = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="cmt" id="committee" aria-labelledby="cmt-title">
      <div className="wrap cmt-inner">
        <div className="cmt-side">
          <h2 className="hx-title cmt-title" id="cmt-title" data-reveal>
            <span className="hx-line">
              <span>Meet the</span>
            </span>
            <span className="hx-line">
              <span className="hx-red">committee.</span>
            </span>
          </h2>
          <p className="cmt-intro" data-reveal style={{ "--d": 1 } as CSSProperties}>
            The students running ULISOC in 2026/27. Say salaam when you see them on campus.
          </p>
          <ol className="cmt-names" aria-label="Committee members" ref={names}>
            {slides.slice(1).map((s, i) => (
              <li key={s.key} data-reveal style={{ "--d": 1.5 + i * 0.3 } as CSSProperties}>
                <button type="button" aria-current={index === i + 1 ? "true" : undefined} onClick={() => go(i + 1)}>
                  <span className="cmt-n">{String(i + 1).padStart(2, "0")}</span>
                  <strong>{s.name}</strong>
                  <small>{s.role}</small>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="cmt-stage" data-reveal>
          <div
            className="cmt-deck"
            role="group"
            aria-roledescription="carousel"
            aria-label={`Committee slide ${index + 1} of ${slides.length}: ${slides[index].name}`}
            tabIndex={0}
            onKeyDown={onKey}
            onPointerDown={onDown}
            onPointerUp={onUp}
            onPointerCancel={() => {
              drag.current = null;
            }}
          >
            {slides.map((s, i) => {
              const off = i - index;
              return (
                <figure
                  key={s.key}
                  className={off === 0 ? "cmt-slide is-front" : "cmt-slide"}
                  style={{ "--off": off, "--abs": Math.abs(off) } as CSSProperties}
                  aria-hidden={off !== 0}
                  data-gone={off < 0 ? "left" : off > 3 ? "right" : undefined}
                  onClick={() => off > 0 && go(i)}
                >
                  <img src={s.src} alt={off === 0 ? s.alt : ""} width={1080} height={1350} loading={i < 3 ? "eager" : "lazy"} draggable={false} />
                </figure>
              );
            })}
          </div>
          <div className="cmt-controls">
            <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
              <ArrowLeft aria-hidden="true" />
            </button>
            <div className="cmt-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${(index + 1) / slides.length})` }} />
            </div>
            <span className="cmt-count" aria-live="polite">
              <b key={index}>{String(index + 1).padStart(2, "0")}</b> / {String(slides.length).padStart(2, "0")}
            </span>
            <button type="button" onClick={() => go(index + 1)} disabled={index === last} aria-label="Next slide">
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
