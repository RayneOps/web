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
  // Scope of what is actually defined today. Shown on the page so readers can tell
  // verified facts from aspirations.
  statusNote: string;
  icon: "venturepilot" | "openorbit" | "forgemind" | "orvia" | "operyn" | "raynechat" | "aeryn" | "store";
  // Name of the environment variable that holds the verified public URL. Unset means "Coming Soon".
  websiteEnvKey: string;
  updatedAt: string;
}

export const products: Product[] = [
  {
    slug: "venturepilot",
    kind: "software",
    name: "VenturePilot",
    tagline: "Your AI Co-Founder.",
    category: "AI Co-Founder & Startup Intelligence",
    status: "private-alpha",
    shortDescription:
      "An intelligent founder workspace that helps entrepreneurs plan, research, build, and operate startups alongside a team of specialized AI agents.",
    problem:
      "Early-stage founders are expected to act as strategist, researcher, product manager, and operator at once, usually without a team to share the load or catch what gets missed.",
    vision:
      "VenturePilot gives founders a coordinated AI team that collaborates the way a real workforce does: with persistent memory, durable task execution, and a clear approval step before any consequential action is taken.",
    capabilities: [
      "A team of specialized AI agents covering strategy, research, product, engineering, and operations",
      "Startup strategy and planning support",
      "Market and competitive research",
      "Product planning and roadmap assistance",
      "Day-to-day business operations support",
      "Agent collaboration with task tracking and founder approvals",
      "A shared knowledge base for company documents and decisions",
    ],
    intendedUsers: [
      "First-time and repeat founders",
      "Small founding teams without a full operating staff",
      "Builders who want AI support across strategy and execution, not just chat",
    ],
    technologies: ["Next.js", "FastAPI", "PostgreSQL (Supabase)", "LangGraph", "LiveKit"],
    statusNote:
      "Private alpha. Capabilities listed are those the product is being built toward; not all are generally available.",
    icon: "venturepilot",
    websiteEnvKey: "VENTURE_URL_VENTUREPILOT",
    updatedAt: "2026-11-03",
  },
  {
    slug: "openorbit",
    kind: "software",
    name: "OpenOrbit",
    tagline: "Discover Opportunities Beyond Borders.",
    category: "Opportunity Discovery & Intelligence",
    status: "in-development",
    shortDescription:
      "An intelligent discovery platform that surfaces scholarships, grants, fellowships, competitions, hackathons, and startup funding opportunities matched to each person's profile.",
    problem:
      "Relevant opportunities are scattered across thousands of websites, change deadlines without notice, and are difficult to evaluate for real eligibility before investing time in an application.",
    vision:
      "OpenOrbit continuously discovers and structures opportunities from across the web, then matches them to a person's profile and goals so the time spent searching turns into time spent applying.",
    capabilities: [
      "Automated opportunity discovery across scholarships, grants, fellowships, and competitions",
      "Personalized matching based on profile and goals",
      "Eligibility analysis against each opportunity's stated criteria",
      "Deadline tracking and reminders",
      "Opportunity research summaries",
      "Application preparation assistance",
    ],
    intendedUsers: [
      "Students and early-career professionals seeking funding or recognition",
      "Founders researching grants and startup competitions",
      "Anyone navigating opportunities across unfamiliar regions or institutions",
    ],
    technologies: ["Next.js", "FastAPI", "Supabase", "Scrapy", "Playwright", "Google Gemini"],
    statusNote:
      "In development. Discovery and matching are being built; the platform is not yet generally available.",
    icon: "openorbit",
    websiteEnvKey: "VENTURE_URL_OPENORBIT",
    updatedAt: "2026-11-03",
  },
  {
    slug: "forgemind",
    kind: "engineering",
    name: "ForgeMind",
    tagline: "Engineering, Accelerated by Intelligence.",
    category: "AI Engineering Workspace",
    status: "private-alpha",
    shortDescription:
      "An AI-powered engineering environment for technical reasoning, research, design workflows, and documentation across engineering disciplines.",
    problem:
      "Engineers lose time context-switching between research, calculation tools, documentation, and project tracking instead of staying inside the actual engineering problem.",
    vision:
      "ForgeMind keeps engineering reasoning, tool execution, and documentation in one workspace, running real engineering tools rather than producing fabricated results.",
    capabilities: [
      "Control systems analysis (working in private alpha)",
      "Firmware compilation and diagnostics (working in private alpha)",
      "Engineering research and technical reasoning support",
      "Design and documentation assistance",
      "Project workspaces for engineering work in progress",
      "Early mechanical CAD workflow support (experimental)",
      "Electronics calculations (partial; circuit simulation planned)",
    ],
    intendedUsers: [
      "Engineers and technical founders working across disciplines",
      "Teams who want a single workspace for engineering reasoning and documentation",
      "Students and early-career engineers learning applied workflows",
    ],
    technologies: ["Next.js 16", "FastAPI", "SQLAlchemy", "SciPy", "build123d", "GCC"],
    statusNote:
      "Private alpha. Control systems and firmware are working; mechanical CAD is experimental; robotics, simulation, and manufacturing are planned.",
    icon: "forgemind",
    websiteEnvKey: "VENTURE_URL_FORGEMIND",
    updatedAt: "2026-11-03",
  },
  {
    slug: "orvia",
    kind: "software",
    name: "Orvia",
    tagline: "Your Life. Organized Intelligently.",
    category: "Personal AI Assistant",
    status: "planned",
    shortDescription:
      "A planned personal AI assistant designed to help individuals coordinate schedules, communications, tasks, and daily responsibilities.",
    problem:
      "Personal productivity is fragmented across calendars, inboxes, task lists, and social tools, leaving the coordination work to the person instead of their tools.",
    vision:
      "Orvia is planned to sit across a person's daily tools and bring their schedule, communications, and responsibilities into one coordinated assistant that acts only with the person's permission.",
    capabilities: [
      "Daily briefings (planned)",
      "Calendar coordination (planned)",
      "Email assistance (planned)",
      "Task management (planned)",
      "Meeting preparation (planned)",
    ],
    intendedUsers: [
      "Individuals managing a high volume of daily commitments",
      "Professionals who want a single assistant across calendar, inbox, and tasks",
    ],
    technologies: [],
    statusNote:
      "Planned. No public release date. Capabilities are planned areas and will be confirmed as the product is defined.",
    icon: "orvia",
    websiteEnvKey: "VENTURE_URL_ORVIA",
    updatedAt: "2026-11-03",
  },
  {
    slug: "operyn",
    kind: "software",
    name: "Operyn",
    tagline: "Business Management, Intelligently Run.",
    category: "AI-Powered Business Management",
    status: "planned",
    shortDescription:
      "A planned AI-powered business management platform for running day-to-day company operations with intelligent assistance.",
    problem:
      "Small and growing businesses juggle operations across disconnected tools, and the coordination work falls to whoever has the least time to do it.",
    vision:
      "Operyn is planned as a public business management product that brings operational work into one place, with AI assistance and clear human approval for consequential actions.",
    capabilities: [
      "Operational workflow management (planned)",
      "AI-assisted business reporting (planned)",
      "Task and approval tracking (planned)",
    ],
    intendedUsers: [
      "Small and growing businesses without a dedicated operations team",
      "Founders who manage operations alongside product and sales",
    ],
    technologies: [],
    statusNote:
      "Planned. Operyn is a public product, separate from RayneOps' internal company tooling. Scope is still being defined.",
    icon: "operyn",
    websiteEnvKey: "VENTURE_URL_OPERYN",
    updatedAt: "2026-11-03",
  },
  {
    slug: "raynechat",
    kind: "software",
    name: "RayneChat",
    tagline: "AI Conversation, Built for Builders.",
    category: "AI Chatbot & Developer Workspace",
    status: "early-access",
    shortDescription:
      "An AI chatbot and developer workspace in early access. Applications for the first trial cohorts are open now.",
    problem:
      "Developers and technical teams need an AI assistant that fits how they actually work, without being locked into a generic chat interface.",
    vision:
      "RayneChat is planned to combine conversational AI with a developer workspace, shaped with the first cohorts of testers before any paid access.",
    capabilities: [
      "AI chat for development and technical work (in early-access testing)",
      "Developer workspace features (planned; scope confirmed with cohort feedback)",
    ],
    intendedUsers: [
      "Developers and engineers who want an AI assistant in their daily workflow",
      "Technical teams willing to give structured feedback during early access",
    ],
    technologies: [],
    statusNote:
      "Early access. Trial cohorts are subject to operational readiness. Paid access is a target for January 1, 2027, not a guarantee.",
    icon: "raynechat",
    websiteEnvKey: "VENTURE_URL_RAYNECHAT",
    updatedAt: "2026-11-03",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string) {
  return products.filter((product) => product.slug !== slug);
}
