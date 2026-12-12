"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Play, X } from "lucide-react";

// "Directions" button that opens a walkthrough video in a pop-up player.
export function DirectionsVideo({
  src,
  poster,
  title,
  className,
}: {
  src: string;
  poster?: string;
  title: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);
  return (
    <>
      <button type="button" className={className ?? "dv-btn"} onClick={() => setOpen(true)}>
        <Play aria-hidden="true" /> Directions
      </button>
      {open &&
        createPortal(
          <div className="home dv-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
            <div className="dv-sheet" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.stopPropagation()}>
              <button type="button" className="dv-close" onClick={() => setOpen(false)} aria-label="Close video">
                <X aria-hidden="true" />
              </button>
              <p className="dv-title">{title}</p>
              <video src={src} poster={poster} controls autoPlay playsInline preload="metadata" />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
