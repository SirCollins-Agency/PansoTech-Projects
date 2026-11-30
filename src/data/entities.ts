export type Entity = {
  slug: string;
  name: string;
  short: string;
  description: string;
  role: string;
  motif: string;
};

export const entities: Entity[] = [
  {
    slug: "generations",
    name: "The Panso Generations",
    short: "Generations",
    role: "Continuity",
    description:
      "The living chain of Panso life — children, youth, parents, and elders — held together across time, distance, and diaspora.",
    motif: "IV",
  },
  {
    slug: "circle",
    name: "The Panso Circle",
    short: "Circle",
    role: "Belonging",
    description:
      "The gathering of Panso people in mutual recognition: a circle that widens to receive, never closes to exclude.",
    motif: "◎",
  },
  {
    slug: "mirror",
    name: "The Panso Mirror",
    short: "Mirror",
    role: "Memory & voice",
    description:
      "The Panso existence held up to itself — a digital and physical Magazine of the people, their work, and their wisdom.",
    motif: "◇",
  },
  {
    slug: "elders",
    name: "The Panso Elders",
    short: "Elders",
    role: "Wisdom",
    description:
      "The council of counsel: keepers of memory and custom, consulted whenever the community must choose with care.",
    motif: "▲",
  },
  {
    slug: "moderators",
    name: "The Panso Moderators",
    short: "Moderators",
    role: "Peace",
    description:
      "Stewards of healthy conversation and fair process, moderating the spaces where the community meets.",
    motif: "⊞",
  },
  {
    slug: "households",
    name: "The Panso Households",
    short: "Households",
    role: "Foundation",
    description:
      "The hearth of the Tribe — the everyday unit of care, hospitality, and intergenerational life.",
    motif: "⌂",
  },
  {
    slug: "families",
    name: "The Panso Families",
    short: "Families",
    role: "Kinship",
    description:
      "The wider kindred: the lineages that bind households into a people and carry the Panso name forward.",
    motif: "❖",
  },
  {
    slug: "pcda",
    name: "Panso Community Development Association",
    short: "PCDA",
    role: "Development",
    description:
      "The community development association — the mandate-holder that establishes the Committee and oversees its plans, budgets, and standards.",
    motif: "✦",
  },
];
