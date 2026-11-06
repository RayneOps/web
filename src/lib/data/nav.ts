export interface NavLink {
  label: string;
  href: string;
}

export const primaryNav: NavLink[] = [
  { label: "Solutions", href: "/solutions" },
  { label: "GTM", href: "/gtm" },
  { label: "Products", href: "/products" },
  { label: "Aeryn Systems", href: "/aeryn" },
  { label: "Insights", href: "/insights" },
  { label: "Company", href: "/company" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "AI Automation", href: "/solutions" },
      { label: "GTM Systems", href: "/gtm" },
      { label: "Discuss a project", href: "/contact#project-enquiry" },
    ],
  },
  {
    heading: "Products & ventures",
    links: [
      { label: "OpenOrbit", href: "/products/openorbit" },
      { label: "Aeryn Systems", href: "/aeryn" },
      { label: "ForgeMind", href: "/aeryn/forgemind" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About RayneOps", href: "/company" },
      { label: "Insights", href: "/insights" },
      { label: "RayneOps Insights", href: "/insights#newsletter" },
      { label: "Contact", href: "/contact" },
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
