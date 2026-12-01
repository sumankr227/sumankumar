import sizes from "./image-sizes.json";

export type Img = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
};

export type Block =
  | { kind: "text"; heading?: string; paragraphs: string[] }
  | { kind: "image"; image: Img; size?: "text" | "wide" | "full" }
  | { kind: "pair"; images: [Img, Img] }
  | { kind: "facts"; items: { value: string; label: string }[]; note?: string }
  | { kind: "cards"; items: { title: string; body: string }[]; columns?: 2 | 3 }
  | { kind: "list"; heading?: string; items: string[] }
  | { kind: "quote"; text: string; source?: string }
  | { kind: "callout"; label: string; text: string };

export type Chapter = {
  id: string;
  title: string;
  /** Short label for the floating section bar (defaults to a shortened title). */
  short?: string;
  /** Short lead paragraph shown under the chapter title. */
  lead?: string;
  blocks: Block[];
};

export type CaseStudy = {
  overview: { problem: string; solution: string };
  chapters: Chapter[];
};

export type Project = {
  number: string;
  slug: string;
  name: string;
  /** Case-study title as approved by Suman. */
  title: string;
  /** One-line description for the homepage. */
  description: string;
  /** The documented design question that opens the case study. */
  question: string;
  category: string;
  tags: string[];
  year: string;
  timeline: string;
  context: string;
  role?: string;
  tools?: string;
  disciplines: string;
  accent: string;
  /** Key numbers shown as chips in the overview — documented facts only. */
  highlights: { value: string; label: string }[];
  /** Four-step approach strip. */
  approach: { title: string; body: string }[];
  cover: Img;
  notice?: string;
  caseStudy: CaseStudy;
};

const table = sizes as unknown as Record<string, [number, number]>;

/** Build an image reference for a case-study visual exported from the project's own Figma file. */
export function work(slug: string, name: string, alt: string, caption?: string): Img {
  const src = `/images/work/${slug}/${name}.jpg`;
  const size = table[src];
  if (!size) throw new Error(`Missing image size for ${src}`);
  return { src, width: size[0], height: size[1], alt, caption };
}
