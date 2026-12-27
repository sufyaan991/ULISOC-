---
name: ULISOC
description: The University of Leicester Islamic Society website, a home on campus drawn by compass.
colors:
  charcoal-ground: "#1a1415"
  charcoal-raised: "#221a1b"
  charcoal-sunk: "#151011"
  charcoal-row-active: "#2a2021"
  hairline: "#3a2e2f"
  hairline-soft: "#2c2223"
  node-edge: "#6b5650"
  construction-red: "#c4413f"
  isoc-red-text: "#e46f62"
  isoc-red-button: "#b8393a"
  isoc-red-field: "#8e2b2d"
  gold-leaf: "#d4b27a"
  cream-ink: "#efe4d6"
  cream-paper: "#f6ece0"
  ink-muted: "#c2b3a3"
  ink-soft: "#a39385"
typography:
  display:
    fontFamily: "Reem Kufi, Manrope, system-ui, sans-serif"
    fontSize: "clamp(54px, 7.4vw, 96px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Reem Kufi, Manrope, system-ui, sans-serif"
    fontSize: "clamp(46px, 6.2vw, 84px)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Reem Kufi, Manrope, system-ui, sans-serif"
    fontSize: "clamp(28px, 2.6vw, 36px)"
    fontWeight: 500
    lineHeight: 1.1
  numeral:
    fontFamily: "Reem Kufi, Manrope, system-ui, sans-serif"
    fontSize: "clamp(22px, 2.2vw, 30px)"
    fontWeight: 500
    lineHeight: 1.1
    fontFeature: "\"tnum\""
  lede:
    fontFamily: "Manrope, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Manrope, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Manrope, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Manrope, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.3
rounded:
  none: "0px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  section-y: "96px"
  control: "44px"
components:
  button-cream:
    backgroundColor: "{colors.cream-paper}"
    textColor: "#5e1c1e"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "50px"
  button-line:
    backgroundColor: "transparent"
    textColor: "{colors.cream-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "50px"
  join-segment:
    backgroundColor: "#b8393a"
    textColor: "#ffffff"
    rounded: "{rounded.none}"
    padding: "0 26px"
    height: "56px"
  join-segment-hover:
    backgroundColor: "{colors.isoc-red-button}"
    textColor: "#ffffff"
  live-value:
    textColor: "{colors.cream-ink}"
    typography: "{typography.numeral}"
    padding: "24px"
  live-value-active:
    textColor: "{colors.gold-leaf}"
  panel:
    backgroundColor: "{colors.charcoal-raised}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.none}"
    padding: "32px"
  photo-tag:
    backgroundColor: "{colors.cream-ink}"
    textColor: "#2a1d1c"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "5px 9px"
  partner-tile:
    backgroundColor: "{colors.cream-ink}"
    rounded: "{rounded.none}"
    height: "120px"
  icon-control:
    backgroundColor: "{colors.charcoal-raised}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.none}"
    size: "44px"
---

# Design System: ULISOC

<!-- Scope: this system is shipped on the home route only (app/page.tsx, styles under `.hx` in components/home/home-world-styles.ts). /prayer, /perks, /about and /contact still run the legacy Bebas Neue / #0a0909 system from app/globals.css and components/home/home-styles.ts. See "Migration note" at the end. -->

## Overview

**Creative North Star: "Drawn by Compass"**

The site draws itself the way an Islamic geometric tile is drawn: one point, then a circle, then the radii, the petals, two squares, and finally a gilded eight-point star. That sequence is the metaphor for the society itself, individuals becoming a pattern. Every surface is a sheet of construction drawing on warm charcoal: thin soft-red compass lines, hairline rules, square corners, and gold that appears only where the drawing is complete or where something is live right now.

The world is warm and held, never loud. Black and red are softened (charcoal, not black; a brick-soft red, not a signal red) so the brand reads as a home rather than a gym or fight poster. Display type is Reem Kufi, a geometric Kufic with Latin and Arabic in one family, set in sentence case with tight tracking; Arabic greetings sit beside English at equal dignity. Text is Manrope.

It rejects the category default of mosque arches, crescents and lanterns, and it rejects condensed caps on black. Ornament is limited to what a compass and straightedge can make.

**Key Characteristics:**
- Warm charcoal ground with one raised and one sunk tone; depth comes from tone and hairlines, not shadow.
- Construction lines in soft red at low opacity; gold leaf reserved for the completed star and the single live/active value.
- Reem Kufi in sentence case for display and numerals; Manrope for everything read.
- Square corners everywhere; hairline (1px) rules and frames.
- Compass circles and eight-point (rotated-square) star nodes as the only ornament.
- Motion that constructs: lines draw, circles open, numbers turn over; all of it collapses to stillness under reduced motion.

## Colors

A three-colour brand pinned by the user (charcoal, ISoc red, gold) set in a warm, low-contrast key: cream ink on charcoal, red as line and accent, gold as a reward.

### Primary
- **Construction Red** (#c4413f): the compass. Used at low stroke opacity (.16 to .7) for star construction lines, seam arcs, the prayer progress rail, Ramadan rings and event-frame corner nodes. Also the text-selection tint (#c4413f66).
- **ISoc Red Text** (#e46f62): red that must be read on charcoal: the second line of the hero ("on campus."), section accents, the last-ten-nights label.
- **ISoc Red Button** (#b8393a): fill for the hovered/focused join segment and the active choice in the prayer Early/Late switch.
- **ISoc Red Field** (#8e2b2d): the full-bleed ground of the join close, under a cream girih tiling at 13% opacity.

### Secondary
- **Gold Leaf** (#d4b27a): completion and the present moment. The gilded star (fill at .11, stroke .55, squares at full), star nodes, the Arabic greeting in the hero, the next-prayer value, the active prayer row, the event window's progress line and selected thumbnail, completed Ramadan nights, the current-page nav underline.

### Neutral
- **Charcoal Ground** (#1a1415): page ground for the whole home world and the header (at 96% alpha).
- **Charcoal Raised** (#221a1b): panels: the Ramadan band, prayer feature card, icon controls, join control.
- **Charcoal Sunk** (#151011): launch bar, footer, photo wells, switch tracks.
- **Charcoal Row Active** (#2a2021): background of the current prayer row.
- **Hairline** (#3a2e2f) and **Hairline Soft** (#2c2223): every rule, frame and divider; soft for in-list separators and chrome borders.
- **Node Edge** (#6b5650): outline of inactive diamond nodes and hover border on quiet controls.
- **Cream Ink** (#efe4d6): primary text; also the cream ground of photo origin tags and partner logo tiles.
- **Cream Paper** (#f6ece0): text and lines on the red field; the cream button fill.
- **Ink Muted** (#c2b3a3): ledes and supporting copy.
- **Ink Soft** (#a39385): labels, notes, captions, footer text.

### Named Rules
**The Gold Is Earned Rule.** Gold leaf marks only something finished (the completed star, completed nights) or the one thing live now (next prayer, the current photo, the current page). If two unrelated gold things compete in one viewport, one of them is wrong.

**The Soft Contrast Rule.** Never pure black grounds or pure signal red. Ground is #1a1415, reading red is #e46f62; white (#fff) appears only on the red join segments and over photographs.

**The Red Draws, Gold Fills Rule.** Red is line work (strokes, rails, arcs, frames); gold is the fill and the finish. Red fills only on interaction (hovered join segment, active switch choice) and on the join field.

## Typography

**Display Font:** Reem Kufi (self-hosted, weights 400 to 700, Latin, Latin-ext and Arabic subsets), fallback Manrope, system-ui. Geometric Kufic that carries both scripts, so English headlines and Arabic greetings share one voice.
**Body Font:** Manrope (variable 200 to 800), fallback system-ui, -apple-system, Segoe UI. Friendly, open, and quiet next to the Kufic.

### Hierarchy
- **Display** (600, clamp(54px,7.4vw,96px), 1.02, -0.025em, max 11ch): the hero headline only. Mobile clamp(48px,13.5vw,72px).
- **Headline** (600, clamp(46px,6.2vw,84px), 1.04, -0.02em, balanced wrap): section titles, set as two lines where the second line carries the red accent.
- **Feature numeral** (Reem Kufi 600, clamp(72px,8vw,112px), .95): the next prayer name in gold; its time at 500, clamp(52px,5.4vw,80px), tabular.
- **Title** (500, clamp(28px,2.6vw,36px), 1.1): join cards, event captions (600, clamp(28px,3.2vw,44px), 1).
- **Numeral** (500, clamp(22px,2.2vw,30px), 1.1, tabular figures): live values in the hero strip; prayer row times at 34px; Ramadan countdown units at 52px.
- **Lede** (Manrope 400, 19px, 1.6, max 500px): hero lede; 17px/1.6 to 1.65 for section ledes (max 360 to 520px). 16px on mobile.
- **Body** (Manrope 400, 16 to 17px, 1.6): card copy, notes.
- **Button** (Manrope 600, 15px, 1): every button label; join segments at 16px.
- **Label** (Manrope 500, 13 to 15px, sentence case, Ink Soft): live-strip labels, unit captions, the date line, captions.

### Named Rules
**The Sentence Case Rule.** All display and label text is sentence case with no added tracking. No uppercase, no letter-spaced small caps.

**The Two Scripts, One Family Rule.** Arabic is set in Reem Kufi with `lang="ar"`, at display or title size, beside its English, never as decoration-only texture.

## Layout

Content sits in a `.wrap` column of min(1180px, 100% - 40px) (100% - 24px under 760px). Sections breathe on a vertical rhythm of 96px (72px under 960px, 56px under 760px), with a 48px head gap and 48px column gap; stacked columns use 32px. Spacing follows a 4px-based scale (4, 8, 12, 16, 24, 32, 48, 64). Interactive targets are at least 44px.

The hero is full viewport (min(100svh - 120px, 920px)) with the construction star anchored right of centre (min(76vw,1000px), bleeding off the right edge) and copy on the left; a three-column live strip runs along its foot. Under 960px the star moves up and behind the headline at 60% opacity; under 760px the live strip becomes a single column of label/value rows.

Two-column sections use asymmetric splits (1.1fr/1fr Ramadan, 1.05fr/1fr prayer, .78fr/1.22fr events) and collapse to one column at 960px. Sections are separated by a **seam**: a hairline that draws outward from a central compass arc and star node.

Breakpoints: 960px and 760px in the home world (the legacy chrome in globals.css also breaks at 720px).

## Elevation & Depth

Flat, with tonal layering. Depth comes from three charcoal tones (sunk, ground, raised) and 1px hairlines. The construction star sits on its own layer (z 0) under the copy (z 1) and moves on a spring-damped pointer parallax across three line layers.

**Shadow Vocabulary**
- **Join lift** (`box-shadow: 0 18px 40px -18px #000c`): the hero join control only, so the primary action floats a little off the drawing.
- **Active node halo** (`box-shadow: 0 0 0 5px #d4b27a26`): the gold diamond of the current prayer.
- **Photo text legibility** (`text-shadow: 0 4px 24px #0009`): captions and counters set over photographs, with a bottom gradient scrim (`linear-gradient(180deg,#0000 52%,#120d0ecc)`).

**The Paper Not Plastic Rule.** No card shadows, no glows, no blur panels. A surface is lifted by a tone step and a hairline, never by a drop shadow.

## Shapes

Every corner is square (0 radius), inherited site-wide. Frames are 1px hairlines; the event window is a double frame (hairline border, 10px inset) with four corner nodes, each a pair of 14px squares, one rotated 45 degrees, outlined in red, forming an eight-point star. The same rotated-square diamond is the prayer row node (9px, 13px when active) and the seam's star node. Circles appear only as compass geometry (construction rings, the Ramadan rosette, the gold ring that sweeps when a photo opens) and as the `clip-path: circle()` that reveals each new photo from the clicked thumbnail.

**The Compass and Straightedge Rule.** If an ornament cannot be drawn with a compass and a straightedge (circle, line, square, eight-point star), it does not belong.

## Components

### Buttons
Square, confident, quiet until touched. Height 50px, 0 22px padding, Manrope 600 15px, 14px gap to an optional 18px Lucide icon (stroke 1.75) that nudges 3px right on hover with a fine pointer. Active presses scale to .97.
- **Cream** (`hx-btn-cream`): Cream Paper fill, deep red text (#5e1c1e); hover/focus to #fff. The primary action on red or raised grounds (Ramadan donate, join close).
- **Line** (`hx-btn-line`): transparent, 1px border at Cream Ink 40% (#efe4d666); hover/focus border to full Cream Ink and a 6% white wash. On the red field the border is #f6ece080. The prayer feature links share this anatomy.

### Join control (signature)
The hero's primary action: a segmented bar on Charcoal Raised with a #4a3b3c border and the join lift shadow. A muted label cell ("Get the group chat") is followed by two 56px segments, Brothers and Sisters (ISoc Red Button #b8393a, white 600 16px), divided by #ffffff2e hairlines. Hover/focus lifts the segment to #c94546. Under 760px it becomes a two-column grid with the label spanning the top row.

### Live strip
Three cells along the hero's foot, separated by hairlines. Ink Soft label (13px 500) above a Reem Kufi numeral; the next prayer's value alone is gold. Values change through the ticker: changed characters lift out and the new ones rise in with a short blur (.45s/.55s, ease-out).

### Prayer panel and list
The feature card is a raised panel (32px padding, hairline border, min-height 440px) with a quiet compass-and-squares figure bleeding off its top-right corner, the next prayer name in gold feature numerals and a 2px gold progress bar. The list is a six-row grid between hairlines with a vertical rail at 34px that fills in Construction Red as the day passes; each row carries a diamond node (passed: red; active: gold with halo), icon, name with Arabic in gold at 80%, and a Reem Kufi time. The active row sits on Charcoal Row Active.

### Event window (signature)
One fixed 16:10 window that changes in place. A double hairline frame with eight-point corner nodes; photos shown `contain` over a blurred, darkened copy of themselves. A cream origin tag (13px 600 on Cream Ink) labels each photo, with a Reem Kufi caption beneath and a count top-left. A 2px gold line tracks the dwell time. Controls are 44px square icon buttons and 60x44 thumbnails at 50% opacity; the selected thumbnail is full opacity with a gold border.

### Partner wall
Logos on Cream Ink tiles (120px tall, 96px on mobile) on a 1px hairline grid, three columns (two on mobile), so every mark reads in its own colours. Tiles turn over into place diagonally.

### Ramadan rosette
A ring of 30 nights drawn as small rotated squares around two red compass rings; the last ten carry a red outline and an arc, completed nights fill gold, tonight fills red; Arabic at the centre in Reem Kufi.

### Join close
Full-bleed ISoc Red Field with a cream girih tiling (13% opacity) that spreads out from a point until it covers the field. Two cards divided by a Cream Paper hairline at 27%, each with a title, a short paragraph (#f1d9cc) and cream/line buttons.

### Navigation (home chrome)
Header on Charcoal Ground at 96%, Hairline Soft border; wordmark in Reem Kufi 500 22px. Nav links in #b3a395 with a 2px gold underline that wipes in from the left on hover and stays for the current page. Footer on Charcoal Sunk.

### Focus
Visible keyboard focus is enforced site-wide by app/globals.css; thumbnail focus uses an inset outline (offset -3px).

## Do's and Don'ts

### Do:
- **Do** set every home surface on Charcoal Ground (#1a1415) with Cream Ink (#efe4d6) text and Ink Muted (#c2b3a3) for ledes.
- **Do** draw ornament as construction: Construction Red (#c4413f) strokes at 1px and low opacity, circles, radii, squares and eight-point star nodes.
- **Do** keep gold leaf (#d4b27a) for the completed star, completed nights and the single live or current value.
- **Do** set display, numerals and Arabic in Reem Kufi, sentence case, with tabular figures for every live number.
- **Do** keep corners square and frames at 1px hairlines (#3a2e2f).
- **Do** let things construct themselves in motion (line draw via stroke-dashoffset, compass `clip-path: circle()` reveals, ticker turnovers) with `cubic-bezier(0.23,1,0.32,1)` for entrances and `cubic-bezier(0.77,0,0.175,1)` for drawing, and give every one a `prefers-reduced-motion` fallback that removes movement.
- **Do** tag every photograph with its origin on a cream tag.

### Don't:
- **Don't** use mosque arches, crescents or lanterns as ornament.
- **Don't** set condensed uppercase display type on black; nothing in this world should read as a gym or fight poster.
- **Don't** use pure black (#000) grounds or saturated signal red as a large fill outside the join field (#8e2b2d).
- **Don't** add uppercase tracked labels, eyebrows or kickers above headlines.
- **Don't** use rounded corners, drop-shadowed cards, glows or glass panels.
- **Don't** spend gold on decoration, hover flourishes or more than one competing live item per view.
- **Don't** invent numbers (members, money raised) or testimonials to fill a live slot.

## Migration note

Only the home route is in this world. /prayer, /perks, /about and /contact still use the legacy system: Bebas Neue uppercase display (`--font-display`), #0a0909 ground, #b3222d primary and #ef4b3f reading red from app/globals.css and components/home/home-styles.ts (which /prayer shares). The home chrome is restyled only through `.shell:has(.hx)` selectors, so the header and footer revert to the legacy look on other routes. Migrating a route means moving it under `.hx` tokens (or promoting the `--hx-*` tokens to `:root`), replacing Bebas Neue with Reem Kufi in sentence case, and retiring the uppercase tracked header sub-label.
