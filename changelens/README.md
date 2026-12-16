# ChangeLens

ChangeLens is a framework-agnostic, TypeScript-first library for explainable change-impact analysis. It compares JSON-like snapshots and identifies registered features whose declared data dependencies overlap the detected changes.

The package combines a structural snapshot differ with an in-memory dependency graph, and is distributed as both ECMAScript and CommonJS modules with generated declarations.

## Features

- Nested object change detection with atomic array reporting
- Added, removed, and updated property reporting
- Configurable ignored paths
- Feature dependency registration
- Explainable change-impact reports
- Defensive snapshot copies for supported data
- No runtime dependencies
- Framework-agnostic core
- Optional Vite browser playground

## Requirements

- Node.js 18 or newer
- npm

## Install

```bash
npm install changelens-impact-core
```

The package name below is provisional until the package is published to the target npm registry.

## Quick start

```ts
import { createChangeLens } from "changelens-impact-core";

const lens = createChangeLens({
  ignore: ["metadata.requestId"]
});

lens.track("account", {
  customer: { status: "active" },
  metadata: { requestId: "req-100" }
});

lens.registerFeature("AccountStatusBanner", ["customer.status"]);

const report = lens.analyze("account", {
  customer: { status: "suspended" },
  metadata: { requestId: "req-101" }
});

console.log(report);
```

Example output:

```json
{
  "changes": [
    {
      "path": "customer.status",
      "type": "updated",
      "before": "active",
      "after": "suspended"
    }
  ],
  "affectedFeatures": [
    {
      "feature": "AccountStatusBanner",
      "matchedPaths": ["customer.status"]
    }
  ]
}
```

## API

- `createChangeLens(options?)` creates an isolated engine
- `track(key, snapshot)` captures a defensive baseline copy
- `compare(key, next)` compares a candidate against the baseline without replacing it
- `registerFeature(name, dependencies)` declares dot-separated feature dependencies
- `analyze(key, next)` returns structural changes and potentially affected features
- `reset(key, snapshot)` replaces a baseline

`ignore` paths exclude that path and descendants. For example, ignoring `metadata` also ignores `metadata.requestId`.

## Current limitations

- Arrays are treated as atomic values, not diffed item-by-item.
- Snapshots support plain objects, arrays, and primitive values.
- Circular references and class instances are unsupported.
- Dependency registration is manual.
- Impact reports identify potentially affected features; they do not decide whether a framework component must re-render.
- Dot-separated paths are ambiguous when object keys themselves contain dots.

## Run the browser playground

The repository includes a Vite-powered browser playground.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`). Edit the before/after JSON snapshots, adjust the feature dependency map, and select **Analyze impact**. The demo runs entirely in the browser and does not upload entered data.

## Development checks

```bash
npm run typecheck
npm run test
npm run build
npm run check
```

To create the library build, run `npm run build`. To build and preview the browser playground, run `npm run build:web` and `npm run preview`.

## Project Structure

```text
src/
├── diff.ts       # Snapshot cloning and structural diff
├── graph.ts      # Feature dependency graph and impact matching
├── index.ts      # Public ChangeLens API
└── types.ts      # Public types
tests/            # Core, diff, and graph tests
web/              # Browser playground
examples/         # Enterprise usage example
```

## Roadmap

- React and Redux adapters
- Dependency graph visualization
- API contract drift detection
- Performance benchmarks
- More advanced path and filtering rules

## Contributing

Issues, feature requests, benchmarks, and pull requests are welcome. Please include tests for behavioral changes.

## License

MIT
