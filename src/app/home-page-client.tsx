"use client";

import Image from "next/image";
import { sanityLoader } from "./image-loader";
import Link from "next/link";
import { useState, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  LayoutGrid,
  List,
  Shuffle,
} from "lucide-react";
import {
  themeStyle,
  sectionVisible,
  type Project,
  type Experiment,
  type SiteSettings,
} from "./data";
import { Header, Footer } from "./chrome";
import { Gallery, Certificate, Expand } from "./gallery";

type Portfolio = {
  projects: Project[];
  settings: SiteSettings;
  experiments: Experiment[];
};
function Hero({ settings: s }: { settings: SiteSettings }) {
  const prints = s.prints ?? [];
  const [top, turn] = useState(0);
  const words = s.designation.trim().split(/\s+/);
  const last = words.length > 1 ? words.pop() : null;
  const first = words.join(" ");
  const active = top % Math.max(1, prints.length);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  function cycle(delta: number) {
    if (prints.length > 1)
      turn((n) => (n + delta + prints.length) % prints.length);
  }
  return (
    <section
      className={"hero wrap" + (!prints.length ? " text-hero" : "")}
      aria-label="Introduction"
    >
      <div className="intro">
        <h1>
          <span>{first}</span>
          {last && (
            <>
              {" "}
              <em>{last}</em>
            </>
          )}
        </h1>
        {s.introduction && <p>{s.introduction}</p>}
        <div className="intro-links">
          {sectionVisible(s, "work") && (
            <a href="#work" className="pill">
              View work <ArrowDown size={18} />
            </a>
          )}
          {s.resumeUrl && (
            <a
              className="underline"
              href={s.resumeUrl}
              target="_blank"
              rel="noreferrer"
            >
              Résumé <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
      {!!prints.length && (
        <div className="stack-space">
          <button
            className="stack"
            disabled={prints.length < 2}
            onPointerDown={(e) => {
              swiped.current = false;
              swipe.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerCancel={() => {
              swipe.current = null;
            }}
            onPointerUp={(e) => {
              const start = swipe.current;
              swipe.current = null;
              if (!start) return;
              const dx = e.clientX - start.x;
              if (
                Math.abs(dx) > 40 &&
                Math.abs(dx) > Math.abs(e.clientY - start.y) * 1.5
              ) {
                swiped.current = true;
                cycle(dx < 0 ? 1 : -1);
              }
            }}
            onClick={(e) => {
              if (!swiped.current || e.detail === 0) cycle(1);
              swiped.current = false;
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                cycle(e.key === "ArrowLeft" ? -1 : 1);
              }
            }}
            aria-label={prints.length > 1 ? "Shuffle artwork" : prints[0].alt}
          >
            {prints.map(({ src, alt, _key }, i) => {
              const depth = (i - active + prints.length) % prints.length;
              return (
                <span className={"print depth-" + depth} key={_key}>
                  <Image
                    fill
                    draggable={false}
                    preload={i === 0}
                    sizes="(max-width: 700px) 64vw, (max-width: 1550px) 26vw, 405px"
                    loader={sanityLoader}
                    src={src}
                    alt={depth === 0 ? alt : ""}
                  />
                </span>
              );
            })}
            <span className="tape" aria-hidden="true" />
            <svg
              className="ink"
              viewBox="0 0 94 82"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
            >
              <path
                d="M8 45Q9 28 17 7M25 52Q43 29 58 19M38 69Q62 58 84 61"
                strokeWidth="7"
              />
            </svg>
            {prints.length > 1 && (
              <span className="shuffle">
                <Shuffle size={17} strokeWidth={2} /> Shuffle
              </span>
            )}
          </button>
          <span className="sr" aria-live="polite">
            {prints[active]?.alt}
          </span>
        </div>
      )}
    </section>
  );
}

function Work({ projects }: { projects: Project[] }) {
  const [group, filter] = useState<string | null>(null);
  const [full, expand] = useState(false);
  const [list, toggle] = useState(false);
  const categories = [null, ...new Set(projects.map((p) => p.category))];
  const items =
    group === null ? projects : projects.filter((p) => p.category === group);
  const selected = items.filter((p) => p.featured);
  const front = selected.length >= 3 ? selected.slice(0, 6) : items.slice(0, 6);
  const display = group === null && !full && !list ? front : items;
  return (
    <section id="work" className="wrap section">
      <div className="section-head">
        <h2>
          Selected <em>work</em>
        </h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {categories.map((c) => (
            <button
              key={c ?? "all-projects"}
              aria-pressed={group === c}
              onClick={() => {
                filter(c);
                expand(c === null);
              }}
            >
              {c ?? "All"}
            </button>
          ))}
        </div>
        <div className="switcher">
          <button
            aria-pressed={!list}
            aria-label="Grid view"
            onClick={() => toggle(false)}
          >
            <LayoutGrid size={19} />
          </button>
          <button
            aria-pressed={list}
            aria-label="List view"
            onClick={() => toggle(true)}
          >
            <List size={21} />
          </button>
        </div>
      </div>
      <div key={group} className={list ? "work-list" : "work-grid"}>
        {display.map((p) => (
          <Link
            href={"/work/" + p.slug}
            key={p.slug}
            prefetch={false}
            className="work-link"
          >
            <div
              className={
                p.illustration
                  ? "cover illustration"
                  : p.framed
                    ? "cover framed"
                    : "cover"
              }
              style={{
                backgroundColor: p.illustration ? undefined : p.surface,
              }}
            >
              <Image
                loader={sanityLoader}
                src={p.cover || p.thumbnail}
                alt={p.thumbnailAlt}
                fill
                sizes={
                  list
                    ? "110px"
                    : "(max-width: 700px) 92vw, (max-width: 1440px) 44vw, 635px"
                }
              />
            </div>
            <div className="card-line">
              <div>
                <h3>{p.discipline}</h3>
                <p>{p.title}</p>
              </div>
              <ArrowUpRight aria-hidden />
            </div>
          </Link>
        ))}
      </div>
      {!list && group === null && items.length > front.length && (
        <div className="more">
          <button
            className="outline"
            onClick={() => {
              if (full) document.getElementById("work")?.scrollIntoView();
              expand(!full);
            }}
          >
            {full
              ? "Show selected work"
              : "View all " + projects.length + " projects"}
            <ChevronDown className={full ? "up" : ""} size={18} />
          </button>
        </div>
      )}
    </section>
  );
}

function Playground({
  experiments,
  settings,
}: {
  experiments: Experiment[];
  settings: SiteSettings;
}) {
  const [all, expand] = useState(false);
  return (
    <section className="wrap section" id="playground">
      <div className="section-head">
        <h2>
          Play<em>ground</em>
        </h2>
        {settings.playgroundDescription && (
          <p>{settings.playgroundDescription}</p>
        )}
      </div>
      <Gallery frames={experiments.map((e) => ({ ...e, note: e.category }))}>
        {(open) => (
          <div className="studies">
            {experiments.slice(0, all ? undefined : 6).map((e, i) => (
              <button
                className="study"
                onClick={() => open(i)}
                key={e._id}
                aria-label={"Enlarge " + e.title}
              >
                <span>
                  <Image
                    loader={sanityLoader}
                    src={e.preview || e.image}
                    alt={e.alt}
                    sizes="(max-width:700px) 44vw, 28vw"
                    fill
                  />
                  <Expand />
                </span>
                <strong>{e.title}</strong>
                <span>{e.category}</span>
              </button>
            ))}
          </div>
        )}
      </Gallery>
      {experiments.length > 6 && (
        <div className="more">
          <button
            className="outline"
            onClick={() => {
              if (all) document.getElementById("playground")?.scrollIntoView();
              expand(!all);
            }}
          >
            {all
              ? "Show fewer studies"
              : "View all " + experiments.length + " studies"}
            <ChevronDown size={18} className={all ? "up" : ""} />
          </button>
        </div>
      )}
    </section>
  );
}

function About({ settings: s }: { settings: SiteSettings }) {
  return (
    <section id="about" className="wrap section about">
      <div>
        <h2>
          About <em>me</em>
        </h2>
        <p className="about-copy">{s.about}</p>
        {s.resumeUrl && (
          <a
            href={s.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="outline"
          >
            Open résumé <ArrowUpRight size={18} />
          </a>
        )}
      </div>
      <div className="bio">
        {!!s.education.length && <h3>Education</h3>}
        {s.education.map((e) => (
          <div className="degree" key={e._key}>
            <div>
              <strong>{e.degree}</strong>
              <span>{e.period}</span>
            </div>
            <p>{e.institution}</p>
            {e.detail && <p>{e.detail}</p>}
          </div>
        ))}
        {!!s.skills.length && (
          <details>
            <summary>
              Design skills <ChevronDown />
            </summary>
            <p>{s.skills.join(" · ")}</p>
          </details>
        )}
        {(!!s.software.length || !!s.languages.length) && (
          <details>
            <summary>
              {[
                s.software.length ? "Software" : "",
                s.languages.length ? "Languages" : "",
              ]
                .filter(Boolean)
                .join(" & ")}{" "}
              <ChevronDown />
            </summary>
            <p>{s.software.join(", ")}</p>
            <p>{s.languages.join(" & ")}</p>
          </details>
        )}
      </div>
    </section>
  );
}

function Recognition({ settings: s }: { settings: SiteSettings }) {
  const frames = s.exhibitions.flatMap((e) =>
    e.certificate
      ? [
          {
            key: e._key,
            image: e.certificate,
            title: e.name,
            alt: e.name + " certificate",
            certificate: true,
            certificateLayout: e.certificateLayout,
            note: e.date,
          },
        ]
      : [],
  );
  return (
    <section id="recognition" className="wrap section">
      <div className="section-head">
        <h2>Achievements</h2>
        {s.recognitionDescription && <p>{s.recognitionDescription}</p>}
      </div>
      <Gallery frames={frames}>
        {(open) => (
          <div className="recognition-grid">
            {s.exhibitions.map((e) => {
              const info = (
                <>
                  <span className="date">{e.date}</span>
                  <strong>{e.name}</strong>
                  <span>{e.detail}</span>
                </>
              );
              return e.certificate ? (
                <button
                  key={e._key}
                  onClick={() =>
                    open(frames.findIndex((f) => f.key === e._key))
                  }
                >
                  <span className="mount">
                    <Certificate
                      src={e.certificate}
                      layout={e.certificateLayout}
                      alt={e.name + " certificate"}
                    />
                    <Expand />
                  </span>
                  {info}
                </button>
              ) : (
                <div key={e._key}>{info}</div>
              );
            })}
          </div>
        )}
      </Gallery>
    </section>
  );
}

export default function HomePageClient({
  settings,
  projects,
  experiments,
}: Portfolio) {
  return (
    <div className="portfolio" id="top" style={themeStyle(settings)}>
      <Header settings={settings} home />
      <main id="main">
        <Hero settings={settings} />
        {sectionVisible(settings, "work") && <Work projects={projects} />}
        {sectionVisible(settings, "playground") && (
          <Playground experiments={experiments} settings={settings} />
        )}
        {sectionVisible(settings, "about") && <About settings={settings} />}
        {sectionVisible(settings, "recognition") && (
          <Recognition settings={settings} />
        )}
      </main>
      {sectionVisible(settings, "contact") && <Footer settings={settings} />}
    </div>
  );
}
