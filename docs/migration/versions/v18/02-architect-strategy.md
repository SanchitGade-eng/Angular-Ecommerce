# Architect Strategy — Angular 17 → 18

**Agent:** Winston 🏗️  
**Date:** 2026-05-22  
**GitHub:** https://github.com/SanchitGade-eng/Angular-Ecommerce

---

## Goal

Angular **18.2.x** on `main`, tag `angular-18`.

## Non-goals

- Application builder migration
- Full `@if` / `@for` control-flow conversion
- Standalone bootstrap

## Phases

| Phase | Action |
|-------|--------|
| 1 | `ng update @angular/core@18 @angular/cli@18 @angular-eslint/schematics@18` |
| 2 | `ng update @angular/material@18` |
| 3 | `@ngrx/*@18` + `ngx-*@18` manual |
| 4 | Gates + docs + push |

## Commands

```bash
git checkout -b migration/angular-18
npx ng update @angular/core@18 @angular/cli@18 @angular-eslint/schematics@18 --allow-dirty
npx ng update @angular/material@18 --allow-dirty
npm install @ngrx/store@^18 @ngrx/effects@^18 @ngrx/entity@^18 @ngrx/store-devtools@^18 --legacy-peer-deps
npm install ngx-spinner@^18 ngx-mask@^18 ngx-infinite-scroll@^18 --legacy-peer-deps
npm run build:prod && npm run test:ci && npm run lint
```
