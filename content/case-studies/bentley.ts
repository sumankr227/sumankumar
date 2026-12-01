import { work, type CaseStudy } from "../types";

const b = (name: string, alt: string, caption?: string) => work("bentley-connected-luxury", name, alt, caption);

/**
 * Source: DS-3 Luxury Product Design Figma file (yM1LA9FPmeSdttvCE9Tij1) — Presentation page.
 * Slides containing template placeholders (cover, closing, owner-name and lyric placeholders)
 * are excluded. Validation is presented as a plan — it was not conducted.
 */
export const bentley: CaseStudy = {
  overview: {
    problem:
      "Owners now meet their Bentley through screens before they touch the door handle — checking fuel on a phone, warming the cabin from a hotel lobby, choosing music before the engine starts. Those screens feel generic, far below the craft of the cabin around them.",
    solution:
      "A unified digital ecosystem across the car and the owner's phone: an in-car infotainment system and a Bentley Remote app that share one profile, one visual system and one calm, crafted way of behaving.",
  },
  chapters: [
    {
      id: "brand",
      title: "Understanding Bentley's brand",
      lead: "Since 1919, Bentley has built cars the way a tailor builds a suit — by hand, to order, for one person.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: b("b03-luxury-story", "The luxury story: extraordinary journeys, crafted by hand", "The car is never just a machine. It is a personal space that greets its owner and remembers how they like to sit."),
        },
        {
          kind: "text",
          paragraphs: [
            "Leather is chosen hide by hide, wood veneers are book-matched so both sides of the cabin mirror each other, and metal is knurled until it feels right under the fingertip. The digital experience needed to meet that standard before the drive, inside the cabin and after the drive.",
          ],
        },
        {
          kind: "quote",
          text: "Technology should feel as carefully crafted as the automobile itself.",
        },
        {
          kind: "image",
          size: "wide",
          image: b("b04-digital-moment", "The digital moment: before the drive, inside the cabin, after the drive", "The digital moment."),
        },
      ],
    },
    {
      id: "challenge",
      title: "Design challenge",
      lead: "How might we extend Bentley's handcrafted, personalised luxury from the vehicle to the owner's personal device?",
      blocks: [
        {
          kind: "cards",
          columns: 3,
          items: [
            { title: "Effortless", body: "Make vehicle interaction intuitive, with important information in one place." },
            { title: "Connected", body: "Link the app and the infotainment so they feel like one product." },
            { title: "Crafted", body: "Translate physical craftsmanship into digital detail." },
            { title: "Consistent", body: "Share colour, type, icons and cards across car and phone." },
            { title: "Personal", body: "Driver profiles and preferences that follow the owner." },
            { title: "Safe", body: "Minimise distraction with large targets and glanceable information." },
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: b("b06-scope", "Project scope: in-car infotainment and the Bentley Remote app", "Two connected products, one experience — a 1920 × 720 infotainment screen and a phone app."),
        },
      ],
    },
    {
      id: "principles",
      title: "Luxury design principles",
      lead: "Every brand characteristic was translated into a digital behaviour — and every cabin material into a visual treatment.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: b("b07-brand-foundation", "Table mapping brand characteristics to digital interpretation", "From brand character to digital behaviour."),
        },
        {
          kind: "image",
          size: "wide",
          image: b("b08-materiality", "Table translating cabin materials into pixels", "Physical materials, translated into pixels — leather becomes frosted glass panels, stitching becomes 1 px dividers."),
        },
        {
          kind: "image",
          size: "wide",
          image: b("b09-principles", "Eight design principles", "Eight principles behind every decision — from Power with Elegance to Luxury Through Restraint."),
        },
      ],
    },
    {
      id: "research",
      title: "Research and existing experience analysis",
      lead: "I started by auditing the original Smart Remote app and studying how other premium automotive interfaces present vehicle information.",
      blocks: [
        {
          kind: "list",
          heading: "What the original app got wrong",
          items: [
            "No vehicle status on the home screen — fuel, range, locks and tyres were hidden.",
            "Skeuomorphic leather and rounded pills felt dated next to the real cabin.",
            "Settings mixed legal text with useful options.",
            "No link to the car's own screen or the driver's profile.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: b("b10-research-audit", "Audit of the original Smart Remote app and reference takeaways", "References — Aston Martin, AutoMind, Rentra and XPeng — informed principles only; no brand identities or layouts were copied."),
        },
        {
          kind: "image",
          size: "wide",
          image: b("b19-brand-fit", "Comparison of typical infotainment against the Bentley Connected approach", "Design opportunity — why this direction suits a Bentley."),
        },
      ],
    },
    {
      id: "system",
      title: "Visual and interaction system",
      lead: "A dark, quiet canvas with one precious accent — designed for glanceable screens.",
      blocks: [
        {
          kind: "pair",
          images: [
            b("b12-colour", "Colour palette: obsidian, heritage glow, glass panel, sage, sapphire light and ivory text", "Colour."),
            b("b13-typography", "Typography using Inter for glanceable screens", "Typography."),
          ],
        },
        {
          kind: "pair",
          images: [
            b("b15-grid", "Infotainment layout grid at 1920 × 720", "Infotainment grid — status bar, rail, content and media bar."),
            b("b17-components", "Shared component library", "A shared component library for car and phone."),
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: b("b18-luxury-details", "What makes it feel luxurious: restraint, material honesty, light type, depth, space and quiet motion", "What makes it feel luxurious."),
        },
      ],
    },
    {
      id: "ecosystem",
      title: "Connected product ecosystem",
      lead: "One owner, one profile, two screens — the phone is the car's companion, not a separate product.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: b("b25-ecosystem", "Connected ecosystem across before, during and after driving", "Before driving, inside the vehicle, after driving — with the driver profile shared across phone and car."),
        },
        {
          kind: "pair",
          images: [
            b("b21-ia-infotainment", "Infotainment information architecture", "Infotainment — six destinations, never more than two levels deep."),
            b("b22-ia-remote", "Bentley Remote information architecture", "Bentley Remote — four tabs mirroring the car."),
          ],
        },
        {
          kind: "pair",
          images: [
            b("b23-flow-car", "In-car user flow: switch to Sport and warm the seats", "In the car: switch to Sport and warm the seats — three taps."),
            b("b24-flow-phone", "Phone user flow: prepare the car before leaving", "On the phone: prepare the car before leaving."),
          ],
        },
      ],
    },
    {
      id: "infotainment",
      title: "Infotainment interface",
      lead: "A 1920 × 720 widescreen integrated into the dashboard: Home, Navigation, Media, Sound, Climate, Vehicle and Settings.",
      blocks: [
        {
          kind: "image",
          size: "full",
          image: b("b27-home", "Infotainment home dashboard", "Home — the car at a glance: three cards, the car as hero, six quick functions and a climate ring."),
        },
        {
          kind: "image",
          size: "full",
          image: b("b28-navigation", "Navigation and phone screens", "Guidance that never competes with the road."),
        },
        {
          kind: "image",
          size: "full",
          image: b("b30-sound", "Sound experience and equaliser screens", "The cabin as a concert hall — named sound moods for most people, a 10-band equaliser for experts."),
        },
        {
          kind: "image",
          size: "full",
          image: b("b31-climate", "Climate control screens", "Comfort you can see — the real cabin as backdrop, mirrored zones and reassuring air quality."),
        },
        {
          kind: "image",
          size: "full",
          image: b("b32-drive", "Drive mode and seat temperature screens", "Character, chosen with one touch — drive modes as personalities."),
        },
        {
          kind: "image",
          size: "full",
          image: b("b33-settings", "Settings screens", "Settings arranged like a well-kept wardrobe."),
        },
      ],
    },
    {
      id: "remote",
      title: "Bentley Remote app",
      lead: "The app becomes the first touchpoint of the ownership day — arrival, status, health and control from anywhere.",
      blocks: [
        {
          kind: "image",
          size: "full",
          image: b("b35-mobile-status", "Remote app splash, home and vehicle health screens", "Arrival, status and health."),
        },
        {
          kind: "image",
          size: "full",
          image: b("b36-mobile-control", "Remote app controls, climate, media and sound screens", "Control and comfort from anywhere — remote actions need a deliberate press-and-hold."),
        },
      ],
    },
    {
      id: "decisions",
      title: "Interaction decisions and design direction",
      lead: "Designed for the moving car: glanceable in under two seconds, with big fixed targets and calm motion.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: b("b38-safety", "Interaction and safety principles", "Five ways to control, lock-outs while driving, deliberate remote actions and 300 ms dissolves."),
        },
        {
          kind: "image",
          size: "wide",
          image: b("b39-prototype", "Two interactive prototypes in Figma", "Two interactive Figma prototypes — Bentley Infotainment and the Bentley Remote app."),
        },
        {
          kind: "callout",
          label: "Validation — planned, not yet conducted",
          text: "The documented validation plan includes task-based usability tests for key flows (drive mode, climate, pre-departure), glance-time measurement in a driving simulator, contrast checks, touch-target review at arm's length and a consistency audit across phone and car.",
        },
      ],
    },
  ],
};
