# Analyst Risk Report — Angular 17 → 18

**Agent:** Mary 📊  
**Date:** 2026-05-22  
**Status:** Approved for architect

---

## 1. Executive summary

v18 is a **moderate** upgrade for this codebase. TypeScript 5.4 is already satisfied. Main watch areas: **@angular-eslint peer lock** (repeat prior versions), **test timing** (`whenStable`, zone scheduling), and **ngx/NgRx v18** alignment. No `async` from `@angular/core/testing` found in specs (uses `fakeAsync`).

**Estimated effort:** 3–4 days.

---

## 2. Risk register

| ID | Area | Risk | L | I | Mitigation |
|----|------|------|---|---|------------|
| R1 | @angular-eslint | CLI 18 peer exclusion if left on v17 | H | M | Co-update schematics@18 with core/cli |
| R2 | Karma tests | `whenStable` waits for HTTP/router | M | M | Already use HttpTestingController; re-run test:ci |
| R3 | Zone scheduling | Extra CD rounds in tests | M | L | Add `provideZoneChangeDetection` only if tests fail |
| R4 | NgRx | ng update may target v19+ | M | M | Pin `@ngrx/*@18` manually |
| R5 | ngx-* | spinner/mask/infinite-scroll v18 | M | M | npm install v18 lines |
| R6 | ng2-charts / ngx-image-zoom | Unchanged peers | M | H | Build + manual smoke |
| R7 | Control flow | Stable in v18 — optional migration | L | L | Defer template rewrite |
| R8 | Application builder | Default for new apps only | L | L | Keep `browser` builder |

---

## 3. Dependency targets

| Package | v17 | v18 target |
|---------|-----|------------|
| @angular/* | 17.3.x | 18.2.x |
| @ngrx/* | 17.2.x | 18.x |
| @angular-eslint/* | 17.5.x | 18.x |
| typescript | 5.4.5 | 5.4+ (likely unchanged) |

**Next:** [02-architect-strategy.md](./02-architect-strategy.md)
