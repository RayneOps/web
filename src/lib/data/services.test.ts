import { describe, expect, it } from "vitest";

import { serviceInterests } from "@/lib/validations/contact";

import { getService, services } from "./services";

describe("service data", () => {
  it("finds a service by slug", () => {
    expect(getService("workflow-automation")?.name).toBe(
      "Business Process & Workflow Automation",
    );
  });

  it("returns undefined for an unknown slug", () => {
    expect(getService("not-a-real-service")).toBeUndefined();
  });

  it("every service has deliverables, example workflows, and a who-for list", () => {
    for (const service of services) {
      expect(service.deliverables.length).toBeGreaterThan(0);
      expect(service.exampleWorkflows.length).toBeGreaterThan(0);
      expect(service.whoFor.length).toBeGreaterThan(0);
    }
  });

  it("every service name has a matching option in the contact form's service interest list", () => {
    for (const service of services) {
      expect(serviceInterests).toContain(service.name);
    }
  });
});
