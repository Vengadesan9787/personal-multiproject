# E-Commerce Storefront (Project 2)

An Angular 17 standalone-component storefront demonstration for browsing products, managing a cart, and completing a simulated checkout. It uses RxJS state streams, Angular Router, reactive forms, and Tailwind CSS.

## Features

- Product catalog with text search
- Category filtering and rating/price sorting
- Product stock states
- Reactive cart item count, quantity, subtotal, and removal controls
- Checkout route protection
- Reactive checkout form validation
- Simulated order confirmation and cart reset
- Jasmine/Karma unit tests for cart and guard behavior

## Technology

- Angular 17 standalone components
- TypeScript
- RxJS `BehaviorSubject` and `combineLatest`
- Angular Reactive Forms
- Angular Router
- Tailwind CSS
- Jasmine and Karma
- Lucide Angular

## Requirements

- Node.js 18 or newer
- npm
- Angular CLI 17 or a compatible local CLI

## Getting Started

From this directory:

```bash
npm install
npm run start
```

Open `http://localhost:4200` unless the CLI prints a different port.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run start` | Start the Angular development server |
| `npm run build` | Create a production build |
| `npm run watch` | Rebuild continuously in development mode |
| `npm run test` | Run Jasmine/Karma unit tests |

## Routes

| Path | Component | Behavior |
| --- | --- | --- |
| `/` | Catalog | Search, filter, sort, and add products |
| `/cart` | Cart | Update quantities, remove items, and view totals |
| `/checkout` | Checkout | Allowed only while the cart contains items |
| Other paths | Redirect | Redirect back to the catalog |

## Application Structure

```text
src/app/
├── components/
│   ├── catalog/       # Product search and filtering
│   ├── cart/          # Cart quantities and order summary
│   ├── checkout/      # Reactive checkout form
│   └── navbar/        # Application navigation and cart count
├── guards/            # Checkout route guard
├── models/            # Product, cart, and filter types
├── services/          # Reactive product and cart services
├── app.routes.ts      # Standalone route configuration
└── app.component.ts   # Root application shell
```

## State and Data Behavior

The catalog is provided by `ProductService` from mock in-memory records. `CartService` maintains cart items in a `BehaviorSubject` and exposes derived item-count and subtotal streams.

This project does not call a payment, inventory, or order-processing backend. Checkout is a UI demonstration, and refreshing the page resets the catalog filters and cart.
