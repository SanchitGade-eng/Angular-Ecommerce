# Developer Implementation Log — Angular 16

**Agent:** Amelia 💻  
**Branch:** `migration/angular-16`  
**Status:** ✅ Complete (pending merge to `main`)

---

## Commands executed

```bash
git checkout -b migration/angular-16

# Phase 1 — ESLint peers
# package.json: eslint ^10.4.0 → ^8.57.0
npm install --legacy-peer-deps

# Phase 2–3 — Core + angular-eslint together (fixes peer blocker)
npx ng update @angular/core@16 @angular/cli@16 @angular-eslint/schematics@16 --allow-dirty

# Phase 3 — Material
npx ng update @angular/material@16 --allow-dirty

# Phase 4 — NgRx (manual; ng update @ngrx/store targeted v21)
npm install @ngrx/store@^16.3.0 @ngrx/effects@^16.3.0 @ngrx/entity@^16.3.0 @ngrx/store-devtools@^16.3.0 --legacy-peer-deps

# Phase 5 — ngx v16
npm install ngx-spinner@^16.0.0 ngx-mask@^16.0.0 ngx-infinite-scroll@^16.0.0 --legacy-peer-deps
```

---

## Package changes

| Package | Before (v15) | After (v16) |
|---------|----------------|-------------|
| @angular/core | 15.2.10 | 16.2.12 |
| @angular/cli | 15.2.11 | 16.2.16 |
| @angular/material | 15.2.9 | 16.2.14 |
| @angular-eslint/* | 15.2.1 | 16.3.1 |
| @ngrx/store | 15.4.0 | 16.3.x |
| zone.js | 0.12.0 | 0.13.3 |
| eslint | 10.4.0 | 8.39.0 |
| ngx-spinner | 15.0.1 | 16.x |
| ngx-mask | 15.2.3 | 16.x |
| ngx-infinite-scroll | 15.0.0 | 16.x |

**Deferred (still on v15-compatible versions):** ng2-charts@4.1.1, ngx-image-zoom@2.1.0 — build passes; smoke-test product detail + admin charts.

---

## Migrations applied (schematics)

- `@angular-eslint` — `.eslintrc.json` updated
- `@angular/core` — removed deprecated `CanActivate` / `Resolve` implements from guards/resolver
- `@angular/material` — v16 (no file changes)

---

## Code fixes (post-upgrade)

| File | Change |
|------|--------|
| `cart-sidebar.component.ts/html` | `@Output() close` → `sidebarClose` (angular-eslint no-output-native) |
| `main-layout.component.html` | `(sidebarClose)` binding |
| `header.component.html` | Fix negated async for matBadgeHidden |
| `auth.service.spec.ts` | HttpTestingController + fakeAsync/tick |
| `product.service.spec.ts` | HttpTestingController + fakeAsync/tick |
| `product-card.component.spec.ts` | Declare TruncatePipe, CurrencyFormatPipe, HighlightDirective |

---

## Gates

| Gate | Result |
|------|--------|
| `npm run build:prod` | ✅ PASS |
| `npm run test:ci` | ✅ 28/28 PASS |
| `npm run lint` | ✅ PASS (11 warnings, 0 errors) |

---

## Handoff to QA

Branch: `migration/angular-16` — ready for smoke checklist in `04-qa-validation-report.md`.
