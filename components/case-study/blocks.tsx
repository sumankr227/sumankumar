import Image from "next/image";
import type { Block, Img } from "@/content/types";
import { Reveal } from "@/components/motion/reveal";

function Figure({ image, sizes }: { image: Img; sizes: string }) {
  return (
    <Reveal as="figure">
      <div className="overflow-hidden rounded-(--radius-media) border border-hairline/70 bg-surface">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          quality={85}
          className="h-auto w-full"
        />
      </div>
      {image.caption && <figcaption className="text-caption mt-3 max-w-[60ch] text-graphite">{image.caption}</figcaption>}
    </Reveal>
  );
}

/**
 * Renders one case-study block. Text-like blocks keep to a readable measure;
 * images run wider than the text column, as on the previous portfolio's boards.
 */
export function BlockView({ block, accent }: { block: Block; accent: string }) {
  switch (block.kind) {
    case "text":
      return (
        <div className="max-w-[42rem]">
          {block.heading && <h3 className="text-h3 mb-3">{block.heading}</h3>}
          <div className="space-y-4">
            {block.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="text-body text-graphite">
                {p}
              </p>
            ))}
          </div>
        </div>
      );

    case "image":
      return <Figure image={block.image} sizes="(min-width: 1440px) 900px, (min-width: 1024px) 64vw, 96vw" />;

    case "pair":
      return (
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-5">
          {block.images.map((img) => (
            <Figure key={img.src} image={img} sizes="(min-width: 1440px) 450px, (min-width: 640px) 46vw, 96vw" />
          ))}
        </div>
      );

    case "facts":
      return (
        <div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-hairline py-8 sm:grid-cols-4">
            {block.items.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block font-serif text-[44px] leading-none font-light tracking-tight sm:text-[52px]" style={{ color: accent }}>
                    {f.value}
                  </span>
                  <span className="text-body-s mt-3 block text-graphite">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          {block.note && <p className="text-caption mt-3 text-graphite">{block.note}</p>}
        </div>
      );

    case "cards":
      return (
        <ul className={`grid gap-4 sm:grid-cols-2 ${block.columns === 3 ? "lg:grid-cols-3" : ""}`}>
          {block.items.map((c) => (
            <li key={c.title} className="rounded-(--radius-media) bg-surface p-5 sm:p-6">
              <h4 className="text-[16px] font-medium leading-snug">{c.title}</h4>
              <p className="text-body-s mt-2 text-graphite">{c.body}</p>
            </li>
          ))}
        </ul>
      );

    case "list":
      return (
        <div className="max-w-[42rem]">
          {block.heading && <h3 className="text-h3 mb-4">{block.heading}</h3>}
          <ul className="divide-y divide-hairline border-y border-hairline">
            {block.items.map((item, i) => (
              <li key={item} className="text-body flex gap-4 py-3">
                <span className="font-mono text-[11px] leading-[1.9] tabular-nums text-graphite">{String(i + 1).padStart(2, "0")}</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "quote":
      return (
        <Reveal as="div" className="max-w-[44rem]">
          <blockquote className="border-l-2 pl-6" style={{ borderColor: accent }}>
            <p className="text-statement italic">{block.text}</p>
            {block.source && <footer className="text-meta mt-4 text-graphite">{block.source}</footer>}
          </blockquote>
        </Reveal>
      );

    case "callout":
      return (
        <aside className="max-w-[44rem] rounded-(--radius-media) border border-hairline bg-paper p-5 sm:p-6" role="note">
          <p className="text-micro" style={{ color: accent }}>
            {block.label}
          </p>
          <p className="text-body mt-2 text-graphite">{block.text}</p>
        </aside>
      );
  }
}
