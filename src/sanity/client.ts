import { cache } from "react";
import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { projectId, dataset } from "./config";
import type { Project, SiteSettings, Experiment } from "../app/data";

const query = `{
  "projects": *[_type == "project" && defined(slug.current) && status in ["Published", "Ongoing"]] | order(order asc, _createdAt asc) {
    "slug": slug.current, title, category, discipline, year, status, featured,
    "accent": accent.hex, "surface": surface.hex, thumbnailAlt, heroAlt,
    "thumbnail": thumbnail.asset->url, "heroImage": heroImage.asset->url,
    "art":thumbnail{asset,crop,hotspot}, "ratio":thumbnail.asset->metadata.dimensions.aspectRatio, thumbnailFit,
    overview, brief, sections[]{ _key, heading, body, "image":image.asset->url, alt }
  },
  "experiments": *[_type == "experiment" && published == true && defined(artwork.asset)] | order(order asc, _createdAt desc) {
    _id, title, category, alt, "image": artwork.asset->url, "art":artwork{asset,crop,hotspot}
  },
  "settings": *[_id == "portfolio-settings" && _type == "siteSettings"][0] {
    name, designation, location, introduction, about, email, phone, behanceUrl, linkedinUrl,
    "prints":prints[defined(asset)]{_key,"src":asset->url,alt},
    "resumeUrl":resume.asset->url,
    education[]{_key,degree,period,detail,institution}, skills, software, languages,
    "logo":logo.asset->url, "socialImage":socialImage.asset->url,
    "accentColor":accentColor.hex, seoTitle, seoDescription,
    playgroundDescription, recognitionDescription,
    navigationLabels{work,playground,about,recognition,contact}, hiddenSections,
    exhibitions[]{_key,name,detail,date,certificateLayout,"certificate":certificate.asset->url}
  }
}`;

type Content = {
  settings: SiteSettings;
  projects: Project[];
  experiments: Experiment[];
};
const builder = createImageUrlBuilder({ projectId, dataset });
type Art = {
  art?: SanityImageSource;
  ratio?: number;
  thumbnailFit?: "auto" | "frame" | "fill" | "illustration";
};
function preview(
  art: SanityImageSource | undefined,
  width: number,
  height?: number,
) {
  if (!art) return;
  try {
    const image = builder.image(art).width(width);
    const url = new URL((height ? image.height(height) : image).url());
    // Leave final dimensions to the responsive loader, keeping the editor's crop rectangle.
    url.searchParams.delete("w");
    url.searchParams.delete("h");
    return url.toString();
  } catch {
    return;
  }
}
function publicLink(value?: string) {
  if (!value) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password
      ? url.href
      : "";
  } catch {
    return "";
  }
}

type Published = {
  settings?: Partial<SiteSettings> | null;
  projects: (Partial<Project> & Art & { slug: string })[];
  experiments: (Experiment & Art)[];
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
    behanceUrl: publicLink(s.behanceUrl),
    linkedinUrl: publicLink(s.linkedinUrl),
    resumeUrl: publicLink(s.resumeUrl),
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
  for (const { art, ratio, thumbnailFit, ...p } of cms.projects ?? []) {
    if (!/^[a-z0-9_-]+$/i.test(p.slug) || seen.has(p.slug)) continue;
    const thumbnail =
      p.thumbnail || p.heroImage || p.sections?.find((s) => s.image)?.image;
    if (!p.title || !thumbnail) continue;
    const category = p.category || "Design";
    const framed =
      thumbnailFit && thumbnailFit !== "auto"
        ? thumbnailFit === "frame" || thumbnailFit === "illustration"
        : !!ratio && (ratio < 0.8 || ratio > 2.1);
    projects.push({
      framed,
      illustration: thumbnailFit === "illustration",
      cover: preview(art, 1350, framed ? undefined : 1000),
      ...p,
      slug: p.slug,
      title: p.title,
      category,
      discipline: p.discipline || category,
      thumbnail,
      thumbnailAlt: p.thumbnailAlt || p.heroAlt || p.title,
      overview: p.overview || "",
      sections: p.sections || [],
    });
    seen.add(p.slug);
  }
  const experiments = (cms.experiments ?? [])
    .filter((s) => s.image && s.title)
    .map(({ art, ...s }) => ({
      ...s,
      preview: preview(art, 800, 1000),
      category: s.category || "Studies",
      alt: s.alt || s.title,
    }));
  const hide = new Set(settings.hiddenSections);
  if (!projects.length) hide.add("work");
  if (!experiments.length) hide.add("playground");
  if (!settings.exhibitions.length) hide.add("recognition");
  if (
    !settings.about &&
    ![
      settings.education,
      settings.skills,
      settings.languages,
      settings.software,
    ].some((list) => list.length)
  )
    hide.add("about");
  settings.hiddenSections = [...hide];
  return { settings, projects, experiments };
}

export const getPortfolioContent = cache(async (): Promise<Content | null> => {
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
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw Error("HTTP " + response.status);
    const { result } = await response.json();
    return normalizeContent(result);
  } catch (error) {
    console.warn(
      "Portfolio content unavailable.",
      error instanceof Error ? error.message : "",
    );
    return null;
  }
});
