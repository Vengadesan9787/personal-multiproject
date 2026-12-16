import type { Change, FeatureImpact } from "./types.js";

export class DependencyGraph {
  private readonly dependencies = new Map<string, Set<string>>();

  register(feature: string, paths: string[]): void {
    if (!feature.trim()) {
      throw new Error("Feature name cannot be empty");
    }
    for (const path of paths) {
      if (!path.trim()) {
        throw new Error("Dependency paths cannot be empty");
      }
    }
    this.dependencies.set(feature, new Set(paths));
  }

  analyze(changes: Change[]): FeatureImpact[] {
    const impacts: FeatureImpact[] = [];

    for (const [feature, paths] of this.dependencies) {
      const matchedPaths = changes
        .filter((change) =>
          [...paths].some((dependency) => this.isRelated(change.path, dependency))
        )
        .map((change) => change.path);

      if (matchedPaths.length > 0) {
        impacts.push({
          feature,
          matchedPaths: [...new Set(matchedPaths)]
        });
      }
    }

    return impacts;
  }

  private isRelated(changedPath: string, dependency: string): boolean {
    return (
      changedPath === dependency ||
      changedPath.startsWith(`${dependency}.`) ||
      dependency.startsWith(`${changedPath}.`)
    );
  }
}
