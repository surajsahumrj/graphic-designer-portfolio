export type ProjectSection = {
  _key?: string;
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
  framed?: boolean;
  illustration?: boolean;
  cover?: string;
  thumbnailAlt: string;
  heroImage?: string;
  heroAlt?: string;
  sections: ProjectSection[];
  overview: string;
  brief?: string;
};

export type ExhibitionItem = {
  _key: string;
  name: string;
  detail?: string;
  date?: string;
  certificate?: string;
  certificateLayout?: string;
};

export type SiteSettings = {
  name: string;
  designation: string;
  location: string;
  introduction: string;
  prints?: { _key: string; src: string; alt: string }[];
  about: string;
  email: string;
  phone: string;
  behanceUrl: string;
  linkedinUrl: string;
  resumeUrl: string;
  education: {
    _key: string;
    degree: string;
    period: string;
    detail?: string;
    institution?: string;
  }[];
  skills: string[];
  software: string[];
  languages: string[];
  exhibitions: ExhibitionItem[];
  logo?: string;
  socialImage?: string;
  seoTitle?: string;
  seoDescription?: string;
  accentColor?: string;
  playgroundDescription?: string;
  recognitionDescription?: string;
  navigationLabels?: Partial<Record<SectionId, string>>;
  hiddenSections?: SectionId[];
};

export type Experiment = {
  _id: string;
  preview?: string;
  title: string;
  category: string;
  image: string;
  alt: string;
};

export type SectionId =
  "work" | "playground" | "about" | "recognition" | "contact";

export function sectionVisible(settings: SiteSettings, id: SectionId) {
  return !settings.hiddenSections?.includes(id);
}

export function themeStyle(settings: SiteSettings) {
  return settings.accentColor && /^#[0-9a-f]{6}$/i.test(settings.accentColor)
    ? ({ "--pink": settings.accentColor } as import("react").CSSProperties)
    : undefined;
}
