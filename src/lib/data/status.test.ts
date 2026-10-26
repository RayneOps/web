import { describe, expect, it } from "vitest";

import { capabilitiesHeading } from "./status";

describe("capabilitiesHeading", () => {
  it("labels live products as having capabilities", () => {
    expect(capabilitiesHeading("live")).toBe("Capabilities");
  });

  it("labels beta products as having capabilities", () => {
    expect(capabilitiesHeading("beta")).toBe("Capabilities");
  });

  it("labels pre-release products as planned capabilities", () => {
    expect(capabilitiesHeading("in-development")).toBe("Planned capabilities");
    expect(capabilitiesHeading("private-alpha")).toBe("Planned capabilities");
    expect(capabilitiesHeading("coming-soon")).toBe("Planned capabilities");
  });
});
