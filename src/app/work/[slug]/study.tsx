"use client";
import Link from "next/link";
import Image from "next/image";
import { sanityLoader } from "../../image-loader";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Gallery, Expand } from "../../gallery";
import { Header, Footer } from "../../chrome";
import {
  themeStyle,
  sectionVisible,
  type Project,
  type SiteSettings,
} from "../../data";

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
      _key: "main",
      image: p.heroImage || p.thumbnail,
      alt: p.heroAlt || p.thumbnailAlt,
      heading: p.discipline,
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
  const showWork = sectionVisible(settings, "work");
  return (
    <div className="portfolio" id="top" style={themeStyle(settings)}>
      <Header settings={settings} />
      <main id="main" className="wrap case">
        <Link className="back underline" href={showWork ? "/#work" : "/"}>
          <ArrowLeft size={18} />
          {showWork ? "All work" : "Home"}
        </Link>
        <div className="case-intro">
          <div>
            <h1>{p.discipline}</h1>
            <p style={{ borderColor: p.accent }}>
              {[
                p.title,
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
                <section className="plate" key={s._key ?? i}>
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
                        loader={sanityLoader}
                        sizes="(max-width:700px) 91vw, (max-width:1500px) 82vw, 1300px"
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
          <Link className="underline" href={showWork ? "/#work" : "/"}>
            <ArrowLeft size={18} />
            {showWork ? "All work" : "Home"}
          </Link>
          {next && (
            <Link className="next-preview" href={"/work/" + next.slug}>
              <Image
                className={next.framed ? "framed" : undefined}
                src={next.cover || next.thumbnail}
                width={132}
                height={98}
                loader={sanityLoader}
                sizes="132px"
                alt=""
              />
              <div>
                <span>Next project · {next.title}</span>
                <strong>
                  {next.discipline} <ArrowRight />
                </strong>
              </div>
            </Link>
          )}
        </div>
      </main>
      {sectionVisible(settings, "contact") && <Footer settings={settings} />}
    </div>
  );
}
