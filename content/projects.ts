import type { Project } from "./types";
import { khaniz } from "./case-studies/khaniz";
import { abcd } from "./case-studies/aditya-birla-capital";
import { nomingo } from "./case-studies/nomingo";
import { bentley } from "./case-studies/bentley";
import { cmf } from "./case-studies/cmf";

/**
 * The five portfolio projects — the ONLY projects shown on the site.
 * Covers come from the approved COVER-IMAGES-OF-ALL-PROJECT Figma file (node ids noted).
 * Years and timelines confirmed by Suman (Khaniz 8 wks, Nomingo 4 wks, Bentley 3 wks, CMF 2025 / 3 wks);
 * ABCD dates from the resume and internship deck.
 */
export const projects: Project[] = [
  {
    number: "01",
    slug: "khaniz",
    name: "Khaniz",
    title: "The Invisible Logistics of Mining",
    description:
      "A digital platform that brings visibility and coordination to India's manually run mining supply chain — connecting mines, crushers, trucks and buyers.",
    question: "How might we create a shared digital platform connecting mines, crushers, trucks and buyers?",
    category: "Service Design",
    tags: ["UX Research", "Systems", "Product Design"],
    year: "2026",
    timeline: "8 weeks",
    context: "Personal project",
    disciplines: "Service design · UX research · UI design · Branding",
    accent: "#174780",
    highlights: [
      { value: "25", label: "people in primary field research" },
      { value: "5", label: "stakeholder groups mapped" },
      { value: "5", label: "usability-test participants" },
      { value: "8", label: "weeks" },
    ],
    approach: [
      { title: "Research", body: "Field conversations with drivers, mine managers and industry participants in Koderma, Jharkhand." },
      { title: "Synthesise", body: "Affinity mapping, AEIOU, MoSCoW and root-cause analysis to find the system-level gaps." },
      { title: "Design", body: "Platform framework, information architecture, design system and role-based screens in Hindi." },
      { title: "Validate", body: "Usability tests on core tasks, then iterations to labels, hierarchy and spacing." },
    ],
    cover: {
      src: "/images/covers/khaniz.jpg",
      width: 1728,
      height: 1117,
      alt: "Khaniz logo over a dusk photograph of stone moving along a conveyor at a mine",
    },
    caseStudy: khaniz,
  },
  {
    number: "02",
    slug: "aditya-birla-capital",
    name: "Aditya Birla Capital Digital",
    title: "Product Design Internship",
    description:
      "Redesigning financial journeys across loans, insurance, tracking and the homepage — simpler forms, clearer hierarchy and goal-led experiences.",
    question:
      "How can we make credit-score checking more useful by connecting the user's score with relevant financial offers?",
    category: "Fintech",
    tags: ["Internship", "UX/UI", "Product Design"],
    year: "2026",
    timeline: "9 weeks · Jun – Jul 2026",
    context: "Internship",
    role: "UI/UX & Product Design Intern",
    tools: "Figma",
    disciplines: "UX design · UI design · Product design",
    accent: "#CF1E38",
    highlights: [
      { value: "9", label: "weeks, June – July 2026" },
      { value: "4", label: "product areas: loans, insurance, tracking, homepage" },
      { value: "8", label: "comparable fintech products benchmarked" },
    ],
    approach: [
      { title: "Understand", body: "Study the existing experience and the requirements behind it." },
      { title: "Benchmark", body: "Compare how leading financial apps handle the same journey." },
      { title: "Restructure", body: "Rework the flow and information hierarchy in wireframes." },
      { title: "Design", body: "Create and refine high-fidelity UI with feedback from the team." },
    ],
    cover: {
      src: "/images/covers/aditya-birla-capital.jpg",
      width: 1920,
      height: 1047,
      alt: "Aditya Birla Capital Digital — two app screens on a red background",
    },
    notice:
      "Internship work shared within confidentiality limits. Internal data, metrics and business details are excluded, and the screens shown are my design explorations — they may differ from what is live.",
    caseStudy: abcd,
  },
  {
    number: "03",
    slug: "nomingo",
    name: "Nomingo",
    title: "A More Connected Way to Travel",
    description:
      "A travel discovery and planning platform that turns scattered inspiration into organised plans — and connects travellers along the way.",
    question:
      "Why does discovering meaningful travel experiences depend on accidental social-media content, rather than a system that understands what I personally want to experience?",
    category: "Service Design",
    tags: ["Travel", "UX Research", "Product Design"],
    year: "2026",
    timeline: "4 weeks",
    context: "Academic — Design & Society",
    tools: "Figma",
    disciplines: "Research · Service design · Branding · UI design",
    accent: "#006AFF",
    highlights: [
      { value: "72%", label: "discover travel content through social media" },
      { value: "83%", label: "felt overwhelmed by open tabs while planning" },
      { value: "5", label: "competing products analysed" },
      { value: "4", label: "weeks" },
    ],
    approach: [
      { title: "Discover", body: "Survey, contextual inquiry, AEIOU and market research." },
      { title: "Define", body: "Affinity mapping, personas, journey mapping and a focused problem statement." },
      { title: "Develop", body: "Four solution directions evaluated for desirability, viability and feasibility." },
      { title: "Deliver", body: "Brand, MVP definition, interface design and a clickable prototype." },
    ],
    cover: {
      src: "/images/covers/nomingo.jpg",
      width: 1920,
      height: 1080,
      alt: "Nomingo logo over a blue sky with a traveller on a curved bridge",
    },
    caseStudy: nomingo,
  },
  {
    number: "04",
    slug: "bentley-connected-luxury",
    name: "Bentley",
    title: "Connected Luxury Experience",
    description:
      "An academic design study extending Bentley's handcrafted luxury from the cabin to the owner's phone — infotainment and remote app as one system.",
    question:
      "How might we extend Bentley's handcrafted, personalised luxury from the vehicle to the owner's personal device?",
    category: "Luxury Product Design",
    tags: ["Infotainment", "Mobile", "Design System"],
    year: "2026",
    timeline: "3 weeks",
    context: "Academic — DS-3 Luxury Product Design",
    tools: "Figma",
    disciplines: "UX/UI · Infotainment · Connected mobile",
    accent: "#4F79C6",
    highlights: [
      { value: "2", label: "connected products: infotainment + remote app" },
      { value: "8", label: "design principles" },
      { value: "2", label: "interactive Figma prototypes" },
      { value: "3", label: "weeks" },
    ],
    approach: [
      { title: "Translate", body: "Turn Bentley's brand character and cabin materials into digital behaviour." },
      { title: "Audit", body: "Review the original Smart Remote app and premium automotive references." },
      { title: "Systemise", body: "One visual and interaction system shared by the car and the phone." },
      { title: "Design", body: "Infotainment and Bentley Remote screens, flows and prototypes." },
    ],
    cover: {
      src: "/images/covers/bentley-connected-luxury.jpg",
      width: 1920,
      height: 1047,
      alt: "Bentley Infotainment System — two dark phone screens on a deep green background",
    },
    notice: "Independent academic design study. Not affiliated with or endorsed by Bentley Motors.",
    caseStudy: bentley,
  },
  {
    number: "05",
    slug: "cmf-smart-grooming",
    name: "CMF by Nothing",
    title: "Smart Grooming Ecosystem",
    description:
      "A concept for CMF by Nothing: a trimmer, a beard shaper and a guided app that make at-home grooming feel confident instead of stressful.",
    question: "How might we make grooming guidance physical and real-time?",
    category: "Industrial Design",
    tags: ["Product Design", "Digital Experience", "Prototyping"],
    year: "2025",
    timeline: "3 weeks",
    context: "Concept project",
    tools: "Fusion 360 · Blender · Figma",
    disciplines: "Industrial design · Physical prototyping · App UX",
    accent: "#FF5C00",
    highlights: [
      { value: "5", label: "users interviewed" },
      { value: "3", label: "connected products" },
      { value: "2", label: "rounds of form sketching" },
      { value: "3", label: "weeks" },
    ],
    approach: [
      { title: "Interview", body: "Five users shared what makes grooming at home stressful." },
      { title: "Ideate", body: "Sketches for the trimmer and shaper, paper prototypes for the app." },
      { title: "Prototype", body: "Physical mock-ups, Fusion 360 modelling and Blender renders." },
      { title: "Connect", body: "A guided app journey that links the trimmer and the shaper." },
    ],
    cover: {
      src: "/images/covers/cmf-smart-grooming.jpg",
      width: 1728,
      height: 1117,
      alt: "A hand holding a phone showing the Groom X app, CMF by Nothing",
    },
    notice: "Independent concept project. Not affiliated with or endorsed by Nothing or CMF.",
    caseStudy: cmf,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}
