# Analyst Risk Report — Angular 16 → 17

**Agent:** Mary 📊 (Business Analyst)  
**Date:** 2026-05-22  
**Repository:** [SanchitGade-eng/Angular-Ecommerce](https://github.com/SanchitGade-eng/Angular-Ecommerce)  
**Status:** Approved for architect phase

---

## 1. Executive summary

v17 introduces **platform requirements** (Node 18.13+, TypeScript 5.2+, zone.js 0.14) more than application API breaks. This codebase has **no signal `.mutate()` usage** and uses **MDC Material** (not legacy). Primary risks: **co-upgrading @angular-eslint**, **ngx peer alignment**, and optional **application builder** (deferred).

**Estimated effort:** 3–4 days (lower than 15→16 if ngx peers resolve cleanly).

---

## 2. Risk heat map

```
HIGH      ███████░░░  @angular-eslint + CLI peer lock (repeat v16 lesson)
MEDIUM    █████░░░░░  TypeScript 5.2 bump, zone.js 0.14, ngx-* v17
LOW       ███░░░░░░░  No mutate/signals; MDC Material; NgModule bootstrap OK
OPTIONAL  ██░░░░░░░░  Control flow migration, application builder (non-goals)
```

---

## 3. Risk register

| ID | Area | Risk | L | I | Mitigation |
|----|------|------|---|---|------------|
| R1 | @angular-eslint | Same peer blocker as 16→17 if not co-updated | H | M | `ng update` core + cli + schematics@17 together |
| R2 | TypeScript | 4.9 → 5.2+ required | M | M | Let schematic bump; fix strict errors if any |
| R3 | zone.js | 0.13 → 0.14 | M | L | Align with core update |
| R4 | Node.js | v17 drops Node 16; needs 18.13+ | M | M | Docker already Node 18; verify local CI |
| R5 | ngx libraries | spinner/mask/infinite-scroll need v17 | M | M | Sequential npm install + smoke |
| R6 | ng2-charts / ngx-image-zoom | Still lagging peers | M | H | Build-first; manual smoke product detail + admin |
| R7 | NgRx | `ng update @ngrx/store` may target wrong major | M | M | Pin `@ngrx/*@17` manually if needed |
| R8 | Control flow | Optional template migration | L | L | Defer — not required for compile |
| R9 | Application builder | esbuild default for new apps only | L | L | Keep `browser` builder (ADR) |

---

## 4. Dependency audit

| Package | v16 | v17 target |
|---------|-----|------------|
| @angular/* | 16.2.x | 17.3.x |
| @angular/material | 16.2.x | 17.3.x |
| @ngrx/* | 16.3.x | 17.x |
| typescript | 4.9.4 | 5.2–5.4 |
| zone.js | 0.13.3 | 0.14.x |
| @angular-eslint/* | 16.3.x | 17.x |
| ngx-spinner/mask/infinite-scroll | 16.x | 17.x |

---

## 5. Code patterns reviewed

| Pattern | Found | v17 impact |
|---------|-------|------------|
| `WritableSignal.mutate` | No | None |
| Legacy Material | No | None |
| `*ngIf`/`*ngFor` templates | Yes | Optional control-flow migration |
| `browser` builder | Yes | Still supported — keep |

---

## 6. Recommendation to architect

1. Co-update `@angular-eslint/schematics@17` with core/cli  
2. Manual NgRx 17 if schematic resolves v18+  
3. Defer control flow + application builder  
4. Full gate + smoke after ngx bump  

**Next:** [02-architect-strategy.md](./02-architect-strategy.md)
