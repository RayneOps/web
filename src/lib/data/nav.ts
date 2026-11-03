export interface NavLink {
  label: string;
  href: string;
}

export const primaryNav: NavLink[] = [
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
  { label: "Early Access", href: "/early-access" },
  { label: "Developer Hub", href: "/developer-hub" },
  { label: "Company", href: "/company" },
  { label: "Insights", href: "/insights" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Products",
    links: [
      { label: "VenturePilot", href: "/products/venturepilot" },
      { label: "OpenOrbit", href: "/products/openorbit" },
      { label: "ForgeMind", href: "/products/forgemind" },
      { label: "RayneChat", href: "/early-access" },
      { label: "Orvia", href: "/products/orvia" },
      { label: "Operyn", href: "/products/operyn" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About RayneOps", href: "/company" },
      { label: "Aeryn Systems", href: "/products/aeryn-systems" },
      { label: "RayneOps Store", href: "/products/rayneops-store" },
      { label: "Solutions", href: "/solutions" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "Developer Hub", href: "/developer-hub" },
      { label: "RayneOps Weekly", href: "/developer-hub#newsletter" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Privacy requests", href: "/privacy/requests" },
    ],
  },
];
