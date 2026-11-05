import type { ProductStatus } from "./status";

export type VentureKind = "software" | "engineering" | "commerce" | "community";

export interface Product {
  slug: string;
  kind: VentureKind;
  name: string;
  tagline: string;
  category: string;
  status: ProductStatus;
  shortDescription: string;
  problem: string;
  vision: string;
  capabilities: string[];
  intendedUsers: string[];
  technologies: string[];
  // What is implemented versus planned. Shown on the page so readers can tell them apart.
  statusNote: string;
  icon: "openorbit" | "forgemind" | "aeryn";
  // Name of the environment variable that holds the verified public URL. Unset means "Visit Website" stays disabled.
  websiteEnvKey: string;
  updatedAt: string;
}

// Active independent software product. Retired initiatives are listed in src/lib/data/retired.ts.
export const products: Product[] = [
  {
    slug: "openorbit",
    kind: "software",
    name: "OpenOrbit",
    tagline: "Discover Opportunities Beyond Borders.",
    category: "Opportunity Intelligence",
    status: "in-development",
    shortDescription:
      "An opportunity-intelligence platform to help people discover, evaluate, and track scholarships, grants, fellowships, competitions, internships, and events that fit them.",
    problem:
      "Relevant opportunities are scattered across many websites, change deadlines without notice, and are hard to judge for real eligibility before time is spent on an application.",
    vision:
      "OpenOrbit is intended to structure opportunities from across the web and match them to a person's profile and goals, so time spent searching turns into time spent applying.",
    capabilities: [
      "Source discovery and structuring of scholarships, grants, fellowships, competitions, internships, and events (code present in the OpenOrbit repository; not yet generally available)",
      "Profile-based matching engine (code present; end-to-end behaviour not yet verified for release)",
      "Eligibility analysis against each opportunity's stated criteria (code present; not yet verified for release)",
      "Deadline tracking in the dashboard (code present; not yet verified for release)",
      "Application preparation assistance (advisor module present; not yet verified for release)",
    ],
    intendedUsers: [
      "Students and early-career professionals looking for funding, placements, or recognition",
      "Founders and researchers tracking grants and competitions",
    ],
    technologies: ["Next.js", "FastAPI", "Supabase", "Scrapy", "Playwright", "Google Gemini"],
    statusNote:
      "In development. Discovery and the backend pipeline exist in the OpenOrbit repository; matching, tracking, and the public release are still being built. OpenOrbit is not generally available.",
    icon: "openorbit",
    websiteEnvKey: "VENTURE_URL_OPENORBIT",
    updatedAt: "2026-11-05",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
