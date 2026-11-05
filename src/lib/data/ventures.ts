import type { Product } from "./products";

// Public brand: "Aeryn Systems — by RayneOps". NEXT_PUBLIC_AERYN_NAME can override the name.
export const AERYN_NAME = process.env.NEXT_PUBLIC_AERYN_NAME?.trim() || "Aeryn Systems";

// Aeryn's specialized software. Lives under /aeryn/forgemind.
export const forgemind: Product = {
  slug: "forgemind",
  kind: "engineering",
  name: "ForgeMind",
  tagline: "Engineering experiments, analysed.",
  category: "Aerial Robotics Engineering Software",
  status: "private-alpha",
  shortDescription:
    "Aeryn Systems' first software initiative: a workspace for aerial robotics engineering, simulation, experiment management, and technical analysis.",
  problem:
    "Autonomous aerial engineering work is spread across modelling tools, simulators, CAD files, and spreadsheets, which makes experiments hard to repeat and results hard to compare.",
  vision:
    "ForgeMind is being repositioned as a focused engineering workspace for aerial robotics: running real analysis tools, tracking experiments, and keeping technical results traceable.",
  capabilities: [
    "Control-system analysis: transfer functions, PID design, step response, Bode plots, stability (working in private alpha)",
    "Firmware compilation and diagnostics with GCC (working in private alpha)",
    "Electronics calculations (partial; analytical only)",
    "Mechanical CAD with build123d (experimental; enclosure export still being fixed)",
    "Simulation workflows for aerial robotics (planned; not yet implemented)",
    "Experiment management and technical analysis records (planned direction)",
  ],
  intendedUsers: [
    "Engineers and researchers working on aerial robotics and control",
    "Small engineering teams that need traceable experiments",
  ],
  technologies: ["Next.js 16", "FastAPI", "SQLAlchemy", "SciPy", "build123d", "GCC"],
  statusNote:
    "Private alpha. Control analysis and firmware tools work and have reference tests. Mechanical CAD is experimental. Aerial-robotics simulation and experiment management are planned, not implemented. ForgeMind is not a general-purpose engineering assistant.",
  icon: "forgemind",
  websiteEnvKey: "VENTURE_URL_FORGEMIND",
  updatedAt: "2026-11-05",
};

export const aeryn: Product = {
  slug: "aeryn-systems",
  kind: "engineering",
  name: AERYN_NAME,
  tagline: "Autonomous aerial engineering, by RayneOps.",
  category: "Autonomous Aerial Engineering Venture",
  status: "in-development",
  shortDescription:
    "An emerging venture by RayneOps for autonomous aerial engineering: aerial robotics research, engineering modelling, simulation, and control-system research.",
  problem:
    "Autonomous aerial systems are hard to build well, because control, mechanics, simulation, and software have to be validated together before any hardware is trusted.",
  vision:
    "Aeryn Systems is building an engineering practice for autonomous aerial systems: software and simulation first, with any future hardware research gated on that evidence.",
  capabilities: [
    "Control-system research (ongoing, within ForgeMind)",
    "Mechanical CAD exploration (experimental)",
    "Aerial robotics research (planned)",
    "Engineering simulation (planned)",
    "Future hardware research (long-term objective, not started)",
  ],
  intendedUsers: [
    "Research partners interested in civilian aerial robotics",
    "Engineers working on autonomy, control, and simulation",
  ],
  technologies: [],
  statusNote:
    "Emerging venture. Current work is software and engineering experiments. No physical prototype, flight test, or aerial vehicle is claimed.",
  icon: "aeryn",
  websiteEnvKey: "VENTURE_URL_AERYN",
  updatedAt: "2026-11-05",
};

export const ventures: Product[] = [aeryn, forgemind];

export function getVenture(slug: string) {
  return ventures.find((venture) => venture.slug === slug);
}
