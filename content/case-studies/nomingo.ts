import { work, type CaseStudy } from "../types";

const n = (name: string, alt: string, caption?: string) => work("nomingo", name, alt, caption);

/**
 * Source: NOMINGO Figma file (CaoTMpyqnzihVlADpcjCt5) — PRESENTATION - NOMINGO page (58 slides).
 * The deck distinguishes the MVP from Phase 2 features and lists prototype usability testing
 * as a next step — both distinctions are preserved here.
 */
export const nomingo: CaseStudy = {
  overview: {
    problem:
      "Travellers discover useful inspiration across many platforms — Reels, search, maps, reviews — but struggle to organise, compare and turn it into a clear, relevant travel plan. Meaningful local experiences stay hidden behind popular picks.",
    solution:
      "NOMINGO is a travel discovery, planning and social platform that connects discovery, planning, experiences and people in one place — starting with an MVP focused on relevant discovery and organised planning.",
  },
  chapters: [
    {
      id: "observation",
      title: "Where it started",
      lead: "During a trip to Sikkim in January 2026, I wanted to experience local culture, food and everyday life rather than only the usual tourist destinations.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "Searching online kept leading me back to the same popular places. I found a local store near MG Marg only because an Instagram Reel happened to appear in my feed. That accident became the question behind the project.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: n("n06-observation", "Personal observation slide with photographs from Sikkim", "Personal observation — Sikkim, January 2026."),
        },
        {
          kind: "text",
          heading: "Travel has become a stitched-together journey",
          paragraphs: [
            "Travel no longer starts with a ticket. It begins with inspiration and discovery and continues through research, planning, booking, experiencing and sharing — with social media, search engines, maps and booking platforms each handling one part, and the traveller stitching them together.",
          ],
        },
        {
          kind: "pair",
          images: [
            n("n05-travel-context", "The evolving travel journey from inspiration to sharing", "Understanding the evolving travel experience."),
            n("n08-stakeholders", "Stakeholder map with the traveller at the centre", "Stakeholder map — everyone who shapes how a traveller discovers, plans and experiences a trip."),
          ],
        },
      ],
    },
    {
      id: "research",
      title: "Research and user understanding",
      lead: "A research-led process with no predefined solution — each method answered a different question about how people discover, plan and experience travel.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: n("n10-research-approach", "Research approach: discover, define, develop, deliver and methods used", "Research approach — online survey, contextual inquiry, AEIOU, market research, competitive analysis and synthesis."),
        },
        {
          kind: "facts",
          items: [
            { value: "72%", label: "discover travel-related content through social media" },
            { value: "83%", label: "felt overwhelmed by open tabs while planning" },
            { value: "47%", label: "use 3–4 platforms for a single trip" },
            { value: "23%", label: "use 5 or more platforms per trip" },
          ],
          note: "Online survey findings as documented in the project; explored further through contextual inquiry.",
        },
        {
          kind: "text",
          paragraphs: [
            "Discovery is no longer only search-led — it happens on Reels and creator posts before people actively search. The problem isn't a lack of information but managing it across sources: abundance does not equal clarity.",
          ],
        },
        {
          kind: "pair",
          images: [
            n("n12-inquiry", "Contextual inquiry observations", "Contextual inquiry — observing how travellers find, compare, save and plan."),
            n("n13-aeiou", "AEIOU observation of travel discovery and planning", "AEIOU observation."),
          ],
        },
      ],
    },
    {
      id: "market",
      title: "Market and competitor analysis",
      lead: "India's travel industry is becoming more digital, experience-led and technology-driven — and no single product connects the whole journey.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: n("n16-market", "Indian travel market trends", "An evolving travel market."),
        },
        {
          kind: "text",
          paragraphs: [
            "I studied GAFFL (travel companions), Pickyourtrail (curated packages), Wanderlog (itinerary planning), Mindtrip (AI planning) and Airbnb Experiences (local hosts). Each is strong in one or two areas; the opportunity is in connecting them.",
          ],
        },
        {
          kind: "pair",
          images: [
            n("n17-competitors", "Competitive landscape of five travel products", "Competitive landscape."),
            n("n18-positioning", "Capability comparison showing where NOMINGO fits", "Where NOMINGO fits."),
          ],
        },
      ],
    },
    {
      id: "synthesis",
      title: "Research synthesis",
      lead: "Clustering what I heard and saw into themes, archetypes and a journey map.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: n("n23-affinity", "Affinity map with five themes", "Affinity mapping — discovery, planning, personal relevance, experiences and social connection."),
        },
        {
          kind: "image",
          size: "wide",
          image: n("n24-personas", "Two personas: Shibam, 26 and Ujjwal, 24", "Personas — two archetypes NOMINGO serves first."),
        },
        {
          kind: "image",
          size: "wide",
          image: n("n26-current-journey", "Current fragmented journey with emotion curve", "A fragmented journey — excitement drops the moment information scatters."),
        },
      ],
    },
    {
      id: "problem",
      title: "User needs and the design opportunity",
      lead: "Each pain point was traced to its root cause and reframed as a How Might We question, then prioritised by impact, frequency and opportunity.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: n("n14-problem-areas", "Pain points, root causes and How Might We questions", "From observation to opportunity."),
        },
        {
          kind: "image",
          size: "wide",
          image: n("n28-priorities", "Four problem areas prioritised", "Four problem areas, prioritised."),
        },
        {
          kind: "quote",
          text: "Travellers discover useful inspiration across multiple platforms, but struggle to organise, compare and turn it into a clear, relevant travel plan.",
          source: "Problem statement",
        },
        {
          kind: "image",
          size: "wide",
          image: n("n31-ideation-dvf", "Four solution directions evaluated for desirability, viability and feasibility", "Four solution directions and DVF evaluation — the MVP starts discovery- and planning-first."),
        },
      ],
    },
    {
      id: "brand",
      title: "Brand development",
      lead: "NOMINGO evolved from NOMAD — someone who moves from place to place — and GO, with ING adding the sense of a journey that keeps going. More than a destination.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: n("n37-logomark", "NOMINGO logomark with compass, sunrise and community references", "The logomark — a compass for direction, a sunrise for new journeys, and community."),
        },
        {
          kind: "image",
          size: "wide",
          image: n("n39-colour-type", "Colour palette and typography", "Colour and typography — one confident blue, from sky to deep navy."),
        },
      ],
    },
    {
      id: "concept",
      title: "Product concept and MVP",
      lead: "Start with the core problem, validate the experience, then expand.",
      blocks: [
        {
          kind: "cards",
          columns: 2,
          items: [
            { title: "The MVP — designed and prototyped", body: "Personalised discovery, saving and organising by trip, smart trip planning with NOMINGO AI, and the information needed to decide with confidence. Discover → Save → Organise → Plan → Travel." },
            { title: "Beyond the MVP — future concept", body: "Advanced social matching, local hosts and creator-led trips, bookings through partners and recommendations that learn from past trips. These are planned phases, not part of the MVP." },
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: n("n42-mvp-future", "MVP first, ecosystem next", "MVP first, ecosystem next."),
        },
        {
          kind: "image",
          size: "wide",
          image: n("n41-pillars", "Six product pillars", "Six product pillars of the long-term ecosystem — several are marked Phase 2."),
        },
      ],
    },
    {
      id: "architecture",
      title: "Information architecture and journeys",
      lead: "Four tabs, an always-available AI button and a top bar for creating, notifications and profile.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: n("n43-ia", "How the NOMINGO app is organised", "Home, Explore, Community and Saved — with NOMINGO AI floating above every main tab."),
        },
        {
          kind: "image",
          size: "wide",
          image: n("n34-journey-nomingo", "The traveller's journey with NOMINGO", "The same traveller, the same trip — with discovery, saving, planning and connecting in one place."),
        },
      ],
    },
    {
      id: "interface",
      title: "Final interface and prototype",
      lead: "Every screen is built from one shared component set, and the whole app is wired as a clickable Figma prototype.",
      blocks: [
        {
          kind: "image",
          size: "full",
          image: n("n45-onboarding", "Onboarding screens", "Onboarding — from splash to a personalised profile in under a minute."),
        },
        {
          kind: "image",
          size: "full",
          image: n("n47-home", "Destination-based home and discovery screens", "Travel discovery — Home starts from where you're going, with categories inspired by real travel moods."),
        },
        {
          kind: "image",
          size: "full",
          image: n("n50-clips", "Short-form clips linked to places", "Short-form clips, made useful — every clip links to the place behind it."),
        },
        {
          kind: "callout",
          label: "Social connection",
          text: "The travel-buddy and group features below were designed in the prototype, but advanced social matching sits beyond the MVP in the project's roadmap.",
        },
        {
          kind: "image",
          size: "full",
          image: n("n48-travellers", "Travellers, groups and trips screens", "Find travellers going your way — solo or in groups."),
        },
        {
          kind: "image",
          size: "full",
          image: n("n49-connection", "Connection journey from request to first chat", "From request to first chat."),
        },
        {
          kind: "image",
          size: "full",
          image: n("n51-safety", "Safety Centre screens", "Safety Centre — trust and safety came up at every stage of research."),
        },
        {
          kind: "text",
          heading: "AI-assisted travel planning",
          paragraphs: [
            "NOMINGO AI lets travellers type or speak a request in English or Hindi and get a plan with budget, a day-by-day timeline and travellers on the same dates — then save it, form a group or turn on safety check-ins.",
          ],
        },
        {
          kind: "image",
          size: "full",
          image: n("n54-ai", "NOMINGO AI screens", "NOMINGO AI — plan by asking."),
        },
        {
          kind: "image",
          size: "wide",
          image: n("n55-design-system", "Components and prototype flows", "Components and prototype flows."),
        },
      ],
    },
    {
      id: "next",
      title: "Future opportunities",
      lead: "A loop where every trip makes the next one more relevant — for travellers, providers and the platform.",
      blocks: [
        {
          kind: "callout",
          label: "Not yet validated",
          text: "The prototype has not been usability-tested yet. The documented next step is to test it with solo and small-group travellers, measuring time to plan, saves turned into plans and confidence in decisions.",
        },
        {
          kind: "image",
          size: "wide",
          image: n("n57-next-steps", "What's next — validate the MVP, grow the community, a learning ecosystem", "What's next."),
        },
      ],
    },
  ],
};
