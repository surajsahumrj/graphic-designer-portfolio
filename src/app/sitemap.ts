import type { MetadataRoute } from "next";
import { getPortfolioContent } from "../sanity/client";
export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = (await getPortfolioContent())?.projects ?? [];
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://shaliniverma.netlify.app";
  return [
    { url: baseUrl, lastModified: new Date() },
    ...projects.map((project) => ({
      url: `${baseUrl}/work/${project.slug}`,
      lastModified: new Date(),
    })),
  ];
}
