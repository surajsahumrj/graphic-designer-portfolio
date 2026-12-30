export type ProjectSection = {
  heading?: string;
  body?: string;
  image?: string;
  alt?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  discipline: string;
  year?: string;
  accent?: string;
  surface?: string;
  status?: string;
  featured?: boolean;
  thumbnail: string;
  thumbnailAlt: string;
  heroImage?: string;
  heroAlt?: string;
  sections: ProjectSection[];
  overview: string;
  brief?: string;
};

export type ExhibitionItem = {
  name: string;
  detail?: string;
  date?: string;
  certificate?: string;
};

export type SiteSettings = {
  name: string;
  designation: string;
  location: string;
  introduction: string;
  prints?: { src: string; alt: string }[];
  about: string;
  email: string;
  phone: string;
  behanceUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  education: {
    degree: string;
    period: string;
    detail?: string;
    institution?: string;
  }[];
  skills: string[];
  software: string[];
  languages: string[];
  exhibitions: ExhibitionItem[];
  replaceProjects?: boolean;
  replaceExperiments?: boolean;
};

export type Experiment = {
  title: string;
  category: string;
  image: string;
  alt: string;
};

export const defaultSiteSettings: SiteSettings = {
  name: "Shalini Verma",
  location: "Varanasi, India",
  designation: "Graphic designer & illustrator",
  introduction:
    "I’m Shalini Verma, based in Varanasi. I design brand identities, packaging and illustrated publications.",
  about:
    "I’m studying Applied Art at Banaras Hindu University. I like working out what happens when someone picks up a design. A menu opens like an archway, a guide unfolds into a skyline and a box reveals a lotus.",
  email: "shalinivermamrj03@gmail.com",
  phone: "+91 84679 26348",
  behanceUrl: "https://www.behance.net/shaliniverma_23",
  linkedinUrl: "https://www.linkedin.com/in/shalini-verma-a30b013a5/",
  resumeUrl: "/shalini-verma.pdf",
  education: [
    {
      degree: "MFA in Applied Art",
      period: "2026–2028 (expected)",
      detail: "Integrated Marketing Communication Design (IMCD)",
      institution: "Faculty of Visual Arts, Banaras Hindu University",
    },
    {
      degree: "BFA in Applied Art",
      period: "2022–2026",
      institution: "Faculty of Visual Arts, Banaras Hindu University",
    },
  ],
  skills: [
    "Brand identity & logos",
    "Packaging & product visualisation",
    "Editorial design",
    "Advertising & campaigns",
    "Typography",
    "Illustration",
    "Photography & retouching",
    "Art direction",
    "UI/UX",
    "Design research",
  ],
  software: ["Adobe Illustrator", "Photoshop", "InDesign (basic)"],
  languages: ["Hindi", "English"],
  exhibitions: [
    {
      name: "Banaras Biennale",
      detail: "Student Art Competition · Certificate of Appreciation",
      date: "12–13 Oct 2026",
      certificate: "/certificates/biennale.webp",
    },
    {
      name: "Srijan-2",
      detail: "Art exhibition at BHU · Certificate of Appreciation",
      date: "9–11 Oct 2026",
      certificate: "/certificates/srijan.webp",
    },
    {
      name: "Foundations of Form",
      detail:
        "Roman & Devanagari calligraphy workshop with The Calligraphy Foundation",
      date: "13–18 Apr 2026",
      certificate: "/certificates/calligraphy.webp",
    },
    {
      name: "World Photography Day",
      detail:
        "International photography competition and exhibition · My Favorite Photo",
      date: "19–23 Aug 2025",
      certificate: "/certificates/photography.webp",
    },
  ],
};

const image = (key: string) => "/art/" + key + ".webp";
const plate = (
  key: string,
  alt: string,
  heading?: string,
  body?: string,
): ProjectSection => ({ image: image(key), alt, heading, body });
const cover = (key: string, thumbnailAlt: string) => ({
  thumbnail: image(key),
  thumbnailAlt,
});

export const projects: Project[] = [
  {
    slug: "tattvik",
    title: "Tattvik",
    category: "Packaging",
    discipline: "Brand identity & packaging",
    year: "2026",
    featured: true,
    ...cover(
      "tattvik",
      "A mint hexagonal Tattvik box with a Krishna illustration and lotus border",
    ),
    overview:
      "A hexagonal gift box for ritual offerings. I wanted the act of opening it to feel like part of the ritual.",
    brief:
      "I built the identity around Krishna and the lotus. Six sides gave me a way to carry the pattern around the box and repeat it on the smaller packs inside.",
    sections: [
      plate(
        "tattvik-open",
        "Open gift box with incense packs and individual offerings",
        "Inside the box",
        "The lid holds the main illustration. Inside, the same mint and pink palette ties together the separate offerings.",
      ),
      plate(
        "tattvik-die",
        "Flat layouts for the illustrated lid and lotus-patterned base",
        "Six sides, one pattern",
      ),
      plate(
        "tattvik-inner",
        "Secondary incense pack dielines with pink lotuses",
        "Individual packs",
      ),
    ],
  },
  {
    slug: "baati-chokha",
    title: "Baati Chokha",
    category: "Editorial",
    discipline: "Menu design & illustration",
    year: "2025",
    featured: true,
    ...cover(
      "baati-dishes",
      "A pair of hands holding the illustrated arch-shaped Baati Chokha menu",
    ),
    overview:
      "A menu for a Banarasi meal, shaped like an archway. Drawings of ingredients, cooks and shared plates sit alongside the dishes.",
    brief:
      "The original menu packed everything onto one board. I split it into short spreads with room for the food and the people preparing it.",
    sections: [
      plate(
        "baati",
        "Maroon cover with the Baati Chokha title and an illustrated plate",
        "At the entrance",
      ),
      plate(
        "baati-people",
        "Illustration of a family sharing a meal beside a thali",
        "At the table",
      ),
      plate(
        "baati-menu",
        "Front, back and all six illustrated inner pages of the arched menu",
        "The complete menu",
      ),
    ],
  },
  {
    slug: "skechers-slip-ins",
    title: "Skechers Slip-ins",
    category: "Campaigns",
    discipline: "Art direction & advertising",
    year: "2026",
    featured: true,
    ...cover(
      "slip-ins",
      "Skechers billboard with a white shoe against a blue and violet Holi gradient",
    ),
    overview:
      "An academic Holi campaign for hands-free shoes. “Just step-in and go” pairs the ease of slipping into a shoe with the energy of the festival.",
    brief:
      "I kept the shoe white against clouds of festival colour so the silhouette would read at a distance, then adapted the idea for street displays and packaging.",
    sections: [
      plate(
        "slip-wall",
        "Warm orange Slip-ins artwork along a street wall",
        "A different colourway",
      ),
      plate(
        "slip-outdoor",
        "Hoardings, bus shelter and social post for the Holi concept",
        "From the street to a screen",
      ),
      plate(
        "slip-box",
        "Red and orange gradient shoebox with a white Skechers logo",
        "Shoebox concept",
      ),
      plate(
        "slip-pack",
        "Matching shoe boxes and shopping bags in two colourways",
        "Retail packaging",
      ),
    ],
  },
  {
    slug: "temples-of-varanasi",
    title: "Temples of Varanasi",
    category: "Editorial",
    discipline: "Publication & paper engineering",
    year: "2026",
    featured: true,
    ...cover(
      "foldout",
      "A concertina guide with temple illustrations and stepped die-cut edges",
    ),
    overview:
      "An illustrated guide that fits a Varanasi skyline into the outline of one temple.",
    brief:
      "The cut edges line up when the guide closes. Unfold it and each panel introduces a different temple, with its own silhouette, scale and story.",
    sections: [
      plate(
        "temples",
        "Folded cover cut to the shape of a temple spire",
        "One silhouette",
      ),
      plate(
        "skyline",
        "Both sides of the unfolded temple guide showing architecture and text",
        "The unfolding skyline",
      ),
    ],
  },
  {
    slug: "pop-pop",
    title: "Pop Pop",
    category: "Packaging",
    discipline: "Mascot & packaging design",
    featured: true,
    ...cover(
      "pop-pop",
      "Bright pink Pop Pop paper cracker boxes with a baby dragon mascot and marigolds",
    ),
    overview:
      "A playful redesign for paper crackers. A little green dragon takes the place of a crowd of unrelated characters.",
    brief:
      "I gave the mascot a round face, bright scales and small wings. Its silhouette stays recognisable across the small carton and the larger display box.",
    sections: [
      plate(
        "dragon",
        "Green baby dragon mascot with blue wings and warm orange scales",
        "Meet the dragon",
      ),
      plate(
        "pop-night",
        "Deep blue variation of the Pop Pop packaging",
        "After dark",
      ),
      plate(
        "pop-layout",
        "Flat print layouts for the display box and individual packs",
        "Flat artwork",
      ),
    ],
  },
  {
    slug: "honey-oud",
    title: "Bella Vita Honey Oud",
    category: "Campaigns",
    discipline: "Fragrance advertising",
    featured: true,
    ...cover("metro", "Honey Oud fragrance poster on a dark station wall"),
    overview:
      "Two sides of one fragrance. I used light fabric for the honey note and dark amber tones for the warmth of oud.",
    brief:
      "The pair is an advertising study for Bella Vita. In each poster, the light falls on the bottle first and the texture around it gives a clue to the scent.",
    sections: [
      plate(
        "honey",
        "Perfume bottle with golden honey on cream satin",
        "Honey",
      ),
      plate(
        "oud",
        "A hand holding an amber fragrance bottle against a brown background",
        "Oud",
      ),
      plate(
        "honey-outdoor",
        "Campaign mockups on public transport and at bus stops",
        "In transit",
      ),
    ],
  },
  {
    slug: "jeevanpath",
    title: "Jeevanpath",
    category: "Campaigns",
    discipline: "Identity & public awareness",
    ...cover(
      "identity",
      "Jeevanpath stationery with a black road mark and traffic light colours",
    ),
    overview:
      "An identity and road safety campaign for an imagined NGO. The posters ask drivers to put their phones down.",
    brief:
      "Three posters follow the sequence of a traffic signal. An additional route uses a winding road and a single headline about distracted driving.",
    sections: [
      plate(
        "posters",
        "Red, amber and green road safety posters",
        "One signal at a time",
      ),
      plate(
        "signal",
        "All three traffic signal posters shown together on a billboard",
        "Together on the road",
      ),
      plate(
        "road",
        "The road ahead is not your feed billboard",
        "A second direction",
      ),
    ],
  },
  {
    slug: "unhaul",
    title: "UNHaul",
    category: "Campaigns",
    discipline: "Visual identity & campaign",
    year: "2026",
    status: "Ongoing",
    surface: "#f6f5ed",
    ...cover(
      "unhaul",
      "UNHaul wordmark with a lime return arrow joined to dark navy lettering",
    ),
    overview:
      "Pause before you buy. A campaign in progress about the moment between wanting something and checking out.",
    brief:
      "The return arrow turns the first two letters back on themselves. The line joining H and a marks a shift from habit to awareness.",
    sections: [
      plate(
        "un-symbol",
        "Lime UN symbol with a return arrow",
        "The symbol",
        "I’m exploring how this mark can act as a reminder to pause, from a spending tracker to a shared challenge.",
      ),
    ],
  },
  {
    slug: "rooted-in-nature",
    title: "Rooted in Nature",
    category: "Editorial",
    discipline: "Book covers & pattern design",
    ...cover(
      "leaves",
      "Cream book cover with repeated leaf prints around the title Rooted in Nature",
    ),
    overview:
      "Two approaches to a botanical book cover. Repeating a hand-drawn leaf changes the rhythm of the page.",
    brief:
      "I kept the title panel quiet and let the leaves fill the margins. In the second version the leaves turn to form flowers.",
    sections: [
      plate(
        "flowers",
        "A second cover with a radial floral pattern",
        "A different repeat",
      ),
    ],
  },
  {
    slug: "mahakumbh",
    title: "Mahakumbh",
    category: "Editorial",
    discipline: "Illustration & calendar design",
    year: "2025",
    ...cover(
      "mahakumbh",
      "Illustrated Mahakumbh desk calendar on a wooden tabletop",
    ),
    overview:
      "Twelve illustrated months exploring the deities, symbols and stories of the Mahakumbh.",
    brief:
      "I gave the dates a consistent place on the page and used the rest of each spread to tell a different story.",
    sections: [
      plate(
        "months",
        "Twelve illustrated pages of the 2025 Mahakumbh calendar",
        "A year in twelve scenes",
      ),
    ],
  },
  {
    slug: "indian-folk-art",
    title: "Indian Folk Art",
    category: "Editorial",
    discipline: "Desk calendar & planner",
    year: "2025",
    ...cover(
      "folk",
      "Spiral-bound desk calendar with an Indian folk painting beside the January dates",
    ),
    overview:
      "A desk calendar pairing a different Indian folk artwork with each month of the year.",
    brief:
      "A border taken from the artwork runs below the dates. The reverse changes into a planner, leaving space for appointments and notes.",
    sections: [
      plate(
        "planner",
        "Writable reverse side with the month and a planning grid",
        "Room for notes",
      ),
      plate(
        "folk-year",
        "Calendar layouts with changing colours and folk art",
        "The monthly series",
      ),
    ],
  },
];

const study = (
  key: string,
  title: string,
  category: string,
  alt: string,
): Experiment => ({ image: image(key), title, category, alt });
export const experiments = [
  study(
    "light",
    "Colour in motion",
    "Photography",
    "Portrait lit with streaks of pink, green and violet light",
  ),
  study(
    "lattice",
    "Devanagari lattice",
    "Lettering",
    "Interlocking black calligraphy inspired by a carved window",
  ),
  study(
    "boats",
    "Boats on the river",
    "Cyanotype",
    "Boats moored in parallel lines on deep blue water",
  ),
  study(
    "popcorn",
    "Popcorn showers",
    "Posters",
    "Illustrated Act II popcorn poster with two children",
  ),
  study(
    "squirrel",
    "Squirrel",
    "Lettering",
    "A squirrel drawn with tiny reed pen strokes in fountain ink",
  ),
  study(
    "perfume",
    "Still life",
    "Photography",
    "Dark perfume bottle edged with light",
  ),
  study(
    "painted",
    "Dil ka Tukda",
    "Posters",
    "Hand-painted chocolate advertisement with a mother and child",
  ),
  study(
    "dancer",
    "Gesture",
    "Cyanotype",
    "Blue figure reaching towards the top of the print",
  ),
  study(
    "circle",
    "In the round",
    "Lettering",
    "Red reed pen lettering arranged in a circle around a blue centre",
  ),
  study(
    "act2",
    "Buy two, get one",
    "Posters",
    "Act II sales promotion in red and gold",
  ),
  study(
    "print",
    "Impressions",
    "Cyanotype",
    "Layered cyanotype with hands and textures",
  ),
  study(
    "table",
    "At the table",
    "Posters",
    "Hand-painted food advertisement with an overhead view of a table",
  ),
  study(
    "steps",
    "By the steps",
    "Cyanotype",
    "People on riverside steps in a blue contact print",
  ),
  study(
    "ceremony",
    "Offerings",
    "Cyanotype",
    "A hand arranging small vessels on the ground",
  ),
  study(
    "portrait",
    "Portfolio cover",
    "Illustration",
    "Pink and yellow illustrated portrait on a lime ground",
  ),
];

export const initialPrints = [
  ["portrait", "Illustrated portfolio cover"],
  ["baati", "Baati Chokha menu"],
  ["lattice", "Devanagari lattice"],
  ["light", "Studio portrait"],
  ["tattvik", "Tattvik packaging"],
];
