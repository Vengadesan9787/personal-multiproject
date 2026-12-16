# Project 3 — Accessible & Reusable Component Library

A React and TypeScript component showcase built with Vite, Tailwind CSS, Vitest, and Storybook. It demonstrates reusable primitives, shared design tokens, keyboard behavior, and accessible markup.

## Components

| Component | Purpose |
| --- | --- |
| Button | Primary, secondary, danger, and ghost variants; sizes; loading; icons |
| Input | Labels, helper text, error text, and focus states |
| ToggleSwitch | Accessible checked state with keyboard-friendly interaction |
| Dropdown | Selectable options, active option state, outside-click closing |
| Modal | Dialog semantics, ESC close, body scroll lock, and close action |
| Table | Generic typed columns, custom renderers, and empty state |

Shared Tailwind class collections for colors and sizes live in `src/tokens/designTokens.ts`.

## Technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- Storybook 8
- Vitest
- Lucide React
- `clsx` and `tailwind-merge`

## Requirements

- Node.js 18 or newer
- npm

## Getting Started

From this directory:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

Launch Storybook separately:

```bash
npm run storybook
```

Storybook is available on `http://localhost:6006` by default.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the component showcase |
| `npm run build` | Type-check and create a production build |
| `npm run test` | Run Vitest once |
| `npm run storybook` | Start Storybook on port 6006 |
| `npm run build-storybook` | Build the static Storybook site |

## Project Structure

```text
src/
├── App.tsx                 # Interactive component showcase
├── components/
│   ├── Button/
│   ├── Dropdown/
│   ├── FormControl/
│   ├── Input/
│   ├── Modal/
│   └── Table/
└── tokens/
    └── designTokens.ts     # Shared Tailwind-based token classes
```

## Usage Example

```tsx
import { Button } from "./components/Button/Button";

export function SaveAction() {
  return (
    <Button variant="primary" size="md">
      Save changes
    </Button>
  );
}
```

## Accessibility Notes

- Interactive controls use semantic HTML and visible focus styles.
- Modals use `role="dialog"` and `aria-modal="true"`.
- Modal closing is supported through the close button, backdrop area, and Escape key.
- Labels and validation text are associated with form controls in component usage.
- Components should be reviewed with a screen reader and browser accessibility tooling when integrated into an application.
