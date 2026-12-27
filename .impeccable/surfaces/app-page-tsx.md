---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: []
---

# Home page (/)

- Scope: home route redesign (hero, Ramadan appeal, compact prayer times, events, partners, join close) plus the shared header/footer chrome it sits in. Other routes keep the old world for now.
- Mode: Persuade.
- Audience: freshers, current members, curious non-Muslims, donors/partners (PRODUCT.md).
- Job: get the visitor into the community (group chat request, mailing list, events).
- Proof: real event photos, live prayer times, real partner logos, Ramadan countdown. No invented numbers.
- Constraints: palette pinned by user (near-black, ISoc red, gold) with softer black/red contrast; must not read as a gym; strong motion with reduced-motion fallbacks; /prayer shares home-styles.ts and must not change.

## Direction contract

THESIS: The home page draws itself the way an Islamic geometric tile is drawn, one point, then a circle, then a star, so a stranger watches individuals become a pattern. It refuses the category default of mosque arch, crescent and lanterns, and the condensed-caps-on-black gym poster.

OWN-WORLD: Warm charcoal ground (#1a1415, raised #231b1c), construction lines in thin soft red (#c4413f at low opacity), gold leaf (#d4b27a) only for the completed star and the single active thing, cream ink (#efe4d6). Reem Kufi (geometric Kufic, Latin and Arabic) in sentence case for display, Manrope for text. Square corners, hairline rules, compass circles and eight-point star nodes as the only ornament.

STORY: The visitor sees a welcome in Arabic and English, understands this is a home for everyone on campus, sees the next prayer and the Ramadan countdown live, watches real events in one window, sees who the society works with, and requests the brothers' or sisters' group chat.

FIRST VIEWPORT: Full-viewport construction drawing anchored right of centre (star radius about 30vw), headline "Your home on campus." at clamp(64px,8vw,116px) on the left grid column, lede below, a working Brothers/Sisters group-chat segmented control as the primary action under the lede, and a bottom strip with live next prayer, Jumu'ah and Ramadan countdown. Mobile: star sits behind and above the headline, at a smaller scale.

FORM: grounded candidate 4 of 7 (Islamic geometric construction), seed:25a530efdbde21a5. Raises: held compositions with gold reserved for the active state (painted hoarding); events in one fixed window that changes in place (CD-ROM console); origin tags on every photo (moon bazaar); live numbers turn over with a depth cross-fade (nixie counter); everything snaps to the pattern module (arcade screen).

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Signature interaction

The hero star constructs itself on load (point, compass sweep, radii, eight petal circles, two squares, gold star fill, Arabic greeting), then follows the pointer with a spring-damped parallax across its three line layers. Section seams draw a compass arc and a star node as they enter view. The events window changes photos through a circular compass reveal (clip-path circle) from the clicked thumbnail.

## Open decisions

- Mailing list is still a mailto placeholder.
- Other routes still use Bebas Neue and the old palette.
