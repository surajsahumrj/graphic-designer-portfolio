"use client";
import Link from "next/link";
import { useRef, useEffect } from "react";
import { ArrowUp, ArrowUpRight, Menu, X } from "lucide-react";
import type { SiteSettings } from "./data";

type Props = { settings: SiteSettings };
export function Flower() {
  return (
    <svg className="flower" aria-hidden viewBox="0 0 40 40" fill="currentColor">
      {[0, 45, 90, 135].map((n) => (
        <ellipse
          key={n}
          cx="20"
          cy="20"
          rx="5.2"
          ry="20"
          transform={"rotate(" + n + " 20 20)"}
        />
      ))}
      <circle cx="20" cy="20" r="4.7" fill="#e4f36f" />
    </svg>
  );
}

function Socials({ settings: s }: Props) {
  return (
    <div className="socials">
      <a href={s.behanceUrl} target="_blank" rel="noreferrer">
        Behance <ArrowUpRight />
      </a>
      <a href={s.linkedinUrl} target="_blank" rel="noreferrer">
        LinkedIn <ArrowUpRight />
      </a>
      <a href={s.resumeUrl} target="_blank" rel="noreferrer">
        Résumé <ArrowUpRight />
      </a>
    </div>
  );
}

export function Header({
  settings: s,
  home = false,
}: Props & { home?: boolean }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const path = home ? "" : "/";
  const items = [
    ["work", "Work"],
    ["playground", "Playground"],
    ["about", "About"],
    ["recognition", "Achievements"],
    ["contact", "Get in touch"],
  ];
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 821px)");
    const close = () => drawer.current?.close();
    wide.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      wide.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, []);
  return (
    <header className="mast">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap mast-inner">
        <Link
          className="brand"
          href={home ? "#top" : "/"}
          aria-label={s.name + " home"}
        >
          <Flower />
          {s.name}
        </Link>
        <nav className="desktop" aria-label="Main">
          {items.map(([id, title]) => (
            <Link
              key={id}
              className={id === "contact" ? "pill" : "underline"}
              href={path + "#" + id}
            >
              {title}
              {id === "contact" && <ArrowUpRight size={17} />}
            </Link>
          ))}
        </nav>
        <button
          className="menu-opener"
          aria-haspopup="dialog"
          aria-controls="navigation"
          onClick={() => drawer.current?.showModal()}
        >
          Menu <Menu size={22} />
        </button>
      </div>
      <dialog
        className="drawer"
        id="navigation"
        aria-label="Navigation menu"
        ref={drawer}
      >
        <div className="wrap menu-sheet">
          <div className="mast-inner">
            <span className="brand">
              <Flower />
              {s.name}
            </span>
            <button
              className="menu-opener"
              onClick={() => drawer.current?.close()}
            >
              Close <X size={23} />
            </button>
          </div>
          <nav aria-label="Mobile">
            {items.map(([id, title]) => (
              <Link
                href={path + "#" + id}
                key={id}
                onClick={() => drawer.current?.close()}
              >
                {title}
                <ArrowUpRight />
              </Link>
            ))}
          </nav>
          <Socials settings={s} />
        </div>
      </dialog>
    </header>
  );
}

export function Footer({ settings: s }: Props) {
  return (
    <footer className="wrap" id="contact">
      <div className="contact-row">
        <div>
          <h2>
            Get in <em>touch.</em>
          </h2>
          <a className="address underline" href={"mailto:" + s.email}>
            {s.email}
            <ArrowUpRight />
          </a>
          <a className="phone" href={"tel:" + s.phone.replace(/[^0-9+]/g, "")}>
            {s.phone}
          </a>
        </div>
        <Socials settings={s} />
      </div>
      <div className="end">
        <span>
          © {new Date().getFullYear()} {s.name}
        </span>
        <span>{s.location}</span>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}
