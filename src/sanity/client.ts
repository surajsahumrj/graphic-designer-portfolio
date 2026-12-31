import { cache } from "react";
import { projectId, dataset } from "./config";
import type { Project, SiteSettings, Experiment } from "../app/data";

const query = `{
  "projects": *[_type == "project" && defined(slug.current) && status in ["Published", "Ongoing"]] | order(order asc, _createdAt asc) {
    "slug": slug.current, title, category, discipline, year, status, featured,
    "accent": accent.hex, "surface": surface.hex, thumbnailAlt, heroAlt,
    "thumbnail": thumbnail.asset->url, "heroImage": heroImage.asset->url,
    overview, brief, sections[]{ heading, body, "image":image.asset->url, alt }
  },
  "experiments": *[_type == "experiment" && published == true && defined(artwork.asset)] | order(order asc, _createdAt desc) {
    title, category, alt, "image": artwork.asset->url
  },
  "settings": *[_id == "portfolio-settings" && _type == "siteSettings"][0] {
    name, designation, location, introduction, about, email, phone, behanceUrl, linkedinUrl,
    "prints":prints[defined(asset)]{"src":asset->url,alt},
    "resumeUrl":resume.asset->url, education, skills, software, languages,
    "logo":logo.asset->url, "socialImage":socialImage.asset->url,
    "accentColor":accentColor.hex, seoTitle, seoDescription,
    playgroundDescription, recognitionDescription, navigationLabels, hiddenSections,
    exhibitions[]{name,detail,date,certificateLayout,"certificate":certificate.asset->url}
  }
}`;

type Content = {
  settings: SiteSettings;
  projects: Project[];
  experiments: Experiment[];
};
type Published = {
  settings?: Partial<SiteSettings> | null;
  projects: (Partial<Project> & { slug: string })[];
  experiments: Experiment[];
};

// Defaults only represent absent optional fields; no authored content is bundled.
export function normalizeContent(cms: Published): Content | null {
  if (!cms.settings?.name || !cms.settings.designation) return null;
  const s = cms.settings;
  const settings: SiteSettings = {
    ...s,
    name: s.name!,
    designation: s.designation!,
    location: s.location ?? "",
    introduction: s.introduction ?? "",
    about: s.about ?? "",
    email: s.email ?? "",
    phone: s.phone ?? "",
    behanceUrl: s.behanceUrl ?? "",
    linkedinUrl: s.linkedinUrl ?? "",
    resumeUrl: s.resumeUrl ?? "",
    education: s.education ?? [],
    skills: s.skills ?? [],
    software: s.software ?? [],
    languages: s.languages ?? [],
    exhibitions: s.exhibitions ?? [],
    prints: (s.prints ?? []).filter((p) => p.src),
    hiddenSections: s.hiddenSections ?? [],
  };
  const seen = new Set<string>();
  const projects: Project[] = [];
  for (const p of cms.projects ?? []) {
    if (!/^[a-z0-9_-]+$/i.test(p.slug) || seen.has(p.slug)) continue;
    const thumbnail = p.thumbnail || p.heroImage || p.sections?.find((s) => s.image)?.image;
    if (!p.title || !thumbnail) continue;
    const category = p.category || "Design";
    projects.push({
      ...p,
      slug: p.slug, title: p.title, category,
      discipline: p.discipline || category,
      thumbnail, thumbnailAlt: p.thumbnailAlt || p.heroAlt || p.title,
      overview: p.overview || "", sections: p.sections || [],
    });
    seen.add(p.slug);
  }
  const experiments = (cms.experiments ?? [])
    .filter((s) => s.image && s.title)
    .map((s) => ({ ...s, category: s.category || "Studies", alt: s.alt || s.title }));
  return { settings, projects, experiments };
}

export const getPortfolioContent = cache(async (): Promise<Content | null> => {
  try {
    const url = new URL("https://" + projectId + ".api.sanity.io/v2026-01-01/data/query/" + dataset);
    url.searchParams.set("query", query);
    url.searchParams.set("perspective", "published");
    const response = await fetch(url, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw Error("HTTP " + response.status);
    const { result } = await response.json();
    return normalizeContent(result);
  } catch (error) {
    console.warn("Portfolio content unavailable.", error instanceof Error ? error.message : "");
    return null;
  }
});
