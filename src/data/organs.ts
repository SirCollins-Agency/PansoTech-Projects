export type Organ = {
  slug: string;
  code: string;
  name: string;
  kind: "Platform" | "Agency";
  parent?: string;
  tagline: string;
  summary: string;
  responsibilities: string[];
  units?: { name: string; description: string }[];
  accent: "royal" | "gold" | "sage" | "clay";
};

export const organs: Organ[] = [
  {
    slug: "representation",
    code: "PRP",
    name: "Panso Representation Platform",
    kind: "Platform",
    tagline: "The Panso existence, represented with dignity.",
    summary:
      "PRP is the home of the eight Panso entities. It carries the public face of the Tribe — its memory, its people, and its voice — and presents the Panso Mirror as a magazine of the people.",
    responsibilities: [
      "Represent the Panso existence and all eight Panso entities",
      "Publish The Panso Mirror in digital and physical editions",
      "Maintain the public record of entities, people, and milestones",
      "Coordinate recognition and ceremony with PCDA leadership",
    ],
    units: [
      { name: "The Panso Generations", description: "Continuity across children, youth, parents, and elders." },
      { name: "The Panso Circle", description: "Belonging and mutual recognition at home and abroad." },
      { name: "The Panso Mirror", description: "The magazine of the Panso people." },
      { name: "The Panso Elders", description: "Counsel, memory, and customary wisdom." },
      { name: "The Panso Moderators", description: "Fair process and healthy community spaces." },
      { name: "The Panso Households", description: "The everyday hearth of Panso life." },
      { name: "The Panso Families", description: "Kindred and lineage across generations." },
      { name: "PCDA", description: "The mandate-holder and community development association." },
    ],
    accent: "royal",
  },
  {
    slug: "resources",
    code: "PRMP",
    name: "Panso Resource Management Platform",
    kind: "Platform",
    tagline: "Stewardship, not ownership.",
    summary:
      "PRMP stewards the shared resources of the Panso people — finance, assets, lands, records, and common property — under zero-access privacy principles and transparent process.",
    responsibilities: [
      "Steward finance, assets, lands, records, and shared resources",
      "Maintain auditable records of community property",
      "Charter agencies as need arises",
      "Report to PCDA leadership on plans and budgets",
    ],
    accent: "sage",
  },
  {
    slug: "orientation",
    code: "POA",
    name: "Panso Orientation Agency",
    kind: "Agency",
    tagline: "Every new and returning Panso person, received well.",
    summary:
      "POA welcomes, recognises, inducts, and orients. It holds the rites of belonging — cultural orientation or reorientation, and civic orientation — for new and returning Panso people.",
    responsibilities: [
      "Welcome and recognise new and returning Panso people",
      "Design and deliver induction and rites of belonging",
      "Lead cultural orientation and reorientation",
      "Lead civic orientation for community participation",
    ],
    accent: "gold",
  },
  {
    slug: "health",
    code: "PHA",
    name: "Panso Health Care Agency",
    kind: "Agency",
    tagline: "Care that reaches the household.",
    summary:
      "PHA coordinates community health programmes, referrals, wellness, and health partnerships — serving households at home and in the diaspora.",
    responsibilities: [
      "Coordinate community health programmes",
      "Operate referral pathways and partnerships",
      "Promote wellness and preventive care",
      "Protect the confidentiality of health information",
    ],
    accent: "sage",
  },
  {
    slug: "education",
    code: "PESA",
    name: "Panso Education & Scholarship Agency",
    kind: "Agency",
    tagline: "Learning as inheritance.",
    summary:
      "PESA advances learning, schooling support, scholarships, and skills development so that every Panso generation can build with knowledge.",
    responsibilities: [
      "Support schooling and learning outcomes",
      "Administer scholarships transparently",
      "Coordinate skills development and mentorship",
      "Partner with schools, trainers, and institutions",
    ],
    accent: "clay",
  },
  {
    slug: "culture",
    code: "PCCA",
    name: "Panso Culture & Communications Agency",
    kind: "Agency",
    tagline: "Heritage carried forward, not frozen.",
    summary:
      "PCCA stewards heritage, language, storytelling, events, and public engagement — keeping the Panso voice alive, accurate, and generous.",
    responsibilities: [
      "Steward heritage, language, and story",
      "Publish and edit The Panso Mirror",
      "Organise cultural events and public engagement",
      "Maintain a consistent, truthful public voice",
    ],
    accent: "gold",
  },
  {
    slug: "science-technology",
    code: "PSTP",
    name: "Panso Science & Technology Platform",
    kind: "Platform",
    tagline: "Systems built to Standard.",
    summary:
      "PSTP coordinates Panso Labs and the Panso Science and Tech Agency (PSTA) — experimental makerspace units and the technology foundations, systems, security, and standards delivery of the Committee.",
    responsibilities: [
      "Coordinate Panso Labs and PSTA",
      "Set technology foundations, systems, and security standards",
      "Deliver and maintain the Committee's digital platforms",
      "Serve as reference implementation of SCLA",
    ],
    units: [
      { name: "Panso Labs", description: "Experimental and makerspace units for prototypes, research, and learning." },
      { name: "PSTA", description: "Technology foundations, systems, security, and standards delivery." },
    ],
    accent: "royal",
  },
];

export const pillars = [
  {
    n: "01",
    title: "Represent",
    body: "Hold the Panso existence — people, memory, and voice — in one dignified public home.",
  },
  {
    n: "02",
    title: "Steward",
    body: "Manage shared resources with auditable records, zero-access privacy, and transparent process.",
  },
  {
    n: "03",
    title: "Serve",
    body: "Deliver orientation, health, education, culture, and technology through chartered agencies.",
  },
  {
    n: "04",
    title: "Standardise",
    body: "Publish and practise SCLA — an open standard any community may adopt with attribution.",
  },
];
