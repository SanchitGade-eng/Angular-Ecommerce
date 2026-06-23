# Developer Implementation Log — Angular 20

**Agent:** Amelia 💻  
**Branch:** `migration/angular-20`  
**Status:** ✅ Complete

---

## Commands executed

```bash
git checkout migration/angular-19
git checkout -b migration/angular-20

npx ng update @angular/core@20 @angular/cli@20 @angular-eslint/schematics@20 --allow-dirty --force
npx ng update @angular/material@20 --allow-dirty --force

npm install @ngrx/store@^20 @ngrx/effects@^20 @ngrx/entity@^20 @ngrx/store-devtools@^20 \
  ngx-spinner@^21 ngx-mask@^20 ngx-infinite-scroll@^20 --legacy-peer-deps
```

---

## Package changes

| Package | Before | After |
|---------|--------|-------|
| @angular/core | 19.2.22 | 20.3.21 |
| @angular/material / cdk | 19.2.x | 20.2.14 |
| @angular-eslint/* | 19.8.1 | 20.7.0 |
| @angular-devkit/build-angular | 19.2.26 | 20.3.26 |
| typescript | 5.8.3 | 5.8.3 |
| @ngrx/store | 19.2.1 | 20.1.0 |
| ngx-spinner | 19.0.0 | **21.1.0** (no v20 on npm) |
| ngx-mask / infinite-scroll | 19.x | 20.x |

---

## Schematic / config changes

| File | Change |
|------|--------|
| `tsconfig.json` | `moduleResolution` → `bundler` (CLI v20 migration) |
| `angular.json` | Workspace generation defaults updated |
| `Dockerfile` | `node:18-alpine` → `node:20-alpine` (Angular 20 requires Node 20.19+) |
| `.eslintrc.json` | `@angular-eslint/prefer-inject: off` (keep constructor DI for learning codebase) |
| `package.json` | `version` → `20.0.0`, docker tag → `:20` |

**Skipped optional migrations:** application builder, control-flow (`@if`/`@for`).

---

## Gates

| Gate | Result |
|------|--------|
| `npm run build:prod` | ✅ (initial bundle budget warning +88 KB) |
| `npm run test:ci` | ✅ 28/28 |
| `npm run lint` | ✅ 0 errors, 8 warnings |
