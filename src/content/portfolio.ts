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

export const designer = {
  name: "Shumaila Parveen",
  role: "Independent Graphic Designer",
  tagline: "Design that feels inevitable",
  location: "Karachi based — Working worldwide",
  bio: "I'm a graphic designer with nine years of practice across brand identity, editorial, and packaging. I partner with founders and creative teams to shape work that reads clearly, ages well, and carries a point of view.",
  longBio:
    "My studio is small on purpose. Every project runs through me from the first sketch to the final deliverables — no handoffs, no dilution. I've built identity systems for restaurants, fashion labels, publishers, and early-stage tech. The work sits at the intersection of Swiss discipline and warmer, human-made craft.",
  email: "hello@shumaila.studio",
  whatsappNumber: "",
  portrait: heroPortrait,
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Behance", href: "https://behance.net" },
    { label: "Facebook", href: "https://facebook.com" },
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
  description?: string;
  technologies?: string[];
  features?: string[];
  liveUrl?: string;
  githubUrl?: string;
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
    description:
      "A comprehensive brand identity system for a luxury coastal real estate brokerage. Every touchpoint was designed to evoke the calm confidence of seaside living while maintaining the professionalism expected in high-end property transactions.",
    technologies: ["Adobe Illustrator", "Adobe InDesign", "Adobe Photoshop", "Figma"],
    features: [
      "Custom wordmark inspired by coastal typography",
      "Full stationery system including letterhead, business cards, and envelopes",
      "Environmental signage for office and property locations",
      "Comprehensive brand guidelines document",
    ],
    liveUrl: "https://coastal-list.design",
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
    description:
      "A complete editorial overhaul of an independent culture magazine spanning four issues. The redesign introduced a refined typographic hierarchy, a flexible grid system, and a distinctive cover approach that lets each issue's lead image command attention.",
    technologies: ["Adobe InDesign", "Adobe Photoshop", "Adobe Illustrator"],
    features: [
      "Custom typographic system with seven typeface pairings",
      "Modular grid adaptable for feature wells, essays, and portfolios",
      "Cover system built around single-dominant-image storytelling",
      "Print production specs optimized for matte stock and spot colour",
    ],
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
    description:
      "Shelf-dominating packaging for a specialty coffee roaster that refuses to blend in. Copper foil stamped onto deep matte-black bags creates a premium unboxing experience, while the modular label system adapts effortlessly to seasonal single-origin releases.",
    technologies: ["Adobe Illustrator", "Adobe Photoshop", "ArtiosCAD"],
    features: [
      "Copper foil stamping on matte black kraft paper bags",
      "Modular label system for rotating single-origin varieties",
      "Retail counter display with integrated branding",
      "Sustainable materials with compostable inner liner",
    ],
    liveUrl: "https://ember-coffee.com",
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
    description:
      "A dark-mode marketing site for a hardware startup entering the consumer market. The site balances technical credibility with emotional storytelling — hero product cinematography, interactive spec comparisons, and a press hub that launched alongside their first product shipment.",
    technologies: ["Figma", "React", "Next.js", "Framer Motion"],
    features: [
      "Dark-mode-first design with ambient gradient accents",
      "Interactive product spec comparison tool",
      "Cinematic hero section with product reveal animation",
      "Press and media hub with downloadable assets",
    ],
    liveUrl: "https://electrify.tech",
    githubUrl: "https://github.com/electrify/marketing-site",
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
    description:
      "A limited-edition risograph print series celebrating mid-century modernist design. Each of the twelve compositions strips form down to its essentials — bold geometry, restrained palettes, and the tactile warmth of two-colour risograph printing on uncoated stock.",
    technologies: ["Procreate", "Adobe Illustrator", "Risograph"],
    features: [
      "Twelve original two-colour risograph compositions",
      "Editions of fifty, each individually numbered and signed",
      "Show catalog with process notes and essays",
      "Exhibition signage system across three gallery spaces",
    ],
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
    description:
      "A kinetic title sequence for a feature documentary that treats typography as a living material. Set to a single sustained musical note, the letterforms catch fire, collapse into ash, and regenerate — a visual metaphor for the film's themes of destruction and renewal.",
    technologies: ["After Effects", "Cinema 4D", "Adobe Illustrator"],
    features: [
      "Particle-based type disintegration and regeneration system",
      "Custom typeface designed specifically for the sequence",
      "End credits flowing seamlessly from the opening treatment",
      "Trailer typography system consistent with the film's visual language",
    ],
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
    description:
      "An olfactory brand brought to life through amber-tinted glass and precise foil stamping. Every element of the Faneau packaging — from the weight of the bottle to the texture of the outer box — was designed to make the first touch as memorable as the first spray.",
    technologies: ["Adobe Illustrator", "Adobe Photoshop", "Keyshot"],
    features: [
      "Custom bottle silhouette in amber glass with UV coating",
      "Single foil-stamped monogram on matte outer box",
      "Magnetic closure box with foam insert for retail presentation",
      "Consistent mark system across bottle, box, and card inserts",
    ],
    liveUrl: "https://maisonfaneau.com",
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
    description:
      "A visual identity and poster campaign for a two-day independent music festival. One master poster established the visual language, then forty artist-specific variants reinterpreted the same framework — each one as distinct as the act it represented.",
    technologies: ["Adobe Illustrator", "Adobe Photoshop", "Procreate"],
    features: [
      "One master poster plus forty artist-specific variants",
      "Modular grid system that flexes across poster sizes and formats",
      "Environmental signage for stages, wayfinding, and sponsor zones",
      "Merchandise design including tees, totes, and vinyl sleeves",
    ],
    liveUrl: "https://hockinfestival.com",
  },
  {
    slug: "velvet-lounge",
    title: "Velvet Lounge",
    client: "Velvet Hospitality Group",
    category: "Branding",
    year: "2024",
    cover: project1,
    summary: "Complete brand identity for an upscale cocktail lounge.",
    brief:
      "A new cocktail lounge opening in the arts district needed an identity that felt both luxurious and approachable. We crafted a visual language around velvet textures and gold accents.",
    role: "Brand Identity, Interior Graphics",
    deliverables: ["Logo system", "Menu design", "Signage", "Social templates"],
    description:
      "A full brand identity for an upscale cocktail lounge that balances opulence with warmth. The visual system draws from velvet textures and warm metallics, applied across print and environmental touchpoints.",
    technologies: ["Adobe Illustrator", "Adobe Photoshop", "Figma"],
    features: [
      "Custom logotype with ligature details",
      "Menu system with seasonal insert capability",
      "Environmental wayfinding and neon signage",
      "Instagram story and post templates",
    ],
    liveUrl: "https://velvetlounge.bar",
  },
  {
    slug: "nourish-bowl",
    title: "Nourish Bowl",
    client: "Nourish Kitchen",
    category: "Packaging",
    year: "2025",
    cover: project2,
    summary: "Sustainable packaging system for a healthy meal prep brand.",
    brief:
      "A meal prep company wanted packaging that reflected their commitment to sustainability. Compostable bowls, soy-based inks, and a earthy colour palette.",
    role: "Packaging Design, Brand Identity",
    deliverables: ["Bowl design", "Sleeve labels", "Delivery bag", "Stickers"],
    description:
      "Eco-forward packaging for a health-focused meal prep brand. Every material choice reinforces the brand's sustainability promise — from compostable sugarcane bowls to water-based adhesive labels.",
    technologies: ["Adobe Illustrator", "Adobe InDesign"],
    features: [
      "Compostable sugarcane fibre bowls",
      "Soy-based ink printing on recycled sleeves",
      "Seasonal flavour label rotation system",
      "Branded delivery bags with handles",
    ],
  },
  {
    slug: "solaris-ai",
    title: "Solaris AI",
    client: "Solaris Technologies",
    category: "Web",
    year: "2025",
    cover: project3,
    summary: "Product landing page for an AI-powered analytics platform.",
    brief:
      "A B2B SaaS startup launching an AI analytics tool needed a landing page that conveyed technical sophistication without alienating non-technical buyers.",
    role: "Web Design, Art Direction",
    deliverables: ["Landing page", "Feature illustrations", "Email templates"],
    description:
      "A conversion-optimized landing page for an AI analytics platform. The design balances technical credibility with approachability — clean data visualizations, human-centered copy placement, and a clear upgrade path.",
    technologies: ["Figma", "React", "Tailwind CSS"],
    features: [
      "Interactive demo section with mock data visualizations",
      "Pricing table with annual/monthly toggle",
      "Customer testimonial carousel",
      "Integrated waitlist signup form",
    ],
    liveUrl: "https://solaris-ai.com",
  },
  {
    slug: "bloom-botanical",
    title: "Bloom Botanical",
    client: "Bloom Gardens",
    category: "Illustration",
    year: "2024",
    cover: project4,
    summary: "Botanical illustration series for a premium seed catalog.",
    brief:
      "A heritage seed company wanted a hand-illustrated catalog that felt like a collector's item. Twenty-four original botanical illustrations in watercolour style.",
    role: "Illustration, Print Design",
    deliverables: ["24 botanical plates", "Cover illustration", "Seed packet designs"],
    description:
      "A premium seed catalog featuring twenty-four original botanical illustrations. Each plate captures the character of the plant at its peak, rendered in a style that bridges scientific accuracy and decorative art.",
    technologies: ["Procreate", "Adobe Photoshop", "Adobe InDesign"],
    features: [
      "Twenty-four hand-rendered botanical plates",
      "Collector-grade printing on uncoated stock",
      "Seed packet designs for retail display",
      "QR codes linking to growing guides",
    ],
  },
  {
    slug: "pulsar-fitness",
    title: "Pulsar Fitness",
    client: "Pulsar Gym",
    category: "Branding",
    year: "2025",
    cover: project5,
    summary: "Bold identity system for a high-energy fitness franchise.",
    brief:
      "A fitness franchise expanding to ten locations needed a scalable identity system. High contrast, bold typography, and a colour system that works across merch, signage, and digital.",
    role: "Brand Identity, Environmental Design",
    deliverables: ["Logo system", "Merch line", "Gym signage", "App UI kit"],
    description:
      "A high-energy brand identity for a fitness franchise. The visual system is built for scale — a modular logo, bold type hierarchy, and a colour palette designed to punch through gym environments and digital screens alike.",
    technologies: ["Adobe Illustrator", "Figma", "After Effects"],
    features: [
      "Modular logo system with lockup variations",
      "Merchandise line including apparel and accessories",
      "Environmental signage for gym interiors",
      "Social media content templates",
    ],
  },
  {
    slug: "artisan-bakery",
    title: "Artisan Bakery",
    client: "Flour & Stone",
    category: "Packaging",
    year: "2024",
    cover: project6,
    summary: "Rustic-modern packaging for a craft bakery chain.",
    brief:
      "A craft bakery chain wanted packaging that felt handmade but professional. Kraft paper, stamp-style logos, and windowed boxes to showcase the product.",
    role: "Packaging, Print Production",
    deliverables: ["Bread bags", "Cake boxes", "Tissue paper", "Stickers"],
    description:
      "Packaging that lets the product speak. Windowed boxes and translucent bags showcase artisan breads and pastries, while stamp-style branding and kraft textures reinforce the handmade ethos.",
    technologies: ["Adobe Illustrator", "Adobe Photoshop"],
    features: [
      "Windowed cake boxes with branded tape",
      "Kraft bread bags with window panels",
      "Custom tissue paper with repeating pattern",
      "Round sticker seals with logo stamp",
    ],
  },
  {
    slug: "drift-magazine",
    title: "Drift Magazine",
    client: "Drift Publishing",
    category: "Editorial",
    year: "2025",
    cover: project7,
    summary: "Launch issue design for a travel and culture magazine.",
    brief:
      "A new independent travel magazine needed a debut issue that would stand out on newsstands. Bold photography, generous white space, and a type system that ages gracefully.",
    role: "Editorial Design, Art Direction",
    deliverables: ["Issue 01 layout", "Cover design", "Ad templates", "Style guide"],
    description:
      "The debut issue of a travel and culture magazine designed to compete with established titles from day one. Generous white space lets photography breathe, while a custom type system ensures visual consistency across future issues.",
    technologies: ["Adobe InDesign", "Adobe Photoshop", "Adobe Illustrator"],
    features: [
      "Custom typeface pairing for headlines and body",
      "Modular layout system for features and portfolios",
      "Cover treatment with embossed title",
      "Advertiser template kit for consistent ad placement",
    ],
  },
  {
    slug: "nova-fintech",
    title: "Nova Fintech",
    client: "Nova Payments",
    category: "Web",
    year: "2024",
    cover: project8,
    summary: "Dashboard redesign for a digital payments platform.",
    brief:
      "A fintech company needed a dashboard redesign that improved data readability without losing the brand's modern aesthetic. Dark mode, data-dense, accessibility-first.",
    role: "UI/UX Design, Design System",
    deliverables: ["Dashboard UI", "Component library", "Dark mode system", "Documentation"],
    description:
      "A comprehensive dashboard redesign for a digital payments platform. The new design prioritizes data readability through careful typographic hierarchy, consistent spacing, and a dark mode system that reduces eye strain for power users.",
    technologies: ["Figma", "React", "TypeScript"],
    features: [
      "Dark-mode-first design with WCAG AA contrast",
      "Reusable component library with 40+ variants",
      "Real-time transaction visualization",
      "Responsive layout for tablet and desktop",
    ],
  },
  {
    slug: "sonic-studios",
    title: "Sonic Studios",
    client: "Sonic Records",
    category: "Motion",
    year: "2025",
    cover: project1,
    summary: "Animated logo reveal and visual identity for a record label.",
    brief:
      "A new record label wanted an animated logo reveal for their YouTube channel and social media. Kinetic sound wave animation synced to a custom audio sting.",
    role: "Motion Design, Sound Design",
    deliverables: ["Logo animation", "Social templates", "End screen templates"],
    description:
      "A kinetic logo reveal for an independent record label. Sound wave visualizations morph into the logotype, synced to a custom audio sting. The animation system extends to social media templates and video end screens.",
    technologies: ["After Effects", "Cinema 4D", "Premiere Pro"],
    features: [
      "Three-second logo reveal with audio sync",
      "Social media story and post animation templates",
      "Video end screen with subscribe CTA",
      "Static logo variations for print and digital",
    ],
  },
  {
    slug: "terra-homes",
    title: "Terra Homes",
    client: "Terra Development",
    category: "Branding",
    year: "2024",
    cover: project3,
    summary: "Premium real estate brand identity for a luxury developer.",
    brief:
      "A luxury property developer needed an identity that communicated exclusivity without pretension. Understated typography, warm neutrals, and a mark inspired by architectural forms.",
    role: "Brand Identity, Collateral Design",
    deliverables: ["Logo & mark", "Business cards", "Brochure", "Signage system"],
    description:
      "An understated brand identity for a luxury property developer. The visual language draws from architectural forms — clean lines, warm neutrals, and a monogram mark that works embossed on paper and etched into glass.",
    technologies: ["Adobe Illustrator", "Adobe InDesign", "Figma"],
    features: [
      "Architectural monogram mark",
      "Embossed business cards on cotton stock",
      "Property brochure with fold-out floor plans",
      "Construction hoarding and site signage",
    ],
    liveUrl: "https://terra-homes.dev",
  },
];

export const process = [
  {
    step: "01",
    title: "Discovery",
    detail:
      "We start with a long conversation. Business goals, audience, tone, competitors, constraints. I take a lot of notes.",
  },
  {
    step: "02",
    title: "Research",
    detail:
      "Visual audit, market context, typographic research, and a written creative brief you sign off before we sketch.",
  },
  {
    step: "03",
    title: "Design",
    detail:
      "Two directions, presented in context — not on white boards. Each direction is a real, defensible point of view.",
  },
  {
    step: "04",
    title: "Revision",
    detail:
      "One chosen direction, two rounds of refinement. Every change has a reason and lands us closer to the final work.",
  },
  {
    step: "05",
    title: "Delivery",
    detail:
      "Production-ready files, a written guidelines document, and a handoff call with whoever is going to build on it next.",
  },
];

export const testimonials = [
  {
    quote:
      "Shumaila Parveen produced work that made us look like we had a design team ten times our size. Every asset was thought through, every detail defensible.",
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

export const categories = [
  "All",
  "Branding",
  "Editorial",
  "Packaging",
  "Web",
  "Illustration",
  "Motion",
];
