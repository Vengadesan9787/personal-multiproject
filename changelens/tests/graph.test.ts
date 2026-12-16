import { describe, expect, it } from "vitest";
import { DependencyGraph } from "../src/graph.js";
import type { Change } from "../src/types.js";

describe("DependencyGraph", () => {
  it("reports only features with overlapping dependencies", () => {
    const graph = new DependencyGraph();
    graph.register("StatusBanner", ["customer.status"]);
    graph.register("CreditPanel", ["customer.creditLimit", "customer.status"]);
    graph.register("AddressCard", ["customer.address"]);

    const changes: Change[] = [{
      path: "customer.status",
      type: "updated",
      before: "active",
      after: "suspended"
    }];

    expect(graph.analyze(changes)).toEqual([
      { feature: "StatusBanner", matchedPaths: ["customer.status"] },
      { feature: "CreditPanel", matchedPaths: ["customer.status"] }
    ]);
  });

  it("matches parent changes to nested dependencies", () => {
    const graph = new DependencyGraph();
    graph.register("CustomerCard", ["customer.address.city"]);

    expect(graph.analyze([{
      path: "customer.address",
      type: "updated",
      before: { city: "Chennai" },
      after: { city: "Pune" }
    }])).toEqual([
      { feature: "CustomerCard", matchedPaths: ["customer.address"] }
    ]);
  });

  it("validates names and paths", () => {
    const graph = new DependencyGraph();
    expect(() => graph.register(" ", ["a"])).toThrow();
    expect(() => graph.register("Feature", [" "])).toThrow();
  });
});
