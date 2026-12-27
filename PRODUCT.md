# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Freshers and new students** discovering the University of Leicester Islamic Society (ULISOC) for the first time, usually on a phone, deciding whether to come along.
- **Current members** returning regularly for prayer times, Jumu'ah details and what's on this week.
- **Curious non-Muslims** who want to learn about Islam or attend an event without being put on the spot.
- **Donors, parents and partners** supporting the Ramadan appeal or working with the society.

## Product Purpose

The public website of ULISOC: a home on campus for Muslim students and anyone curious. It gathers prayer and Jumu'ah information, events, partner organisations, student discounts (Perks), contact routes and the yearly Ramadan iftar appeal.

The home page succeeds when a visitor **joins the community**: requests the brothers' or sisters' WhatsApp chat, joins the mailing list, or comes to an event. Prayer times, the Ramadan appeal and tickets support that goal; they don't replace it.

## Positioning

The only society that runs Jumu'ah, campus prayer spaces, Roots classes, Charity Week and free Ramadan iftars for Leicester students. It is a student-run, volunteer community ("come for the events, stay for the family"), not a mosque, a charity or a commercial brand.

## Operating Context

- Mostly phones, often walking between lectures; also laptops in halls and the library.
- Members check the next prayer and Jumu'ah venue during the day; announcements and venues also go out on Instagram.
- Event tickets are sold through the Leicester SU society page (`SU_TICKETS_URL`).
- Joining is by email: the committee replies with the right WhatsApp link. The mailing list is a placeholder `mailto:` until a real signup form exists.
- Ramadan 2027 donations go through muslimgiving.org.

## Capabilities and Constraints

- Next.js 16 / React 19 on Vercel. Page styles ship as inline `String.raw` style strings per component, with tokens in `app/globals.css`.
- Public site runs without a database. Committee tools (Jumu'ah editor, poster generator) stay behind `NEXT_PUBLIC_DATABASE_FEATURES_ENABLED`.
- No memberships: `/membership` redirects to `/perks`.
- Prayer times come from a hardcoded monthly timetable (`lib/prayer-times`), with Early/Late choices for Fajr, Asr and Isha.
- The Ramadan countdown uses the Umm al-Qura calendar; the dates are expected only, because the real start depends on moon sighting.
- A "Preview · Full site launching soon" bar sits above the header until launch.
- Routes: Home, Prayer, Perks, About Us, Contact, plus Committee login (`/admin`).
- Terminology: Jumu'ah, Roots (Roots Academy classes), Charity Week, iftar, brothers' / sisters' events, wudhu.

## Brand Commitments

- Name: University of Leicester Islamic Society / ULISOC / Leicester ISoc. The official emblem is at `public/images/brand/isoc-emblem.png`.
- **Colour scheme is binding** (user, Dec 2026): keep the existing near-black and ISoc red palette with gold accents, but soften the black/red contrast. It must not read as a gym or fight brand.
- Voice: warm and welcoming, like an older brother or sister. Friendly, inclusive, a little playful, never preachy. Arabic greetings sit alongside English.

## Evidence on Hand

- Real event photos: `public/images/events/` (Jumu'ah, iftar, brothers' circle, sisters' henna, Charity Week dinner, Roots) and `public/images/reels/` (22 reel covers).
- Prayer and campus photos: `public/images/prayer/`, `public/images/campus/`.
- Committee photos: `public/images/committee/`.
- Partner logos: `public/images/partners/` (Islamic Relief, FOSIS, One Ummah, Mercy Relief, Al Buruj Press, Muslim Global Events, Simply Tajweed, MyMadrassa, Roots Academy).
- Perks venue logos: `public/images/perks/`.
- None yet: testimonials, member counts, money-raised figures. Do not invent them.

## Product Principles

1. **Belonging first.** Every page should make someone new feel they'd be welcome. Getting into the community beats everything else.
2. **Open to all.** Speak to brothers, sisters and non-Muslims equally. Never assume the visitor already knows the terms.
3. **Useful every day.** Prayer times and Jumu'ah details must be accurate, quick to scan on a phone, and honest when data is missing.
4. **Real over claimed.** Show real photos and real events. No made-up numbers or testimonials.
5. **Reverent warmth.** Faith is handled with dignity, and the community with joy.

## Accessibility & Inclusion

- WCAG AA contrast, visible keyboard focus (already enforced site-wide), and `prefers-reduced-motion` respected on every animation.
- Arabic text carries `lang="ar"`.
- Phone-first: there is a bottom nav bar on small screens.
