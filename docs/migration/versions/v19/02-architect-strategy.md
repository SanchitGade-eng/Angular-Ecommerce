# Architect Strategy — Angular 18 → 19

**Agent:** Winston 🏗️  
**Date:** 2026-05-25  
**GitHub:** https://github.com/SanchitGade-eng/Angular-Ecommerce

---

## Goal

Angular **19.2.x** on `main`, tag `angular-19`.

## Non-goals

- Application builder / esbuild migration
- `ng generate @angular/core:inject-migration`
- Full `@if` / `@for` control-flow conversion
- Standalone bootstrap or NgModule removal
- Karma → Vitest migration (reassess at v20)

## Phases

| Phase | Action | Gate |
|-------|--------|------|
| 0 | Branch from v18 state | Clean working tree |
| 1 | `ng update @angular/core@19 @angular/cli@19 @angular-eslint/schematics@19` | Schematic runs `standalone: false` |
| 2 | `ng update @angular/material@19` | Material 19 peers |
| 3 | `@ngrx/*@19` + `ngx-*@19` + TypeScript 5.5+ manual | `npm install --legacy-peer-deps` |
| 4 | `build:prod` + `test:ci` + `lint` | All green |
| 5 | Docs pack + PR | 5 artifacts in `versions/v19/` |

## Commands

```bash
git checkout migration/angular-18
git checkout -b migration/angular-19

npx ng update @angular/core@19 @angular/cli@19 @angular-eslint/schematics@19 --allow-dirty
npx ng update @angular/material@19 --allow-dirty

npm install @ngrx/store@^19 @ngrx/effects@^19 @ngrx/entity@^19 @ngrx/store-devtools@^19 \
  ngx-spinner@^19 ngx-mask@^19 ngx-infinite-scroll@^19 \
  typescript@~5.6.0 zone.js@~0.15.0 --legacy-peer-deps

npm run build:prod && npm run test:ci && npm run lint
```

## ADRs (this version)

| ID | Decision | Rationale |
|----|----------|-----------|
| ADR-v19-01 | Accept `standalone: false` on all NgModule declarations | Required for v19 compile; no architectural pivot |
| ADR-v19-02 | Keep `browser` builder | Same as v17–18; defer esbuild until v20 |
| ADR-v19-03 | Keep Material M2 theme API | Already migrated in v18; M3 not required |

## Rollback

```bash
git checkout migration/angular-18
# or after merge: git revert <merge-commit>
```

## Git push (post-gates)

```bash
git add -A
git commit -m "chore: upgrade to Angular 19"
git push -u origin migration/angular-19
# PR → main, then tag angular-19
```
