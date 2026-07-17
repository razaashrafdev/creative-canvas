import heroPortrait from "@/assets/hero-portrait.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";
import project5 from "@/assets/project-5.jpg";
import project6 from "@/assets/project-6.jpg";
import project7 from "@/assets/project-7.jpg";
import project8 from "@/assets/project-8.jpg";
import avatar1 from "@/assets/avatar-1.jpg";
import avatar2 from "@/assets/avatar-2.jpg";
import avatar3 from "@/assets/avatar-3.jpg";
import avatar4 from "@/assets/avatar-4.jpg";
import cert1 from "@/assets/cert-1.jpg";
import cert2 from "@/assets/cert-2.jpg";
import cert3 from "@/assets/cert-3.jpg";
import cert4 from "@/assets/cert-4.jpg";

export const designer = {
  name: "Ayaan Kapoor",
  role: "Independent Graphic Designer",
  tagline: "Design that feels inevitable.",
  location: "Mumbai — Working worldwide",
  bio: "I'm a graphic designer with nine years of practice across brand identity, editorial, and packaging. I partner with founders and creative teams to shape work that reads clearly, ages well, and carries a point of view.",
  longBio:
    "My studio is small on purpose. Every project runs through me from the first sketch to the final deliverables — no handoffs, no dilution. I've built identity systems for restaurants, fashion labels, publishers, and early-stage tech. The work sits at the intersection of Swiss discipline and warmer, human-made craft.",
  email: "hello@ayaankapoor.studio",
  portrait: heroPortrait,
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "Dribbble", href: "https://dribbble.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
  stats: [
    { value: 140, suffix: "+", label: "Projects delivered" },
    { value: 62, suffix: "", label: "Clients worldwide" },
    { value: 9, suffix: "yrs", label: "In practice" },
    { value: 14, suffix: "", label: "Design awards" },
  ],
};

export const services = [
  {
    icon: "PenTool",
    title: "Brand Identity",
    description: "Logos, marks, and full identity systems built to last a decade, not a season.",
  },
  {
    icon: "BookOpen",
    title: "Editorial & Print",
    description: "Magazines, catalogs, and long-form print with typography that carries weight.",
  },
  {
    icon: "Package",
    title: "Packaging",
    description: "Physical goods that behave beautifully on a shelf and beautifully in the hand.",
  },
  {
    icon: "MonitorSmartphone",
    title: "Digital & Web",
    description: "Marketing sites and product surfaces designed with the same care as the brand.",
  },
  {
    icon: "Palette",
    title: "Art Direction",
    description: "Campaigns, photography direction, and creative leadership for launches.",
  },
  {
    icon: "Sparkles",
    title: "Motion & Type",
    description: "Kinetic typography, title sequences, and identity-in-motion for launch reels.",
  },
];

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: string;
  year: string;
  cover: string;
  summary: string;
  brief: string;
  role: string;
  deliverables: string[];
};

export const projects: Project[] = [
  {
    slug: "coastal-list",
    title: "Coastal List",
    client: "Coastal List Realty",
    category: "Branding",
    year: "2025",
    cover: project1,
    summary: "Identity system for a modern coastal real estate brokerage.",
    brief:
      "A boutique brokerage moving up-market needed an identity that spoke to trust and taste without leaning on the usual real-estate clichés. We built a wordmark, a full stationery system, and a set of print collateral for their off-market listings.",
    role: "Identity Design, Art Direction",
    deliverables: ["Logo & wordmark", "Stationery", "Signage", "Brand guidelines"],
  },
  {
    slug: "loague-quarterly",
    title: "Loague Quarterly",
    client: "Loague Press",
    category: "Editorial",
    year: "2024",
    cover: project2,
    summary: "Editorial redesign for an independent culture quarterly.",
    brief:
      "A four-issue redesign of an independent culture magazine — new typographic system, restructured feature well, and a cover treatment that anchors every issue in a single, dominant image.",
    role: "Editorial Design, Typography",
    deliverables: ["Type system", "Grid & layout", "Cover system", "Print production"],
  },
  {
    slug: "ember-coffee",
    title: "Ember Coffee",
    client: "Ember Roasters",
    category: "Packaging",
    year: "2025",
    cover: project3,
    summary: "Matte-black packaging with copper foil for a small-batch roaster.",
    brief:
      "A specialty coffee roaster wanted packaging that looked like it belonged in a design store, not a supermarket. Copper foil on matte black bags, with a modular label system for their rotating single-origin lineup.",
    role: "Packaging, Print Direction",
    deliverables: ["Bag design", "Label system", "Retail signage"],
  },
  {
    slug: "electrify-web",
    title: "Electrify",
    client: "Electrify Technologies",
    category: "Web",
    year: "2024",
    cover: project4,
    summary: "Marketing site for a hardware startup, dark-mode by default.",
    brief:
      "A hardware startup shipping their first consumer product. We built the pre-launch marketing site — an editorial narrative surface with a hero product shot, spec deep-dive, and press page.",
    role: "Digital Design, Art Direction",
    deliverables: ["Marketing site", "Design system", "Launch assets"],
  },
  {
    slug: "moderna-prints",
    title: "Moderna Prints",
    client: "Moderna Gallery",
    category: "Illustration",
    year: "2023",
    cover: project5,
    summary: "A limited run of risograph prints for a modernist show.",
    brief:
      "A gallery show revisiting mid-century modernist print traditions. Twelve original compositions produced as two-color risograph prints in editions of fifty.",
    role: "Illustration, Print Production",
    deliverables: ["12 print series", "Show catalog", "Signage"],
  },
  {
    slug: "aruoft-titles",
    title: "Aruoft — Title Sequence",
    client: "Aruoft Studios",
    category: "Motion",
    year: "2025",
    cover: project6,
    summary: "Kinetic type sequence for a feature documentary.",
    brief:
      "Opening title sequence for a feature-length documentary. Kinetic typography built around a single sustained note — text catches fire, reforms, catches fire again.",
    role: "Motion Design, Type Design",
    deliverables: ["Opening titles", "End credits", "Trailer typography"],
  },
  {
    slug: "faneau-fragrance",
    title: "Faneau",
    client: "Maison Faneau",
    category: "Packaging",
    year: "2024",
    cover: project7,
    summary: "Fragrance identity and bottle design for a niche perfumer.",
    brief:
      "A niche perfumer launching a debut collection. We designed the bottle, the outer box, and the retail materials — a system built around amber glass and a single foil-stamped mark.",
    role: "Packaging, Brand Identity",
    deliverables: ["Bottle design", "Outer packaging", "Retail collateral"],
  },
  {
    slug: "hockin-festival",
    title: "Hockin Festival",
    client: "Hockin Music Festival",
    category: "Branding",
    year: "2024",
    cover: project8,
    summary: "Poster series for a two-day independent music festival.",
    brief:
      "Two-day independent music festival held annually. A poster series and full identity — one master poster, forty artist-specific variants, and a set of environmental prints for the site.",
    role: "Art Direction, Poster Design",
    deliverables: ["Poster series", "Site signage", "Merch", "Digital"],
  },
];

export const tools = [
  { name: "Adobe Photoshop", level: 96 },
  { name: "Adobe Illustrator", level: 98 },
  { name: "Adobe InDesign", level: 92 },
  { name: "Figma", level: 94 },
  { name: "Adobe XD", level: 85 },
  { name: "CorelDRAW", level: 80 },
  { name: "Canva", level: 88 },
  { name: "After Effects", level: 78 },
];

export const timeline = [
  {
    year: "2024 — Present",
    title: "Independent Studio",
    detail: "Running a solo practice out of Mumbai, working with 8–12 clients a year.",
  },
  {
    year: "2021 — 2024",
    title: "Senior Designer, Studio Northwest",
    detail: "Led brand identity work for hospitality and consumer clients.",
  },
  {
    year: "2018 — 2021",
    title: "Designer, Blackline & Co.",
    detail: "Editorial and packaging design for publishers and specialty food brands.",
  },
  {
    year: "2016 — 2018",
    title: "BFA, Visual Communication",
    detail: "Sir J.J. Institute of Applied Art. Graduated with distinction.",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery",
    detail: "We start with a long conversation. Business goals, audience, tone, competitors, constraints. I take a lot of notes.",
  },
  {
    step: "02",
    title: "Research",
    detail: "Visual audit, market context, typographic research, and a written creative brief you sign off before we sketch.",
  },
  {
    step: "03",
    title: "Design",
    detail: "Two directions, presented in context — not on white boards. Each direction is a real, defensible point of view.",
  },
  {
    step: "04",
    title: "Revision",
    detail: "One chosen direction, two rounds of refinement. Every change has a reason and lands us closer to the final work.",
  },
  {
    step: "05",
    title: "Delivery",
    detail: "Production-ready files, a written guidelines document, and a handoff call with whoever is going to build on it next.",
  },
];

export const testimonials = [
  {
    quote:
      "Ayaan produced work that made us look like we had a design team ten times our size. Every asset was thought through, every detail defensible.",
    name: "Priya Menon",
    role: "Founder, Coastal List",
    avatar: avatar1,
  },
  {
    quote:
      "Rare to find a designer who cares about the business as much as the craft. Our identity has held up beautifully as we've scaled.",
    name: "Marcus Weiss",
    role: "CEO, Electrify",
    avatar: avatar2,
  },
  {
    quote:
      "The magazine redesign added years to our brand. Readers noticed the paper before they noticed the words — that's the highest praise.",
    name: "Naomi Sato",
    role: "Editor, Loague Quarterly",
    avatar: avatar3,
  },
  {
    quote:
      "Calm, opinionated, on time. The three things I want in a collaborator. Our packaging still outperforms every competitor on shelf.",
    name: "David Okafor",
    role: "Founder, Ember Roasters",
    avatar: avatar4,
  },
];

export const certificates = [
  { title: "Type Directors Club — Certificate of Typographic Excellence", year: "2024", image: cert1 },
  { title: "Brand New Awards — Winner, Small Business Identity", year: "2024", image: cert2 },
  { title: "D&AD Wood Pencil — Editorial Design", year: "2023", image: cert3 },
  { title: "Adobe Certified Professional — Visual Design", year: "2022", image: cert4 },
];

export const categories = ["All", "Branding", "Editorial", "Packaging", "Web", "Illustration", "Motion"];
