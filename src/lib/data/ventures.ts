import type { Product } from "./products";

// Aeryn Systems is a provisional name. Set NEXT_PUBLIC_AERYN_NAME to change it everywhere
// it appears; the slug stays fixed so URLs don't change when the name is finalized.
export const AERYN_NAME = process.env.NEXT_PUBLIC_AERYN_NAME?.trim() || "Aeryn Systems";

export const ventures: Product[] = [
  {
    slug: "aeryn-systems",
    kind: "engineering",
    name: AERYN_NAME,
    tagline: "Intelligent Aerial Systems.",
    category: "Aerial Robotics Research (Provisional)",
    status: "provisional",
    shortDescription:
      "A provisional research venture exploring intelligent aerial robotics and autonomous aerial systems for civilian applications.",
    problem:
      "Aerial systems that can plan and adapt in the field are still hard to build, test, and certify for practical civilian work, and research on them is spread across disconnected tools.",
    vision:
      "Aeryn Systems is planned as a focused research venture for intelligent aerial systems, built on the engineering tools developed in ForgeMind and held to the same rule: report real results, never fabricated ones.",
    capabilities: [
      "Aerial robotics research direction (provisional)",
      "Civilian-use aerial system design (planned)",
      "Flight-stack integration research, such as PX4 and ArduPilot (planned, per ForgeMind's roadmap)",
    ],
    intendedUsers: [
      "Research partners interested in civilian aerial robotics",
      "Engineers working on autonomy and flight-control integration",
    ],
    technologies: [],
    statusNote:
      "Provisional. The venture name is a working name pending confirmation. No aerial system is currently offered or demonstrated on this site.",
    icon: "aeryn",
    websiteEnvKey: "VENTURE_URL_AERYN",
    updatedAt: "2026-11-03",
  },
  {
    slug: "rayneops-store",
    kind: "commerce",
    name: "RayneOps Store",
    tagline: "Merchandise for Builders.",
    category: "Developer Print-on-Demand Store",
    status: "coming-soon",
    shortDescription:
      "A developer-focused print-on-demand store for engineers, AI enthusiasts, and technology communities. Coming soon.",
    problem:
      "Developer communities want well-designed merchandise that reflects what they build, without buying mass-market items that have nothing to do with the work.",
    vision:
      "RayneOps Store is planned as a print-on-demand storefront for developers, engineers, AI enthusiasts, and technology communities, with no inventory held in advance.",
    capabilities: [
      "Developer-focused print-on-demand catalog (planned)",
      "Community and event merchandise (planned)",
    ],
    intendedUsers: [
      "Developers, engineers, and AI enthusiasts",
      "Technology communities and meetup organizers",
    ],
    technologies: [],
    statusNote:
      "Coming soon. No products, prices, or fulfillment partners are listed yet.",
    icon: "store",
    websiteEnvKey: "VENTURE_URL_STORE",
    updatedAt: "2026-11-03",
  },
];

