"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { useTheme, type ThemePref } from "@/lib/theme";

/* Simple brand marks (lucide no longer ships brand icons). */
function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px]" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.75-2.75-1.75 0-2.02 1.3-2.02 2.66v5.14h-4v-11Z" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function useMumbaiTime() {
  const [now, setNow] = useState<{ time: string; day: string; hour: number } | null>(null);
  useEffect(() => {
    const t = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
    const d = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "long" });
    const h = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false });
    const tick = () => {
      const date = new Date();
      setNow({ time: t.format(date).toUpperCase(), day: d.format(date), hour: Number(h.format(date)) });
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function ThemeSwitch() {
  const { pref, choose } = useTheme();
  const options: { value: ThemePref; label: string; Icon: typeof Sun }[] = [
    { value: "light", label: "Light", Icon: Sun },
    { value: "dark", label: "Dark", Icon: Moon },
    { value: "system", label: "System", Icon: Monitor },
  ];
  return (
    <div role="radiogroup" aria-label="Colour theme" className="inline-flex rounded-full border border-hairline-strong bg-paper p-1">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={pref === value}
          aria-label={label}
          onClick={() => choose(value)}
          className={`grid size-8 place-items-center rounded-full transition-colors ${pref === value ? "bg-surface-strong text-ink-strong" : "text-graphite hover:text-ink-strong"}`}
        >
          <Icon aria-hidden="true" strokeWidth={1.6} className="size-4" />
        </button>
      ))}
    </div>
  );
}

const textLinks = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Résumé", href: site.resumeUrl, external: true },
];

export function Footer() {
  const now = useMumbaiTime();
  const status = now ? (now.hour >= 23 || now.hour < 7 ? "probably asleep" : "probably designing something") : "";

  return (
    <footer id="contact" className="sheet mt-28 rounded-b-none border-b-0 sm:mt-36">
      <div className="mx-auto max-w-[56rem] px-6 pt-16 pb-10 sm:px-10 sm:pt-20">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
          <h2 className="font-display text-[40px] leading-tight font-light text-ink-strong sm:text-[52px]">
            Say hi to <span className="font-script text-[0.92em]">{site.firstName}</span>
          </h2>
          <p className="text-small max-w-[22rem] text-graphite sm:pb-3 sm:text-right">
            {now ? (
              <>
                It&rsquo;s <span className="text-ink-strong">{now.time}</span> in Mumbai on{" "}
                <span className="text-ink-strong">{now.day}</span> and {site.firstName} is {status}.
              </>
            ) : (
              <>Based in Mumbai, India.</>
            )}
          </p>
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 sm:flex-row sm:items-end sm:justify-between">
          <ul className="space-y-1.5 text-center sm:text-left">
            {textLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link-underline inline-flex items-center gap-1 text-[15px] font-normal text-ink"
                >
                  {l.label}
                  {l.external && <ArrowUpRight aria-hidden="true" strokeWidth={1.6} className="size-3.5" />}
                  {l.external && <span className="sr-only">(opens in a new tab)</span>}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="flex items-center gap-2" aria-label="Contact and social">
            <li>
              <a href={`mailto:${site.contact.email}`} aria-label={`Email ${site.contact.email}`} className="grid size-10 place-items-center rounded-full text-ink-strong transition-colors hover:bg-surface">
                <Mail aria-hidden="true" strokeWidth={1.7} className="size-[19px]" />
              </a>
            </li>
            <li>
              <a href={site.contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="grid size-10 place-items-center rounded-full text-ink-strong transition-colors hover:bg-surface">
                <LinkedInIcon />
              </a>
            </li>
            <li>
              <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)" className="grid size-10 place-items-center rounded-full text-ink-strong transition-colors hover:bg-surface">
                <InstagramIcon />
              </a>
            </li>
            <li>
              <a href={site.contact.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance (opens in a new tab)" className="grid size-10 place-items-center rounded-full font-display text-[17px] font-bold text-ink-strong transition-colors hover:bg-surface">
                Bē
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-6 text-center sm:text-left">
          <a href={`mailto:${site.contact.email}`} className="link-underline text-[15px] font-normal text-ink-strong">
            {site.contact.email}
          </a>
        </p>

        <div className="mt-14 flex flex-col items-center gap-4 border-t border-hairline pt-6 sm:flex-row sm:justify-between">
          <p className="text-small text-graphite">
            © {site.copyrightYear} {site.name} · Designed &amp; built in Mumbai
          </p>
          <ThemeSwitch />
        </div>
      </div>
    </footer>
  );
}
