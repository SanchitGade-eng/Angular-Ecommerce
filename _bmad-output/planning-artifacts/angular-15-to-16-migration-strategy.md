# Angular 15 → 16 Migration Strategy

**Project:** enterprise-ecommerce  
**Author:** Winston (System Architect)  
**Date:** 2026-05-22  
**Audience:** Sanchit, migration implementers  
**Status:** Approved for execution  

> **Program context:** This strategy is **Phase 1** of the incremental [15→21 program](../../../docs/migration/PROGRAM-incremental-migration-15-to-21.md). Version pack: [docs/migration/versions/v16/](../../../docs/migration/versions/v16/). Master doc: [MASTER-angular-15-to-21-migration.md](../../../docs/migration/MASTER-angular-15-to-21-migration.md).

---

## 1. Purpose & constraints

### 1.1 Goal

Upgrade **only** from Angular 15 to Angular 16 with:

- Zero feature regressions in auth, products, cart, checkout, scanner, admin
- Reproducible build, test, lint, and Docker pipelines
- Minimal application code churn (dependency + config first)

### 1.2 Explicit non-goals (defer to v17+)

| Deferred item | Rationale |
|---------------|-----------|
| Standalone components / `bootstrapApplication` | Large refactor; not required for v16 |
| Functional guards, resolvers, interceptors | Deprecated in v16, not removed |
| Karma → Jest migration | Separate initiative per README |
| TSLint / Codelyzer removal | Can follow after green v16 build |
| `application` builder (esbuild) | Optional; `browser` builder still supported |
| Signals / `takeUntilDestroyed` adoption | Optional hardening, not migration-critical |
| Moment.js → date-fns | Independent modernization |

### 1.3 Guiding principles

1. **One vertical slice at a time** — toolchain → core → Material → NgRx → ngx libs → spikes
2. **Always have a rollback** — tag baseline, one PR per phase, no mixed concerns
3. **Prove with gates** — build, test:ci, lint, manual smoke before merging
4. **Boring path first** — `ng update` schematics over hand-editing `package.json`
5. **Isolate the unknown** — spike `ngx-image-zoom` before committing to replacement

---

## 2. Current state summary

| Dimension | State |
|-----------|--------|
| Angular | 15.2.x, NgModule bootstrap via `platformBrowserDynamic` |
| Architecture | 18 NgModules, 31 components, 6 lazy features, NgRx (4 stores) |
| Material | MDC-based imports (non-legacy) |
| Toolchain | ESLint 10 **invalid** for `@angular-eslint@15`; TSLint retained |
| Install | `npm install --legacy-peer-deps` (ZXing peer conflicts) |
| Highest-risk deps | `ngx-image-zoom@2.1`, `ng2-charts@4.1`, version-locked `ngx-*@15` |

---

## 3. Target state (v16)

| Package group | Target |
|---------------|--------|
| `@angular/*` | **16.2.x** (latest 16 LTS patch) |
| `@angular/material`, `@angular/cdk` | **16.2.x** (aligned with core) |
| `@ngrx/*` | **16.x** |
| `zone.js` | **~0.13.3** |
| `typescript` | **~4.9.5** (keep 4.9 line; do not jump to 5.x unless required) |
| `eslint` | **^8.57.0** |
| `@angular-eslint/*` | **16.x** |
| `ngx-spinner`, `ngx-mask`, `ngx-infinite-scroll` | **16.x** lines |
| `ng2-charts` | **^5.0.3** (+ Chart.js alignment) |
| `ngx-image-zoom` | **Spike → replace or pin** (see §6.4) |

---

## 4. Architecture decision record (ADR)

### ADR-001: Phased migration over big-bang

**Decision:** Execute migration in **6 gated phases** on a dedicated branch.  
**Alternatives rejected:** Single PR updating all deps — too hard to bisect failures.  
**Consequences:** Slightly longer calendar time; much safer debugging.

### ADR-002: Keep NgModule bootstrap for v16

**Decision:** Retain `AppModule` + `platformBrowserDynamic().bootstrapModule()`.  
**Alternatives rejected:** Standalone bootstrap in same PR as version bump.  
**Consequences:** No v16 blocker; standalone remains a future ADR.

### ADR-003: Toolchain normalization before `ng update`

**Decision:** Fix ESLint peer dependency tree **before** Angular CLI upgrade.  
**Rationale:** Current `eslint@10` is invalid for `@angular-eslint@15`; will compound errors after update.  
**Consequences:** One small preparatory PR; cleaner `ng update` output.

### ADR-004: `ngx-image-zoom` — spike then decide

**Decision:** Time-boxed spike (2h) before core upgrade; default fallback is replacement.  
**Rationale:** Library documents Angular 15-only testing.  
**Alternatives:** Hope-it-works — unacceptable for product detail UX.

### ADR-005: Preserve `--legacy-peer-deps` until ZXing resolved

**Decision:** Continue `npm ci --legacy-peer-deps` in CI/Docker through v16 unless `overrides` fix tree.  
**Consequences:** Document in README; revisit at v17.

---

## 5. Phase plan

```mermaid
flowchart LR
  P0[Phase 0 Baseline] --> P1[Phase 1 Toolchain]
  P1 --> P2[Phase 2 Angular Core]
  P2 --> P3[Phase 3 Material]
  P3 --> P4[Phase 4 NgRx]
  P4 --> P5[Phase 5 Third-party]
  P5 --> P6[Phase 6 Hardening]
```

### Phase 0 — Baseline & branch (½ day)

**Branch:** `migration/angular-16`

| Step | Action |
|------|--------|
| 0.1 | Tag: `git tag pre-angular-16-baseline` |
| 0.2 | Record green baseline: `npm ci --legacy-peer-deps && npm run build:prod && npm run test:ci` |
| 0.3 | Export lockfile checksum / `package-lock.json` commit hash in PR description |
| 0.4 | Document known flaky tests (Karma `random: false`) — do not chase in this migration |

**Gate:** Baseline build + tests match current known state (pass or documented failures only).

**Rollback:** `git checkout pre-angular-16-baseline`

---

### Phase 1 — Toolchain prep (½ day)

**PR title:** `chore: normalize ESLint peers before Angular 16`

| Step | Action |
|------|--------|
| 1.1 | Pin `eslint` to `^8.57.0` |
| 1.2 | Keep `@typescript-eslint/*` at 5.x (compatible with Angular 16 + eslint 8) |
| 1.3 | Run `npm install --legacy-peer-deps`; verify `npm ls eslint` shows no `invalid` |
| 1.4 | Run `npm run lint` — fix only **new** errors introduced by resolver (minimal) |

**Out of scope:** Removing TSLint, Codelyzer.

**Gate:** `npm run lint` exits 0; `npm run build:prod` still green.

---

### Phase 2 — Angular core & CLI (1 day)

**PR title:** `chore: upgrade Angular framework to v16`

```bash
ng update @angular/core@16 @angular/cli@16 --force
```

| Step | Action |
|------|--------|
| 2.1 | Run schematic; review `angular.json`, `tsconfig*.json`, `package.json` diffs |
| 2.2 | Bump `zone.js` to `~0.13.3` if schematic does not |
| 2.3 | Keep `typescript` at `~4.9.5` unless CLI requires patch bump |
| 2.4 | `npm install --legacy-peer-deps` |
| 2.5 | `npm run build` — fix compile errors only (expect few in this codebase) |

**Do not change:** Application architecture, guards, bootstrap style.

**Gate:**

```bash
npm run build:prod
npm run test:ci
```

**Known watch areas:**

- Router guard specs (`auth.guard.spec.ts`) — `createUrlTree` mock behavior
- No `ReflectiveInjector` / `entryComponents` in this repo (low risk)

---

### Phase 3 — Angular Material & CDK (½ day)

**PR title:** `chore: upgrade Angular Material to v16`

```bash
ng update @angular/material@16
```

| Step | Action |
|------|--------|
| 3.1 | Run schematic; review theme SCSS if migration rules touch `styles.scss` |
| 3.2 | Smoke Material surfaces: tables (admin), stepper (checkout), dialogs, snack-bar |

**Gate:** Build green + manual smoke of admin product CRUD table, checkout wizard, confirm dialog.

---

### Phase 4 — NgRx (½ day)

**PR title:** `chore: upgrade NgRx to v16`

```bash
ng update @ngrx/store
```

| Step | Action |
|------|--------|
| 4.1 | Upgrade `store`, `effects`, `store-devtools`, `entity` together |
| 4.2 | Verify `EffectsModule.forRoot`, `StoreModule.forRoot`, action/effect patterns unchanged |
| 4.3 | DevTools `logOnly: environment.production` still valid |

**Gate:** Login → dispatch restore session → cart/wishlist load; admin dashboard loads store data.

---

### Phase 5 — Third-party libraries (1–2 days)

**PR title:** `chore: align ngx and chart dependencies for Angular 16`

Execute in **sub-order** (stop at first failure, fix before continuing):

#### 5.1 Low-risk bumps

| Package | From | To (target) |
|---------|------|-------------|
| `ngx-spinner` | 15.0.1 | 16.x |
| `ngx-mask` | 15.2.3 | 16.x |
| `ngx-infinite-scroll` | 15.0.0 | 16.x |
| `ngx-toastr` | 16.2.0 | verify peers (likely OK) |

After each: `npm run build` + targeted UI smoke.

#### 5.2 ng2-charts + Chart.js

| Step | Action |
|------|--------|
| 5.2.1 | Upgrade `ng2-charts` to `^5.0.3` |
| 5.2.2 | Evaluate Chart.js 3 → 4 (ng2-charts 5 often expects Chart.js 4) |
| 5.2.3 | If npm peer errors on schematics, add to `package.json`: |

```json
"overrides": {
  "ng2-charts": {
    "ng2-charts-schematics": "0.1.7"
  }
}
```

| 5.2.4 | Admin analytics dashboard — verify charts render |

#### 5.3 ngx-image-zoom (spike → implement)

**Spike (before or in parallel with 5.2):**

1. Attempt `ng2-charts`-style install: keep `ngx-image-zoom@2.1`, build on Angular 16
2. If runtime/template breaks → choose **Option A** or **Option B**

| Option | Approach | Effort |
|--------|----------|--------|
| **A (preferred)** | Replace with maintained alternative (e.g. CSS zoom, `@mapaxe/ngx-pinch-zoom`, or lightweight custom directive) | 4–8h |
| **B (fallback)** | Fork/patch `ngx-image-zoom` with Angular 16 peer range | Higher maintenance |

**Files touched (Option A example):**

- `src/app/products/products.module.ts`
- `src/app/products/components/product-detail/product-detail.component.html`

**Gate:** Product detail page — image zoom works on desktop; no console errors.

#### 5.4 Remaining

| Package | Action |
|---------|--------|
| `@zxing/browser` | Reinstall with `--legacy-peer-deps`; scanner smoke test |
| `ngx-pagination`, `ngx-skeleton-loader` | Verify build; product list smoke |

**Phase 5 gate:** Full regression checklist (§7) on branch.

---

### Phase 6 — Hardening & release (½ day)

| Step | Action |
|------|--------|
| 6.1 | Update `package.json` version to `16.0.0` |
| 6.2 | Docker: `docker build` with Node 18; tag `enterprise-ecommerce:16` |
| 6.3 | Update README migration section (current version, deps, known issues) |
| 6.4 | Merge `migration/angular-16` → main |
| 6.5 | Tag: `git tag v16.0.0-migration-complete` |

**Optional (same PR or follow-up):** Remove orphan `src/polyfills.ts` reference from docs only (file is unused).

---

## 6. Risk register & mitigations

| ID | Risk | Likelihood | Impact | Mitigation |
|----|------|------------|--------|------------|
| R1 | `ngx-image-zoom` breaks on v16 | High | High | ADR-004 spike; Option A replacement ready |
| R2 | `ng2-charts` npm peer / schematics | Medium | Medium | `overrides`; pin 5.0.3+; Chart.js version matrix test |
| R3 | ESLint blocks CI | High | Medium | Phase 1 before `ng update` |
| R4 | NgRx effect/regression | Low | High | Phase 4 gate: auth + cart flows |
| R5 | Router guard test failures | Medium | Low | Update mocks for `createUrlTree`; explicit route configs in tests |
| R6 | ZXing install failures | Medium | Medium | Keep `--legacy-peer-deps`; document in CI |
| R7 | Material table paginator timing | Low | Medium | Manual admin CRUD test; fix `ngAfterViewInit` if needed |
| R8 | Scope creep (standalone refactor) | Medium | High | Enforce non-goals (§1.2); reject PRs mixing refactors |

---

## 7. Validation & smoke test checklist

Run after **each phase** (abbreviated after Phases 1–4; full after Phase 5–6).

### Automated gates

```bash
npm ci --legacy-peer-deps
npm run build:prod
npm run test:ci
npm run lint
```

### Manual smoke (≈30 min)

| # | Flow | Verify |
|---|------|--------|
| 1 | Login | `admin@enterprise.com` / `Admin@123`; redirect; token in store |
| 2 | Products list | Infinite scroll, skeleton loaders, pagination |
| 3 | Product detail | Image zoom, add to cart, wishlist |
| 4 | Cart | Sidebar, coupon `SAVE10`, quantity update |
| 5 | Checkout | Stepper steps, ngx-mask on fields, payment modal |
| 6 | Scanner | Barcode `8901234567890` adds product |
| 7 | Admin | Dashboard charts, product CRUD table sort/page, role guard |
| 8 | Logout | Session cleared; guarded routes redirect |

---

## 8. Rollback strategy

| Scenario | Action |
|----------|--------|
| Phase N fails mid-PR | Close PR; branch stays; main untouched |
| Merged but production issue | Revert merge commit or deploy previous Docker tag `:15` |
| Dependency poisoned lockfile | Restore `package-lock.json` from `pre-angular-16-baseline` tag |
| Partial ngx upgrade | Revert only Phase 5 commit; keep core at 16 |

**Recovery time objective:** &lt; 1 hour (revert + redeploy).

---

## 9. CI/CD & Docker alignment

| Artifact | Change |
|----------|--------|
| `Dockerfile` | No Node version change (18 already correct) |
| `docker:build` script | Add `enterprise-ecommerce:16` tag in Phase 6 |
| CI install command | `npm ci --legacy-peer-deps` |
| Budgets | No change unless build size fails budgets (unlikely) |

---

## 10. PR & branching conventions

```
main
 └── migration/angular-16
      ├── PR-1  Phase 1  toolchain
      ├── PR-2  Phase 2  angular core
      ├── PR-3  Phase 3  material
      ├── PR-4  Phase 4  ngrx
      ├── PR-5  Phase 5  third-party
      └── PR-6  Phase 6  hardening
```

- **One phase per PR** (reviewable, bisectable)
- PR description must include: gate commands run, smoke checklist items checked
- No drive-by refactors (formatting, standalone, RxJS rewrites)

---

## 11. Effort estimate

| Phase | Duration |
|-------|----------|
| 0 Baseline | 0.5 day |
| 1 Toolchain | 0.5 day |
| 2 Core | 1 day |
| 3 Material | 0.5 day |
| 4 NgRx | 0.5 day |
| 5 Third-party | 1–2 days |
| 6 Hardening | 0.5 day |
| **Total** | **4–5 days** |

Add **0.5–1 day** if `ngx-image-zoom` requires replacement implementation.

---

## 12. Success criteria

Migration is **complete** when:

1. All `@angular/*` packages at 16.2.x
2. `npm run build:prod`, `test:ci`, `lint` pass on CI
3. §7 manual smoke checklist passes
4. Docker image builds and serves on port 80
5. README reflects v16 and updated third-party versions
6. No application code changes beyond dependency-required fixes (unless ADR-004 replacement approved)

---

## 13. Command reference (copy-paste)

```bash
# Phase 0
git checkout -b migration/angular-16
git tag pre-angular-16-baseline

# Phase 2
ng update @angular/core@16 @angular/cli@16

# Phase 3
ng update @angular/material@16

# Phase 4
ng update @ngrx/store

# Phase 5 (example — verify latest 16.x on npm)
npm install ngx-spinner@16 ngx-mask@16 ngx-infinite-scroll@16 ng2-charts@^5.0.3 --legacy-peer-deps

# Gates
npm run build:prod && npm run test:ci && npm run lint
```

---

## 14. References

- [Angular Update Guide (15→16)](https://angular.dev/update-guide?v=15.0-16.0)
- Project README — intentional migration pain points
- Prior risk analysis — third-party and toolchain findings

---

*Next recommended artifact: implementation stories per phase (Phase 0–6) in `_bmad-output/implementation-artifacts/`.*
