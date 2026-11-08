import type { ServiceInterest } from "@/lib/data/service-interests";
import type { Workflow } from "@/lib/data/workflows";

export interface AiOffering {
  id: string;
  name: string;
  interest: ServiceInterest;
  /** Plain-language summary, also used in Service structured data. */
  summary: string;
  problem: string;
  builds: string[];
  workflow: Workflow;
  receives: string[];
  oversight: string[];
}

export const AI_OFFERINGS: AiOffering[] = [
  {
    id: "ai-agents",
    name: "AI agents and task orchestration",
    interest: "agentic-ai",
    summary:
      "AI agents that work through defined, multi-step tasks using the tools they are given, and stop for a person before consequential actions.",
    problem:
      "Many administrative jobs are a chain of small steps: find the information, compare it, fill in a template, update a record, tell someone. Each step is simple, but together they take hours and are easy to get slightly wrong. A general chatbot cannot do this safely, because it has no defined process, no limits on what it may change, and no record of what it did.",
    builds: [
      "Task-focused agents with a written scope of what they may and may not do",
      "Orchestration of multi-step work, with checks between steps",
      "Research and data gathering from sources you approve",
      "Recurring reports, reconciliations and preparation work",
    ],
    workflow: {
      title: "An authorized task through to a reviewable result",
      scenario: "A team member asks an agent to prepare a weekly status summary.",
      steps: [
        { kind: "trigger", label: "Task started", detail: "A permitted user or a schedule starts a defined task." },
        { kind: "system", label: "Scope checked", detail: "The agent confirms the task is within its allowed actions." },
        { kind: "ai", label: "Information gathered", detail: "Relevant data is collected from approved sources only." },
        { kind: "ai", label: "Result prepared", detail: "A draft summary or set of proposed actions is produced." },
        { kind: "human", label: "Reviewed", detail: "A person approves, edits or rejects the result." },
        { kind: "output", label: "Completed and logged", detail: "Approved actions are carried out and every step is recorded." },
      ],
    },
    receives: [
      "A written process definition and agent scope",
      "Tool access limited to what the process needs",
      "Activity logs showing inputs, steps and outputs",
      "A record of what was tested and where review remains necessary",
    ],
    oversight: [
      "Actions that send, delete, pay or commit wait for approval unless you decide otherwise.",
      "Uncertain or out-of-scope situations go to a person with the information gathered so far.",
    ],
  },
  {
    id: "customer-enquiry-automation",
    name: "Customer enquiry automation",
    interest: "business-automation",
    summary:
      "Enquiry handling that categorizes incoming requests, drafts or sends approved responses, and routes each one to the right person with context attached.",
    problem:
      "Enquiries arrive through web forms, email and messaging, often faster than the people responsible can sort them. Simple questions wait behind complex ones, and promising leads go cold while the inbox is triaged by hand. When someone picks a request up, the details have usually been retyped from one tool to another.",
    builds: [
      "One intake for website, email and messaging enquiries",
      "Categorization and routing under rules you define",
      "Replies drafted only from answers you have approved",
      "Follow-up reminders, so open enquiries are not forgotten",
      "Clear handover to a person, with a summary attached",
    ],
    workflow: {
      title: "An enquiry from first message to human follow-up",
      scenario: "A customer submits an enquiry through a website form.",
      steps: [
        { kind: "trigger", label: "Enquiry received", detail: "A form submission arrives with the customer's message." },
        { kind: "system", label: "Details captured", detail: "The message and contact details are recorded in one place." },
        { kind: "ai", label: "Categorized", detail: "Topic and urgency are identified, with a confidence level." },
        { kind: "ai", label: "Response drafted", detail: "A reply is prepared from your approved answers." },
        { kind: "human", label: "Approval rule", detail: "Routine replies follow your rules; anything uncertain waits for a person." },
        { kind: "output", label: "Routed and followed up", detail: "The right person receives a summary, and the conversation is logged." },
      ],
    },
    receives: [
      "A map of your enquiry channels and routing rules",
      "A maintained set of approved answers",
      "Configured intake, drafting and routing workflows",
      "Training for the people who review and respond",
    ],
    oversight: [
      "You decide which replies may be sent automatically and which always need approval.",
      "Low-confidence classifications go to a person instead of being guessed.",
    ],
  },
  {
    id: "business-process-automation",
    name: "Business process automation",
    interest: "business-automation",
    summary:
      "Structured workflows for requests, approvals, handovers and recurring administration, built on the tools your team already uses.",
    problem:
      "Much of the coordination inside a team happens through messages and memory: who asked for what, who needs to approve it, and whether it was done. Requests get lost, managers spend time chasing status, and the same questions come up repeatedly.",
    builds: [
      "Structured intake for internal requests",
      "Approval routing with the context already attached",
      "Repeatable processes such as onboarding or purchasing, mapped into steps",
      "Short operational notifications when something needs attention",
    ],
    workflow: {
      title: "An internal request through review to completion",
      scenario: "A team member submits a request for equipment or system access.",
      steps: [
        { kind: "trigger", label: "Request submitted", detail: "A structured form captures what is needed and why." },
        { kind: "system", label: "Routed", detail: "The request goes to the right approver with context attached." },
        { kind: "human", label: "Reviewed", detail: "The approver accepts, rejects or asks for more information." },
        { kind: "system", label: "Assigned", detail: "Approved work is assigned and the requester is told." },
        { kind: "output", label: "Completed and recorded", detail: "Completion is confirmed and the history is kept." },
      ],
    },
    receives: [
      "A process map with automation points and human checkpoints marked",
      "Working request and approval flows in your existing tools",
      "Written operating guides",
      "Training for the people who use and oversee each workflow",
    ],
    oversight: [
      "Approvals stay with the people responsible for them.",
      "Requests and decisions are recorded, so status is visible without chasing.",
    ],
  },
  {
    id: "application-integrations",
    name: "Application integrations",
    interest: "business-automation",
    summary:
      "Integrations between the CRM, forms, finance and operations tools you already use, with monitoring so failed transfers are visible.",
    problem:
      "Most businesses run on several tools chosen at different times for different reasons. Information is copied between them by hand, so records drift apart and no one is sure which one is right. When a transfer fails, the error is usually found weeks later, in a report or by a customer.",
    builds: [
      "Form-to-CRM and CRM-to-operations connections",
      "Data synchronization with clear rules for conflicts",
      "Custom API connections where no ready-made connector exists",
      "Alerts for failed or conflicting transfers",
    ],
    workflow: {
      title: "A business event updating connected systems",
      scenario: "A signed agreement needs to reach several systems.",
      steps: [
        { kind: "trigger", label: "Event approved", detail: "A record is approved or a document is signed." },
        { kind: "system", label: "Data validated", detail: "Required fields are checked and formats normalized." },
        { kind: "system", label: "Systems updated", detail: "The CRM and operations tools are updated in the agreed order." },
        { kind: "human", label: "Exceptions reviewed", detail: "Failed or conflicting updates are flagged for a person." },
        { kind: "output", label: "Records consistent", detail: "Every system reflects the same, traceable change." },
      ],
    },
    receives: [
      "A data-flow map showing which system owns each record",
      "Working integrations with error handling",
      "Monitoring and alerts with a named owner",
      "Documentation for ongoing operation",
    ],
    oversight: [
      "Conflicting records are held for review rather than overwritten.",
      "Failed transfers raise an alert instead of failing silently.",
    ],
  },
  {
    id: "document-knowledge",
    name: "Document and knowledge workflows",
    interest: "business-automation",
    summary:
      "Document intake, classification and extraction, plus search across your own documents, with source citations and a review step.",
    problem:
      "Important information sits in contracts, reports, forms and guides that are slow to read and hard to search. Staff re-read the same documents to answer the same questions, and data trapped in PDFs rarely reaches the systems that need it without manual retyping.",
    builds: [
      "Document intake from email, uploads or shared folders",
      "Classification and extraction of named fields, with confidence levels",
      "Search that answers from your documents and shows the source passage",
      "Review queues for anything the system is unsure about",
    ],
    workflow: {
      title: "A business document turned into structured information",
      scenario: "An agreement or application form arrives for processing.",
      steps: [
        { kind: "trigger", label: "Document received", detail: "A file arrives by email, upload or shared folder." },
        { kind: "ai", label: "Classified", detail: "The document type is identified so the right fields are expected." },
        { kind: "ai", label: "Fields extracted", detail: "Key details are extracted with a confidence level for each." },
        { kind: "human", label: "Review queue", detail: "Low-confidence or missing fields are checked by a person." },
        { kind: "output", label: "Structured record", detail: "Approved data is written to the target system, linked to its source." },
      ],
    },
    receives: [
      "An indexed document collection with access rules",
      "Extraction workflows and a review queue",
      "Accuracy measured on a sample of your own documents",
      "Notes on known limits and where review remains necessary",
    ],
    oversight: [
      "Extracted data passes a review step before it is written anywhere important.",
      "When your documents do not contain an answer, the system says so instead of guessing.",
    ],
  },
  {
    id: "custom-internal-tools",
    name: "Custom AI-enabled internal tools",
    interest: "agentic-ai",
    summary:
      "Focused internal applications with AI features, scoped around one measurable outcome and built to be tested, monitored and maintained.",
    problem:
      "Some problems are specific to how a business works, and off-the-shelf tools cover only the general case. Prototypes are easy to make and hard to rely on: many that impress in a demonstration fail in daily use because they were never tested properly or designed to be maintained.",
    builds: [
      "Internal applications built around a specific workflow and its data",
      "AI features added only where they help",
      "A scoped prototype before any larger build",
      "Automated tests, monitoring and access control",
    ],
    workflow: {
      title: "From a defined problem to a maintained system",
      scenario: "A business has a specific problem that existing tools do not address.",
      steps: [
        { kind: "trigger", label: "Problem defined", detail: "One problem and one measurable outcome are agreed." },
        { kind: "system", label: "Scoped prototype", detail: "A small working version tests whether the approach is viable." },
        { kind: "human", label: "Evaluated", detail: "You test it on real cases and decide whether to proceed." },
        { kind: "system", label: "Hardened", detail: "Tests, monitoring, error handling and access control are added." },
        { kind: "output", label: "Handed over", detail: "Documentation and support arrangements are agreed." },
      ],
    },
    receives: [
      "A scoped application specification",
      "A working application with automated tests",
      "Monitoring and logging",
      "The code and documentation needed to maintain it",
    ],
    oversight: [
      "A prototype stage lets you stop early if the approach does not work.",
      "Access follows the roles and accounts you already use.",
    ],
  },
];

export const AI_FAQ = [
  {
    question: "What is an AI agent, and how is it different from a chatbot?",
    answer:
      "A chatbot answers messages. An AI agent works through a defined task across several steps and can take actions in the tools it has been given, such as gathering data or preparing a record. Our agents have a written scope and stop for a person before consequential actions.",
  },
  {
    question: "Is every project an AI project?",
    answer:
      "No. Where the rules are clear, ordinary deterministic automation is the better choice because it is cheaper and more predictable. We add AI only where it helps, such as reading unstructured messages or documents.",
  },
  {
    question: "Can it work with the tools we already use?",
    answer:
      "Usually, if the tools provide API or mailbox access. We confirm this during the workflow assessment, before proposing a design. If a tool cannot support what you need, we say so and explain the options.",
  },
  {
    question: "Which AI models do you use?",
    answer:
      "We choose per project, based on the task, data sensitivity, cost and your preferences. Where data is sensitive, we agree acceptable providers and settings with you before processing anything.",
  },
  {
    question: "Will customers know they are receiving an automated reply?",
    answer: "That is your decision, and we recommend being open about it. We can label automated messages and make it easy to reach a person.",
  },
  {
    question: "What does it cost to run?",
    answer:
      "Model usage and hosted tools have ongoing costs that depend on volume. We estimate them during solution design, so you can see them before any build begins.",
  },
];
