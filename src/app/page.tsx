"use client";

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Copy, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "./data";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState<"grid" | "index">("grid");
  const [filter, setFilter] = useState("All");
  const [copied, setCopied] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(element, { y: 48, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });
      gsap.to(".hero-sheet", { yPercent: 5, rotate: 2, scrollTrigger: {
        trigger: ".hero", start: "top top", end: "bottom top", scrub: 1,
      }});
    });

    const moveCursor = (event: PointerEvent) => {
      if (!cursorRef.current) return;
      gsap.to(cursorRef.current, { x: event.clientX, y: event.clientY, duration: 0.35, ease: "power3.out" });
    };
    window.addEventListener("pointermove", moveCursor);
    return () => {
      ctx.revert();
      window.removeEventListener("pointermove", moveCursor);
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("shalinivermamrj03@gmail.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const categories = ["All", ...Array.from(new Set(projects.map((project) => project.category)))];
  const filtered = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <main>
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
      <nav className="nav" aria-label="Primary navigation">
        <Link className="mark" href="/" aria-label="Shalini Verma home"><span>SV</span><small>Design Practice</small></Link>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>
          {menuOpen ? <X size={18} /> : <Menu size={18} />}<span>{menuOpen ? "Close" : "Menu"}</span>
        </button>
      </nav>
      <div className={`menu-panel ${menuOpen ? "open" : ""}`}>
        {["Work", "About", "Playground", "Contact"].map((item, index) => (
          <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{item}<ArrowUpRight /></a>
        ))}
      </div>

      <header className="hero" id="top">
        <div className="hero-meta"><p>Visual Communication Designer</p><p>Varanasi · India</p></div>
        <div className="hero-stage" aria-label="Featured portfolio artwork">
          <div className="hero-sheet sheet-back" />
          <div className="hero-sheet sheet-mid"><div className="lotus">अ</div></div>
          <div className="hero-sheet sheet-front"><span>TATTVIK</span><b>01</b></div>
        </div>
        <div className="hero-title">
          <h1>Shalini<br />Verma</h1>
          <p>Designing identities, systems and stories with a sense of place.</p>
          <a className="round-link" href="#work"><span>View<br />portfolio</span><ArrowDown size={18} /></a>
        </div>
      </header>

      <section className="work" id="work">
        <header className="section-heading" data-reveal>
          <p>01 / Selected work</p><h2>Made to<br />mean something.</h2>
          <div className="view-controls" aria-label="Portfolio view">
            <button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")}>Visual</button>
            <button className={view === "index" ? "active" : ""} onClick={() => setView("index")}>Index</button>
          </div>
        </header>
        <div className="filters" aria-label="Filter projects">
          {categories.map((category) => (
            <button key={category} className={filter === category ? "active" : ""} onClick={() => setFilter(category)}>{category}</button>
          ))}
        </div>
        {view === "grid" ? (
          <div className="project-grid">
            {filtered.map((project, index) => (
              <Link href={`/work/${project.slug}`} className={`project-card project-card-${index % 5}`} key={project.slug}
                style={{ "--accent": project.accent, "--surface": project.surface } as React.CSSProperties} data-reveal>
                <div className="project-art">
                  <div className="project-art-frame">
                    {project.slug === "temples-of-varanasi" ? <div className="temple-art"><i /><i /><i /><i /><i /></div>
                    : project.slug === "skechers-slip-ins" ? <div className="holi-art">SLIP<br /><span>INTO</span><br />COLOUR</div>
                    : project.slug === "baati-chokha" ? <div className="baati-art"><b>Baati</b><b>Chokha</b><i /></div>
                    : project.slug === "unhaul" ? <div className="pause-art"><span>PAUSE</span><b>BEFORE YOU BUY</b></div>
                    : <div className="tattvik-art"><span>तत्त्विक</span><b>TATTVIK</b><i>LOTUS · RITUALS</i></div>}
                  </div>
                  <div className="project-number">{project.index}</div>
                  {project.status && <div className="status">{project.status}</div>}
                </div>
                <div className="project-info"><h3>{project.title}</h3><p>{project.discipline}</p><ArrowUpRight /></div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="project-index">
            {filtered.map((project) => (
              <Link href={`/work/${project.slug}`} key={project.slug} data-reveal>
                <span>{project.index}</span><strong>{project.title}</strong><em>{project.discipline}</em><b>{project.year}</b><ArrowUpRight />
              </Link>
            ))}
          </div>
        )}
      </section>

      <section className="about" id="about">
        <header data-reveal><p>02 / About</p><span>MFA · Applied Art</span></header>
        <div className="about-copy" data-reveal>
          <h2>I work with form, type and culture to make ideas <em>feel tangible.</em></h2>
          <p>I am an Applied Art student pursuing a Master of Fine Arts at Banaras Hindu University, specialising in Integrated Marketing Communication Design. My practice spans packaging, editorial design, brand identities, illustration and visual storytelling.</p>
          <a className="text-link" href="#contact">More about my practice <ArrowUpRight /></a>
        </div>
        <div className="about-details" data-reveal>
          <div><h3>Education</h3><p><b>MFA Applied Art</b><br />2026–2028 · Expected<br />BH U, Varanasi</p><p><b>BFA Applied Art</b><br />2022–2026<br />BH U, Varanasi</p></div>
          <div><h3>Capabilities</h3><p>Brand identity<br />Packaging<br />Advertising<br />Editorial design<br />Illustration<br />Typography<br />UI/UX · Art direction</p></div>
        </div>
      </section>

      <section className="playground" id="playground">
        <header data-reveal><p>03 / Playground</p><h2>Ideas in<br />motion</h2></header>
        <div className="experiment-grid">
          <div className="experiment type-experiment" data-reveal><span>क</span><p>Devanagari / Form study 001</p></div>
          <div className="experiment poster-experiment" data-reveal><b>RHYTHM</b><i /><i /><i /><p>Poster exploration</p></div>
          <div className="experiment orbit-experiment" data-reveal><div /><div /><div /><p>Form & orbit</p></div>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-top" data-reveal><p>04 / Contact</p><h2>Have a thought?<br /><em>Let’s give it form.</em></h2></div>
        <div className="footer-details">
          <div><p>New commissions & collaborations</p><button className="email" onClick={copyEmail}><span>{copied ? "Copied" : "shalinivermamrj03@gmail.com"}</span><Copy size={18} /></button></div>
          <div className="footer-links"><a href="tel:+918467926348">+91 84679 26348</a><a href="https://www.behance.net/gallery/257397937/visual-communication-portfolio" target="_blank" rel="noreferrer">Behance ↗</a><a href="mailto:shalinivermamrj03@gmail.com">Email ↗</a></div>
        </div>
        <a className="back-top" href="#top"><span>Back to top</span><ArrowUpRight /></a>
        <div className="footer-monogram">SV</div>
      </footer>
    </main>
  );
}
