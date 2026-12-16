# Enterprise Frontend Quality Engineering (Project 4)

A React quality-engineering sample that demonstrates Playwright page objects, cross-browser E2E coverage, static checks, and CI-oriented reporting. It includes a mock login portal, searchable customer registry, and customer onboarding form.

## Features

- Mock authentication and logout flow
- Customer search and status filtering
- Validated customer creation form
- Page Object Model classes for UI interactions
- Authentication, navigation, and form E2E suites
- Chromium, Firefox, WebKit, and Mobile Chrome Playwright projects
- HTML, JSON, and list reporting
- CI quality-gate workflow configuration

## Technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Playwright Test
- ESLint
- GitHub Actions

## Requirements

- Node.js 18 or newer
- npm

## Getting Started

From this directory:

```bash
npm install
npx playwright install
npm run dev
```

The Playwright configuration starts Vite automatically for tests and expects the application at `http://localhost:3000`.

## Demo Credentials

Use the credentials below to access the authenticated dashboard:

```text
Email: qa.engineer@company.com
Password: SecurePass123!
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |
| `npm run test:e2e` | Run the Playwright suite |
| `npm run test:e2e:ui` | Open the Playwright interactive runner |
| `npm run test:e2e:report` | Open the generated HTML report |

## Running Tests

Run the complete cross-browser matrix:

```bash
npm run test:e2e
```

Run one browser or a single test file:

```bash
npx playwright test --project=chromium
npx playwright test e2e/auth.spec.ts
```

Playwright captures traces on the first retry and screenshots/videos for failures. The HTML report is written to `playwright-report/`; JSON results are written to `test-results/test-results.json`.

## Test Structure

```text
e2e/
├── auth.spec.ts
├── navigation.spec.ts
├── customerForm.spec.ts
└── pages/
    ├── LoginPage.ts
    ├── DashboardPage.ts
    └── CustomerFormPage.ts
```

See [TEST_STRATEGY.md](./TEST_STRATEGY.md) for the test architecture and quality-gate strategy.

## Data and Security Notice

Authentication and customer records are mock frontend state only. Credentials are intentionally embedded for demonstration and must not be treated as real secrets or reused as a production authentication implementation.
