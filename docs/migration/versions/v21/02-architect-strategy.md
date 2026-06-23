# Architect Strategy — Angular 20 → 21

**Agent:** Winston 🏗️  
**Date:** 2026-06-23  
**GitHub:** https://github.com/SanchitGade-eng/Angular-Ecommerce

---

## Goal

Angular **21.x** on `main`, tag `angular-21` as final migration milestone.

## Non-goals

- Zoneless runtime migration (keep existing Zone.js behavior)
- Application builder / esbuild migration
- Karma → Vitest test runner migration
- Full `@if` / `@for` control-flow rewrite
- Standalone bootstrap conversion

## Phases

| Phase | Action | Gate |
|-------|--------|------|
| 0 | Branch from v20 | Clean working tree |
| 1 | `ng update @angular/core@21 @angular/cli@21 @angular-eslint/schematics@21` | Core/CLI/eslint aligned |
| 2 | `ng update @angular/material@21` | Material/CDK peers aligned |
| 3 | Manual `@ngrx/*@21` + ngx alignment | Dependency install clean |
| 4 | Gates: build + test + lint | All green |
| 5 | Docs finalization (v21 pack + MASTER) | Program completion docs ready |

## Commands

```bash
git checkout migration/angular-20
git checkout -b migration/angular-21

npx ng update @angular/core@21 @angular/cli@21 @angular-eslint/schematics@21 --allow-dirty --force
npx ng update @angular/material@21 --allow-dirty --force

npm install @ngrx/store@^21 @ngrx/effects@^21 @ngrx/entity@^21 @ngrx/store-devtools@^21 \
  ngx-mask@^21 ngx-infinite-scroll@^21 ngx-spinner@^21 --legacy-peer-deps

npm run build:prod && npm run test:ci && npm run lint
```

## ADRs (this version)

| ID | Decision | Rationale |
|----|----------|-----------|
| ADR-v21-01 | Keep zone-based runtime | Lowest-risk finish for final program step |
| ADR-v21-02 | Keep `browser` builder | Avoid architecture churn in final merge |
| ADR-v21-03 | Defer control-flow migration | Large template diff not required for successful upgrade |

## Rollback

```bash
git checkout migration/angular-20
```

## Git push (post-gates)

```bash
git add -A
git commit -m "chore: upgrade to Angular 21"
git push -u origin migration/angular-21
```
