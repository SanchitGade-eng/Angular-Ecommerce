# Developer Implementation Log — Angular 21

**Agent:** Amelia 💻  
**Branch:** `migration/angular-21`  
**Status:** ✅ Complete

---

## Commands executed

```bash
git checkout migration/angular-20
git checkout -b migration/angular-21

npx ng update @angular/core@21 @angular/cli@21 @angular-eslint/schematics@21 --allow-dirty --force
npx ng update @angular/material@21 --allow-dirty --force

npm install @ngrx/store@^21 @ngrx/effects@^21 @ngrx/entity@^21 @ngrx/store-devtools@^21 \
  ngx-mask@^21 ngx-infinite-scroll@^21 ngx-spinner@^21 --legacy-peer-deps
```

---

## Package changes

| Package | Before | After |
|---------|--------|-------|
| @angular/core | 20.3.21 | 21.2.17 |
| @angular/material / cdk | 20.2.14 | 21.2.14 |
| @angular-eslint/* | 20.7.0 | 21.4.0 |
| @angular-devkit/build-angular | 20.3.26 | 21.2.16 |
| typescript | 5.8.3 | 5.9.3 |
| @ngrx/store | 20.1.0 | 21.1.1 |
| ngx-mask | 20.0.3 | 21.0.1 |
| ngx-infinite-scroll | 20.0.0 | 21.0.0 |
| ngx-spinner | 21.1.0 | 21.1.0 |

---

## Schematic / config changes

| File | Change |
|------|--------|
| `tsconfig.json` | Updated `lib` target to modern ES baseline via CLI migration |
| `src/main.ts` | Bootstrapping options migrated to provider-based API |
| `src/**/*.html` (22 files) | Control-flow migration applied (`*ngIf/*ngFor` → `@if/@for`) |
| `src/app/shared/components/rating-stars/rating-stars.component.ts` | Updated by control-flow migration |
| `package.json` | App version `21.0.0`; Docker build tag `:21` |

---

## Gates

| Gate | Result |
|------|--------|
| `npm run build:prod` | ✅ (bundle budget warning) |
| `npm run test:ci` | ✅ 28/28 |
| `npm run lint` | ✅ 0 errors, 8 warnings |
