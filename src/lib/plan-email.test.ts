import { describe, expect, it } from "vitest";

import type { Outing } from "@/data/vibetrip";
import { buildPlanMailto } from "./plan-email";

const outing: Outing = {
  id: "plage",
  name: "Journée à la plage",
  kind: "Simple",
  pricePerPerson: 1500,
  region: "Béjaïa",
  duration: "1 journée",
};

describe("plan email", () => {
  it("builds a mailto link containing the plan details", () => {
    const mailto = buildPlanMailto({
      outing,
      estimate: { perPerson: 1500, total: 6000, budgetGap: 500, withinBudget: true },
      participants: 4,
      budgetPerPerson: 2000,
      firstName: "Amina",
      email: "amina@example.test",
    });
    const body = new URL(mailto).searchParams.get("body") ?? "";

    expect(mailto.startsWith("mailto:amina%40example.test?subject=")).toBe(true);
    expect(body).toContain("Journée à la plage (Béjaïa)");
    expect(body).toContain("Durée estimée : 1 journée");
    expect(body).toContain("Participants : 4");
    expect(body).toContain("Total indicatif");
    expect(body).toContain("Ton budget");
  });

  it("omits optional lines when no budget or duration is available", () => {
    const mailto = buildPlanMailto({
      outing: { ...outing, duration: undefined },
      estimate: { perPerson: 1500, total: 1500, budgetGap: null, withinBudget: null },
      participants: 1,
      budgetPerPerson: null,
      firstName: "",
      email: "test@example.test",
    });
    const body = new URL(mailto).searchParams.get("body") ?? "";

    expect(body).not.toContain("Durée estimée");
    expect(body).not.toContain("Ton budget");
    expect(body).toContain("Participants : 1");
  });
});
