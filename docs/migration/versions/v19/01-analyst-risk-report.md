# Analyst Risk Report — Angular 18 → 19

**Agent:** Mary 📊 (Business Analyst)  
**Date:** 2026-05-25  
**Repository:** [SanchitGade-eng/Angular-Ecommerce](https://github.com/SanchitGade-eng/Angular-Ecommerce)  
**Status:** Approved for architect phase

---

## 1. Executive summary

v19 is a **moderate–high** upgrade for this **NgModule-first** codebase. The headline breaking change is **standalone-by-default**: every component, directive, and pipe declared in `@NgModule` must explicitly set `standalone: false` (the v19 `ng update` schematic handles this). TypeScript **5.5+** is required (currently 5.4.5). Test suites using **`fakeAsync` / `tick`** may see timing differences due to zone coalescing timer placement. Repeat lessons: co-update **@angular-eslint**, align **NgRx/ngx** to v19, and defer application-builder / control-flow / inject-migration.

**Estimated effort:** 3–5 days.

---

## 2. Risk heat map

```
HIGH      ████████░░  standalone: false migration across 31 components / 18 modules
HIGH      ███████░░░  @angular-eslint + CLI peer lock (repeat v16–18 lesson)
MEDIUM    ██████░░░░  TypeScript 5.4 → 5.5+, fakeAsync/tick test timing
MEDIUM    █████░░░░░  ngx-* / NgRx v19 alignment
LOW       ███░░░░░░░  Material M2 theming (already on m2-* API in v18)
OPTIONAL  ██░░░░░░░░  Application builder, inject migration, control flow (non-goals)
```

---

## 3. Risk register

| ID | Area | Risk | L | I | Mitigation |
|----|------|------|---|---|------------|
| R1 | Standalone default | NgModule declarations compile-fail without `standalone: false` | H | H | Run `ng update @angular/core@19`; verify schematic applied to all declarations |
| R2 | @angular-eslint | CLI 19 peer exclusion if left on v18 | H | M | Co-update `@angular-eslint/schematics@19` with core/cli |
| R3 | TypeScript | 5.4 no longer supported; need 5.5+ | M | M | Bump to `~5.5` or `~5.6` with schematic |
| R4 | Karma / fakeAsync | Extra `tick` rounds; periodic timer flush at spec end | M | M | Re-run `test:ci`; use `{flush: false}` on `fakeAsync` if needed |
| R5 | NgRx | `ng update` may target v20+ | M | M | Pin `@ngrx/*@19` manually |
| R6 | ngx-* | spinner/mask/infinite-scroll need v19 | M | M | `npm install` v19 lines + `--legacy-peer-deps` |
| R7 | ng2-charts / ngx-image-zoom | Unchanged peers | M | H | Build + manual smoke product detail + admin |
| R8 | Material | M3 default for new apps; we use M2 API | L | L | Keep `m2-*` theme in `styles.scss` |
| R9 | Application builder | Opt-in migration only | L | L | Keep `browser` builder (ADR) |
| R10 | SSR / hydration | Incremental hydration changes | L | L | N/A — app is CSR-only |

---

## 4. Dependency audit

| Package | v18 | v19 target |
|---------|-----|------------|
| @angular/* | 18.2.x | 19.2.x |
| @angular/material | 18.2.x | 19.2.x |
| @ngrx/* | 18.1.x | 19.x |
| typescript | 5.4.5 | 5.5–5.6 |
| zone.js | 0.14.10 | 0.15.x (per schematic) |
| @angular-eslint/* | 18.4.x | 19.x |
| ngx-spinner/mask/infinite-scroll | 18.x | 19.x |

---

## 5. Code patterns reviewed

| Pattern | Found | v19 impact |
|---------|-------|------------|
| `standalone` metadata | None yet | Schematic adds `standalone: false` to NgModule members |
| NgModule bootstrap | Yes (`AppModule`) | Keep; set `standalone: false` on all declarations |
| `fakeAsync` / `tick` | 3 spec files | Possible extra timer flushes — re-run tests |
| Material M2 SCSS | Yes (`m2-define-*`) | No change required |
| `provideHttpClient` | Yes (v18) | Compatible |
| `browser` builder | Yes | Still supported — keep |

---

## 6. Recommendation to architect

1. Co-update `@angular-eslint/schematics@19` with `@angular/core@19` and `@angular/cli@19`  
2. Let v19 schematic add `standalone: false` to all NgModule declarations  
3. Manual NgRx 19 + ngx 19 if schematic overshoots  
4. Bump TypeScript to 5.5+  
5. Defer application builder, inject migration, and control-flow rewrite  
6. Full gate + smoke after dependency bump  

**Next:** [02-architect-strategy.md](./02-architect-strategy.md)
