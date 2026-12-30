import type { MetadataRoute } from "next";
import { projects } from "./data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://shaliniverma.design", lastModified: new Date() },
    ...projects.map((project) => ({ url: `https://shaliniverma.design/work/${project.slug}`, lastModified: new Date() })),
  ];
}
