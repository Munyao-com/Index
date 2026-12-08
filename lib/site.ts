import family from "@/content/family.json";

export const SITE = {
  name: "Zikki Munyao",
  url: family.hub.url, // munyao.co now; switch to munyao.com in the brand pack's family.json
  email: family.person.email,
  description:
    "Zikki Munyao is an artist and founder in Charlottesville, Virginia, with roots in Wamunyu, Kenya. One home for his art, his videos and the work he builds: Undiscovered Artist, Iced Cacti, Results City, Consuming Carbon, Pamoja DMRV and Just Help Africa.",
  video: {
    id: "hdpnuQq3Rg4",
    title: "Turning Your Vision to Action. What I did after getting laid off.",
  },
  social: [
    { label: "YouTube", href: "https://www.youtube.com/@zikkimunyao" },
    { label: "TikTok", href: "https://www.tiktok.com/@zikkimunyao" },
    { label: "Instagram", href: "https://www.instagram.com/zikki_m/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/munyao/" },
  ],
} as const;

// More videos on the home page. Titles checked against YouTube on 2026-12-08.
export const VIDEOS = [
  { id: "8y74p-J1Yn4", title: "New Results, New Actions – Your Morning Boost", label: "New results, new actions", from: "Your Morning Boost" },
  { id: "VD4U9zq1o0w", title: "Be Ready for Adjustments - Your Morning Boost", label: "Be ready for adjustments", from: "Your Morning Boost" },
  { id: "NP9KpgtKK6c", title: "G.OA.T. Like No Other | Iced Cacti", label: "G.O.A.T. like no other", from: "Iced Cacti, with Remy" },
] as const;

export const absoluteUrl = (path = "/") => new URL(path, SITE.url).toString();

export type Brand = {
  id: string;
  name: string;
  line: string;
  text: string;
  url: string | null;
  cta: string;
  logo?: { src: string; w: number; h: number; dark?: boolean };
  accent: string;
};

// The family, in the order the story runs: the art, the fun, the growth, then the impact work.
export const BRANDS: Brand[] = [
  {
    id: "undiscovered-artist",
    name: "Undiscovered Artist",
    line: "The art",
    text: "My paintings and the stories behind them. Originals, signed prints and commissions. 10% of every sale goes to Just Help Africa.",
    url: "https://undiscoveredartist.com",
    cta: "See the art",
    logo: { src: "/family/u-color.svg", w: 144, h: 165 },
    accent: "#f28db2",
  },
  {
    id: "iced-cacti",
    name: "Iced Cacti",
    line: "The fun",
    text: "A storytelling brand I make with my son Remy. Videos, art and the fun of creating together.",
    url: "https://icedcacti.com",
    cta: "Watch the show",
    logo: { src: "/family/iced-cacti-logo.svg", w: 494, h: 343 },
    accent: "#f5c400",
  },
  {
    id: "results-city",
    name: "Results City",
    line: "The growth",
    text: "Short Morning Boost videos to start your day. Growth happens by choice.",
    url: "https://results.city",
    cta: "Get a Morning Boost",
    logo: { src: "/family/results-city-logo.svg", w: 570, h: 144 },
    accent: "#f45a06",
  },
  {
    id: "consuming-carbon",
    name: "Consuming Carbon",
    line: "The climate work",
    text: "Carbon market projects that restore land and create jobs for the communities who live there.",
    url: "https://www.consumingcarbon.com",
    cta: "Visit Consuming Carbon",
    accent: "#f5c400",
  },
  {
    id: "pamoja-dmrv",
    name: "Pamoja DMRV",
    line: "The data",
    text: "Data that gives carbon integrity: measuring and checking climate projects so people can trust them.",
    url: null,
    cta: "Coming soon",
    accent: "#f5c400",
  },
  {
    id: "just-help-africa",
    name: "Just Help Africa",
    line: "The giving",
    text: "Building schools and digging wells with communities in Kenya and Nigeria.",
    url: "https://www.justhelpafrica.org",
    cta: "Support the work",
    accent: "#f2e2c8",
  },
];
