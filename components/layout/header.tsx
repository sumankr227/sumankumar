"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

/**
 * Minimal top bar — exactly two items: the SUMAN wordmark (home) and Résumé (opens in a new tab).
 * A hairline appears once the page scrolls.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b bg-paper/90 backdrop-blur-md transition-colors duration-[240ms] ${
        scrolled ? "border-hairline" : "border-transparent"
      }`}
    >
      <div className="container-site flex h-(--header-h) items-center justify-between">
        <Link
          href="/"
          className="tap-feedback group flex items-baseline gap-2.5"
          aria-label={`${site.name} — home`}
        >
          <span className="font-sans text-[15px] font-semibold uppercase tracking-[0.1em]">{site.wordmark}</span>
          <span className="text-micro hidden text-graphite transition-colors group-hover:text-ink sm:inline">
            {site.descriptor}
          </span>
        </Link>

        <a
          href={site.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="tap-feedback group inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium"
        >
          Résumé
          <ArrowUpRight
            aria-hidden="true"
            strokeWidth={1.6}
            className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </div>
    </header>
  );
}
