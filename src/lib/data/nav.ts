export interface NavLink {
  label: string;
  href: string;
  description?: string;
}

export const primaryNav: NavLink[] = [
  { label: "Products", href: "/products" },
  { label: "Solutions", href: "/solutions" },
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
      { label: "Orvia", href: "/products/orvia" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About RayneOps", href: "/company" },
      { label: "Solutions", href: "/solutions" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ],
  },
];
