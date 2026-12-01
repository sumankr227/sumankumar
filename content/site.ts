/**
 * Site-wide personal content.
 * Contact links are the verified ones published on Suman's previous portfolio (sumandesigns.online).
 * The phone number is intentionally NOT published.
 */
export const site = {
  name: "Suman Kumar",
  wordmark: "Suman",
  descriptor: "The Curious Designer",
  positioning: "A curious mind. A thoughtful approach to design.",
  supporting: "I turn curiosity into meaningful digital experiences.",
  location: "Mumbai, India",
  copyrightYear: "2026",

  hero: {
    greeting: "Hi, I'm Suman Kumar —",
    lines: [
      "Design student at NIFT Mumbai, working across digital products, UX research, interaction design and systems thinking.",
      "Previously a Product Design Intern at Aditya Birla Capital Digital.",
    ],
  },

  about: {
    statement:
      "Every project starts with a question. I like to stay with it long enough to understand the people, systems and constraints behind it — then design something useful.",
    paragraphs: [
      "My work moves between research and making: field conversations in a mining belt, interviews about everyday grooming, surveys about how people plan trips. I map what I learn into systems, then test ideas through sketches, prototypes and physical mock-ups.",
      "I'm drawn to problems where design can bring structure and clarity — whether that's a manual supply chain, a financial journey or a luxury car's screens.",
    ],
    attributes: ["Curious", "Experimental", "Multidimensional", "Thoughtful", "Structured"],
    focus: ["Digital product design", "UX research", "Interaction design", "Systems thinking"],
  },

  contact: {
    email: "sumankumarbns@gmail.com",
    linkedin: "https://www.linkedin.com/in/suman-kumar-545454243",
    behance: "https://www.behance.net/sumankumar217",
  },

  /** Résumé as published on Suman's previous portfolio (Google Drive). Opens in a new tab. */
  resumeUrl: "https://drive.google.com/file/d/1XPTwmvmYuOpjq-p7riU52jer58DOEFTz/view?usp=sharing",

  portrait: {
    src: "/images/portrait/suman-portrait-boat.png",
    width: 720,
    height: 1280,
    alt: "Suman Kumar sitting in a boat on a lake, looking out across the water",
  },
} as const;
