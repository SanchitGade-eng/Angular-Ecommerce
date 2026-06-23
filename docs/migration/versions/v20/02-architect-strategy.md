# Architect Strategy — Angular 19 → 20

**Agent:** Winston 🏗️  
**Date:** 2026-05-25  
**GitHub:** https://github.com/SanchitGade-eng/Angular-Ecommerce

---

## Goal

Angular **20.2.x** on `main`, tag `angular-20`.

## Non-goals

- Application builder / esbuild migration (reassess at v21)
- Control-flow (`@if` / `@for`) template rewrite — `*ngIf`/`*ngFor` still compile in v20
- Standalone bootstrap or NgModule removal
- Karma → Vitest migration (document for v21)

## Phases

| Phase | Action | Gate |
|-------|--------|------|
| 0 | Branch from v19 | Clean working tree |
| 1 | `ng update @angular/core@20 @angular/cli@20 @angular-eslint/schematics@20` | Skip optional builder/control-flow |
| 2 | `ng update @angular/material@20` | Material 20 peers |
| 3 | `@ngrx/*@20` + `ngx-*@20` manual | `npm install --legacy-peer-deps` |
| 4 | Node 20.19+ in Docker if needed | Dockerfile builds |
| 5 | `build:prod` + `test:ci` + `lint` | All green |
| 6 | Docs pack + PR | 5 artifacts in `versions/v20/` |

## Commands

```bash
git checkout migration/angular-19
git checkout -b migration/angular-20

npx ng update @angular/core@20 @angular/cli@20 @angular-eslint/schematics@20 --allow-dirty --force
npx ng update @angular/material@20 --allow-dirty --force

npm install @ngrx/store@^20 @ngrx/effects@^20 @ngrx/entity@^20 @ngrx/store-devtools@^20 \
  ngx-spinner@^20 ngx-mask@^20 ngx-infinite-scroll@^20 --legacy-peer-deps

npm run build:prod && npm run test:ci && npm run lint
```

## ADRs (this version)

| ID | Decision | Rationale |
|----|----------|-----------|
| ADR-v20-01 | Keep `browser` builder | Incremental program; builder migration at v21 |
| ADR-v20-02 | Defer control-flow migration | Large template diff; deprecated APIs still work in v20 |
| ADR-v20-03 | Keep NgModule + `standalone: false` | No architectural pivot |

## Rollback

```bash
git checkout migration/angular-19
```

## Git push (post-gates)

```bash
git add -A
git commit -m "chore: upgrade to Angular 20"
git push -u origin migration/angular-20
```
