# Developer Implementation Log — Angular 18

**Agent:** Amelia 💻  
**Branch:** `migration/angular-18`  
**Status:** ✅ Complete

---

## Commands executed

```bash
git checkout main && git checkout -b migration/angular-18

npx ng update @angular/core@18 @angular/cli@18 @angular-eslint/schematics@18 --allow-dirty
# Material: manual install (ng update skipped 16→18 jump on main)
npm install @angular/material@^18.2.0 @angular/cdk@^18.2.0 \
  @ngrx/store@^18 @ngrx/effects@^18 @ngrx/entity@^18 @ngrx/store-devtools@^18 \
  ngx-spinner@^18 ngx-mask@^18 ngx-infinite-scroll@^18 \
  typescript@~5.4.5 zone.js@~0.14.10 --legacy-peer-deps

npm install @typescript-eslint/eslint-plugin@^7.18.0 \
  @typescript-eslint/parser@^7.18.0 @typescript-eslint/utils@^7.18.0 --save-dev --legacy-peer-deps
```

---

## Package changes

| Package | Before | After |
|---------|--------|-------|
| @angular/core | 17.3.12 / mixed on main | 18.2.14 |
| @angular/material | 16–17 mixed | 18.2.14 |
| @angular-eslint/* | 17.5.3 | 18.4.3 |
| typescript | 4.9–5.4 | 5.4.5 |
| zone.js | 0.13–0.14 | 0.14.10 |
| @ngrx/store | 16–17 | 18.1.1 |
| ngx-spinner/mask/infinite-scroll | 16–17 | 18.x |

---

## Schematic / code changes

| File | Change |
|------|--------|
| `core.module.ts` | `HttpClientModule` → `provideHttpClient(withInterceptorsFromDi())` |
| `auth.interceptor.spec.ts` | `provideHttpClient` + `provideHttpClientTesting()` |
| `auth.service.spec.ts` | Same HTTP providers |
| `product.service.spec.ts` | Same HTTP providers |
| `src/styles.scss` | Material 18 M2 API: `m2-define-palette`, `m2-define-light-theme`, `$m2-*-palette` |

---

## Gates

| Gate | Result |
|------|--------|
| `npm run build:prod` | ✅ |
| `npm run test:ci` | ✅ 28/28 |
| `npm run lint` | ✅ 0 errors |
