export type Entry = {
  date: string;
  title: string;
  summary: string;
  slug: string;
  body: string;
  href?: string;
  tag?: string;
};

export type MediaItem = {
  title: string;
  type: "video" | "image";
  summary?: string;
  embed?: string;
  image?: string;
};

export const writingEntries: Entry[] = [
  {
    date: "March 10, 2026",
    title: "Title 1",
    summary: "Caption 1",
    slug: "title-1",
    body: "This page is a placeholder for your writing entry. Replace this sentence with the full piece later.",
    tag: "Essay",
  },
  {
    date: "January 18, 2026",
    title: "Title 2",
    summary: "Caption 2",
    slug: "title-2",
    body: "This page is a placeholder for your writing entry. Replace this sentence with the full piece later.",
    tag: "Essay",
  },
  {
    date: "November 2, 2025",
    title: "Title 3",
    summary: "Caption 3",
    slug: "title-3",
    body: "This page is a placeholder for your writing entry. Replace this sentence with the full piece later.",
    tag: "Poetry",
  },
];

export const researchEntries: Entry[] = [
  {
    date: "April 2, 2026",
    title: "Title 1",
    summary: "Caption 1",
    slug: "title-1",
    body: "This page is a placeholder for your research note or publication. Replace this sentence with the final write-up later.",
    tag: "Notes",
    href: "/research/title-1",
  },
  {
    date: "January 30, 2026",
    title: "Title 2",
    summary: "Caption 2",
    slug: "title-2",
    body: "This page is a placeholder for your research note or publication. Replace this sentence with the final write-up later.",
    tag: "Reading notes",
    href: "/research/title-2",
  },
  {
    date: "October 15, 2025",
    title: "Title 3",
    summary: "Caption 3",
    slug: "title-3",
    body: "This page is a placeholder for your research note or publication. Replace this sentence with the final write-up later.",
    tag: "Working paper",
    href: "/research/title-3",
  },
];

export const intellectualInterests = [
  "Computer science and economics",
  "Real-world systems and how they behave under pressure",
  "Using discovery and careful observation to help sustainability efforts",
  "Designing technology that is useful, interpretable, and humane",
];

export const clubs = [
  "Women and Gender Minorities in CS",
  "Women's Leadership Initiative",
  "Global Strategy Consulting",
  "YSO 2025–2026",
];

export const favoriteSongs = [
  "Bizzare Love Triangle - New Order",
  "Kiss - Prince",
  "Summer Wine - Nancy Sinatra & Lee Hazlewood",
  "Diamonds and Rust - Joan Baez",
  "California Love - Tupac",
  "Pale Blue Eyes - The Velvet Underground",
];

export const mediaItems: MediaItem[] = [
  {
    title: "Prokofiev Violin Concerto No. 2",
    type: "video",
    embed: "https://www.youtube.com/embed/r3NJddMdOdc",
  },
  {
    title: "24-26 Yale Symphony Orchestra concert!",
    type: "video",
    embed: "https://www.youtube.com/embed/GrX6WZKs2Kc",
  },
  {
    title: "Some solo clips from my Houston Youth Symphony days",
    type: "video",
    embed: "https://www.youtube.com/embed/1Zb3St-F-dA",
  },
];
