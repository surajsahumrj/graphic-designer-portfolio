import { cache } from "react";
import { projectId, dataset } from "./config";
import {
  defaultSiteSettings,
  projects as bundled,
  experiments as studies,
  type Project,
  type SiteSettings,
  type Experiment,
} from "../app/data";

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
  "settings": *[_type == "siteSettings"] | order(_updatedAt desc)[0] {
    name, designation, location, introduction, about, email, phone, behanceUrl, linkedinUrl,
    "prints":prints[defined(asset)]{"src":asset->url,alt},
    "resumeUrl":resume.asset->url, education, skills, software, languages,
    exhibitions[]{name,detail,date,"certificate":select(certificate.asset->originalFilename == "sv-srijan.webp" => "/certificates/srijan.webp", certificate.asset->originalFilename == "sv-biennale.webp" => "/certificates/biennale.webp", certificate.asset->url)}, replaceProjects, replaceExperiments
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

// GROQ returns null for missing fields. A title-only edit should preserve local images.
function defined<T extends object>(value: T) {
  return Object.fromEntries(
    Object.entries(value).filter(([, x]) => x != null && x !== ""),
  ) as Partial<T>;
}

export function mergeContent(cms: Published): Content {
  const settings = { ...defaultSiteSettings, ...defined(cms.settings ?? {}) };
  const seen = new Set<string>();
  const projects: Project[] = [];
  for (const item of cms.projects) {
    if (!/^[a-z0-9_-]+$/i.test(item.slug) || seen.has(item.slug)) continue;
    const previous = settings.replaceProjects
      ? undefined
      : bundled.find((p) => p.slug === item.slug);
    const p = { ...previous, ...defined(item) };
    const thumbnail =
      p.thumbnail || p.heroImage || p.sections?.find((s) => s.image)?.image;
    if (!p.title || !thumbnail) continue;
    const category = p.category || "Design";
    projects.push({
      ...p,
      slug: item.slug,
      title: p.title,
      category,
      discipline: p.discipline || category,
      thumbnail,
      thumbnailAlt: p.thumbnailAlt || p.heroAlt || p.title,
      overview: p.overview || "",
      sections: p.sections || [],
    });
    seen.add(item.slug);
  }
  if (!settings.replaceProjects)
    projects.push(...bundled.filter((p) => !seen.has(p.slug)));
  const experiments = cms.experiments
    .filter((s) => s.image && s.title)
    .map((s) => ({
      ...s,
      category: s.category || "Studies",
      alt: s.alt || s.title,
    }));
  if (!settings.replaceExperiments)
    experiments.push(
      ...studies.filter((s) => !experiments.some((x) => x.title === s.title)),
    );
  return { settings, projects, experiments };
}

export const getPortfolioContent = cache(async (): Promise<Content> => {
  try {
    const url = new URL(
      "https://" +
        projectId +
        ".api.sanity.io/v2026-01-01/data/query/" +
        dataset,
    );
    url.searchParams.set("query", query);
    url.searchParams.set("perspective", "published");
    const response = await fetch(url, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(4500),
    });
    if (!response.ok) throw Error("HTTP " + response.status);
    const { result } = await response.json();
    return mergeContent(result);
  } catch (error) {
    console.warn(
      "Sanity unavailable, serving bundled portfolio.",
      error instanceof Error ? error.message : "",
    );
    return {
      settings: defaultSiteSettings,
      projects: bundled,
      experiments: studies,
    };
  }
});
