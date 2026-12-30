import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getPortfolioContent } from "../../../sanity/client";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { projects } = await getPortfolioContent();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const [{ slug }, { projects }] = await Promise.all([params, getPortfolioContent()]);
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.title} — Shalini Verma`,
    description: project.overview,
    openGraph: {
      title: `${project.title} — Shalini Verma`,
      description: project.overview,
      type: "article",
      images: project.heroImage || project.thumbnail ? [project.heroImage ?? project.thumbnail!] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const [{ slug }, content] = await Promise.all([params, getPortfolioContent()]);
  const projectIndex = content.projects.findIndex((project) => project.slug === slug);
  if (projectIndex < 0) notFound();

  const project = content.projects[projectIndex];
  const nextProject = content.projects[(projectIndex + 1) % content.projects.length];

  return (
    <main className="case-page">
      <nav className="case-nav" aria-label="Project navigation">
        <Link href="/#work"><ArrowLeft size={16} /> All work</Link>
        <Link href="/#about">About Shalini</Link>
      </nav>
      <header className="case-header">
        <p className="eyebrow">{project.category} <span>·</span> {project.year}</p>
        <h1>{project.title}</h1>
        <p className="case-intro">{project.overview}</p>
        <div className="case-artwork">
          {project.heroImage || project.thumbnail ? (
            <Image
              src={project.heroImage ?? project.thumbnail!}
              alt={project.heroAlt ?? project.thumbnailAlt ?? `${project.title} — project artwork`}
              fill
              sizes="100vw"
              priority
              unoptimized
            />
          ) : (
            <div className="artwork-empty">
              <span>Original artwork</span>
              <small>To be added in Studio</small>
            </div>
          )}
        </div>
        <div className="case-artwork-caption"><span>{project.title}</span><span>{project.discipline}</span></div>
      </header>

      {project.brief && (
        <section className="case-brief">
          <p className="eyebrow">Design brief</p>
          <h2>{project.brief}</h2>
        </section>
      )}

      {project.sections?.filter((section) => section.heading || section.body || section.image).map((section, index) => (
        <section className={`case-section${section.image ? " has-image" : ""}`} key={`${project.slug}-section-${index}`}>
          <div className="case-section-copy">
            <p className="eyebrow">{section.heading || "Project notes"}</p>
            {section.body && <p>{section.body}</p>}
          </div>
          {section.image && (
            <div className="case-section-image">
              <Image src={section.image} alt={section.alt || `${project.title} — ${section.heading || "project artwork"}`} fill sizes="(max-width: 760px) 100vw, 75vw" unoptimized />
            </div>
          )}
        </section>
      ))}

      {nextProject && nextProject.slug !== project.slug && (
        <Link className="next-project" href={`/work/${nextProject.slug}`}>
          <span className="eyebrow">Next project</span>
          <strong>{nextProject.title}</strong>
          <ArrowUpRight size={19} />
        </Link>
      )}
      <footer className="case-footer"><Link href="/#work">Shalini Verma · Selected work</Link><Link href="/#contact">Contact ↗</Link></footer>
    </main>
  );
}
