import { cloneSnapshot, diffSnapshots } from "./diff.js";
import { DependencyGraph } from "./graph.js";
import type { ChangeLens, ChangeLensOptions, ImpactReport } from "./types.js";

export type * from "./types.js";

export function createChangeLens(options: ChangeLensOptions = {}): ChangeLens {
  const snapshots = new Map<string, unknown>();
  const graph = new DependencyGraph();

  function getSnapshot(key: string): unknown {
    if (!snapshots.has(key)) {
      throw new Error(`No snapshot found for "${key}". Call track() first.`);
    }
    return snapshots.get(key);
  }

  function compare(key: string, next: unknown) {
    return diffSnapshots(getSnapshot(key), next, options);
  }

  return {
    track(key, snapshot) {
      snapshots.set(key, cloneSnapshot(snapshot));
    },

    compare,

    registerFeature(feature, dependencies) {
      graph.register(feature, dependencies);
    },

    analyze(key, next): ImpactReport {
      const changes = compare(key, next);
      return {
        changes,
        affectedFeatures: graph.analyze(changes)
      };
    },

    reset(key, snapshot) {
      snapshots.set(key, cloneSnapshot(snapshot));
    }
  };
}
