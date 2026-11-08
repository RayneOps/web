export interface NavLink {
  label: string;
  href: string;
}

export const PRIMARY_CTA = { label: "Discuss your project", href: "/contact" } as const;

export const primaryNav: NavLink[] = [
  { label: "AI & Automation", href: "/ai-automation" },
  { label: "GTM Engineering", href: "/gtm-engineering" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Services",
    links: [
      { label: "AI agents", href: "/ai-automation#ai-agents" },
      { label: "Customer enquiry automation", href: "/ai-automation#customer-enquiry-automation" },
      { label: "Business process automation", href: "/ai-automation#business-process-automation" },
      { label: "GTM engineering", href: "/gtm-engineering" },
      { label: "Managed GTM operations", href: "/gtm-engineering#managed-gtm-operations" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "How We Work", href: "/how-we-work" },
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "/legal#privacy" },
      { label: "Terms", href: "/legal#terms" },
      { label: "Cookies", href: "/legal#cookies" },
      { label: "Data requests", href: "/legal#data-requests" },
    ],
  },
];
