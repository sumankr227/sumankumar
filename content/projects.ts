/**
 * The five portfolio projects — the ONLY projects shown on the site.
 *
 * Sourcing rules (see Task 02/03 reports):
 * - `question` is quoted from the project's own Figma file unless `questionStatus` says otherwise.
 * - `year` is null when no year is documented. The UI renders a visible "pending" marker instead.
 * - `cover` is null when the approved cover is not yet available (Khaniz: replacement pending).
 */

export type Pending = { pending: true; note: string };

export type Project = {
  number: string;
  slug: string;
  name: string;
  /** Question shown in the homepage index row. */
  question: string;
  /** Full documented question, used to open the case study. */
  fullQuestion: string;
  questionStatus: "documented" | "shortened-awaiting-approval";
  questionSource: string;
  disciplines: string[];
  year: string | null;
  cover: {
    src: string;
    width: number;
    height: number;
    alt: string;
    /** Figma node in the COVER-IMAGES-OF-ALL-PROJECT file. */
    figmaNode: string;
  } | null;
  coverPendingNote?: string;
  disclaimer?: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "khaniz",
    name: "Khaniz",
    question:
      "How might we create a shared digital platform connecting mines, crushers, trucks and buyers?",
    fullQuestion:
      "How might we create a shared digital platform connecting mines, crushers, trucks, and buyers?",
    questionStatus: "documented",
    questionSource: "Khaniz Figma file — Problem Briefs & How Might We",
    disciplines: ["Service Design", "UX Research", "Digital Product Design"],
    year: null,
    cover: null,
    coverPendingNote: "Replacement cover to be supplied by Suman",
  },
  {
    number: "02",
    slug: "aditya-birla-capital",
    name: "Aditya Birla Capital",
    question:
      "How can we make credit-score checking more useful by connecting the user's score with relevant financial offers?",
    fullQuestion:
      "How can we make credit-score checking more useful by connecting the user's score with relevant financial offers?",
    questionStatus: "documented",
    questionSource: "ABCD Internship Figma file — D2C Pool assignment",
    disciplines: ["Product Design Internship", "Fintech", "UX/UI"],
    year: "2026",
    cover: {
      src: "/images/covers/aditya-birla-capital.jpg",
      width: 1920,
      height: 1047,
      alt: "Aditya Birla Capital Digital — two app screens on a red background",
      figmaNode: "5:32",
    },
    disclaimer: "Internship work — shared within confidentiality limits",
  },
  {
    number: "03",
    slug: "nomingo",
    name: "Nomingo",
    question: "Why does travel discovery depend on accidental social-media content?",
    fullQuestion:
      "Why does discovering meaningful travel experiences depend on accidental social-media content, rather than a system that understands what I personally want to experience?",
    questionStatus: "shortened-awaiting-approval",
    questionSource: "Nomingo Figma file — The question that started Nomingo",
    disciplines: ["Travel Discovery", "Service Design", "Digital Product Design"],
    year: "2026",
    cover: {
      src: "/images/covers/nomingo.jpg",
      width: 1920,
      height: 1080,
      alt: "Nomingo logo over a blue sky with a traveller on a curved bridge",
      figmaNode: "2:12",
    },
  },
  {
    number: "04",
    slug: "bentley-connected-luxury",
    name: "Bentley Connected Luxury Experience",
    question:
      "How might we extend Bentley's handcrafted, personalised luxury from the vehicle to the owner's personal device?",
    fullQuestion:
      "How might we extend Bentley's handcrafted, personalised luxury from the vehicle to the owner's personal device?",
    questionStatus: "documented",
    questionSource: "DS-3 Luxury Product Design Figma file — 02 · Design Challenge",
    disciplines: ["Luxury Product Design", "Infotainment", "Connected Mobile Experience"],
    year: "2026",
    cover: {
      src: "/images/covers/bentley-connected-luxury.jpg",
      width: 1920,
      height: 1047,
      alt: "Bentley Infotainment System — two dark phone screens on a deep green background",
      figmaNode: "4:18",
    },
    disclaimer: "Academic design study — not affiliated with Bentley Motors",
  },
  {
    number: "05",
    slug: "cmf-smart-grooming",
    name: "CMF Smart Grooming Ecosystem",
    question: "How might we make grooming guidance physical and real-time?",
    fullQuestion: "How might we make grooming guidance physical and real-time?",
    questionStatus: "documented",
    questionSource: "CMF Figma file — Idea Generation",
    disciplines: ["Industrial Design", "Product Design", "Digital Experience"],
    year: null,
    cover: {
      src: "/images/covers/cmf-smart-grooming.jpg",
      width: 1728,
      height: 1117,
      alt: "A hand holding a phone showing the Groom X app, CMF by Nothing",
      figmaNode: "1:4",
    },
    disclaimer: "Concept project — not affiliated with Nothing or CMF",
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
