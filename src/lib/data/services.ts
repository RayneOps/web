export interface Service {
  slug: string;
  name: string;
  shortDescription: string;
  problem: string;
  approach: string;
  deliverables: string[];
  exampleWorkflows: string[];
  integrationPossibilities: string[];
  whoFor: string[];
  icon: "agents" | "automation" | "chatbots" | "integration" | "intelligence";
}

export const services: Service[] = [
  {
    slug: "ai-agents-agentic-systems",
    name: "Custom AI Agents & Agentic Systems",
    shortDescription:
      "Autonomous and semi-autonomous AI agents built around a specific business process, with the oversight and approval steps that process actually needs.",
    problem:
      "General-purpose AI assistants don't know your workflows, tools, or approval chain, so teams end up copying information back and forth instead of letting the work run on its own.",
    approach:
      "We design agent workflows around your existing tools and data, define where human approval is required, and build in auditability so every agent action can be reviewed.",
    deliverables: [
      "An agent architecture mapped to your specific process",
      "Integration with the tools and data sources the agent needs",
      "Approval and escalation points for consequential actions",
      "Monitoring so you can see what the agent did and why",
    ],
    exampleWorkflows: [
      "An agent that triages inbound requests and drafts responses for review",
      "An agent that monitors a data source and flags items that need attention",
      "A multi-step agent that executes a defined business process end to end, with approvals at key steps",
    ],
    integrationPossibilities: [
      "CRM and support platforms",
      "Internal databases and APIs",
      "Messaging tools such as Slack or email",
    ],
    whoFor: [
      "Teams with a repeatable process that currently requires manual coordination",
      "Organizations ready to put a defined approval model around AI-driven actions",
    ],
    icon: "agents",
  },
  {
    slug: "workflow-automation",
    name: "Business Process & Workflow Automation",
    shortDescription:
      "Automation for the repetitive, multi-step processes that currently depend on people manually moving information between systems.",
    problem:
      "Manual handoffs between tools and teams slow down operations and introduce errors that are hard to trace back to their source.",
    approach:
      "We map the current process end to end, identify where automation removes manual work without removing necessary oversight, and implement it against your existing systems.",
    deliverables: [
      "A documented process map of the automated workflow",
      "Automation connecting the relevant systems and tools",
      "Error handling and visibility into failed or flagged steps",
    ],
    exampleWorkflows: [
      "Automating data entry and reconciliation between two systems",
      "Routing and prioritizing operational requests automatically",
      "Triggering downstream actions when a defined condition is met",
    ],
    integrationPossibilities: [
      "Spreadsheets and internal tools",
      "ERP, CRM, and finance systems",
      "Custom and third-party APIs",
    ],
    whoFor: [
      "Operations teams spending significant time on manual, repeatable tasks",
      "Organizations scaling past what manual processes can reliably support",
    ],
    icon: "automation",
  },
  {
    slug: "ai-chatbots-customer-support",
    name: "AI Chatbots & Intelligent Customer Support",
    shortDescription:
      "Conversational AI for customer-facing and internal support, grounded in your own documentation and escalation rules.",
    problem:
      "Generic chatbots frustrate customers when they can't answer questions specific to your business or don't know when to hand off to a human.",
    approach:
      "We build support experiences grounded in your documentation and policies, with clear escalation paths to a human when the conversation needs one.",
    deliverables: [
      "A chatbot grounded in your product and policy documentation",
      "Defined escalation rules to human support",
      "Conversation analytics to identify gaps in coverage",
    ],
    exampleWorkflows: [
      "First-line customer support that resolves common questions automatically",
      "Internal helpdesk support for employee questions",
      "Lead qualification conversations before handoff to sales",
    ],
    integrationPossibilities: [
      "Existing help desk and support platforms",
      "Website and in-product chat widgets",
      "Knowledge bases and documentation systems",
    ],
    whoFor: [
      "Teams with a high volume of repetitive support questions",
      "Organizations that want faster response times without losing escalation quality",
    ],
    icon: "chatbots",
  },
  {
    slug: "custom-software-integration",
    name: "Custom Software & Systems Integration",
    shortDescription:
      "Custom-built software and integrations that connect the systems your business already depends on.",
    problem:
      "Off-the-shelf software rarely fits a business exactly, and disconnected systems force teams to maintain the same information in multiple places.",
    approach:
      "We scope the specific gap your current tools leave open, then design and build software or integrations that close it without disrupting what already works.",
    deliverables: [
      "Custom software scoped to a defined business need",
      "Integrations between existing systems",
      "Documentation for ongoing maintenance and handoff",
    ],
    exampleWorkflows: [
      "Building an internal tool to replace a manual, spreadsheet-based process",
      "Connecting two systems that currently require manual data transfer",
      "Extending an existing platform with custom functionality",
    ],
    integrationPossibilities: [
      "Internal and third-party APIs",
      "Legacy systems that need a modern interface",
      "Cloud infrastructure and databases",
    ],
    whoFor: [
      "Organizations with a specific operational gap generic software doesn't solve",
      "Teams maintaining the same data across disconnected tools",
    ],
    icon: "integration",
  },
  {
    slug: "data-research-intelligence",
    name: "AI-Powered Data, Research & Operational Intelligence",
    shortDescription:
      "AI-assisted research and data analysis that turns scattered information into decisions your team can act on.",
    problem:
      "Useful information is often spread across documents, spreadsheets, and systems that no one has time to fully analyze, so decisions get made with partial context.",
    approach:
      "We build research and analysis pipelines tailored to your data sources and the specific decisions they need to inform.",
    deliverables: [
      "A data and research pipeline tailored to your sources",
      "Structured outputs built for the decisions they support",
      "Ongoing monitoring where the underlying data changes regularly",
    ],
    exampleWorkflows: [
      "Aggregating and summarizing research from multiple sources",
      "Monitoring operational data and surfacing anomalies",
      "Turning raw data into structured reporting for decision-makers",
    ],
    integrationPossibilities: [
      "Internal databases and data warehouses",
      "Public and licensed data sources",
      "Business intelligence and reporting tools",
    ],
    whoFor: [
      "Teams making decisions based on data spread across multiple sources",
      "Organizations that need ongoing monitoring, not a one-time report",
    ],
    icon: "intelligence",
  },
];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
