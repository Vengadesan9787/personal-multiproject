import { describe, expect, it } from "vitest";
import { diffSnapshots } from "../src/diff.js";

describe("diffSnapshots", () => {
  it("detects nested updates", () => {
    expect(diffSnapshots({ customer: { status: "active" } },
      { customer: { status: "suspended" } })).toEqual([
      { path: "customer.status", type: "updated", before: "active", after: "suspended" }
    ]);
  });

  it("detects added and removed properties deterministically", () => {
    expect(diffSnapshots({ obsolete: true, name: "Test" },
      { name: "Test", active: true })).toEqual([
      { path: "obsolete", type: "removed", before: true, after: undefined },
      { path: "active", type: "added", before: undefined, after: true }
    ]);
  });

  it("ignores a path and its descendants", () => {
    expect(diffSnapshots(
      { status: "active", metadata: { requestId: "1", version: 1 } },
      { status: "suspended", metadata: { requestId: "2", version: 2 } },
      { ignore: ["metadata"] }
    ).map((change) => change.path)).toEqual(["status"]);
  });

  it("treats arrays as atomic values", () => {
    expect(diffSnapshots({ tags: ["a"] }, { tags: ["a", "b"] })).toEqual([
      { path: "tags", type: "updated", before: ["a"], after: ["a", "b"] }
    ]);
  });

  it("reports primitive root changes with an empty path", () => {
    expect(diffSnapshots("old", "new")).toEqual([
      { path: "", type: "updated", before: "old", after: "new" }
    ]);
  });
});
