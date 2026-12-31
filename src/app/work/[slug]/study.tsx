"use client";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Gallery, Expand } from "../../gallery";
import { Header, Footer } from "../../chrome";
import { themeStyle, sectionVisible, type Project, type SiteSettings } from "../../data";

export default function CaseStudy({
  project: p,
  next,
  settings,
}: {
  project: Project;
  next: Project | null;
  settings: SiteSettings;
}) {
  const sections = [
    {
      image: p.heroImage || p.thumbnail,
      alt: p.heroAlt || p.thumbnailAlt,
      heading: p.title,
      body: "",
    },
    ...p.sections,
  ];
  const frames = sections.flatMap((s) =>
    s.image
      ? [
          {
            image: s.image,
            title: s.heading || p.title,
            alt: s.alt || p.title,
            surface: p.surface,
          },
        ]
      : [],
  );
  return (
    <div className="portfolio" id="top" style={themeStyle(settings)}>
      <Header settings={settings} />
      <main id="main" className="wrap case">
        <Link className="back underline" href="/#work">
          <ArrowLeft size={18} />
          All work
        </Link>
        <div className="case-intro">
          <div>
            <h1>{p.title}</h1>
            <p style={{ borderColor: p.accent }}>
              {[
                p.discipline,
                p.year,
                p.status === "Ongoing" ? "In progress" : null,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </div>
          <div>
            <p>{p.overview}</p>
            {p.brief && <p>{p.brief}</p>}
          </div>
        </div>
        <Gallery frames={frames}>
          {(open) => (
            <div className="plates">
              {sections.map((s, i) => (
                <section className="plate" key={i}>
                  {i > 0 && (s.heading || s.body) && (
                    <div>
                      {s.heading && <h2>{s.heading}</h2>}
                      {s.body && <p>{s.body}</p>}
                    </div>
                  )}
                  {s.image && (
                    <button
                      style={{ backgroundColor: p.surface }}
                      aria-label={"Enlarge " + (s.heading || s.alt || p.title)}
                      onClick={() =>
                        open(sections.slice(0, i).filter((x) => x.image).length)
                      }
                    >
                      <Image
                        unoptimized
                        preload={!i}
                        width={1440}
                        height={960}
                        src={s.image}
                        alt={s.alt || p.title}
                      />
                      <Expand />
                    </button>
                  )}
                </section>
              ))}
            </div>
          )}
        </Gallery>
        <div className="next-case">
          <Link className="underline" href="/#work">
            <ArrowLeft size={18} />
            All work
          </Link>
          {next && (
            <Link href={"/work/" + next.slug}>
              <span>Next project</span>
              <strong>
                {next.title} <ArrowRight />
              </strong>
            </Link>
          )}
        </div>
      </main>
      {sectionVisible(settings, "contact") && <Footer settings={settings} />}
    </div>
  );
}
