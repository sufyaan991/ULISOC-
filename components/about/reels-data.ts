// Videos shown in "The Reel Room" on the About page.
// Files live in /public/videos/reels/<slug>.mp4 (720p) and <slug>-540.mp4 (light version for phones),
// with posters in /public/images/reels/<slug>.jpg. Order here is the order in the "All" view.

export type ReelCategory = "Ramadan" | "Knowledge" | "Sisters" | "Brothers" | "Charity" | "Highlights";

export type Reel = {
  slug: string;
  title: string;
  category: ReelCategory;
  blurb: string;
  /** Length in seconds (rounded). */
  duration: number;
};

export const reelCategories: ReelCategory[] = ["Ramadan", "Knowledge", "Sisters", "Brothers", "Charity", "Highlights"];

export const reels: Reel[] = [
  {slug: "ramadan-overview", title: "ULISOC Ramadan Overview", category: "Ramadan", blurb: "A month of daily iftars, taraweeh and a khatam to close it out.", duration: 90},
  {slug: "ramadan-day-in-the-life", title: "A Day in the Life in Ramadan", category: "Ramadan", blurb: "From Qur'an recitation to setting up iftar and the post-taraweeh halaqah.", duration: 66},
  {slug: "roots-academy-talk", title: "Evening with the Quran", category: "Knowledge", blurb: "A full lecture theatre, a talk and a Q&A after.", duration: 29},
  {slug: "charity-week-hike", title: "Charity Week Hike", category: "Charity", blurb: "Up at 4:30am, through the fog and over the summit to raise funds for children abroad.", duration: 72},
  {slug: "charity-dinner", title: "Charity Dinner", category: "Charity", blurb: "An evening of auctions and generosity in a grand hall.", duration: 36},
  {slug: "henna-chai-night", title: "Sisters' Henna & Chai Night", category: "Sisters", blurb: "A sisters' evening of henna, chai and good company.", duration: 101},
  {slug: "sisters-party", title: "Sisters' Party", category: "Sisters", blurb: "Food, henna and a full room. Welcome to the sisters' social.", duration: 33},
  {slug: "brothers-fight-night", title: "Brothers' Fight Night", category: "Brothers", blurb: "Snacks, a big screen and a lecture theatre full of brothers watching the fights.", duration: 32},
  {slug: "this-is-ulisoc", title: "Semester in a Minute", category: "Highlights", blurb: "Talks, socials and Ramadan: the whole society in one minute.", duration: 64},
  {slug: "charity-week-2024", title: "Charity Week Auction Dinner 2024", category: "Charity", blurb: "Talks, an auction and a dinner that raised £6.2k.", duration: 90},
  {slug: "shaybani-recap", title: "Shaykh Shaybani Talk", category: "Knowledge", blurb: "A packed lecture theatre, chai on arrival and a talk worth staying for.", duration: 33},
  {slug: "year-in-motion", title: "A Year in Motion", category: "Highlights", blurb: "Hikes, bake sales and late nights, cut together.", duration: 29},
  {slug: "campus-iftar", title: "Iftar on Campus", category: "Ramadan", blurb: "Dates, food and jama'ah: breaking fast together on campus.", duration: 49},
  {slug: "the-unseen-world", title: "The Unseen World", category: "Knowledge", blurb: "A sold-out lecture series that came to Leicester.", duration: 23},
  {slug: "henna-night", title: "Henna Night", category: "Sisters", blurb: "Henna artists, a grazing table and a lot of beautiful designs.", duration: 42},
  {slug: "volunteer-voices", title: "Volunteer Voices", category: "Ramadan", blurb: "The volunteers behind our daily iftars talk about what it takes.", duration: 83},
  {slug: "peak-district-hike", title: "Peak District Hike", category: "Brothers", blurb: "A coach, the hills, some sheep and a long line of ISoc hikers.", duration: 49},
  {slug: "canvas-painting", title: "Canvas Painting", category: "Sisters", blurb: "Samosas, paint and mini canvases. A calm, creative evening.", duration: 93},
  {slug: "medic-day-in-the-life", title: "Day in the Life: Medic", category: "Highlights", blurb: "Ward rounds, Tajweed class and a night ambulance shift.", duration: 65},
  {slug: "bake-sale", title: "Bake Sale", category: "Charity", blurb: "Doughnuts, brownies and desserts, all for a good cause.", duration: 7},
  {slug: "roots-instructor", title: "Meet the Roots Instructor", category: "Knowledge", blurb: "An introduction from the instructor leading our Roots course.", duration: 18},
  {slug: "shaybani-on-stage", title: "Shaykh Shaybani on Stage", category: "Knowledge", blurb: "A short moment from the talk itself.", duration: 11},
];

/** `lite` picks the 540p encode (~0.9 Mbps) used on phones and slow or data-saver connections. */
export const reelSrc = (slug: string, lite = false) => `/videos/reels/${slug}${lite ? "-540" : ""}.mp4`;
export const reelPoster = (slug: string) => `/images/reels/${slug}.jpg`;
export const formatDuration = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
