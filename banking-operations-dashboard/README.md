# Enterprise Banking Operations Dashboard

A React and TypeScript banking operations demonstration built with Vite and Tailwind CSS. The application uses an in-memory application context and mock data to provide a dashboard for accounts, transactions, transfers, and spending analytics.

## Features

- Account summary cards for balances, account types, and status
- Cash-flow trend and spending-category visualizations with Recharts
- Transaction search and category/status filters
- Transaction detail modal
- Two-step external wire-transfer form with review and confirmation
- Balance and transaction updates held in React state
- Vitest coverage for filtering and transfer validation behavior

## Technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- React Context
- TanStack React Query
- Recharts
- Lucide React
- Vitest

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

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run test` | Run the Vitest suite once |
| `npm run lint` | Run ESLint for TypeScript and TSX files |

## Application Structure

```text
src/
├── App.tsx                 # Main tabs and application composition
├── context/AppContext.tsx  # In-memory account and transaction state
├── components/
│   ├── dashboard/          # Account summaries, trends, quick actions
│   ├── transactions/       # Filters, table, and detail modal
│   ├── transfers/          # Transfer form and review state
│   ├── analytics/          # Spending visualization
│   └── ui/                 # Shared UI primitives
├── mock/                   # Mock banking data
├── tests/                  # Domain behavior tests
├── mockData.ts             # Additional demo data
└── types.ts                # Account, transaction, and beneficiary types
```

## Data Behavior

The dashboard is a frontend demonstration. Accounts, beneficiaries, and transactions start from mock data and are stored only in memory:

- A confirmed transfer creates a debit transaction.
- The source account balance is reduced by the transfer amount.
- Reloading the page resets all in-memory changes.
- No real banking API or persistent database is used.

## Testing

Run the focused unit suite with:

```bash
npm run test
```

Tests cover transaction filtering behavior and transfer amount/balance validation.
