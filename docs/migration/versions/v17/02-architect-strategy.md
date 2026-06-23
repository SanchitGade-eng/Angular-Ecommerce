# Architect Strategy — Angular 16 → 17

**Agent:** Winston 🏗️ (System Architect)  
**Date:** 2026-05-22  
**Inputs:** [01-analyst-risk-report.md](./01-analyst-risk-report.md)  
**GitHub:** https://github.com/SanchitGade-eng/Angular-Ecommerce

---

## 1. Goal & non-goals

### Goal

Upgrade to **Angular 17.3.x** on `main`, tag `angular-17`, all gates green.

### Non-goals (v17)

- New `@angular-devkit/build-angular:application` builder (keep `browser`)
- Full control-flow syntax migration (`@if` / `@for`)
- Standalone bootstrap
- ng2-charts 5.x / ngx-image-zoom replacement (unless build fails)

---

## 2. Git workflow

| Item | Value |
|------|--------|
| From tag | `angular-16` (or `main` @ v16) |
| Branch | `migration/angular-17` |
| Post-merge tag | `angular-17` |

---

## 3. Phased execution

| Phase | Scope | Gate |
|-------|-------|------|
| 0 | Branch from `main` | clean tree |
| 1 | `ng update` core + cli + **@angular-eslint/schematics@17** | build |
| 2 | `ng update @angular/material@17` | Material smoke |
| 3 | `@ngrx/*@17` manual | auth/cart |
| 4 | `ngx-*@17` + zone 0.14 | full smoke |
| 5 | Docs + version 17.0.0 | merge |

---

## 4. ADRs

| ID | Decision |
|----|----------|
| ADR-017-1 | Co-update angular-eslint with CLI (v16 lesson) |
| ADR-017-2 | Keep browser builder |
| ADR-017-3 | Defer control-flow migration |
| ADR-017-4 | Pin NgRx 17 manually if ng update pulls v18+ |

---

## 5. Commands

```bash
git checkout main && git pull
git checkout -b migration/angular-17

npx ng update @angular/core@17 @angular/cli@17 @angular-eslint/schematics@17 --allow-dirty
npx ng update @angular/material@17 --allow-dirty
npm install @ngrx/store@^17 @ngrx/effects@^17 @ngrx/entity@^17 @ngrx/store-devtools@^17 --legacy-peer-deps
npm install ngx-spinner@^17 ngx-mask@^17 ngx-infinite-scroll@^17 --legacy-peer-deps

npm run build:prod && npm run test:ci && npm run lint
```

**Next:** Amelia → [03-dev-implementation-log.md](./03-dev-implementation-log.md)
