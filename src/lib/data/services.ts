export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  problem: string;
  approach: string;
  deliverables: string[];
  // Labelled as illustrative examples. None of these describes a delivered client engagement.
  exampleWorkflows: string[];
  integrationPossibilities: string[];
  whoFor: string[];
  icon: "agents" | "automation" | "chatbots" | "integration" | "intelligence";
}

// AI Automation offerings. Separate from GTM Systems (see src/app/gtm). No fixed prices are listed.
export const services: Service[] = [
  {
    slug: "customer-enquiry-automation",
    name: "Customer Enquiry & Communication Automation",
    shortDescription:
      "Automated handling of incoming enquiries: triage, first responses drafted or sent within rules you approve, and clean handover to a person when needed.",
    problem:
      "Enquiries arrive across email, web forms, and messaging. Response times slip, details are re-typed between tools, and good leads wait while staff sort the inbox.",
    approach:
      "We map where enquiries come from and what a good response looks like, then build triage and response workflows with explicit human-approval points for anything consequential.",
    deliverables: [
      "Enquiry intake mapped across your channels",
      "Triage rules and routing to the right person",
      "Drafted or sent first responses, within the rules you set",
      "Handover notes so staff never start from zero",
    ],
    exampleWorkflows: [
      "Illustrative: a property enquiry from a web form is classified, matched to listings, and answered with a draft that an agent reviews before sending",
      "Illustrative: out-of-hours enquiries are acknowledged and queued with a summary for the next working day",
    ],
    integrationPossibilities: ["Email and web forms", "CRM and help-desk tools", "Messaging platforms"],
    whoFor: [
      "Businesses where enquiry volume outpaces the people who answer it",
      "Teams losing time to re-keying the same details across tools",
    ],
    icon: "chatbots",
  },
  {
    slug: "ai-agents-task-automation",
    name: "AI Agents & Task Automation",
    shortDescription:
      "Task-focused AI agents that work through defined steps with your tools, and stop for approval where a mistake would be costly.",
    problem:
      "Routine multi-step tasks depend on people copying information between systems. A general chatbot cannot take those actions safely or reliably.",
    approach:
      "We scope one process at a time, define the tools the agent may use and the decisions it may not make, then test it on real examples before it runs unattended.",
    deliverables: [
      "A written process definition and agent scope",
      "Tool access limited to what the process needs",
      "Approval steps for consequential actions",
      "Logs that show what the agent did and why",
    ],
    exampleWorkflows: [
      "Illustrative: an agent compiles a weekly pipeline summary from three sources and posts it for review",
      "Illustrative: an agent prepares follow-up tasks after a meeting and asks for approval before sending",
    ],
    integrationPossibilities: ["Internal APIs", "Spreadsheets and databases", "Team messaging"],
    whoFor: [
      "Teams with a repeatable process that needs many small steps",
      "Organizations ready to define approval rules for automated actions",
    ],
    icon: "agents",
  },
  {
    slug: "business-integrations",
    name: "Business Systems Integration",
    shortDescription:
      "Connecting the systems your business already uses, so information moves once and stays consistent across them.",
    problem:
      "Operational data lives in separate tools. Manual transfers introduce errors that are hard to trace, and reporting depends on someone reconciling spreadsheets.",
    approach:
      "We map the data flows, choose the integration approach that fits each system's API and limits, and add monitoring so failed transfers are visible.",
    deliverables: [
      "A process and data-flow map",
      "Integrations between the relevant systems",
      "Error handling and alerts for failed steps",
      "Documentation for ongoing operation",
    ],
    exampleWorkflows: [
      "Illustrative: a signed document triggers a record update in the CRM and a task in the operations tool",
      "Illustrative: a nightly reconciliation flags mismatches between billing and bookings",
    ],
    integrationPossibilities: ["REST and webhook APIs", "Accounting and finance tools", "CRM and property-management systems"],
    whoFor: [
      "Operations teams reconciling data by hand",
      "Businesses whose tools were chosen independently and do not talk to each other",
    ],
    icon: "integration",
  },
  {
    slug: "document-knowledge-automation",
    name: "Document & Knowledge Automation",
    shortDescription:
      "Turning contracts, reports, listings, and internal guides into searchable, grounded answers and structured data your team can check.",
    problem:
      "Knowledge sits in folders no one searches. Staff re-read the same documents to answer the same questions, and data trapped in PDFs never reaches the systems that need it.",
    approach:
      "We build retrieval over the documents you choose, return answers with their source passages, and extract structured fields with a review step before they are written anywhere.",
    deliverables: [
      "Indexed document collection with access rules",
      "Answers that cite their source passages",
      "Structured extraction with a review queue",
      "Notes on accuracy limits and how they were tested",
    ],
    exampleWorkflows: [
      "Illustrative: staff ask questions across lease and inspection documents and get the clause and page it came from",
      "Illustrative: key terms are extracted from incoming documents into a review table",
    ],
    integrationPossibilities: ["Shared drives and document stores", "Knowledge bases", "Structured databases"],
    whoFor: [
      "Teams whose answers depend on long documents",
      "Organizations that need extracted data checked before use",
    ],
    icon: "intelligence",
  },
  {
    slug: "digital-workplace",
    name: "Digital Workplace Solutions",
    shortDescription:
      "A connected set of AI-assisted workflows for everyday office work: requests, approvals, knowledge, and reporting, delivered as a service rather than a product.",
    problem:
      "Daily work is spread across requests, approvals, shared files, and reporting, with much of the coordination done by hand.",
    approach:
      "We identify the workflows that cause the most friction, implement them on the tools already in use, and train the team on the parts that need their judgement.",
    deliverables: [
      "A workplace workflow assessment",
      "Automated request and approval flows",
      "Knowledge access for staff",
      "Training and handover",
    ],
    exampleWorkflows: [
      "Illustrative: a staff request is routed to the right approver with the context already attached",
      "Illustrative: a weekly operations report is assembled from the team's existing tools",
    ],
    integrationPossibilities: ["Workplace chat and email", "Document storage", "Approval and ticketing tools"],
    whoFor: [
      "Small and mid-sized organizations with informal coordination processes",
      "Teams adopting AI tools without a plan for how they fit into daily work",
    ],
    icon: "automation",
  },
  {
    slug: "custom-ai-systems",
    name: "Custom AI Systems",
    shortDescription:
      "Purpose-built AI applications for a specific operational need, engineered to be tested, observable, and maintainable.",
    problem:
      "Off-the-shelf AI tools rarely match a specific workflow, and prototypes that work in a demo often fail in daily use.",
    approach:
      "We scope the application around one measurable outcome, build it with tests and monitoring, and hand it over with documentation the team can maintain.",
    deliverables: [
      "Scoped application specification",
      "Working application with automated tests",
      "Monitoring and logging",
      "Documentation and handover",
    ],
    exampleWorkflows: [
      "Illustrative: an internal tool that prepares standard proposals from a structured brief",
      "Illustrative: a review dashboard for AI-drafted responses, with approval tracking",
    ],
    integrationPossibilities: ["Your existing APIs and data", "Cloud hosting you control", "Authentication you already use"],
    whoFor: [
      "Teams with a specific workflow that no existing tool supports",
      "Organizations that need AI features they can test and maintain",
    ],
    icon: "agents",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
