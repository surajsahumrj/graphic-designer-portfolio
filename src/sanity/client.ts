import { createClient } from "next-sanity";
import {
  defaultSiteSettings,
  projects as fallbackProjects,
  type Experiment,
  type Project,
  type SiteSettings,
} from "../app/data";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;

const client = projectId && dataset && !projectId.startsWith("replace-")
  ? createClient({ projectId, dataset, apiVersion: "2026-01-01", useCdn: true })
  : null;

const projectQuery = `*[_type == "project" && status in ["Published", "Ongoing"]] | order(order asc, _createdAt asc) {
  "slug": slug.current,
  title,
  category,
  discipline,
  year,
  "accent": accent.hex,
  "surface": surface.hex,
  status,
  featured,
  thumbnailAlt,
  heroAlt,
  "thumbnail": thumbnail.asset->url,
  "heroImage": heroImage.asset->url,
  overview,
  brief,
  sections[] {
    heading,
    body,
    "image": image.asset->url,
    alt
  }
}`;

const settingsQuery = `*[_type == "siteSettings"][0] {
  introduction,
  about,
  email,
  phone,
  behanceUrl,
  "resumeUrl": resume.asset->url,
  education,
  skills,
  software,
  exhibitions
}`;

const experimentsQuery = `*[_type == "experiment" && published == true] | order(order asc, _createdAt desc) {
  title,
  category,
  alt,
  "image": artwork.asset->url
}`;

export async function getPortfolioContent(): Promise<{
  projects: Project[];
  settings: SiteSettings;
  experiments: Experiment[];
}> {
  if (!client) {
    return { projects: fallbackProjects, settings: defaultSiteSettings, experiments: [] };
  }

  const [cmsProjects, cmsSettings, experiments] = await Promise.all([
    client.fetch<Project[]>(projectQuery, {}, { next: { revalidate: 60 } }),
    client.fetch<SiteSettings | null>(settingsQuery, {}, { next: { revalidate: 60 } }),
    client.fetch<Experiment[]>(experimentsQuery, {}, { next: { revalidate: 60 } }),
  ]);

  return {
    projects: cmsProjects.length > 0 ? cmsProjects : fallbackProjects,
    settings: { ...defaultSiteSettings, ...cmsSettings },
    experiments,
  };
}
