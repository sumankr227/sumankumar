import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Reveal } from "@/components/motion/reveal";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `Who is ${site.name}? A design student at NIFT Mumbai working across digital products, UX research, interaction design and systems thinking.`,
};

/** Photos from the approved COVER-IMAGES-OF-ALL-PROJECT Figma file ("MY images"). */
const rows = [
  {
    title: `Who is ${site.firstName}?`,
    photo: { src: "/images/about/suman-polo.jpg", w: 960, h: 1280, alt: "Suman Kumar standing in front of a hedge, arms crossed, smiling" },
    body: [
      "I'm a design student at NIFT Mumbai, working across digital product design, UX research, interaction design and systems thinking.",
      "Most recently I was a Product Design Intern at Aditya Birla Capital Digital, redesigning financial journeys across loans, insurance, tracking and the homepage.",
    ],
  },
  {
    title: "How I work",
    photo: { src: "/images/about/suman-boat-wide.jpg", w: 1068, h: 1280, alt: "Suman Kumar sitting in a yellow boat on a lake, looking down" },
    body: [
      "Every project starts with a question. I stay with it long enough to understand the people, systems and constraints behind it — field conversations in a mining belt, interviews about everyday grooming, surveys about how people plan trips.",
      "Then I map what I learn into systems and test ideas through sketches, prototypes and physical mock-ups before designing the final experience.",
    ],
  },
  {
    title: "What drives me",
    photo: { src: "/images/about/suman-stream.jpg", w: 720, h: 1280, alt: "Suman Kumar standing by a rocky stream among trees" },
    body: [
      "I'm drawn to problems where design can bring structure and clarity — a manually run supply chain, a financial journey, a luxury car's screens or a grooming routine.",
      "I describe myself as curious, experimental, multidimensional, thoughtful and structured — and I try to let each project show it.",
    ],
  },
];

/** Timeline of documented milestones — each links to its case study. */
const timeline = [
  { year: "2026", text: "Product Design Intern at Aditya Birla Capital Digital — 9 weeks, June to July.", slug: "aditya-birla-capital" },
  { year: "2026", text: "Khaniz — field research in the mining belt of Koderma, Jharkhand, and an 8-week platform design.", slug: "khaniz" },
  { year: "2026", text: "Nomingo — a trip to Sikkim in January sparked a travel discovery platform.", slug: "nomingo" },
  { year: "2026", text: "Bentley Connected Luxury Experience — an academic luxury product design study.", slug: "bentley-connected-luxury" },
  { year: "2025", text: "CMF Smart Grooming Ecosystem — interviews, sketches, physical mock-ups and a guided app.", slug: "cmf-smart-grooming" },
  { year: "2023", text: "Started the B.Des programme at NIFT Mumbai (2023 – 2027)." },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main id="main" className="container-site pt-28 sm:pt-36">
        <div className="mx-auto max-w-[64rem] space-y-24 sm:space-y-32">
          {rows.map((row, i) => (
            <section key={row.title} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
              <Reveal as="figure" className={`mx-auto w-full max-w-[22rem] ${i % 2 ? "md:order-2" : ""}`}>
                <div className="relative overflow-hidden rounded-[28px] bg-surface shadow-[0_34px_60px_-34px_rgb(var(--shadow)/0.55)]" style={{ aspectRatio: "4 / 5" }}>
                  <Image src={row.photo.src} alt={row.photo.alt} fill sizes="(min-width: 768px) 352px, 88vw" quality={85} className="object-cover" {...(i === 0 ? { preload: true } : {})} />
                </div>
              </Reveal>
              <div className={i % 2 ? "md:order-1" : ""}>
                {i === 0 ? <h1 className="text-title">{row.title}</h1> : <h2 className="text-title">{row.title}</h2>}
                <div className="mt-5 space-y-4">
                  {row.body.map((p) => (
                    <p key={p} className="text-body text-graphite">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </section>
          ))}

          <section aria-labelledby="timeline-title">
            <h2 id="timeline-title" className="text-center font-script text-[40px] text-ink-strong sm:text-[52px]">
              Milestones
            </h2>
            <ol className="mx-auto mt-12 max-w-[46rem] border-l border-hairline-strong">
              {timeline.map((t, i) => {
                const project = t.slug ? projects.find((p) => p.slug === t.slug) : undefined;
                return (
                  <li key={i} className="relative pb-10 pl-8 last:pb-0">
                    <span aria-hidden="true" className="absolute top-1.5 -left-[5px] size-[9px] rounded-full border border-ink-strong bg-paper" />
                    <p className="font-display text-[15px] font-semibold text-ink-strong">{t.year}</p>
                    <p className="text-body mt-1 text-graphite">{t.text}</p>
                    {project && (
                      <Link href={`/work/${project.slug}`} className="group mt-4 block max-w-[26rem] overflow-hidden rounded-2xl border border-hairline">
                        <div className="relative" style={{ aspectRatio: `${project.cover.width} / ${project.cover.height}` }}>
                          <Image src={project.cover.src} alt={project.cover.alt} fill sizes="(min-width: 640px) 416px, 80vw" quality={75} className="object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                        </div>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
