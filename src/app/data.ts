export type Project = {
  slug: string;
  title: string;
  category: string;
  discipline: string;
  year: string;
  accent: string;
  surface: string;
  index: string;
  status?: string;
  featured?: boolean;
  thumbnail?: string;
  thumbnailAlt?: string;
  heroImage?: string;
  heroAlt?: string;
  sections?: ProjectSection[];
  overview: string;
  brief: string;
};

export type EducationItem = {
  degree: string;
  period: string;
  detail?: string;
  institution?: string;
};

export type ExhibitionItem = {
  name: string;
  detail?: string;
};

export type ProjectSection = {
  heading?: string;
  body?: string;
  image?: string;
  alt?: string;
};

export type SiteSettings = {
  name?: string;
  designation?: string;
  location?: string;
  introduction?: string;
  about?: string;
  email?: string;
  phone?: string;
  behanceUrl?: string;
  resumeUrl?: string;
  education?: EducationItem[];
  skills?: string[];
  software?: string[];
  exhibitions?: ExhibitionItem[];
};

export type Experiment = {
  title: string;
  category?: string;
  image?: string;
  alt?: string;
};

export const defaultSiteSettings: SiteSettings = {
  name: "Shalini Verma",
  designation: "Graphic & Visual Communication Designer",
  location: "Varanasi, India",
  introduction: "I design visual identities, packaging and editorial experiences shaped by culture and material.",
  about: "I am an Applied Art student pursuing a Master of Fine Arts at Banaras Hindu University, specialising in Integrated Marketing Communication Design. My practice spans packaging, editorial design, brand identities, illustration and visual storytelling.",
  email: "shalinivermamrj03@gmail.com",
  phone: "+91 84679 26348",
  behanceUrl: "https://www.behance.net/gallery/257397937/visual-communication-portfolio",
  education: [
    { degree: "Master of Fine Arts (MFA) — Applied Art", period: "2026–2028 · Expected", detail: "Integrated Marketing Communication Design", institution: "Faculty of Visual Arts, Banaras Hindu University" },
    { degree: "Bachelor of Fine Arts (BFA) — Applied Art", period: "2022–2026", institution: "Faculty of Visual Arts, Banaras Hindu University" },
  ],
  skills: ["Brand identity", "Packaging", "Logo design", "Advertising", "Campaign development", "Typography", "Editorial design", "Digital illustration", "Photography", "Product visualisation", "Visual storytelling", "Art direction", "UI/UX", "Design research", "Concept development"],
  software: ["Adobe Illustrator", "Adobe Photoshop", "Adobe InDesign (basic)"],
  exhibitions: [
    { name: "Banaras Biennale", detail: "Student Art Competition · October 2026" },
    { name: "Srijan-2", detail: "Art Exhibition · October 2026" },
    { name: "Foundations of Form", detail: "Roman & Devanagari Calligraphy Workshop · April 2026" },
    { name: "World Photography Day", detail: "International Photography Competition and Exhibition · August 2025" },
  ],
};

export const projects: Project[] = [
  {
    slug: "tattvik",
    title: "TATTVIK",
    category: "Brand Identity",
    discipline: "Packaging · Identity",
    year: "2026",
    accent: "#d95d39",
    surface: "#efe8d8",
    index: "01",
    featured: true,
    overview: "A tactile identity and packaging system for ritual products, shaped around a hexagonal box and a lotus-led visual language.",
    brief: "Create a cohesive identity that feels rooted yet contemporary, with packaging designed to work as an object beyond the act of purchase.",
  },
  {
    slug: "temples-of-varanasi",
    title: "Temples of Varanasi",
    category: "Editorial",
    discipline: "Publication · Illustration",
    year: "2026",
    accent: "#9c6b45",
    surface: "#dfd3c2",
    index: "02",
    overview: "An illustrated die-cut fold-out publication that transforms from a sequence of temple panels into a unified Varanasi skyline.",
    brief: "Translate the architectural rhythm of Varanasi into a physical publication whose structure is part of the story.",
  },
  {
    slug: "skechers-slip-ins",
    title: "Skechers Slip-ins",
    category: "Advertising",
    discipline: "Campaign · Media",
    year: "2025",
    accent: "#f0c84b",
    surface: "#f4efd9",
    index: "03",
    overview: "A Holi-led academic campaign that communicates the ease and energy of hands-free footwear across outdoor and digital media.",
    brief: "Build a lively visual campaign around movement, colour and the freedom of a slip-in gesture.",
  },
  {
    slug: "baati-chokha",
    title: "Baati Chokha",
    category: "Editorial",
    discipline: "Illustration · Menu",
    year: "2025",
    accent: "#b84b31",
    surface: "#eddfc9",
    index: "04",
    overview: "An arch-shaped restaurant menu redesign inspired by Banarasi food culture, traditional cooking and illustrated dishes.",
    brief: "Create an inviting menu where information architecture, physical form and regional visual culture work together.",
  },
  {
    slug: "unhaul",
    title: "UNHaul",
    category: "Campaign",
    discipline: "Identity · Social Awareness",
    year: "2026",
    accent: "#3c5a49",
    surface: "#dce1d5",
    index: "05",
    status: "Ongoing",
    overview: "A mindful-consumption campaign built around one behavioural prompt: Pause Before You Buy.",
    brief: "Encourage awareness of impulse buying through identity, campaign communication and interactive design concepts.",
  },
];
