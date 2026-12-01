"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";

const ease = [0.2, 0, 0, 1] as const;

/**
 * Sam Mei–inspired introduction: a short headline with one coloured word and three light
 * lines of facts on the left; the portrait on the right sits directly on top of the first
 * project panel. Mobile centres everything, with the portrait just above the first project.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const rise = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, ease, delay: 0.1 + i * 0.07 },
        };

  return (
    <section aria-labelledby="hero-title" className="container-site pt-[calc(var(--header-h)+40px)] lg:pt-[calc(var(--header-h)+32px)]">
      <div className="grid-site items-end gap-y-12">
        <div className="col-span-full text-center lg:col-span-6 lg:self-center lg:pb-10 lg:text-left xl:col-span-5 xl:col-start-2">
          <motion.p className="text-body text-graphite" {...rise(0)}>
            {site.hero.greeting} <span className="text-ink">{site.descriptor}.</span>
          </motion.p>

          <h1 id="hero-title" className="text-hero mx-auto mt-4 max-w-[13ch] lg:mx-0">
            <motion.span className="block" {...rise(1)}>
              A <em className="text-accent italic">curious</em> mind.
            </motion.span>
            <motion.span className="block" {...rise(2)}>
              A thoughtful approach to design.
            </motion.span>
          </h1>

          <motion.ul className="text-body mx-auto mt-8 max-w-[30rem] space-y-2.5 text-graphite lg:mx-0" {...rise(4)}>
            <li className="text-ink">{site.supporting}</li>
            <li>
              Design student at <span className="font-medium text-ink">NIFT Mumbai</span>.
            </li>
            <li>
              Previously Product Design Intern at <span className="font-medium text-ink">Aditya Birla Capital Digital</span>.
            </li>
          </motion.ul>
        </div>

        <motion.figure
          className="col-span-full mx-auto w-full max-w-[22rem] sm:max-w-[26rem] lg:col-span-5 lg:col-start-8 lg:max-w-none"
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 24 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.8, ease, delay: 0.2 },
              })}
        >
          {/* Rounded only at the top so the photo sits on the edge of the first project panel. */}
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[34px] bg-surface">
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1440px) 500px, (min-width: 1024px) 38vw, 26rem"
              quality={85}
              className="object-cover"
              style={{ objectPosition: "50% 55%" }}
            />
          </div>
        </motion.figure>
      </div>
    </section>
  );
}
