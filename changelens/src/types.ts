export type ChangeType = "added" | "removed" | "updated";

export interface Change {
  /** Dot-separated path to the changed value. */
  path: string;
  type: ChangeType;
  before: unknown;
  after: unknown;
}

export interface ChangeLensOptions {
  /**
   * Dot-separated paths to exclude from reports.
   * Ignoring "metadata" also ignores "metadata.requestId".
   */
  ignore?: string[];
}

export interface FeatureImpact {
  feature: string;
  /** Changed paths that overlap this feature's registered dependencies. */
  matchedPaths: string[];
}

export interface ImpactReport {
  changes: Change[];
  affectedFeatures: FeatureImpact[];
}

export interface ChangeLens {
  /** Store a defensive copy of the baseline snapshot. */
  track(key: string, snapshot: unknown): void;
  /** Compare a candidate against the stored baseline without changing it. */
  compare(key: string, next: unknown): Change[];
  /** Register or replace a feature's dot-separated data dependencies. */
  registerFeature(feature: string, dependencies: string[]): void;
  /** Return changes and the features whose dependencies overlap those changes. */
  analyze(key: string, next: unknown): ImpactReport;
  /** Replace the baseline snapshot. */
  reset(key: string, snapshot: unknown): void;
}
