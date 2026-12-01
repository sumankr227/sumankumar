"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const links = [
  { label: "LinkedIn", href: site.contact.linkedin, external: true },
  { label: "Behance", href: site.contact.behance, external: true },
  { label: "Résumé", href: site.resumeUrl, external: true },
];

/** Live local time in Mumbai, computed after mount to avoid a hydration mismatch. */
function useMumbaiTime() {
  const [now, setNow] = useState<{ time: string; day: string } | null>(null);
  useEffect(() => {
    const fmtTime = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
    const fmtDay = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", weekday: "long" });
    const tick = () => {
      const d = new Date();
      setNow({ time: fmtTime.format(d).toUpperCase(), day: fmtDay.format(d) });
    };
    tick();
    const id = window.setInterval(tick, 30_000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

/**
 * Homepage sign-off (Sam Mei–inspired "Say hi"): a rounded sheet with the invitation,
 * live Mumbai time, the email address, social links and the copyright line.
 */
export function SayHi() {
  const now = useMumbaiTime();

  return (
    <footer id="contact" className="mt-(--section-gap) rounded-t-[34px] border-t border-hairline bg-paper">
      <div className="container-site py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[880px]">
          <div className="flex flex-col gap-4 text-center sm:flex-row sm:items-end sm:justify-between sm:text-left">
            <h2 className="text-display-l">
              Say hi to <em className="font-normal italic">Suman</em>
              <span className="text-accent">.</span>
            </h2>
            <p className="text-body-s text-graphite sm:pb-3" aria-live="off">
              {now ? (
                <>
                  It&rsquo;s <span className="text-ink">{now.time}</span> in Mumbai on <span className="text-ink">{now.day}</span>.
                </>
              ) : (
                <>Based in Mumbai, India.</>
              )}
            </p>
          </div>

          <div className="mt-12 flex flex-col items-center gap-8 sm:mt-14 sm:flex-row sm:items-end sm:justify-between">
            <a
              href={`mailto:${site.contact.email}`}
              className="tap-feedback text-h3 link-underline break-all decoration-1"
            >
              {site.contact.email}
            </a>
            <ul className="flex flex-wrap justify-center gap-2.5">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap-feedback inline-flex min-h-11 items-center gap-1.5 rounded-full border border-hairline bg-paper px-4 text-[14.5px] transition-colors duration-150 hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    {l.label}
                    <ArrowUpRight aria-hidden="true" strokeWidth={1.6} className="size-3.5" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-meta mt-16 text-center text-graphite sm:text-left">
            © {site.copyrightYear} {site.name} · {site.descriptor}
          </p>
        </div>
      </div>
    </footer>
  );
}
