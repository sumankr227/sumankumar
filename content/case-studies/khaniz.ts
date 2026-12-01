import { work, type CaseStudy } from "../types";

const k = (name: string, alt: string, caption?: string) => work("khaniz", name, alt, caption);

/**
 * Source: Khaniz Figma file (z2C6GPUddoO1WW33ajUCiu) — main documentation deck, chapters 1–10,
 * and the 1728px presentation series. All copy is condensed from documented text.
 */
export const khaniz: CaseStudy = {
  overview: {
    problem:
      "India's mining logistics still runs on phone calls, handwritten registers and personal networks. Mine owners lack real-time visibility, truck drivers wait for hours without queue updates, crusher owners struggle with limited supplier networks and buyers depend on fragmented sourcing channels.",
    solution:
      "Khaniz is a digital logistics platform that connects mine owners, managers, truck drivers, crusher owners and construction buyers in one ecosystem — through role-based dashboards, digital queue management, supplier discovery, load matching and digital record-keeping.",
  },
  chapters: [
    {
      id: "context",
      title: "The system nobody sees",
      lead: "Mining powers roads, buildings and bridges across India. Every day thousands of trucks move stone, sand and minerals from mines to cities — but behind this large industry lies an invisible system.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "During conversations with people working in the mining belt of Koderma, Jharkhand, I discovered that despite moving hundreds of truckloads daily, the entire logistics ecosystem still operates through manual coordination.",
            "Truck drivers wait for hours without knowing their turn. Mine managers track trucks in paper registers. Crusher owners struggle to find enough raw material. Buyers rely on personal contacts to source stone chips. There was no single system connecting everyone involved — this project explores how design can bring structure and visibility to it.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-ecosystem", "Illustrated journey of stone from mine to crusher to transport to construction buyer", "The typical journey of stone: Mine → Crusher → Transport → Construction buyer."),
        },
      ],
    },
    {
      id: "ecosystem",
      title: "Understanding the mining ecosystem",
      lead: "Before designing any solution, I needed to understand how the supply chain actually works — and who depends on whom.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "Mine owners extract large stone boulders. Crusher units break them into chips used for construction. Trucks move material from mines to crushers and on to cities, where contractors buy it for infrastructure projects. Each actor depends on the others, yet they operate independently, without a shared system for coordination.",
          ],
        },
        {
          kind: "cards",
          columns: 3,
          items: [
            { title: "Mine owners", body: "Need real-time visibility into loading activity, truck queues and daily revenue." },
            { title: "Mine & crusher managers (Munshi)", body: "Manage truck queues, coordinate loading and record payments." },
            { title: "Truck drivers & owners", body: "Want less waiting and new loads; owners want better truck utilisation and earnings." },
            { title: "Crusher owners", body: "Need a consistent supply of raw boulders to keep production running." },
            { title: "Buyers", body: "Construction contractors who need reliable suppliers of stone chips." },
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-stakeholders", "Board describing the five stakeholder groups with field photographs", "Stakeholders in the system."),
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-stakeholder-map", "Colour-coded stakeholder map of truck drivers, mine managers, crusher owners and buyers", "Stakeholder mapping — each colour represents one group in the ecosystem."),
        },
      ],
    },
    {
      id: "research",
      title: "Research and observation",
      lead: "I conducted primary research with people across the mining and logistics ecosystem to understand their daily operations, challenges and expectations.",
      blocks: [
        {
          kind: "facts",
          items: [
            { value: "11", label: "Truck drivers who regularly transport stone chips between mines, crushers and sites" },
            { value: "8", label: "Mine managers and operators responsible for queues, loading and daily operations" },
            { value: "6", label: "Industry participants — crusher operators, material suppliers and contractors" },
          ],
          note: "Participants in primary research, as documented in the project.",
        },
        {
          kind: "text",
          heading: "Affinity mapping",
          paragraphs: [
            "Insights from interviews and field conversations were written as short observations and clustered by recurring patterns. Each note represents a real operational experience shared by participants.",
            "Drivers arrive at mines hours early to secure a place in the queue and repeatedly call managers to check their status. Managers juggle queues, loading and payments in handwritten registers. Crushers rely on a small network of known mines. Buyers depend on personal contacts and can rarely compare suppliers.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-affinity", "Affinity map with colour-coded clusters for drivers, managers, crusher operators and buyers", "Affinity mapping organised a large volume of ecosystem data into clusters."),
        },
        {
          kind: "text",
          heading: "Emerging patterns",
          paragraphs: [
            "Each stakeholder described different challenges, but together they revealed four system-wide themes: queue uncertainty, manual mine operations, a fragmented supplier network and transport inefficiency. The ecosystem operates without a shared infrastructure for coordination.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-heatmap", "Heatmap rating the impact of four issues on drivers, managers, crushers and buyers", "Stakeholder vs problem heatmap."),
        },
      ],
    },
    {
      id: "aeiou",
      title: "AEIOU analysis",
      lead: "To understand how the ecosystem behaves across actors and environments, I mapped its Activities, Environments, Interactions, Objects and Users — and traced each to pain points, root causes and How Might We questions.",
      blocks: [
        {
          kind: "image",
          size: "full",
          image: k("k-aeiou", "AEIOU map linking activities, environments, interactions, objects and users to pain points, root causes and HMW questions", "AEIOU mapping — from what happens on the ground to problem areas and design scope."),
        },
        {
          kind: "cards",
          columns: 3,
          items: [
            { title: "Activities", body: "Registering at mine gates, waiting in queues, loading stone, transporting to crushers, delivering to sites." },
            { title: "Environments & objects", body: "Quarries, truck waiting areas, crusher yards, highways — with handwritten registers and mobile phones as the main tools." },
            { title: "Interactions", body: "Drivers calling managers for queue updates; crushers calling mines for supply; buyers negotiating through informal networks." },
          ],
        },
      ],
    },
    {
      id: "secondary-research",
      title: "Secondary research and the digital landscape",
      lead: "I studied platforms in adjacent domains — trucking marketplaces, construction procurement and B2B commerce — to see what digital infrastructure already exists.",
      blocks: [
        {
          kind: "pair",
          images: [
            k("k-positioning", "Market positioning map of BlackBuck, TruckSuvidha, Infra.Market and Udaan", "Market positioning map."),
            k("k-feature-coverage", "Feature coverage heatmap comparing four platforms across five capabilities", "Feature coverage heatmap."),
          ],
        },
        {
          kind: "cards",
          columns: 3,
          items: [
            { title: "Fragmented digital infrastructure", body: "Existing platforms focus on isolated functions such as freight or supplier marketplaces, not integrated supply chains." },
            { title: "No operational visibility", body: "None of them offers real-time visibility into processes like truck loading or mine queues." },
            { title: "Missing integration", body: "Transport networks, suppliers and buyers operate through disconnected systems." },
          ],
        },
      ],
    },
    {
      id: "insights",
      title: "Key problems and insights",
      lead: "To make sense of everything I had gathered, I prioritised the problems, mapped their impact and traced them back to their root causes.",
      blocks: [
        {
          kind: "text",
          heading: "Narrowing down with MoSCoW",
          paragraphs: [
            "The challenges were sorted into Must have, Should have, Could have and Won't have. Queue visibility, waiting times at mine gates, manual loading coordination and the lack of operational visibility for mine owners became the must-solve problems.",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-moscow", "MoSCoW prioritisation board of mining logistics problems", "MoSCoW prioritisation."),
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-criticality", "Impact versus criticality matrix placing each problem in one of four quadrants", "Impact vs criticality — which problems needed immediate design intervention."),
        },
        {
          kind: "text",
          heading: "Getting to the root cause",
          paragraphs: [
            "Root cause analysis showed that most operational issues were symptoms of deeper structural gaps. Three system-level causes emerged — and they shaped nearly every stage of the supply chain.",
          ],
        },
        {
          kind: "cards",
          columns: 3,
          items: [
            { title: "Absence of operational visibility", body: "Drivers, managers and owners rely on phone calls and manual updates to understand queue status and loading." },
            { title: "Fragmented supply discovery", body: "Crushers and buyers depend on personal networks; finding new sources of material remains difficult." },
            { title: "Inefficient transport coordination", body: "Trucks wait long hours at mines and often return empty, with no coordinated load discovery." },
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-root-causes", "Board synthesising three core system causes", "Synthesising the core system causes."),
        },
      ],
    },
    {
      id: "opportunity",
      title: "Opportunity identification",
      lead: "Each problem brief was reframed as a How Might We question, then clustered into three opportunity areas.",
      blocks: [
        {
          kind: "list",
          heading: "How might we…",
          items: [
            "…help truck drivers understand their queue position and waiting time before arriving at a mine?",
            "…support mine managers with tools that simplify queue management and loading coordination?",
            "…enable crusher operators to discover new raw material suppliers more easily?",
            "…help truck drivers find nearby loads after deliveries to reduce empty return trips?",
            "…allow buyers to discover suppliers and compare material availability across crushers?",
            "…create a shared digital platform connecting mines, crushers, trucks and buyers?",
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-opportunities", "Opportunity clustering table with three areas: operational visibility, supply discovery and transport coordination", "Design opportunities — operational visibility, supply discovery and transport coordination."),
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-framework", "Proposed Khaniz platform framework with four modules", "The proposed platform: mine operations dashboard, digital queue system, supply marketplace and transport coordination."),
        },
      ],
    },
    {
      id: "structure",
      title: "Information architecture and service structure",
      lead: "Khaniz brings queue management, supplier discovery and transport coordination into one service — with a role-based structure so each stakeholder sees what matters to them.",
      blocks: [
        {
          kind: "text",
          paragraphs: [
            "After signup, the primary user — a mine owner, truck owner or crusher owner — receives a unique ID. That ID can be shared with associated roles such as managers or drivers, giving them access to perform operational tasks. This enables role-based access and coordination within a single account ecosystem.",
            "The name Khaniz (خانيز) comes from Persian and Urdu, meaning \"mine\" or \"that which is extracted from the earth\".",
          ],
        },
        {
          kind: "image",
          size: "full",
          image: k("k-ia", "Information architecture diagram of the Khaniz app", "Information architecture."),
        },
        {
          kind: "image",
          size: "full",
          image: k("k-userflow", "User flow covering the mine side, crusher owner and truck owner or driver", "User flows for the mine side, crusher owners and truck owners/drivers."),
        },
      ],
    },
    {
      id: "exploration",
      title: "Design exploration",
      lead: "The users of Khaniz are not office workers at desks. They check queue status from inside a truck, review load counts in a dusty site office and glance at supply between machine cycles. That context shaped every design choice.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: k("k-moodboard", "Visual direction mood board with interface inspiration, colour direction and typography", "Visual direction and mood board."),
        },
        {
          kind: "pair",
          images: [
            k("k-lofi", "Low-fidelity wireframes of the Khaniz app", "Low fidelity."),
            k("k-midfi", "Mid-fidelity wireframes of the Khaniz app", "Mid fidelity."),
          ],
        },
        {
          kind: "cards",
          columns: 3,
          items: [
            { title: "Navy blue (#174780)", body: "In a sector built on personal trust, navy signals dependability without feeling cold or corporate to first-time digital users." },
            { title: "Large metric numbers", body: "Truck counts, queue positions and earnings are set in 32px bold for instant scanning while multitasking or parked." },
            { title: "Red and green for status", body: "A driver shouldn't need to read a label to know if a slot is confirmed — colour answers instantly, even with limited English literacy." },
          ],
        },
        {
          kind: "pair",
          images: [
            k("k-colour", "Khaniz colour palette", "Colour."),
            k("k-typography", "Mukta typeface specimen for Latin and Devanagari", "Typography — Mukta supports both Latin and Devanagari scripts."),
          ],
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-logo", "Khaniz logo built from a steering wheel and a mining pickaxe", "The logo combines a steering wheel and a pickaxe — transport and mining in one mark."),
        },
      ],
    },
    {
      id: "solution",
      title: "Role-based experiences and final UI",
      lead: "Every stakeholder gets a home screen built around their own work — in Hindi, with large numbers and card-based layouts for quick scanning.",
      blocks: [
        {
          kind: "image",
          size: "wide",
          image: k("k-role-select", "Role selection screen in Hindi", "Role selection — users choose how they participate: mine owner, crusher owner, truck owner/driver, manager or stone-chip buyer."),
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-onboarding", "Four onboarding screens", "Get a Khaniz account in four simple steps."),
        },
        {
          kind: "image",
          size: "full",
          image: k("k-home-screens", "Home screens for mine owner, mine manager, crusher owner and truck driver", "Home screens for every stakeholder — mine owners see operations at a glance; managers control live loading and queues."),
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-crusher-driver", "Crusher owner and truck driver home screens with annotations", "Crusher owners manage stock and incoming supply; drivers discover nearby loads, check queues and track trips and earnings."),
        },
        {
          kind: "image",
          size: "wide",
          image: k("k-other-screens", "Search, Khata and filter screens", "Search, Khata (digital records) and load filters."),
        },
      ],
    },
    {
      id: "validation",
      title: "Prototype and validation",
      lead: "I ran usability testing with people representing different roles in the ecosystem, asking them to complete core operational tasks.",
      blocks: [
        {
          kind: "facts",
          items: [
            { value: "2", label: "Truck drivers" },
            { value: "1", label: "Mine manager / operator" },
            { value: "2", label: "Other users" },
          ],
          note: "Usability-test participants, as documented in the project.",
        },
        {
          kind: "list",
          heading: "Tasks",
          items: ["Join a mine queue", "Find a nearby load", "Check earnings in Khata", "Navigate between key sections"],
        },
        {
          kind: "cards",
          columns: 2,
          items: [
            { title: "What worked", body: "Users understood the dashboard and moved between sections without confusion. Queue, earnings and loading status were noticed first, and icons helped in low-text situations. Hindi labels made the interface more relatable." },
            { title: "What needed work", body: "Some users found the Khata (financial) section hard to understand at first. I simplified its labels, made key actions more visible, increased spacing and strengthened the hierarchy of operational data." },
          ],
        },
        {
          kind: "pair",
          images: [
            k("k-testing", "Usability testing board with participants, tasks and key insights", "Usability testing and validation."),
            k("k-observations", "Observations and improvements made after testing", "Observations and improvements."),
          ],
        },
      ],
    },
    {
      id: "outcome",
      title: "Outcome and learnings",
      lead: "Khaniz introduces a digital coordination layer to a traditionally manual ecosystem.",
      blocks: [
        {
          kind: "callout",
          label: "Projected outcomes",
          text: "These are the outcomes the design aims for, not measured results: less waiting at mine gates through digital queues, better truck utilisation through nearby-load discovery, structured coordination in place of registers and calls, wider supplier networks for crushers and buyers, and real-time operational visibility for mine owners.",
        },
        {
          kind: "list",
          heading: "Future scope",
          items: [
            "GPS-based truck tracking",
            "AI-based queue prediction",
            "Demand and supply forecasting",
            "Automated dispatch and load allocation",
            "Integration with government and regulatory systems",
          ],
        },
        {
          kind: "text",
          heading: "Reflection",
          paragraphs: [
            "Designing Khaniz taught me how complex systems operate across many stakeholders — and how much of good design here is simplifying workflows and making research-led decisions accessible to people encountering a digital tool for the first time.",
          ],
        },
        {
          kind: "quote",
          text: "This project shows how design can bring structure, visibility and efficiency to real-world systems like mining logistics.",
        },
      ],
    },
  ],
};
