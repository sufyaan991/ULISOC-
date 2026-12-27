// The 2026/27 committee, transcribed from the "Meet the committee" Instagram slides
// (public/images/committee). Update here when the committee changes.
export type Member = {
  name: string;
  role: string;
  group: "lead" | "head";
  course: string;
  fact: string;
  aim: string;
  ayah: string;
  ref: string;
  /** The member's Instagram slide in public/images/committee. */
  slide: string;
};

export const committee: Member[] = [
  {
    name: "Ahmed Hakimji",
    slide: "/images/committee/2.jpg",
    role: "President",
    group: "lead",
    course: "Aerospace engineering",
    fact: "I became a Hafiz at age 10",
    aim: "To make ISOC the best society in the University and to create a second home for everyone.",
    ayah: "Indeed, Allah showers His blessings upon the Prophet, and His angels pray for him. O believers! Invoke Allah’s blessings upon him, and salute him with worthy greetings of peace.",
    ref: "33:56",
  },
  {
    name: "Mariam Chaudry",
    slide: "/images/committee/3.jpg",
    role: "Vice-President",
    group: "lead",
    course: "Psychology with Cognitive Neuroscience",
    fact: "I love taking pictures",
    aim: "To make ISOC a home away from home, creating a community where everyone feels they belong while growing closer to Allah.",
    ayah: "And He found you lost and guided you.",
    ref: "93:7",
  },
  {
    name: "Talha Awan",
    slide: "/images/committee/5.jpg",
    role: "General Secretary",
    group: "lead",
    course: "Aerospace engineering",
    fact: "I love cars, drones, photography and 3D printing",
    aim: "Help build a more organised, connected and welcoming ISOC, where everyone on the committee can work effectively together and students genuinely feel part of a community.",
    ayah: "He conducts every affair from the heavens to the earth, then it all ascends to Him on a Day whose length is a thousand years by your counting.",
    ref: "32:5",
  },
  {
    name: "Abdul Haleem",
    slide: "/images/committee/6.jpg",
    role: "Head Brother",
    group: "head",
    course: "Aerospace engineering",
    fact: "I am a twin",
    aim: "To do better this year and make the ummah, our community, better.",
    ayah: "He is the One Who created seven heavens, one above the other. You will never see any imperfection in the creation of the Most Compassionate. So look again: do you see any flaws?",
    ref: "67:3",
  },
  {
    name: "Dania Hussain",
    slide: "/images/committee/7.jpg",
    role: "Head Sister",
    group: "head",
    course: "Law",
    fact: "I enjoy reading and writing poetry",
    aim: "To continue bringing sisters together, encouraging one another, supporting charitable causes and contributing positively to our University community, seeking the pleasure of Allah SWT along the way.",
    ayah: "Allah does not burden a soul beyond what it can bear.",
    ref: "2:286",
  },
  {
    name: "Jalalaldeen Zamel",
    slide: "/images/committee/10.jpg",
    role: "Head of Jumu’ah and Facilities",
    group: "head",
    course: "Mechanical engineering",
    fact: "My favourite hobby is studying Islamic history",
    aim: "To ensure Jumu’ah is well organised each week, along with keeping the ISOC prayer room well-maintained, comfortable and welcoming for all students.",
    ayah: "How can you deny Allah? You were lifeless and He gave you life, then He will cause you to die and again bring you to life, and then to Him you will all be returned.",
    ref: "2:28",
  },
  {
    name: "Rahimah Atif",
    slide: "/images/committee/rahimah-atif.jpg",
    role: "Head of Education",
    group: "head",
    course: "Sociology",
    fact: "I love trying new bakeries",
    aim: "To make sure that talks are beneficial to student needs, interests and concerns. Also, to help students strengthen their connection to Islam.",
    ayah: "And put your trust in Allah, for Allah is sufficient as a Trustee of Affairs.",
    ref: "33:3",
  },
  {
    name: "Radhiyyah Daudbai",
    slide: "/images/committee/8.jpg",
    role: "Head of Publicity and Media",
    group: "head",
    course: "Marketing",
    fact: "I love doing arts and crafts, especially crocheting",
    aim: "To create a welcoming environment for all Muslims to enjoy whilst strengthening their connection to Islam.",
    ayah: "They planned, but Allah also planned. And Allah is the best of planners.",
    ref: "8:30",
  },
  {
    name: "Zainab Hafeji",
    slide: "/images/committee/9.jpg",
    role: "Head of Campaigns",
    group: "head",
    course: "Psychology",
    fact: "I enjoy cooking",
    aim: "To support ISOC in creating meaningful campaigns that bring the Muslim community together, inspire people to get involved and give back to those in need.",
    ayah: "And when My servants ask you concerning Me, indeed I am near. I respond to the call of the caller when he calls upon Me.",
    ref: "2:186",
  },
];
