/**
 * Site-wide personal content.
 * Contact links are the verified ones published on Suman's previous portfolio (sumandesigns.online).
 * The phone number is intentionally NOT published.
 */
export const site = {
  name: "Suman Kumar",
  firstName: "Suman",
  descriptor: "The Curious Designer",
  positioning: "A curious mind. A thoughtful approach to design.",
  supporting: "I turn curiosity into meaningful digital experiences.",
  centralIdea: "Every project starts with a question.",
  location: "Mumbai, India",
  copyrightYear: "2026",

  hero: {
    /** Rotating highlighted word at the end of the headline. */
    words: ["meaningful.", "thoughtful.", "useful."],
  },

  contact: {
    email: "sumankumarbns@gmail.com",
    linkedin: "https://www.linkedin.com/in/suman-kumar-545454243",
    behance: "https://www.behance.net/sumankumar217",
    instagram: "https://www.instagram.com/nothing_but_creationn/",
  },

  /** Résumé as published on Suman's previous portfolio (Google Drive). Opens in a new tab. */
  resumeUrl: "https://drive.google.com/file/d/1XPTwmvmYuOpjq-p7riU52jer58DOEFTz/view?usp=sharing",

  /** Hero cut-out (supplied by Suman; black background made transparent locally). */
  portrait: {
    src: "/images/portrait/suman-cutout.webp",
    width: 1125,
    height: 1329,
    alt: "Suman Kumar sitting with a laptop, looking to the side",
  },
} as const;
