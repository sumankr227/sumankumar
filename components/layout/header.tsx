"use client";

import Link from "next/link";
import { ArrowUpRight, ChevronDown, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { useTheme } from "@/lib/theme";

type MenuItem = { label: string; href: string; hint?: string; external?: boolean };

const workItems: MenuItem[] = projects.map((p) => ({ label: p.title, hint: p.name, href: `/work/${p.slug}` }));
const aboutItems: MenuItem[] = [
  { label: "About me", href: "/about" },
  { label: "Resume", href: site.resumeUrl, external: true },
  { label: "LinkedIn", href: site.contact.linkedin, external: true },
  { label: "Behance", href: site.contact.behance, external: true },
];

function Dropdown({ label, items, align }: { label: string; items: MenuItem[]; align: "left" | "right" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className="tap-feedback inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[15px] font-normal text-ink-strong transition-colors hover:text-accent sm:text-[16px]"
      >
        {label}
        <ChevronDown aria-hidden="true" strokeWidth={2} className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul
          className={`absolute top-full mt-3 w-[min(84vw,20rem)] rounded-2xl border border-hairline bg-paper p-2 shadow-[0_18px_40px_-18px_rgb(var(--shadow)/0.35)] ${
            align === "left" ? "left-0" : "right-0"
          }`}
        >
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-surface"
              >
                <span>
                  {item.hint && <span className="text-label block !text-[10.5px]">{item.hint}</span>}
                  <span className="text-[15px] font-normal text-ink-strong">{item.label}</span>
                </span>
                {item.external && <ArrowUpRight aria-hidden="true" strokeWidth={1.6} className="size-4 text-graphite" />}
                {item.external && <span className="sr-only">(opens in a new tab)</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolved, choose } = useTheme();
  const next = resolved === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={() => choose(next)}
      aria-label={`Switch to ${next} mode`}
      className={`tap-feedback grid size-10 place-items-center rounded-full border border-hairline-strong bg-paper text-ink-strong transition-colors hover:border-ink ${className}`}
    >
      {resolved === "dark" ? <Moon aria-hidden="true" strokeWidth={1.6} className="size-[18px]" /> : <Sun aria-hidden="true" strokeWidth={1.6} className="size-[18px]" />}
    </button>
  );
}

/**
 * Centred tab navigation: Work ▾ · handwritten name · About ▾, with a round theme toggle
 * at the top right. The tab stays pinned to the top of the viewport.
 */
export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="relative mx-auto flex justify-center px-2">
        <nav
          aria-label="Primary"
          className="pointer-events-auto grid w-full max-w-[34rem] grid-cols-[1fr_auto_1fr] items-center rounded-b-[30px] border border-t-0 border-hairline-strong bg-paper/95 px-3 py-1.5 backdrop-blur-md sm:px-6"
        >
          <div className="justify-self-start">
            <Dropdown label="Work" items={workItems} align="left" />
          </div>
          <Link href="/" className="tap-feedback px-1 font-script text-[19px] leading-none whitespace-nowrap text-ink-strong sm:px-2 sm:text-[26px]" aria-label={`${site.name} — home`}>
            {site.name}
          </Link>
          <div className="justify-self-end">
            <Dropdown label="About" items={aboutItems} align="right" />
          </div>
        </nav>
        <div className="pointer-events-auto absolute top-3 right-[var(--margin)] hidden sm:block">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
