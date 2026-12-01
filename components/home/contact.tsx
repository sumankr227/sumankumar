import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

const channels = [
  { label: "LinkedIn", href: site.contact.linkedin },
  { label: "Behance", href: site.contact.behance },
];

/** Contact invitation — used on the homepage and at the end of every case study. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-site section-gap pb-24 sm:pb-32">
      <div className="rounded-(--radius-panel) bg-surface px-6 py-14 sm:px-12 sm:py-20 lg:px-16 lg:py-24">
        <p className="text-micro text-graphite">Contact</p>
        <Reveal as="h2" className="text-display-l mt-5 max-w-[14ch]">
          <span id="contact-title">
            Have a question worth <em className="italic">exploring</em>
            <span className="text-accent">?</span>
          </span>
        </Reveal>
        <p className="text-lead mt-6 max-w-[36rem] text-graphite">
          I&rsquo;m always happy to talk about design, research or a problem you&rsquo;re curious about.
        </p>

        <div className="mt-10 flex flex-col gap-6 sm:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <a
            href={`mailto:${site.contact.email}`}
            className="tap-feedback text-h2 link-underline w-fit break-all decoration-1"
          >
            {site.contact.email}
          </a>
          <ul className="flex flex-wrap gap-3">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-feedback inline-flex min-h-12 items-center gap-3 rounded-full border border-ink/80 px-5 text-[15px] font-medium transition-colors duration-150 hover:bg-ink hover:text-paper"
                >
                  {c.label}
                  <ArrowUpRight aria-hidden="true" strokeWidth={1.6} className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
