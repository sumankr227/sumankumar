"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";

const ease = [0.2, 0, 0, 1] as const;

/**
 * Portrait-led introduction. Desktop: statement left, portrait right, bottom-aligned so the
 * portrait sits on the edge of the first case study. Mobile: statement first, portrait below.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.64, ease, delay: 0.1 + i * 0.07 },
        };

  return (
    <section
      aria-labelledby="hero-title"
      className="container-site pt-[calc(var(--header-h)+40px)] sm:pt-[calc(var(--header-h)+64px)] lg:pt-[calc(var(--header-h)+40px)]"
    >
      <div className="grid-site items-end gap-y-12">
        <div className="col-span-full lg:col-span-6 lg:pb-24 xl:pb-28">
          <motion.p className="text-lead text-graphite" {...rise(0)}>
            {site.hero.greeting} <span className="text-ink">{site.descriptor}.</span>
          </motion.p>

          <h1 id="hero-title" className="text-display-xl mt-5 max-w-[12ch] sm:mt-6">
            <motion.span className="block" {...rise(1)}>
              A <em className="text-accent italic">curious</em> mind.
            </motion.span>
            <motion.span className="block" {...rise(2)}>
              A thoughtful approach to design.
            </motion.span>
          </h1>

          <motion.div className="mt-8 max-w-[34rem] space-y-3 sm:mt-10" {...rise(4)}>
            <p className="text-lead">{site.supporting}</p>
            {site.hero.lines.map((line) => (
              <p key={line} className="text-body text-graphite">
                {line}
              </p>
            ))}
          </motion.div>

          <motion.ul className="mt-8 flex flex-wrap gap-2" aria-label="Design focus" {...rise(5)}>
            {site.about.focus.map((f) => (
              <li key={f} className="pill">
                {f}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.figure
          className="col-span-full sm:col-span-6 sm:col-start-2 lg:col-span-5 lg:col-start-8"
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 1.02 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.8, ease, delay: 0.25 },
              })}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-(--radius-panel) bg-surface">
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1440px) 520px, (min-width: 1024px) 38vw, (min-width: 640px) 70vw, 92vw"
              quality={85}
              className="object-cover"
              style={{ objectPosition: "50% 58%" }}
            />
          </div>
          <figcaption className="text-micro mt-3 flex justify-between text-graphite">
            <span>{site.name}</span>
            <span>{site.location}</span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}
