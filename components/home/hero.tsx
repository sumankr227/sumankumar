"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { Pending } from "@/components/ui/pending";

const ease = [0.2, 0, 0, 1] as const;

/**
 * Portrait-led editorial hero (Concept A + B).
 * Desktop: headline cols 1–8, portrait cols 9–12 (4:5). Status bar pinned to the bottom.
 * Tablet/mobile: portrait first (right-aligned), then headline.
 */
export function Hero() {
  const reduce = useReducedMotion();

  const line = (i: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.64, ease, delay: 0.15 + i * 0.06 },
        };

  return (
    <section
      aria-labelledby="hero-title"
      className="container-site flex flex-col pt-[calc(var(--header-h)+32px)] sm:pt-[calc(var(--header-h)+48px)] lg:min-h-[min(100svh,912px)] lg:pt-[calc(var(--header-h)+80px)]"
    >
      <div className="grid-site flex-1 gap-y-10 lg:gap-y-0">
        {/* Portrait — first in source order for mobile hierarchy (person → statement → work) */}
        <motion.figure
          className="col-span-3 col-start-2 sm:col-span-5 sm:col-start-4 lg:col-span-4 lg:col-start-9 lg:row-start-1"
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, scale: 1.02 },
                animate: { opacity: 1, scale: 1 },
                transition: { duration: 0.64, ease, delay: 0.27 },
              })}
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-raised">
            <Image
              src={site.portrait.src}
              alt={site.portrait.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1440px) 432px, (min-width: 1024px) 30vw, (min-width: 640px) 58vw, 72vw"
              quality={85}
              className="object-cover"
              style={{ objectPosition: "50% 58%" }}
            />
          </div>
          <figcaption className="text-micro mt-3 flex justify-between text-graphite">
            <span>Fig. 00</span>
            <span>{site.name}</span>
          </figcaption>
        </motion.figure>

        {/* Statement */}
        <div className="col-span-full lg:col-span-8 lg:col-start-1 lg:row-start-1">
          <motion.p className="text-micro text-graphite" {...line(0)}>
            {site.name} — {site.descriptor}
          </motion.p>

          <h1 id="hero-title" className="text-display-xl mt-6 lg:mt-8">
            <motion.span className="block" {...line(1)}>
              A <em className="italic">curious</em> mind.
            </motion.span>
            <motion.span className="block" {...line(2)}>
              A thoughtful approach
            </motion.span>
            <motion.span className="block" {...line(3)}>
              to design.
            </motion.span>
          </h1>

          <motion.div className="mt-8 max-w-[52ch] lg:mt-10 lg:max-w-[30rem]" {...line(5)}>
            <p className="text-lead">{site.supporting}</p>
            <p className="text-body mt-3 text-graphite">
              {site.titleLine ?? <Pending label="Title line" />}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Status bar */}
      <motion.div
        className="mt-14 border-t border-ink py-4 sm:mt-16 lg:mt-20"
        {...(reduce
          ? {}
          : {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { duration: 0.48, ease, delay: 0.6 },
            })}
      >
        <ul className="grid-site text-meta gap-y-3 text-graphite">
          <li className="col-span-2 sm:col-span-2 lg:col-span-3">{site.location}</li>
          <li className="order-last col-span-full sm:order-none sm:col-span-4 lg:col-span-4">
            {site.degreeName ? `B.Des ${site.degreeName}` : (
              <span className="inline-flex flex-wrap items-center gap-2">
                B.Des <Pending label="Degree" />
              </span>
            )}{" "}
            — {site.institution} · {site.semester}
          </li>
          <li className="hidden lg:col-span-3 lg:block">
            <Link href="#work" className="tap-feedback hover:text-ink">
              Selected work ↓
            </Link>
          </li>
          <li className="col-span-2 flex items-center gap-2 justify-self-end sm:col-span-2 lg:col-span-2">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-accent" />
            {site.availability ?? <Pending label="Availability" />}
          </li>
        </ul>
      </motion.div>
    </section>
  );
}
