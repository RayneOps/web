import type { ProductStatus } from "./status";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: ProductStatus;
  shortDescription: string;
  problem: string;
  vision: string;
  capabilities: string[];
  intendedUsers: string[];
  icon: "venturepilot" | "openorbit" | "forgemind" | "orvia";
}

export const products: Product[] = [
  {
    slug: "venturepilot",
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
    icon: "venturepilot",
  },
  {
    slug: "openorbit",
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
    icon: "openorbit",
  },
  {
    slug: "forgemind",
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
      "Engineering research and technical reasoning support",
      "Design and documentation assistance",
      "Project workspaces for engineering work in progress",
      "Control systems analysis",
      "Firmware development support",
      "Early mechanical CAD and simulation workflow assistance",
    ],
    intendedUsers: [
      "Engineers and technical founders working across disciplines",
      "Teams who want a single workspace for engineering reasoning and documentation",
      "Students and early-career engineers learning applied workflows",
    ],
    icon: "forgemind",
  },
  {
    slug: "orvia",
    name: "Orvia",
    tagline: "Your Life. Organized Intelligently.",
    category: "Personal AI Assistant",
    status: "coming-soon",
    shortDescription:
      "A personal productivity assistant designed to help individuals coordinate their schedules, communications, tasks, and daily responsibilities.",
    problem:
      "Personal productivity is fragmented across calendars, inboxes, task lists, and social tools, leaving the coordination work to the person instead of their tools.",
    vision:
      "Orvia is designed to sit across a person's daily tools and bring their schedule, communications, and responsibilities into one coordinated, intelligent assistant.",
    capabilities: [
      "Daily briefings",
      "Calendar coordination",
      "Email assistance",
      "Task management",
      "Meeting preparation",
      "Personal knowledge and preferences the assistant can draw on over time",
    ],
    intendedUsers: [
      "Individuals managing a high volume of daily commitments",
      "Professionals who want a single assistant across calendar, inbox, and tasks",
    ],
    icon: "orvia",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string) {
  return products.filter((product) => product.slug !== slug);
}
