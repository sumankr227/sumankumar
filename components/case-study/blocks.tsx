import Image from "next/image";
import type { Block, Img } from "@/content/types";
import { Reveal } from "@/components/motion/reveal";

function Figure({ image, sizes, wide = true }: { image: Img; sizes: string; wide?: boolean }) {
  return (
    <Reveal as="figure" className={wide ? "mx-auto max-w-[70rem]" : ""}>
      <div className="overflow-hidden rounded-[22px] border border-hairline bg-surface">
        <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} quality={85} className="h-auto w-full" />
      </div>
      {image.caption && (
        <figcaption className="mx-auto mt-4 max-w-[40rem] text-center text-[14.5px] leading-relaxed text-graphite">{image.caption}</figcaption>
      )}
    </Reveal>
  );
}

const narrow = "mx-auto max-w-[40rem]";

/** Renders one case-study block in the centred, image-led layout. */
export function BlockView({ block, accent }: { block: Block; accent: string }) {
  switch (block.kind) {
    case "text":
      return (
        <div className={narrow}>
          {block.heading && <h3 className="text-subhead mb-2.5">{block.heading}</h3>}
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
      return <Figure image={block.image} sizes="(min-width: 1200px) 1120px, 94vw" />;

    case "pair":
      return (
        <div className="mx-auto grid max-w-[70rem] gap-8 sm:grid-cols-2 sm:gap-5">
          {block.images.map((img) => (
            <Figure key={img.src} image={img} wide={false} sizes="(min-width: 1200px) 560px, (min-width: 640px) 47vw, 94vw" />
          ))}
        </div>
      );

    case "facts":
      return (
        <div className={narrow}>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {block.items.map((f) => (
              <li key={f.label} className="rounded-xl border border-hairline bg-surface px-3.5 py-3">
                <span className="block font-display text-[24px] leading-none font-semibold" style={{ color: accent }}>
                  {f.value}
                </span>
                <span className="mt-1.5 block text-[12.5px] leading-snug text-graphite">{f.label}</span>
              </li>
            ))}
          </ul>
          {block.note && <p className="text-small mt-3 text-graphite">{block.note}</p>}
        </div>
      );

    case "cards":
      return (
        <ul className={`mx-auto grid max-w-[70rem] gap-3 sm:grid-cols-2 ${block.columns === 3 ? "lg:grid-cols-3" : ""}`}>
          {block.items.map((c) => (
            <li
              key={c.title}
              className="rounded-2xl border p-5 sm:p-6"
              style={{
                borderColor: `color-mix(in srgb, ${accent} 22%, transparent)`,
                backgroundColor: `color-mix(in srgb, ${accent} 6%, transparent)`,
              }}
            >
              <h4 className="font-display text-[17px] leading-snug font-semibold text-ink-strong">{c.title}</h4>
              <p className="text-small mt-1.5 text-graphite">{c.body}</p>
            </li>
          ))}
        </ul>
      );

    case "list":
      return (
        <div className={narrow}>
          {block.heading && <h3 className="text-subhead mb-3">{block.heading}</h3>}
          <ul className="divide-y divide-hairline border-y border-hairline">
            {block.items.map((item, i) => (
              <li key={item} className="text-body flex gap-4 py-3 text-ink">
                <span className="w-5 shrink-0 text-[12px] leading-[1.9] font-medium tabular-nums" style={{ color: accent }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      );

    case "quote":
      return (
        <Reveal as="div" className="mx-auto max-w-[50rem] text-center">
          <blockquote>
            <p className="font-display text-[24px] leading-snug font-medium text-ink-strong sm:text-[30px]">&ldquo;{block.text}&rdquo;</p>
            {block.source && <footer className="text-label mt-4">{block.source}</footer>}
          </blockquote>
        </Reveal>
      );

    case "callout":
      return (
        <aside
          className={`${narrow} rounded-2xl border p-5 sm:p-6`}
          role="note"
          style={{ borderColor: `color-mix(in srgb, ${accent} 30%, transparent)`, backgroundColor: `color-mix(in srgb, ${accent} 6%, transparent)` }}
        >
          <p className="text-label" style={{ color: accent }}>
            {block.label}
          </p>
          <p className="text-body mt-2 text-ink">{block.text}</p>
        </aside>
      );
  }
}
