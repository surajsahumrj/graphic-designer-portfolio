"use client";

import Image from "next/image";
import Link from "next/link";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Copy, Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Experiment, Project, SiteSettings } from "./data";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  projects: Project[];
  settings: SiteSettings;
  experiments: Experiment[];
};

function Artwork({ image, alt }: { image?: string; alt: string }) {
  if (image) {
    return <Image src={image} alt={alt} fill sizes="(max-width: 760px) 100vw, 50vw" unoptimized />;
  }
  return (
    <div className="artwork-empty" aria-label={`${alt}: original artwork not uploaded yet`}>
      <span>Original artwork</span>
      <small>To be added in Studio</small>
    </div>
  );
}

export default function HomePageClient({ projects, settings, experiments }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState<"gallery" | "index">("gallery");
  const [filter, setFilter] = useState("All");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const categories = useMemo(() => ["All", ...new Set(projects.map((project) => project.category))], [projects]);
  const filteredProjects = useMemo(
    () => filter === "All" ? projects : projects.filter((project) => project.category === filter),
    [filter, projects],
  );
  const featuredProject = projects.find((project) => project.featured) ?? projects[0];

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const lenis = new Lenis({ duration: 0.9, smoothWheel: true });
    const onScroll = () => ScrollTrigger.update();
    const ticker = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", onScroll);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const revealContext = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 20, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    });

    return () => {
      revealContext.revert();
      lenis.destroy();
      gsap.ticker.remove(ticker);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cards = gsap.utils.toArray<HTMLElement>(".project-card");
    if (cards.length) {
      gsap.fromTo(cards, { y: 14, opacity: 0.65 }, {
        y: 0, opacity: 1, duration: 0.4, stagger: 0.055, ease: "power2.out",
      });
    }
  }, [filteredProjects, view]);

  const copyEmail = async () => {
    if (!settings.email) return;
    try {
      await navigator.clipboard.writeText(settings.email ?? "");
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 2200);
  };

  return (
    <main>
      <nav className="site-nav" aria-label="Primary navigation">
        <Link className="identity" href="/" aria-label="Shalini Verma home">
          <span className="monogram">SV</span>
          <span className="identity-name">{settings.name ?? "Shalini Verma"}<small>{settings.designation ?? "Visual communication design"}</small></span>
        </Link>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#playground" onClick={() => setMenuOpen(false)}>Playground</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          {settings.resumeUrl && <a className="resume-link" href={settings.resumeUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={13} /></a>}
        </div>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <header className="hero" id="top">
        <div className="hero-intro" data-reveal>
          <p className="eyebrow">{settings.designation ?? "Graphic & Visual Communication Designer"} <span>·</span> {settings.location ?? "Varanasi, India"}</p>
          <h1>{settings.name ?? "Shalini Verma"}</h1>
          <p className="hero-statement">{settings.introduction}</p>
          <a className="quiet-link" href="#work">Selected work <ArrowDownRight size={16} /></a>
        </div>
        {featuredProject ? (
          <Link className="hero-feature" href={`/work/${featuredProject.slug}`} aria-label={`View featured project ${featuredProject.title}`} data-reveal>
            <div
              className={`hero-art${featuredProject.heroImage || featuredProject.thumbnail ? " has-artwork" : ""}`}
              onPointerMove={(event) => {
                if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                const bounds = event.currentTarget.getBoundingClientRect();
                event.currentTarget.style.setProperty("--shift-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 8}px`);
                event.currentTarget.style.setProperty("--shift-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 8}px`);
              }}
              onPointerLeave={(event) => {
                event.currentTarget.style.setProperty("--shift-x", "0px");
                event.currentTarget.style.setProperty("--shift-y", "0px");
              }}
            >
              <Artwork image={featuredProject.heroImage ?? featuredProject.thumbnail} alt={featuredProject.heroAlt ?? featuredProject.thumbnailAlt ?? featuredProject.title} />
            </div>
            <div className="hero-feature-caption">
              <span>Featured project</span>
              <span>{featuredProject.title} <ArrowUpRight size={15} /></span>
            </div>
          </Link>
        ) : (
          <div className="hero-art hero-art-empty"><span>Selected work</span></div>
        )}
      </header>

      <section className="work-section" id="work">
        <div className="section-top" data-reveal>
          <div><p className="eyebrow">Selected work</p><h2>Projects &amp; practice</h2></div>
          <div className="gallery-tools">
            <div className="filters" aria-label="Filter projects">
              {categories.map((category) => (
                <button key={category} className={filter === category ? "selected" : ""} onClick={() => setFilter(category)}>{category}</button>
              ))}
            </div>
            <div className="view-switch" aria-label="Project display mode">
              <button className={view === "gallery" ? "selected" : ""} onClick={() => setView("gallery")}>Gallery</button>
              <button className={view === "index" ? "selected" : ""} onClick={() => setView("index")}>Index</button>
            </div>
          </div>
        </div>

        {view === "gallery" ? (
          <div className="project-grid">
            {filteredProjects.map((project) => (
              <Link
                className={`project-card${project.featured ? " project-card-featured" : ""}`}
                href={`/work/${project.slug}`}
                key={project.slug}
                data-reveal
              >
                <div className="project-image">
                  <Artwork image={project.thumbnail ?? project.heroImage} alt={project.thumbnailAlt ?? project.heroAlt ?? project.title} />
                  {project.status === "Ongoing" && <span className="project-status">Ongoing</span>}
                </div>
                <div className="project-caption">
                  <h3>{project.title}</h3>
                  <span>{project.discipline || project.category}</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="project-list">
            {filteredProjects.map((project) => (
              <Link className="project-row" href={`/work/${project.slug}`} key={project.slug}>
                <span>{project.year}</span><strong>{project.title}</strong><span>{project.discipline || project.category}</span><ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="about-section" id="about">
        <div className="section-label"><p className="eyebrow">About</p><span>Applied Art · BHU</span></div>
        <div className="about-content">
          <h2>Ideas made visible, with curiosity and care.</h2>
          <p>{settings.about}</p>
          <div className="about-details">
            {settings.education?.length ? (
              <div>
                <h3>Education</h3>
                {settings.education.map((item) => <p key={`${item.degree}-${item.period}`}><strong>{item.degree}</strong><br />{item.period}{item.detail && <><br />{item.detail}</>}{item.institution && <><br />{item.institution}</>}</p>)}
              </div>
            ) : null}
            {settings.skills?.length || settings.software?.length ? (
              <div>
                {settings.skills?.length ? <><h3>Practice</h3><p>{settings.skills.join(" · ")}</p></> : null}
                {settings.software?.length ? <><h3>Tools</h3><p>{settings.software.join(" · ")}</p></> : null}
              </div>
            ) : null}
            {settings.exhibitions?.length ? (
              <div><h3>Exhibitions &amp; workshops</h3>{settings.exhibitions.map((item) => <p key={item.name}><strong>{item.name}</strong>{item.detail && <><br />{item.detail}</>}</p>)}</div>
            ) : null}
          </div>
          {settings.resumeUrl && <a className="quiet-link" href={settings.resumeUrl} target="_blank" rel="noreferrer">Download résumé <ArrowUpRight size={15} /></a>}
        </div>
      </section>

      <section className="playground-section" id="playground">
        <div className="section-top">
          <div><p className="eyebrow">Playground</p><h2>Studies &amp; experiments</h2></div>
          <p className="playground-intro">A less formal space for visual studies and things in progress.</p>
        </div>
        {experiments.length ? (
          <div className="experiment-grid">
            {experiments.map((experiment) => (
              <figure className="experiment-card" key={experiment.title}>
                <div className="experiment-image"><Artwork image={experiment.image} alt={experiment.alt || experiment.title} /></div>
                <figcaption><strong>{experiment.title}</strong>{experiment.category && <span>{experiment.category}</span>}</figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p className="playground-empty">New studies will be shared here.</p>
        )}
      </section>

      <footer className="contact-section" id="contact">
        <div className="contact-heading">
          <p className="eyebrow">Contact</p>
          <h2>Have a project<br />in mind?</h2>
          {settings.email && <a className="quiet-link" href={`mailto:${settings.email}`}>Let’s talk <ArrowUpRight size={16} /></a>}
        </div>
        <div className="contact-details">
          {settings.email && (
            <div className="contact-email">
              <a href={`mailto:${settings.email}`}>{settings.email}</a>
              <button onClick={copyEmail} aria-label="Copy email address"><Copy size={16} /></button>
              <span role="status">{copyState === "copied" ? "Copied" : copyState === "failed" ? "Copy unavailable — use the email link" : ""}</span>
            </div>
          )}
          {settings.phone && <a href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}>{settings.phone}</a>}
          {settings.behanceUrl && <a href={settings.behanceUrl} target="_blank" rel="noreferrer">Behance <ArrowUpRight size={14} /></a>}
          {settings.resumeUrl && <a href={settings.resumeUrl} target="_blank" rel="noreferrer">Résumé <ArrowUpRight size={14} /></a>}
        </div>
        <div className="footer-bottom"><span>{settings.name ?? "Shalini Verma"} · {settings.location ?? "Varanasi, India"}</span><a href="#top">Back to top ↑</a><span>© Shalini Verma</span></div>
      </footer>
    </main>
  );
}
