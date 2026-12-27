// Photos shown on the laptop and phone in the About page "events" section.
// To add one: drop the image in /public/events and add a line here.
// Any orientation works; portrait shots sit on a blurred copy of themselves.
export type AboutEvent = { src: string; title: string; tag: string; alt: string; place?: string };

export const aboutEvents: AboutEvent[] = [
  { src: "/images/prayer/khutbah-sports-hall.jpg", title: "Jumu'ah", tag: "Every Friday", alt: "Students listening to the khutbah in the Charles Wilson sports hall", place: "Charles Wilson sports hall" },
  { src: "/images/events/iftar.jpg", title: "Iftar together", tag: "Ramadan", alt: "Students sitting together on the floor sharing iftar on campus" },
  { src: "/images/events/brothers-circle.jpg", title: "Brothers' circle", tag: "Brothers", alt: "Brothers sitting together in a circle at a ULISOC gathering" },
  { src: "/images/events/sisters-henna.jpg", title: "Henna for charity", tag: "Sisters", alt: "Sisters showing henna designs at a ULISOC charity henna stall" },
  { src: "/images/events/charity-week-dinner.jpg", title: "Charity Week dinner", tag: "Charity Week", alt: "ULISOC members celebrating together at a Charity Week dinner" },
  { src: "/images/events/jummah.jpg", title: "Jumu'ah on campus", tag: "Every Friday", alt: "Brothers lined up for Jumu'ah prayer on campus" },
];
