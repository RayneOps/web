import { describe, expect, it } from "vitest";

import { HERO_STEPS } from "@/components/diagrams/hero-diagram";
import { AI_OFFERINGS } from "@/lib/data/ai-automation";
import { GTM_EXAMPLE_WORKFLOW } from "@/lib/data/gtm";

const STRUCTURE = ["trigger", "system", "ai", "ai", "human", "output"];

describe("the homepage workflows share one six-step structure", () => {
  it.each([
    ["hero diagram", HERO_STEPS],
    ["enquiry example", AI_OFFERINGS.find((offering) => offering.id === "customer-enquiry-automation")!.workflow.steps],
    ["GTM example", GTM_EXAMPLE_WORKFLOW.steps],
  ])("%s", (_name, steps) => {
    expect(steps.map((step) => step.kind)).toEqual(STRUCTURE);
    for (const step of steps) {
      expect(step.label.length).toBeGreaterThan(3);
      expect(step.detail.length).toBeGreaterThan(5);
    }
  });
});
