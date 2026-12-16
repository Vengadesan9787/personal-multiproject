import { describe, expect, it } from "vitest";
import { createChangeLens } from "../src/index.js";

describe("ChangeLens", () => {
  it("throws when a baseline does not exist", () => {
    const lens = createChangeLens();
    expect(() => lens.compare("missing", {})).toThrow(/No snapshot found/);
  });

  it("does not mutate the baseline during analysis", () => {
    const lens = createChangeLens();
    lens.track("account", { status: "active" });
    const next = { status: "suspended" };

    lens.analyze("account", next);
    expect(lens.compare("account", next)).toHaveLength(1);
  });

  it("clones the baseline to protect against caller mutation", () => {
    const lens = createChangeLens();
    const input = { status: "active" };
    lens.track("account", input);
    input.status = "suspended";

    expect(lens.compare("account", { status: "active" })).toEqual([]);
  });

  it("rejects circular snapshots", () => {
    const lens = createChangeLens();
    const circular: Record<string, unknown> = {};
    circular.self = circular;

    expect(() => lens.track("bad", circular)).toThrow(/Circular snapshots/);
  });

  it("reset replaces the baseline", () => {
    const lens = createChangeLens();
    lens.track("account", { status: "active" });
    lens.reset("account", { status: "suspended" });

    expect(lens.compare("account", { status: "suspended" })).toEqual([]);
  });

  it("ignores metadata and reports impacted features", () => {
    const lens = createChangeLens({ ignore: ["metadata.requestId"] });
    lens.track("customer-123", {
      customer: { status: "active", address: { city: "Chennai" } },
      metadata: { requestId: "1" }
    });

    lens.registerFeature("StatusBanner", ["customer.status"]);
    lens.registerFeature("AddressCard", ["customer.address"]);

    const report = lens.analyze("customer-123", {
      customer: { status: "suspended", address: { city: "Chennai" } },
      metadata: { requestId: "2" }
    });

    expect(report.changes.map((change) => change.path)).toEqual(["customer.status"]);
    expect(report.affectedFeatures).toEqual([
      { feature: "StatusBanner", matchedPaths: ["customer.status"] }
    ]);
  });
});
