# Project 3 — Accessible & Reusable Component Library

A React and TypeScript component showcase built with Vite, Tailwind CSS, Vitest, and Storybook. It demonstrates reusable primitives, shared design tokens, keyboard behavior, and accessible markup.

The additions are built on the repository's existing dependency versions; no dependency upgrade is required to use them.

## Components

| Component | Purpose |
| --- | --- |
| Button | Primary, secondary, danger, and ghost variants; sizes; loading; icons |
| Input | Labels, helper text, error text, and focus states |
| ToggleSwitch | Accessible checked state with keyboard-friendly interaction |
| Dropdown | Selectable options, active option state, outside-click closing |
| Modal | Dialog semantics, Escape close, body scroll lock, and close action |
| Drawer | Side panel with dialog semantics, Escape/backdrop dismissal, focus handling, and body scroll lock |
| Toast | Provider-based success, error, and info notifications with auto-dismiss |
| Tabs | Controlled tabs with ARIA relationships and arrow/Home/End keyboard navigation |
| Tooltip | Hover/focus tooltip with accessible description |
| SearchableSelect | Filterable options with keyboard selection and disabled options |
| DatePicker | Native date input with label and validation/helper text support |
| Pagination | Accessible page navigation with disabled boundary controls |
| Table | Generic typed columns, global text filtering, sortable values, custom renderers, and empty state |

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
│   ├── Button/             # Variants, sizes, loading state
│   ├── DatePicker/
│   ├── Drawer/
│   ├── Dropdown/
│   ├── FormControl/
│   ├── Input/
│   ├── Modal/
│   ├── Pagination/
│   ├── SearchableSelect/
│   ├── Table/
│   ├── Tabs/
│   ├── Toast/
│   └── Tooltip/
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

For notifications, wrap the application with `ToastProvider`, then call `useToast()` inside a descendant:

```tsx
import { ToastProvider, useToast } from "./components/Toast/Toast";

function SaveButton() {
  const { notify } = useToast();
  return (
    <button onClick={() => notify({ title: "Saved", variant: "success" })}>
      Save
    </button>
  );
}

export function App() {
  return <ToastProvider><SaveButton /></ToastProvider>;
}
```

`Table` filters all visible column values by default. Key-based columns sort automatically; for a custom-rendered column, provide `sortValue` and/or `searchValue` to define the underlying data used for sorting and filtering.

## Accessibility Notes

- Interactive controls use semantic HTML and visible focus styles.
- Modals and drawers use `role="dialog"` and `aria-modal="true"`; drawers restore focus and constrain Tab navigation while open.
- Dialogs can be dismissed with Escape; drawers can also be dismissed from the backdrop.
- Tabs expose tablist/tab/tabpanel relationships and keyboard navigation.
- Notifications use live regions, and tooltips expose descriptions to assistive technology.
- Inputs expose associated labels, helper text, and validation state.
- Components should be reviewed with a screen reader and browser accessibility tooling when integrated into an application.
