"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

const ease = [0.2, 0, 0, 1] as const;

function RotatingWord({ words }: { words: readonly string[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % words.length), 2800);
    return () => window.clearInterval(id);
  }, [reduce, words.length]);

  return (
    <span className="relative inline-grid align-baseline">
      {/* Reserve the width of the longest word so the line never jumps. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-bold">
        {words.reduce((a, b) => (b.length > a.length ? b : a))}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={words[i]}
          className="col-start-1 row-start-1 font-bold text-accent"
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
          transition={{ duration: 0.35, ease }}
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Hero: short headline with a rotating highlighted word and three light lines on the left;
 * the cut-out portrait on the right, sitting directly on the top edge of the first project card.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const rise = (i: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, ease, delay: 0.08 + i * 0.07 } };

  return (
    <section aria-labelledby="hero-title" className="container-site pt-24 sm:pt-28 lg:pt-20">
      <div className="mx-auto grid max-w-[1136px] items-end gap-y-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] lg:gap-x-6">
        <div className="text-center lg:self-center lg:pb-16 lg:text-left">
          <h1 id="hero-title" className="text-hero mx-auto max-w-[17ch] lg:mx-0">
            <motion.span className="block" {...rise(0)}>
              {site.firstName} turns curiosity
            </motion.span>
            <motion.span className="block" {...rise(1)}>
              into design that feels
            </motion.span>
            <motion.span className="block" {...rise(2)}>
              <span className="sr-only">meaningful, thoughtful and useful.</span>
              <span aria-hidden="true">
                <RotatingWord words={site.hero.words} />
              </span>
            </motion.span>
          </h1>

          <motion.ul className="mt-8 space-y-2.5 text-[15.5px] text-ink sm:mt-10 sm:text-[16px]" {...rise(4)}>
            <li>{site.descriptor} — product designer who starts every project with a question.</li>
            <li>
              Currently at <span className="font-semibold text-ink-strong">NIFT Mumbai</span>.
            </li>
            <li>
              Previously at <span className="font-semibold text-ink-strong">Aditya Birla Capital Digital</span>.
            </li>
          </motion.ul>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-[30rem] sm:max-w-[36rem] lg:max-w-[44rem]"
          {...(reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease, delay: 0.15 } })}
        >
          <Image
            src={site.portrait.src}
            alt={site.portrait.alt}
            width={site.portrait.width}
            height={site.portrait.height}
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 44rem, (min-width: 640px) 36rem, 94vw"
            quality={90}
            className="relative z-10 -mb-px block h-auto w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
