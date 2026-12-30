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
  overview: string;
  brief: string;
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
