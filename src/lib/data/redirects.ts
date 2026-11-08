/**
 * Permanent redirects. Imported by next.config.ts and by tests, so keep this module free of path aliases.
 *
 * Every destination is a final page, so there are no redirect chains. Host rules take effect only once
 * gtm.rayneops.dev and solutions.rayneops.dev are attached to this project. They are listed first because
 * redirects are evaluated in order.
 */
export interface SiteRedirect {
  source: string;
  destination: string;
  permanent: true;
  has?: { type: "host"; value: string }[];
}

const ORIGIN = "https://www.rayneops.dev";

/** Old service paths mapped to their new sections, shared by the corporate and Solutions hosts. */
const SOLUTION_PATHS: [string, string][] = [
  ["/solutions", "/ai-automation"],
  ["/solutions/customer-enquiry-automation", "/ai-automation#customer-enquiry-automation"],
  ["/solutions/ai-agents-task-automation", "/ai-automation#ai-agents"],
  ["/solutions/business-integrations", "/ai-automation#application-integrations"],
  ["/solutions/document-knowledge-automation", "/ai-automation#document-knowledge"],
  ["/solutions/digital-workplace", "/ai-automation#business-process-automation"],
  ["/solutions/custom-ai-systems", "/ai-automation#custom-internal-tools"],
];

const LEGAL_PATHS: [string, string][] = [
  ["/privacy", "/legal#privacy"],
  ["/terms", "/legal#terms"],
  ["/cookies", "/legal#cookies"],
];

function onHost(host: string, pairs: [string, string][]): SiteRedirect[] {
  return pairs.map(([source, destination]) => ({
    source,
    destination: `${ORIGIN}${destination}`,
    permanent: true,
    has: [{ type: "host", value: host }],
  }));
}

const GTM_HOST = onHost("gtm.rayneops.dev", [
  ["/", "/gtm-engineering"],
  ["/services", "/gtm-engineering"],
  ["/use-cases", "/gtm-engineering#examples"],
  ["/how-we-work", "/how-we-work"],
  ["/about", "/about"],
  ["/contact", "/contact?interest=gtm-engineering"],
  ...LEGAL_PATHS,
  ["/:path*", "/gtm-engineering"],
]);

const SOLUTIONS_HOST = onHost("solutions.rayneops.dev", [
  ["/", "/ai-automation"],
  ...SOLUTION_PATHS,
  ["/how-we-work", "/how-we-work"],
  ["/demonstrations", "/ai-automation"],
  ["/about", "/about"],
  ["/contact", "/contact?interest=business-automation"],
  ["/enquiry-data", "/legal#privacy"],
  ...LEGAL_PATHS,
  ["/:path*", "/ai-automation"],
]);

const CORPORATE_PATHS: [string, string][] = [
  ...SOLUTION_PATHS,
  ["/solutions/ai-agents-agentic-systems", "/ai-automation#ai-agents"],
  ["/solutions/ai-chatbots-customer-support", "/ai-automation#customer-enquiry-automation"],
  ["/solutions/workflow-automation", "/ai-automation"],
  ["/solutions/custom-software-integration", "/ai-automation"],
  ["/solutions/data-research-intelligence", "/ai-automation"],
  ["/gtm", "/gtm-engineering"],
  ["/company", "/about"],
  ["/privacy/requests", "/legal#data-requests"],
  ...LEGAL_PATHS,
];

const CORPORATE: SiteRedirect[] = CORPORATE_PATHS.map(([source, destination]) => ({ source, destination, permanent: true }));

// The apex rules come first and send old paths straight to their final page on www, so they never chain.
const APEX_HOST = onHost("rayneops.dev", [...CORPORATE_PATHS, ["/:path*", "/:path*"]]);

export const SITE_REDIRECTS: SiteRedirect[] = [...APEX_HOST, ...GTM_HOST, ...SOLUTIONS_HOST, ...CORPORATE];
