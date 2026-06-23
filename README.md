# Enterprise E-Commerce (Angular 20)

Production-style **frontend-only** Angular 15 enterprise application built for **Angular 15 → Angular 21 migration** learning. Includes intentional technical debt, legacy patterns, Jasmine/Karma tests, and many third-party libraries.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Angular 20, TypeScript 5.8 |
| UI | Angular Material, SCSS |
| State | NgRx (Store, Effects, Entity patterns) |
| HTTP | Mock JSON + RxJS `delay()` |
| Testing | Jasmine + Karma (legacy setup) |
| Linting | ESLint + TSLint (dual config) |

### Third-Party Libraries (migration complexity)

- `ngx-toastr`, `ngx-spinner`, `ngx-pagination`, `ngx-mask`
- `ngx-infinite-scroll`, `ngx-image-zoom`, `ngx-skeleton-loader`
- `chart.js` + `ng2-charts`, `moment.js`
- `@zxing/browser` (barcode/QR scanner)
- Razorpay payment **simulation** (no real API)

## Features

- **Auth** — Login, Register, Forgot Password, JWT mock, guards, interceptors, localStorage session
- **Products** — Listing, detail, gallery, search/filter/sort, pagination, wishlist, ratings
- **Cart** — Add/remove/update, sidebar, coupons, localStorage persistence
- **Checkout** — Multi-step wizard, address forms, payment simulation
- **Scanner** — Webcam barcode/QR via ZXing, add to cart by barcode
- **Admin** — Product CRUD, users, orders, analytics charts, inventory alerts

## Project Structure

```
src/app/
├── core/           # Singleton services, guards, interceptors, resolvers
├── shared/         # Shared module, pipes, directives, UI components
├── layout/         # Shell: header, sidebar, footer, cart sidebar
├── auth/           # Lazy auth module
├── products/       # Lazy products module
├── cart/           # Lazy cart module
├── checkout/       # Lazy checkout module
├── scanner/        # Lazy scanner module
├── admin/          # Lazy admin module
├── features/payment/
├── store/          # NgRx: auth, cart, products, orders
└── models/
```

## Quick Start

### Prerequisites

- Node.js 20.19+ (22 recommended)
- npm 8+

### Install & Run

```bash
cd enterprise-ecommerce
npm install --legacy-peer-deps
npm start
```

Open http://localhost:4200

### Mock Users

| Email | Password | Role |
|-------|----------|------|
| admin@enterprise.com | Admin@123 | admin |
| manager@enterprise.com | Manager@123 | manager |
| customer@enterprise.com | Customer@123 | customer |

### Mock Coupons

`SAVE10`, `ENTERPRISE20`, `WELCOME15`

### Sample Barcodes (scanner)

`8901234567890` — Enterprise Pro Laptop  
`8901234567899` — Portable SSD 2TB

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Dev server |
| `npm run build:prod` | Production build |
| `npm test` | Karma watch mode |
| `npm run test:ci` | Headless CI tests |
| `npm run lint` | ESLint (Angular ESLint) |
| `npm run lint:tslint` | Legacy TSLint |
| `npm run docker:build` | Docker image |
| `npm run docker:run` | docker-compose on port 4200 |

## Docker

```bash
docker build -t enterprise-ecommerce:15 .
docker run -p 4200:80 enterprise-ecommerce:15
# or
docker-compose up -d
```

## Testing (Jasmine/Karma)

Tests intentionally use **legacy patterns** for Jest migration practice:

- `done()` callbacks instead of `fakeAsync`
- `NO_ERRORS_SCHEMA` to skip child dependencies
- `jasmine.createSpy` manual mocks
- Disabled Jasmine random order in `karma.conf.js`
- Some fragile/order-dependent specs

## Migration Pain Points (Intentional)

- Module-heavy NgModule architecture (no standalone components)
- Constructor-based app initialization in `AppModule`
- Dual ESLint + TSLint configuration
- `moment.js` CommonJS dependency
- Legacy RxJS subscribe patterns in places
- `@zxing` peer dependency conflicts (`--legacy-peer-deps`)
- Karma + `require.context` test entry
- Separate `polyfills.ts` legacy file
- TSLint + Codelyzer (deprecated) retained

## NgRx State

| Feature | State |
|---------|-------|
| auth | user, token, session |
| cart | items, coupons |
| products | list, filters, wishlist |
| orders | orders, payment processing |

## Angular 15 → 21 Migration Program

This repo is upgraded **one major version at a time** to [GitHub main](https://github.com/SanchitGade-eng/Angular-Ecommerce), with tags `angular-15-baseline` … `angular-21`.

| Document | Description |
|----------|-------------|
| [docs/migration/README.md](docs/migration/README.md) | Migration hub & agent roster |
| [docs/migration/PROGRAM-incremental-migration-15-to-21.md](docs/migration/PROGRAM-incremental-migration-15-to-21.md) | Git workflow + BMAD agent pipeline |
| [docs/migration/MASTER-angular-15-to-21-migration.md](docs/migration/MASTER-angular-15-to-21-migration.md) | Consolidated migration bible |

**Current version:** Angular 20 on branch `migration/angular-20` (merge to `main` + tag `angular-20` when ready).

## License

Internal enterprise migration training project.
