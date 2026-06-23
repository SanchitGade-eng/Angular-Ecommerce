# Analyst Risk Report — Angular 20 → 21

**Agent:** Mary 📊 (Business Analyst)  
**Date:** 2026-06-23  
**Repository:** [SanchitGade-eng/Angular-Ecommerce](https://github.com/SanchitGade-eng/Angular-Ecommerce)  
**Status:** Approved for architect phase

---

## 1. Executive summary

v21 is a **moderate** final-step upgrade with most impact in tooling and defaults: Angular/CLI **21.x**, TypeScript **5.9+**, and Node **20.19+/22.12+/24+**. This codebase already runs Node 22 locally, but still has legacy Zone/Karma patterns (`zone.js` in `polyfills.ts`, `zone.js/testing` in `test.ts`). Main watch areas: `@angular-eslint` peer alignment, NgRx/ngx 21 alignment, and optional zoneless/application-builder work that should stay out of this incremental migration.

**Estimated effort:** 3–5 days.

---

## 2. Risk heat map

```
HIGH      ███████░░░  @angular-eslint + CLI peer lock (repeat v16–20)
MEDIUM    ██████░░░░  TypeScript 5.9+ bump and lint/tooling ripple
MEDIUM    █████░░░░░  NgRx/ngx v21 alignment
LOW       ███░░░░░░░  Existing Zone/Karma setup still functional (legacy but supported)
OPTIONAL  ██░░░░░░░░  Zoneless + application builder + Vitest migration (non-goals)
```

---

## 3. Risk register

| ID | Area | Risk | L | I | Mitigation |
|----|------|------|---|---|------------|
| R1 | @angular-eslint | CLI/core 21 peers fail if eslint packages lag | H | M | Co-update `@angular-eslint/schematics@21` with core/cli |
| R2 | TypeScript | Angular 21 expects TS 5.9+ | M | M | Let schematic bump TypeScript and re-run gates |
| R3 | NgRx | `ng update` may not align store/effects major automatically | M | M | Pin `@ngrx/*@21` manually |
| R4 | ngx-* | Peer mismatches around spinner/mask/infinite-scroll | M | M | Install compatible latest majors with `--legacy-peer-deps` |
| R5 | Zoneless default messaging | New docs push zoneless defaults; this app still uses Zone.js | L | L | Keep current zone-based runtime as explicit non-goal |
| R6 | Control-flow / template migrations | Optional template conversions can create noisy diffs | L | M | Defer optional migration; keep behavior-first finish |
| R7 | Final program merge risk | v21 is final milestone; docs drift or matrix mismatch | M | M | Update MASTER sections 1/3/4/9 with validated outputs |

---

## 4. Dependency audit

| Package | v20 | v21 target |
|---------|-----|------------|
| @angular/* | 20.3.x | 21.x |
| @angular/material | 20.2.x | 21.x |
| @ngrx/* | 20.1.x | 21.x |
| typescript | 5.8.x | 5.9+ |
| @angular-eslint/* | 20.7.x | 21.x |
| ngx-spinner | 21.1.x | 21.x |
| ngx-mask | 20.0.x | 21.x |
| ngx-infinite-scroll | 20.0.x | 21.x |

---

## 5. Code patterns reviewed

| Pattern | Found | v21 impact |
|---------|-------|------------|
| `TestBed.get` / `InjectFlags` | No | None |
| `*ngIf`/`*ngFor` templates | Yes | Already deprecated; defer conversion |
| Zone imports (`zone.js`, `zone.js/testing`) | Yes | Keep for legacy Karma path |
| `browser` builder | Yes | Keep to avoid final-step churn |
| `standalone: false` NgModule declarations | Yes | Unchanged |

---

## 6. Recommendation to architect

1. Co-update `@angular/core@21`, `@angular/cli@21`, `@angular-eslint/schematics@21`  
2. Upgrade Material/CDK and NgRx to 21  
3. Keep zone-based runtime and Karma for this final incremental step  
4. Defer optional zoneless, control-flow, and application-builder migrations  
5. Run full gates and finalize MASTER retrospective sections

**Next:** [02-architect-strategy.md](./02-architect-strategy.md)
