export type InsightCategory =
  | "AI Engineering"
  | "Agentic Systems"
  | "Workflow Automation"
  | "Software Engineering"
  | "Product Development"
  | "Company Updates";

export interface Article {
  slug: string;
  title: string;
  category: InsightCategory;
  date: string; // ISO date
  excerpt: string;
  body: string[];
}

export const articles: Article[] = [
  {
    slug: "what-makes-an-agent-actually-agentic",
    title: "What Makes an AI Agent Actually Agentic",
    category: "Agentic Systems",
    date: "2026-09-02",
    excerpt:
      "Calling something an agent doesn't make it one. Here's the distinction we design around: the ability to plan, act across multiple steps, and know when to stop and ask.",
    body: [
      "Most products labeled \"AI agents\" today are a single prompt with a system message and a tool or two attached. That's useful, but it isn't agentic in the sense that matters for real operational work: the ability to hold a goal across multiple steps, decide what to do next based on what just happened, and recognize when a decision needs a human before it proceeds.",
      "A genuinely agentic system needs three things working together. First, state: the system has to remember what it has already done and why, not just the last message in a conversation. Second, tool access with consequences: an agent that can only generate text isn't doing agentic work, but an agent that can take real actions needs real guardrails around which actions require approval. Third, a stopping condition: the system needs a clear definition of done, and an equally clear definition of when it's uncertain enough to escalate rather than guess.",
      "In practice, this changes how we scope agent projects. Instead of starting with \"what can the model do,\" we start with \"what does this process actually require to run end to end,\" then work out which parts can run autonomously and which parts need a person in the loop. The result is slower to build than a chatbot wrapper, but it's the difference between a demo and a system a business can actually depend on.",
    ],
  },
  {
    slug: "approval-steps-belong-inside-the-workflow",
    title: "Why Approval Steps Belong Inside Agent Workflows, Not Around Them",
    category: "Agentic Systems",
    date: "2026-09-18",
    excerpt:
      "Bolting a review step onto the outside of an automated process is easy to get wrong. Approval needs to be a first-class part of the workflow design, not an afterthought.",
    body: [
      "A common pattern we see when teams first automate a process: build the automation, then add a review step at the end so a human can catch mistakes before anything ships. It feels safe, but it quietly defeats the purpose of automating in the first place, because now every output still needs a full human review, just with extra steps in between.",
      "The alternative is to design approval into the workflow itself, at the specific points where a wrong decision would actually be costly, rather than at the end of every run. That means identifying which steps are low-risk and reversible (safe to let the system execute) and which steps are high-risk or hard to undo (where a person should confirm before anything happens). This is a design decision made process by process, not a blanket rule.",
      "Done well, this gets you most of the speed benefit of automation with the actual safety benefit of human oversight, because the people reviewing the work are looking at the few decisions that matter instead of rubber-stamping everything.",
    ],
  },
  {
    slug: "choosing-what-to-automate-first",
    title: "Choosing What to Automate First",
    category: "Workflow Automation",
    date: "2026-10-06",
    excerpt:
      "Automate the wrong process first and you'll spend months building something nobody trusts. A simple way to prioritize what's actually worth automating.",
    body: [
      "When a team decides to invest in automation, the instinct is often to start with the most painful process. That's not always the right starting point. The most painful process is often painful because it's inconsistent, under-documented, or politically sensitive, all of which make it a hard first project.",
      "We look at three things instead: how repeatable the process actually is, how well-defined the rules are (even if those rules live in someone's head rather than a document), and how reversible a mistake would be. A process that's highly repeatable, has clear-enough rules, and has low-stakes failure modes is a strong first candidate, even if it isn't the most painful one on the list.",
      "Starting there does two things. It gets a working system into production faster, which builds internal confidence in automation as a strategy. And it gives you a template, built on a real process, that makes the second and third automation projects faster and lower-risk than the first.",
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}
