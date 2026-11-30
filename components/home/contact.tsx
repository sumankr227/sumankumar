import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/section-label";
import { QuestionText } from "@/components/ui/question-text";
import { Reveal } from "@/components/motion/reveal";
import { Pending } from "@/components/ui/pending";

/** (05) Contact — one question, then the approved channels only. */
export function Contact() {
  const { channels, resumeHref, draftLine } = site.contact;
  return (
    <section id="contact" aria-labelledby="contact-label" className="container-site section-gap pb-(--section-gap)">
      <div className="grid-site gap-y-8">
        <div className="col-span-full lg:col-span-3">
          <SectionLabel id="contact-label" index="05" label="Contact" />
        </div>
        <div className="col-span-full lg:col-span-9 lg:col-start-4">
          <Reveal as="p" className="text-display-l max-w-[16ch] italic">
            <QuestionText text={draftLine} />
          </Reveal>
          <Pending label="Draft copy" className="mt-4" />

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            {channels.length > 0 ? (
              channels.map((c) => (
                <a
                  key={c.href}
                  href={c.href}
                  className="tap-feedback inline-flex min-h-12 items-center justify-between gap-6 border border-ink px-5 transition-colors duration-150 hover:bg-ink hover:text-paper"
                >
                  {c.label}
                  <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
                </a>
              ))
            ) : (
              <Pending label="Contact channels — awaiting approval" />
            )}
            {resumeHref ? (
              <a
                href={resumeHref}
                className="tap-feedback inline-flex min-h-12 items-center justify-between gap-6 border border-ink px-5 transition-colors duration-150 hover:bg-ink hover:text-paper"
              >
                Résumé
                <ArrowUpRight aria-hidden="true" className="size-4" strokeWidth={1.5} />
              </a>
            ) : (
              <Pending label="Résumé PDF" />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
