import { getPortfolioContent } from "@/sanity/client";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import CaseStudy from "./study";

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = (await getPortfolioContent())?.projects ?? [];
  return projects.map(({ slug }) => ({ slug }));
}

async function find(params: PageProps<"/work/[slug]">["params"]) {
  const { slug } = await params;
  const content = await getPortfolioContent();
  if (!content) return null;
  const { projects, settings } = content;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  return {
    project: projects[index],
    settings,
    next: projects.length > 1 ? projects[(index + 1) % projects.length] : null,
  };
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const result = await find(params);
  if (!result) return { title: "Portfolio temporarily unavailable" };
  const { project: p } = result;
  const title = p.title + " — " + p.discipline;
  const images = [
    { url: p.heroImage || p.thumbnail, alt: p.heroAlt || p.thumbnailAlt },
  ];
  return {
    title,
    description: p.overview,
    alternates: { canonical: "/work/" + p.slug },
    openGraph: {
      title,
      images,
      description: p.overview,
      url: "/work/" + p.slug,
    },
    twitter: {
      title,
      images,
      description: p.overview,
      card: "summary_large_image",
    },
  };
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const result = await find(params);
  if (!result) return <main className="portfolio missing"><h1>Portfolio temporarily unavailable</h1><p>Please try again shortly.</p></main>;
  return <CaseStudy {...result} />;
}
