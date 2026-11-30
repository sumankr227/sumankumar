/**
 * Site-wide personal content.
 *
 * Anything not yet confirmed by Suman is `null` or flagged `draft: true`.
 * The UI renders null values as a visible "Pending" marker so nothing is
 * silently invented. Contact details are deliberately absent until approved.
 */

export const site = {
  name: "Suman Kumar",
  wordmark: "Suman",
  descriptor: "The Curious Designer",
  positioning: "A curious mind. A thoughtful approach to design.",
  supporting: "I turn curiosity into meaningful digital experiences.",
  centralIdea: "Every project starts with a question.",
  location: "Mumbai, India",
  copyrightYear: "2026",

  /** Pending: e.g. "Product Designer & UX Researcher". */
  titleLine: null as string | null,
  /** Pending: Experience Design vs Fashion & Lifestyle Accessory Design. */
  degreeName: null as string | null,
  institution: "NIFT Mumbai",
  semester: "Semester 7",
  /** Pending: availability wording. */
  availability: null as string | null,

  attributes: ["Curious", "Experimental", "Multidimensional", "Thoughtful", "Structured"],

  intro: {
    draft: true,
    text: "I'm a multidisciplinary designer working across digital products, UX research, systems thinking, interaction design and physical–digital experiences.",
  },

  /** Draft principles — each grounded in documented project work. */
  principles: {
    draft: true,
    items: [
      {
        title: "Start with a question",
        body: "Every project opens with the question that made it worth doing.",
      },
      {
        title: "Go to the field",
        body: "Fieldwork across a mining ecosystem, user interviews for a grooming product, research into how people travel.",
      },
      {
        title: "Structure the system",
        body: "Mapping stakeholders, behaviours and information before designing screens.",
      },
      {
        title: "Make it tangible",
        body: "Sketches, physical mock-ups and prototypes that let an idea be tested.",
      },
    ],
  },

  experience: [
    {
      role: "Product Design Intern",
      organisation: "Aditya Birla Capital",
      dates: "06/2026 – 07/2026",
      location: "Mumbai",
      confirmed: true,
    },
    {
      role: "Interface Designer",
      organisation: "IZART Studio",
      dates: "09/2025 – 11/2025",
      location: "Remote",
      confirmed: false, // awaiting approval to include
    },
    {
      role: "B.Des", // degree major pending
      organisation: "NIFT Mumbai",
      dates: "2023 – 2027",
      location: "Mumbai",
      confirmed: true,
    },
    {
      role: "Assisting — International Conference",
      organisation: "NIFT Mumbai",
      dates: "22 – 23 Jan 2026",
      location: "Mumbai",
      confirmed: false, // awaiting approval to include
    },
  ],

  contact: {
    draftLine: "Have a question worth exploring?",
    /** Channels stay empty until Suman approves which to publish. */
    channels: [] as { label: string; href: string }[],
    resumeHref: null as string | null,
  },

  portrait: {
    src: "/images/portrait/suman-portrait-boat.png",
    width: 720,
    height: 1280,
    alt: "Suman Kumar sitting in a boat on a lake, looking out across the water",
    figmaNode: "5:74",
  },
} as const;
