import type { CSSProperties, ReactNode } from "react";

// Wide pointed (mihrab-style) arch, the same shape the Prayer hero uses: 0-1 for the clip, 0-100 for the outline.
const ARCH_1 = "M0 1 L0 .3 C0 .14 .2 .08 .34 .05 C.43 .03 .48 .015 .5 0 C.52 .015 .57 .03 .66 .05 C.8 .08 1 .14 1 .3 L1 1 Z";
const ARCH_100 = "M0 100 L0 30 C0 14 20 8 34 5 C43 3 48 1.5 50 0 C52 1.5 57 3 66 5 C80 8 100 14 100 30 L100 100 Z";

type Photo = { src: string; alt: string; caption?: string; position?: string };

// Shared hero for inner pages: two-line title (second line coral), lede, and a real photo in the arch.
export function PageHero({
  first,
  second,
  lede,
  photo,
  badge,
}: {
  first: string;
  second: string;
  lede: ReactNode;
  photo: Photo;
  badge?: ReactNode;
}) {
  return (
    <header className="pg-hero">
      <div className="wrap pg-hero-inner">
        <div className="pg-copy">
          <h1 className="pg-title">
            <span className="pg-line" style={{ "--d": 0 } as CSSProperties}>
              <span>{first}</span>
            </span>
            <span className="pg-line" style={{ "--d": 1 } as CSSProperties}>
              <span className="red">{second}</span>
            </span>
          </h1>
          <p className="pg-lede">{lede}</p>
        </div>
        <figure className="pg-arch">
          <svg className="pg-arch-outline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d={ARCH_100} pathLength={1} vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="pg-arch-frame">
            <img src={photo.src} alt={photo.alt} style={photo.position ? { objectPosition: photo.position } : undefined} />
            <span className="pg-arch-shade" aria-hidden="true" />
            <span className="pg-arch-curtain" aria-hidden="true" />
          </span>
          {photo.caption && <figcaption className="pg-arch-caption">{photo.caption}</figcaption>}
          {badge && <span className="pg-badge">{badge}</span>}
        </figure>
        <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
          <clipPath id="pg-arch-clip" clipPathUnits="objectBoundingBox">
            <path d={ARCH_1} />
          </clipPath>
        </svg>
      </div>
    </header>
  );
}
