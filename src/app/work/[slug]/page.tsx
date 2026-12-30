import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "../../data";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const index = projects.findIndex((item) => item.slug === slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="case-study" style={{ "--accent": project.accent, "--surface": project.surface } as React.CSSProperties}>
      <nav className="case-nav"><Link href="/#work"><ArrowLeft /> All work</Link><span>{project.index} / 05</span></nav>
      <header className="case-hero"><p>{project.category} · {project.year}</p><h1>{project.title}</h1><div className="case-art"><span>{project.status || "Selected work"}</span><b>{project.title}</b></div></header>
      <section className="case-overview"><p>Project overview</p><h2>{project.overview}</h2></section>
      <section className="case-grid"><div><p>01 / Brief</p><h3>{project.brief}</h3></div><div><p>02 / Direction</p><h3>Original artwork and process documentation are being prepared for this case study.</h3></div></section>
      <section className="process-section"><p>03 / Process</p><div className="process-canvas"><span>Sketches</span><span>System</span><span>Final</span></div></section>
      <Link className="next-project" href={`/work/${next.slug}`}><p>Next project</p><h2>{next.title}</h2><ArrowUpRight /></Link>
    </main>
  );
}
