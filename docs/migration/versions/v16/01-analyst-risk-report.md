# Analyst Risk Report — Angular 15 → 16

**Agent:** Mary 📊 (Business Analyst)  
**Date:** 2026-05-22  
**Source:** Codebase analysis + [Angular-Ecommerce](https://github.com/SanchitGade-eng/Angular-Ecommerce)  
**Status:** Approved for architect phase

---

## 1. Executive summary

Angular **framework code** is low risk for v16. **Third-party libraries**, **toolchain peers**, and **ngx-image-zoom** are the primary blockers. Estimated effort: **4–5 days** (+0.5–1 day if image zoom requires replacement).

---

## 2. Risk heat map

```
CRITICAL  ████████░░  ngx-image-zoom (Angular 15–only testing)
HIGH      ███████░░░  ngx-spinner/mask/infinite-scroll, NgRx 16, ng2-charts, ESLint peers
MEDIUM    █████░░░░░  zone.js 0.13, @zxing peers, Karma tests
LOW       ███░░░░░░░  Core APIs, Material theming, NgModule layout, Node 18 / TS 4.9
```

---

## 3. Risk register

| ID | Area | Risk | L | I | Mitigation |
|----|------|------|---|---|------------|
| R1 | ngx-image-zoom | No official Angular 16 support | H | H | Spike 2h; replace or fork |
| R2 | ng2-charts | 4.1 → 5.x + Chart.js peer/schematics | M | H | Use 5.0.3+; npm overrides |
| R3 | ngx-* @15 | spinner, mask, infinite-scroll need v16 | H | M | Sequential bump + smoke |
| R4 | NgRx | Must align 15 → 16 with Angular | M | H | `ng update @ngrx/store` |
| R5 | ESLint | eslint@10 invalid for @angular-eslint@15 | H | M | Pin ESLint 8 before ng update |
| R6 | zone.js | 0.12 → 0.13 required | M | M | Bump with core update |
| R7 | ZXing | legacy-peer-deps required | M | M | Keep flag in CI/Docker |
| R8 | Router tests | createUrlTree mock behavior | M | L | Fix guard specs if fail |
| R9 | Scope creep | Standalone/Jest in same PR | M | H | Architect non-goals |

---

## 4. Dependency audit

| Package | v15 | v16 target | Risk |
|---------|-----|------------|------|
| @angular/* | 15.2.x | 16.2.x | Low |
| @angular/material | 15.2.x | 16.2.x | Low |
| @ngrx/* | 15.4.x | 16.x | Medium |
| zone.js | 0.12.x | 0.13.x | Medium |
| typescript | 4.9.4 | 4.9.5 | Low |
| eslint | 10.4 (invalid) | 8.57 | High |
| ngx-spinner | 15.0.1 | 16.x | High |
| ngx-mask | 15.2.3 | 16.x | High |
| ngx-infinite-scroll | 15.0.0 | 16.x | High |
| ngx-toastr | 16.2.0 | verify | Low |
| ng2-charts | 4.1.1 | 5.0.3+ | High |
| ngx-image-zoom | 2.1.0 | spike/replace | Critical |
| chart.js | 3.9.1 | possibly 4.x | Medium |

---

## 5. Code patterns reviewed

| Pattern | Found | v16 impact |
|---------|-------|------------|
| ReflectiveInjector / entryComponents | No | None |
| MatLegacy* | No | None |
| Class guards/resolvers/interceptors | Yes | Deprecated, not removed |
| Standalone components | No | N/A |
| NgModule bootstrap | Yes | Still valid |

---

## 6. Test impact

- Karma + Jasmine unchanged for v16
- `auth.guard.spec.ts` — watch Router mocks
- Order-dependent tests (`random: false`) — document only

---

## 7. Recommendation to architect

1. Six phased PRs; one version only  
2. ESLint normalization **before** `ng update`  
3. Mandatory ngx-image-zoom spike in Phase 5  
4. Defer standalone, Jest, TSLint removal  

**Next artifact:** [02-architect-strategy.md](./02-architect-strategy.md)
