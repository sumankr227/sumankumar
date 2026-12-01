import { work, type CaseStudy } from "../types";

const a = (name: string, alt: string, caption?: string) => work("aditya-birla-capital", name, alt, caption);

/**
 * Source: ABCD Internship Figma file (1bsHy8zAzQZ2I836ByDWNi) — PRESENTATION page.
 * Confidentiality: company structure, team details, SWOT, internal timelines, lender-specific
 * field counts and unmeasured "impact" statements are intentionally excluded.
 * Nothing here claims that a design shipped.
 */
export const abcd: CaseStudy = {
  overview: {
    problem:
      "Financial-service apps bring many products and journeys into one interface, which can make options hard to understand and navigate. Across loans, insurance, tracking and the homepage, existing experiences were often product-first, repetitive or light on context.",
    solution:
      "Across a series of product assignments I redesigned key ABCD experiences around information hierarchy, navigation and clearer journeys — understanding the existing product, benchmarking where needed, restructuring flows and designing high-fidelity UI.",
  },
  chapters: [
    {
      id: "internship",
      title: "The internship",
      lead: "A summer product-design internship at Aditya Birla Capital Digital (ABCD), the digital financial platform of Aditya Birla Capital.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "As a UI/UX & Product Design Intern, I worked primarily on digital financial experiences across loans, insurance, tracking and other product journeys. My work involved understanding existing experiences, identifying usability gaps, redesigning user flows and creating high-fidelity screens.",
            "Alongside the larger journeys, I worked on smaller product requirements such as navigation, banners, icons and other visual improvements — across UX design, UI design, product design and graphic design.",
          ],
        },
        {
          kind: "facts",
          items: [
            { value: "9", label: "Weeks, June – July 2026" },
            { value: "4", label: "Product areas — loans, insurance, financial tracking and the homepage" },
            { value: "4", label: "Areas of practice — UX, UI, product and graphic design" },
          ],
        },
        {
          kind: "list",
          heading: "How I worked on each assignment",
          items: [
            "Understand the existing experience and its requirements",
            "Identify usability and information-hierarchy gaps",
            "Benchmark comparable products where needed",
            "Restructure the user journey and wireframe",
            "Design and refine high-fidelity UI with feedback",
          ],
        },
      ],
    },
    {
      id: "personal-loan",
      title: "Personal Loan Journey Revamp",
      lead: "Redesigning the personal-loan application to reduce friction and adapt to each lender's requirements.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "The existing journey asked every applicant the same questions regardless of lender, collected unnecessary information and offered limited feedback during processing — a long form-filling experience.",
            "I benchmarked PhonePe, Moneyview, Navi and Paytm across onboarding, information collection and the overall loan journey. The opportunity was clear: make the journey simpler, less repetitive and more adaptive, asking users only for what each stage requires.",
          ],
        },
        {
          kind: "cards",
          columns: 3,
          items: [
            { title: "Lender-adaptive forms", body: "Users see only the fields their lender requires." },
            { title: "Smart auto-fill", body: "Common details are collected once and reused across lenders." },
            { title: "Chunked information", body: "Personal, employment and address details are grouped into clear, progressive sections." },
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: a("a04-pl-chunked", "Annotated personal loan form showing progress visibility, chunked sections and contextual tips", "Progress visibility, chunked sections, contextual guidance and a clearer address structure."),
        },
        {
          kind: "image",
          size: "wide",
          image: a("a05-pl-final", "Before and after comparison of the personal loan form", "Before: one repetitive, information-heavy form. After: an adaptive form with smart auto-fill and clear processing feedback."),
        },
      ],
    },
    {
      id: "homepage",
      title: "Homepage as a financial operating system",
      lead: "Users think about goals, not financial products — \"I want to buy a car\", not \"I need a car loan\".",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "The existing homepage worked mainly as a transaction and product-listing page: the same for everyone, with many products competing for attention and no clear link between a user's goal and the actions that would help.",
            "I rethought it as a goal-centric experience. Users choose goals such as Grow Wealth, Buy a Home or Improve Credit, answer a few swipeable yes/no cards, and the homepage adapts its content, recommendations and actions. A Day 0 version helps new users get started without overwhelming them; a Day 30 version becomes richer as accounts are connected — financial health, net worth, insights and a monthly financial story.",
            "SimpliFi AI was repositioned from a basic chatbot into a financial copilot with goal-specific prompts, insights and proactive nudges.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: a("a08-home-health", "Annotated homepage concept with financial health overview, quick actions, SimpliFi AI and monthly financial story", "One homepage, different experiences — financial health overview, quick actions, insight of the day and goal-based actions."),
        },
      ],
    },
    {
      id: "insurance",
      title: "Insurance homepage redesign",
      lead: "From a product listing to category-led discovery that brings comparison, personalised actions and support together.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "The existing insurance homepage listed products with limited support for comparing plans or choosing the right one. I benchmarked Digit, Acko, PhonePe, Paisa Bazaar and Tata AIG to understand how they handle discovery, pricing, trust signals and support.",
            "The redesign is organised around categories — Car, Bike, Health, Life, Travel — so users move from choosing a category to discovering relevant plans, comparing options and taking a personalised action. Trust signals, renewal reminders, a short Help Me Choose flow and quick services sit within the same page.",
          ],
        },
        {
          kind: "pair",
          images: [
            a("a10-ins-title", "Insurance homepage redesign overview with existing experience screen", "Objective and existing experience."),
            a("a12-ins-category", "Annotated insurance homepage with category-based discovery and plan comparison", "Category-based discovery, top motor plans, reminders and quick services."),
          ],
        },
      ],
    },
    {
      id: "credit",
      title: "Credit score and personalised offers",
      lead: "How can we make credit-score checking more useful by connecting the user's score with relevant financial offers?",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "Credit Track sat inside My Track and focused only on showing the score; offers were not connected to it. I designed a simple progression — Homepage → fetch credit bureau → score and offers found → personalised offers.",
            "Credit fetching happens in a bottom sheet over the homepage, keeping users anchored to their context; the score then surfaces on the homepage and leads naturally into relevant offers.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: a("a13-d2c-title", "D2C Pool assignment overview with the existing credit track screen", "Credit Score & Personalised Offer flow — overview and existing experience."),
        },
      ],
    },
    {
      id: "tracking",
      title: "Tracking journeys",
      lead: "Two assignments about helping users understand where they stand — with their vehicle application and with their portfolio.",
      blocks: [
        {
          kind: "text",
          heading: "Vehicle Track — from status visibility to journey visibility",
          paragraphs: [
            "A status like \"Under Review\" tells users what is happening but not what it means for them. The revamp structures the experience as a clear progression — submitted, processed, sent for assessment, under review, decision — so users can answer: Where am I? What has happened? What happens next? Do I need to act?",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: a("a15-vehicle-title", "Vehicle Track journey revamp overview with the existing screen", "Vehicle Track Journey Revamp — overview and existing experience."),
        },
        {
          kind: "text",
          heading: "Portfolio Track — a guided setup",
          paragraphs: [
            "Portfolio Track helps users bring assets and liabilities together, but it opened as a promotional entry point. The redesign adds a two-step onboarding card — start with SMS, then link an Account Aggregator — turning a passive list into a guided Guide → Connect → Consolidate → Track experience.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: a("a18-portfolio-opportunity", "Portfolio Track design opportunity and new experience with onboarding card", "Your dashboard in two steps."),
        },
      ],
    },
    {
      id: "navigation",
      title: "Context-aware bottom navigation",
      lead: "The centre action was always Scan & Pay, even when users were deep inside another section.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "I kept the familiar five-position structure but made the centre action contextual: on Home it stays Scan & Pay for quick payments; in Insure, Loans, Invest or My Track it becomes a Home shortcut. The navigation stays predictable while the centre interaction becomes more relevant to where the user is.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: a("a20-nav-before", "Bottom navigation before and after the redesign", "Before and after — a contextual centre action."),
        },
      ],
    },
    {
      id: "learnings",
      title: "What I learned",
      lead: "This internship moved me from designing as a student to understanding how design works inside a real product team.",
      blocks: [
        {
          kind: "list",
          items: [
            "The end-to-end product design process — from requirements and existing experiences to refined UI.",
            "Spotting usability and information-hierarchy problems in financial journeys and simplifying them.",
            "Balancing user needs, business requirements, technical constraints and visual consistency.",
            "Systems thinking — designing for different requirements within one journey.",
            "Fintech UX — balancing simplicity, trust and accuracy of information.",
          ],
        },
        {
          kind: "text",
          heading: "Other assignments",
          paragraphs: [
            "I also worked on a Home Loan lenders screen that adapts to one, two or three lenders, a Home Loan journey with an EMI calculator, and a Spend Track revamp focused on turning spending data into spending awareness.",
          ],
        },
      ],
    },
  ],
};
