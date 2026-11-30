"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Pending } from "@/components/ui/pending";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

/**
 * Header: wordmark · status (≥1024) · three links. No hamburger.
 * Hides on scroll down after 400px, reappears on scroll up.
 * The auto-hide is disabled when the user prefers reduced motion.
 */
export function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (!reduce) {
        setHidden(y > 400 && y > lastY.current);
      }
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 bg-paper transition-[transform,border-color] duration-[240ms] ease-(--ease-standard) border-b ${
        scrolled ? "border-hairline" : "border-transparent"
      } ${hidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      <div className="container-site flex h-(--header-h) items-center justify-between lg:grid-site">
        <Link
          href="/"
          className="flex items-baseline gap-2 self-center lg:col-span-3"
          aria-label={`${site.name} — home`}
        >
          <span className="font-sans text-[15px] font-semibold uppercase tracking-[0.08em]">
            {site.wordmark}
          </span>
          <span className="text-micro hidden text-graphite lg:inline">— {site.descriptor}</span>
        </Link>

        <p className="text-meta col-span-5 hidden items-center gap-2 text-graphite lg:col-start-5 lg:flex">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-accent" />
          {site.availability ?? <Pending label="Availability" />}
          <span aria-hidden="true">—</span>
          <span>{site.location.split(",")[0]}</span>
        </p>

        <nav
          aria-label="Primary"
          className="lg:col-span-3 lg:col-start-10 lg:justify-self-end"
        >
          <ul className="flex items-center gap-5 sm:gap-6 lg:gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="tap-feedback inline-flex min-h-11 items-center text-[15px] underline-offset-[0.25em] decoration-1 hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
