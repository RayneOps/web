import type { Workflow } from "@/lib/data/workflows";

export interface GtmOffering {
  id: string;
  name: string;
  /** Plain-language summary, also used in Service structured data. */
  summary: string;
  builds: string[];
  outputs: string[];
}

export const GTM_PROBLEMS = [
  { title: "Targeting by instinct", body: "The team knows a good client when it sees one, but nobody has written down who to pursue, so effort spreads thin." },
  { title: "Follow-up that depends on memory", body: "Enquiries and conversations stall because no one owns the next step, or the reminder lives in someone's head." },
  { title: "Outreach that starts and stops", body: "Prospecting happens in bursts between client work, so the pipeline rises and falls with how busy the team is." },
  { title: "A CRM that is not trusted", body: "Records are incomplete, stages mean different things to different people, and reports get rebuilt by hand." },
  { title: "No clear picture of what works", body: "Activity is high, but it is hard to say which channels, segments or messages actually lead to work." },
];

export const GTM_OFFERINGS: GtmOffering[] = [
  {
    id: "lead-sourcing-qualification",
    name: "Lead sourcing and qualification systems",
    summary: "A repeatable way to find good-fit accounts and contacts from sources you approve, with consistent rules for deciding which leads matter.",
    builds: [
      "A written ideal-customer profile and account criteria",
      "Source selection and data-handling rules you sign off",
      "Enrichment steps with checks for accuracy and duplication",
      "Qualification criteria and routing for inbound and outbound leads",
    ],
    outputs: ["Ideal-customer profile", "Approved source list", "Qualification model"],
  },
  {
    id: "crm-implementation",
    name: "CRM implementation and automation",
    summary: "A CRM structured around how you actually sell, connected to the tools that feed it and automated for repetitive updates.",
    builds: [
      "Pipeline stages, required fields and definitions",
      "Clean-up or migration of existing records where needed",
      "Connections to forms, email, calendar and outreach tools",
      "Automation for repetitive updates and reminders",
    ],
    outputs: ["Configured CRM", "Integration map", "Team guide"],
  },
  {
    id: "outreach-workflows",
    name: "Outreach workflow engineering",
    summary: "Outreach sequences and approval rules built around your offer, with your team in control of what is sent.",
    builds: [
      "Sequence structure, timing and channel mix",
      "Message drafts per segment for your approval",
      "Approval points and opt-out handling",
      "Response handling and handover to a person",
    ],
    outputs: ["Approved sequences", "Approval and opt-out rules", "Response playbook"],
  },
  {
    id: "pipeline-infrastructure",
    name: "Sales pipeline infrastructure",
    summary: "The connected stages, ownership rules and data flow that take a lead from first contact to a closed decision without gaps.",
    builds: [
      "A mapped pipeline from first contact to closed work",
      "Ownership rules for every stage and handover",
      "Entry and exit criteria for each stage",
      "Pipeline hygiene checks that run on a schedule",
    ],
    outputs: ["Pipeline map", "Stage definitions", "Hygiene checks"],
  },
  {
    id: "follow-up-automation",
    name: "Follow-up automation",
    summary: "Tasks, timings and reminders that make sure every lead has an owner and a next step, so nothing waits on memory.",
    builds: [
      "Follow-up tasks, timings and ownership",
      "Automatic routing of new enquiries into the pipeline",
      "Handling for leads that are not ready yet",
      "Drafted follow-ups for a person to review before sending",
    ],
    outputs: ["Follow-up rules", "Configured tasks", "Response-time targets"],
  },
  {
    id: "reporting-visibility",
    name: "Reporting and performance visibility",
    summary: "A reliable picture of pipeline health and activity, reported against measures agreed before work starts.",
    builds: [
      "Reports built on agreed measures",
      "Dashboards in the tools your team already reads",
      "A weekly or fortnightly review format",
      "A change log of decisions and their reasons",
    ],
    outputs: ["Pipeline reports", "Review agenda", "Change log"],
  },
];

export const MANAGED_GTM = {
  id: "managed-gtm-operations",
  name: "Managed GTM operations",
  summary:
    "A scoped service in which RayneOps runs agreed parts of your go-to-market system with you each week, inside the approval rules you set.",
  weOperate: [
    "Research and qualification within agreed criteria",
    "Outreach operation inside the approval points you set",
    "Pipeline upkeep and follow-up tracking",
    "Regular reporting and a standing review",
  ],
  youKeep: [
    "A named person who can approve outreach and make decisions",
    "Ownership of the CRM, accounts and data",
    "Responsibility for compliance with the laws that apply to your outreach",
    "Decisions on what changes after each review",
  ],
  deliverables: ["An agreed weekly operating rhythm", "Regular reports against agreed measures", "A written record of changes"],
  arrangement:
    "Scope, hours, responsibilities and review points are set out in writing before the service starts. It follows an implementation, so the system being operated is documented and working.",
};

export const GTM_SERVICE_LIST = [...GTM_OFFERINGS, { id: MANAGED_GTM.id, name: MANAGED_GTM.name, summary: MANAGED_GTM.summary }];

export const GTM_EXAMPLES = [
  {
    id: "enquiries-going-cold",
    audience: "B2B service business",
    title: "Enquiries that go cold before anyone replies",
    situation:
      "An agency gets steady website enquiries, but they land in a shared inbox. Some get a reply in an hour, others in a week, and nobody can say how many became work.",
    approach: ["Route every enquiry into the CRM with a named owner", "Agree qualification questions and response-time targets", "Automate reminders and follow-up tasks"],
    measures: ["Time to first response", "Share of enquiries qualified", "Enquiries with a next step booked"],
  },
  {
    id: "crm-nobody-trusts",
    audience: "Professional services firm",
    title: "A CRM nobody trusts",
    situation:
      "A firm pays for a CRM that holds years of partial records. Stages mean different things to different people, so the pipeline report is rebuilt by hand each month.",
    approach: ["Define stages, entry rules and required fields with the team", "Clean, merge or archive existing records", "Replace the manual spreadsheet with a standing report"],
    measures: ["Records with complete required fields", "Deals with a next step", "Hours spent on manual reporting"],
  },
  {
    id: "no-one-to-run-it",
    audience: "Small B2B firm",
    title: "A working system, but no one to run it",
    situation:
      "A small firm has a defined offer and a CRM, but the founder is also delivering the work. Research and follow-up stop whenever client work gets busy.",
    approach: ["Review and tighten the existing workflow", "Agree approval rules for what RayneOps may do on the firm's behalf", "Run research, qualification and pipeline upkeep each week"],
    measures: ["Weekly research and follow-up completed", "Pipeline records up to date", "Founder hours spent on GTM admin"],
  },
];

export const GTM_MEASURES = [
  "Qualified prospects against the agreed definition",
  "Response and meeting rates, reported as measured",
  "Time from enquiry to first response",
  "Pipeline hygiene: records complete, follow-ups done on time",
];

export const GTM_FAQ = [
  {
    question: "What is GTM engineering?",
    answer:
      "Go-to-market (GTM) engineering is the design and build of the systems a business uses to find the right customers, reach them, follow up and measure what happens. It treats sales and marketing operations as connected workflows rather than separate activities.",
  },
  {
    question: "Do you guarantee leads, meetings or revenue?",
    answer:
      "No. We commit to a defined scope and to measuring progress against metrics agreed before work starts. Results depend on your offer, your market and your follow-through.",
  },
  {
    question: "What is the difference between implementation and managed operations?",
    answer:
      "Implementation means we design, build, test and hand over a system your team runs. Managed operations is a separate scoped service in which RayneOps runs agreed parts of that system with you on an ongoing basis.",
  },
  {
    question: "Who is responsible for outreach compliance?",
    answer:
      "Your business is the sender and remains responsible for complying with the laws that apply to your outreach and data. We design workflows with consent, opt-out and approval steps, but we do not provide legal advice.",
  },
  {
    question: "Who owns the systems and data?",
    answer: "You do. Configuration is done in accounts your business owns, and documentation is handed over at the end of each engagement.",
  },
];

/** Used on the homepage alongside an automation example. */
export const GTM_EXAMPLE_WORKFLOW: Workflow = {
  title: "A new lead through qualification to a booked next step",
  scenario: "A prospect fills in a website form or replies to outreach.",
  steps: [
    { kind: "trigger", label: "Lead captured", detail: "A form submission or reply brings the lead in, with its source recorded." },
    { kind: "system", label: "Added to the CRM", detail: "The record is created with a named owner and a next task." },
    { kind: "ai", label: "Enriched and scored", detail: "Company details are added and the lead is scored against your criteria." },
    { kind: "ai", label: "Reply drafted", detail: "A reply is prepared for the owner, based on your approved messaging." },
    { kind: "human", label: "Reply approved", detail: "The owner reviews the drafted reply before it is sent." },
    { kind: "output", label: "Next step tracked", detail: "The follow-up is scheduled and reported in the pipeline." },
  ],
};
