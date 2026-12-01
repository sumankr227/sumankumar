import { site } from "@/content/site";
import { Reveal } from "@/components/motion/reveal";

/** Short personal introduction — light, editorial, two columns on desktop. */
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-site section-gap">
      <div className="grid-site gap-y-8">
        <h2 id="about-title" className="text-micro col-span-full text-graphite lg:col-span-3">
          About
        </h2>
        <div className="col-span-full lg:col-span-8 lg:col-start-5">
          <Reveal as="p" className="text-statement">
            {site.about.statement}
          </Reveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 sm:gap-8 lg:mt-10">
            {site.about.paragraphs.map((p) => (
              <p key={p} className="text-body text-graphite">
                {p}
              </p>
            ))}
          </div>
          <ul className="mt-10 flex flex-wrap border-t border-hairline" aria-label="How I work">
            {site.about.attributes.map((a) => (
              <li
                key={a}
                className="text-meta border-b border-hairline py-3 pr-5 sm:border-b-0 sm:border-r sm:px-5 sm:first:pl-0 sm:last:border-r-0"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
