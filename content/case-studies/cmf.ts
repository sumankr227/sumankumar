import { work, type CaseStudy } from "../types";

const c = (name: string, alt: string, caption?: string) => work("cmf-smart-grooming", name, alt, caption);

/**
 * Source: CMF Figma file (1wc8YkR8ITEISUNv81G6CL) — A2–A6 deck.
 * Excluded: design-system slides copied from Khaniz, the storyboard board (contains
 * "[VISUAL: …]" placeholders), the mantis hero render (source unconfirmed).
 */
export const cmf: CaseStudy = {
  overview: {
    problem:
      "At-home grooming is stressful guesswork for many young men: not knowing which beard style suits their face, how to use trimmer settings, or how to avoid an irreversible mistake at the beard line. Results feel inconsistent.",
    solution:
      "A three-part connected range for CMF by Nothing — a Smart Trimmer, a Beard Shaper and the Groom X app — that turns grooming into a confident, guided and personalised routine. The app tells you what to do, the trimmer does it, the shaper keeps it precise.",
  },
  chapters: [
    {
      id: "research",
      title: "Research and user interviews",
      lead: "Five real users were interviewed, and their frustrations formed the foundation of every design decision.",
      blocks: [
        {
          kind: "list",
          heading: "What users told me",
          items: [
            "“I don't know what beard style suits my face.”",
            "“I don't know where to start.”",
            "“I don't know how to use different trimmer settings.”",
            "“I fear making mistakes at the beard line.”",
            "“My results are always inconsistent.”",
          ],
        },
        {
          kind: "list",
          heading: "How might we…",
          items: [
            "…make grooming guidance physical and real-time?",
            "…make a trimmer feel friendly rather than intimidating?",
            "…help beginners achieve symmetrical beard lines without professional help?",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: c("c03-ideation", "Idea generation board with HMW questions, early sketches and a paper mock-up", "Ideation ran across all three products at once — sketching for form, paper prototyping for the app, physical mock-ups for the shaper."),
        },
      ],
    },
    {
      id: "ecosystem",
      title: "A three-product ecosystem",
      lead: "Each product addresses a specific gap found in research — physical execution, precision assistance and digital guidance.",
      blocks: [
        {
          kind: "cards",
          columns: 3,
          items: [
            { title: "CMF Smart Trimmer", body: "The execution tool — syncs with app guidance, with a modular blade attachment and minimal smart indicators." },
            { title: "CMF Beard Shaper", body: "A physical guide for clean, symmetrical beard lines, with a skin-safe silicone contact surface and multiple edge profiles." },
            { title: "Groom X app", body: "The intelligence layer — face-shape analysis, style recommendations and step-by-step trimming guidance." },
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: c("c02-range", "Product range overview of trimmer, beard shaper and groom app", "Product range overview."),
        },
      ],
    },
    {
      id: "trimmer",
      title: "Designing the Smart Trimmer",
      lead: "Breaking away from conventional trimmer aesthetics toward a form that feels expressive, approachable and true to CMF by Nothing.",
      blocks: [
        {
          kind: "text",
          heading: "Ideation and sketching",
          paragraphs: [
            "Round one explored handle curvature, grip width, balance and body silhouettes. Round two eliminated forms that felt bulky, conventional or too close to mass-market trimmers, and moved toward a slim, tapered cylindrical body with a defined grip zone and a front-facing button for single-thumb use.",
          ],
        },
        {
          kind: "pair",
          images: [
            c("c04-trimmer-sketch-1", "Trimmer ideation sketches, round one", "Ideation sketches — round 01."),
            c("c05-trimmer-sketch-2", "Trimmer ideation sketches, round two", "Ideation sketches — round 02."),
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: c("c06-trimmer-form", "Form development and final direction sketches", "Form development and final direction."),
        },
        {
          kind: "text",
          heading: "Physical product development",
          paragraphs: [
            "I made 1:1 physical forms to understand ergonomics and to see which shapes best followed the CMF language. The final prototype carries the working ring detail found across CMF products.",
          ],
        },
        {
          kind: "pair",
          images: [
            c("c07-physical-form", "Physical form models of the trimmer", "Physical form development."),
            c("c08-trimmer-details", "Trimmer details and ergonomic study", "Trimmer details and ergonomic study."),
          ],
        },
        {
          kind: "text",
          heading: "3D modelling and rendering",
          paragraphs: [
            "The final sketch was modelled in Blender to validate proportions, component relationships and surface detail, then rendered with Cycles. The trimmer is proposed in three colourways that share the same matte body, geometric grip texture and anodised aluminium accent ring.",
          ],
        },
        {
          kind: "pair",
          images: [
            c("c09-3d-model", "3D model development in Blender", "3D model development."),
            c("c10-orthographic", "Orthographic technical drawings", "Technical drawing — orthographic views."),
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: c("c11-renderings", "Final rendering of the CMF Smart Trimmer", "Final rendering."),
        },
        {
          kind: "image",
          size: "wide",
          image: c("c12-colourways", "Three colour variations of the trimmer: off-white, orange and blue", "CMF colour variations."),
        },
      ],
    },
    {
      id: "shaper",
      title: "Designing the Beard Shaper",
      lead: "A physical assistive tool addressing the most common pain point — the fear of making irreversible beard-line mistakes.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "To define the edge geometry, I studied the beard styles most worn by urban men aged 18–35 and identified the most common beard-line patterns. The final form consolidates four edge profiles into one compact, palm-sized tool — about 120 × 60 × 8 mm — with a thumb indent and finger channel for a stable one-hand grip.",
          ],
        },
        {
          kind: "pair",
          images: [
            c("c13-shaper-sketches", "Beard shaper ideation sketches", "Ideation sketches."),
            c("c14-beard-styles", "Beard style reference study", "Beard style reference study."),
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: c("c15-shaper-form", "Beard shaper form development", "Form development and final direction."),
        },
        {
          kind: "text",
          heading: "Material exploration",
          paragraphs: [
            "Material selection was driven directly by user feedback. When shown a face-contact guide tool, users consistently rejected hard plastic touching their face. ABS was not selected; silicone was chosen for face contact, TPU for the body and edges, and anodised aluminium kept as an accent detail only.",
          ],
        },
        {
          kind: "quote",
          text: "If it touches my skin it needs to feel soft and clean.",
          source: "User feedback",
        },
        {
          kind: "image",
          size: "wide",
          image: c("c16-material", "Material selection table comparing ABS, silicone, TPU and anodised aluminium", "Material selection and rationale."),
        },
        {
          kind: "text",
          heading: "Prototype development",
          paragraphs: [
            "A physical mock-up validated the form, edge profiles, grip ergonomics and face-contact comfort. It was tested by holding it against the face and simulating the trimmer's guidance action. The final shaper was modelled in Fusion 360 and rendered in Blender.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: c("c17-prototype", "Physical prototype mock-ups of the beard shaper", "Physical prototype — mock-up models."),
        },
        {
          kind: "image",
          size: "wide",
          image: c("c18-use-case", "Photographs of the shaper prototype being used against the face", "Prototype use case."),
        },
        {
          kind: "image",
          size: "wide",
          image: c("c19-shaper-3d", "Fusion 360 model and Blender render of the beard shaper", "3D model and final rendering."),
        },
      ],
    },
    {
      id: "app",
      title: "The Groom X app",
      lead: "The intelligence layer of the ecosystem — developed from paper prototype to mid-fidelity digital screens.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "The visual language translates CMF by Nothing's physical aesthetic into the interface: a deep black background that reduces visual fatigue in bathroom lighting, CMF orange for every action and progress state, and a calm, beginner-friendly tone with no technical jargon.",
          ],
        },
        {
          kind: "pair",
          images: [
            c("c20-app-process", "App UI development from paper prototype to mid fidelity", "UI development process."),
            c("c21-visual-language", "Visual design language of the app", "Visual design language."),
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: c("c24-journey", "Five-stage guided grooming journey", "A five-stage guided journey — scan, recommend, guide, assist, complete — each answering one user pain point."),
        },
        {
          kind: "image",
          size: "wide",
          image: c("c22-midfi", "Mid-fidelity app screens", "Final mid-fidelity screens — from onboarding and face scan to session completion."),
        },
      ],
    },
    {
      id: "solution",
      title: "Connected ecosystem and final solution",
      lead: "Each product is useful on its own — and significantly more powerful together.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: c("c25-three-products", "Three products, one connected experience", "Three products. One connected experience."),
        },
        {
          kind: "quote",
          text: "The app tells you what to do. The trimmer does it. The shaper keeps it perfect.",
        },
        {
          kind: "text",
          heading: "Conclusion",
          paragraphs: [
            "The ecosystem is a design-led response to a deeply human problem — the anxiety and confusion around everyday self-grooming. By combining digital guidance with thoughtfully designed physical tools, it addresses not only the functional gaps in grooming but the emotional ones too.",
          ],
        },
      ],
    },
  ],
};
