# Analyst Risk Report — Angular 19 → 20

**Agent:** Mary 📊 (Business Analyst)  
**Date:** 2026-05-25  
**Repository:** [SanchitGade-eng/Angular-Ecommerce](https://github.com/SanchitGade-eng/Angular-Ecommerce)  
**Status:** Approved for architect phase

---

## 1. Executive summary

v20 is a **moderate** upgrade with platform tightening: **Node.js 20.19+** required (Node 18 dropped), **TypeScript 5.8+** already satisfied. Framework deprecates `*ngIf`/`*ngFor`/`*ngSwitch` (control-flow migration optional this step). **`TestBed.get` removed** — no usages found. Main watch areas: **@angular-eslint peer lock**, **NgRx/ngx v20**, optional **application builder** prompt, and **test error rethrow** behavior changes.

**Estimated effort:** 3–5 days.

---

## 2. Risk heat map

```
HIGH      ███████░░░  @angular-eslint + CLI peer lock (repeat v16–19)
MEDIUM    ██████░░░░  Node 20.19+ requirement for CI/Docker
MEDIUM    █████░░░░░  ngx/NgRx v20 alignment; animation flush in tests
LOW       ███░░░░░░░  *ngIf/*ngFor deprecated but still compile (defer @if/@for)
OPTIONAL  ██░░░░░░░░  Application builder migration (non-goal this PR)
```

---

## 3. Risk register

| ID | Area | Risk | L | I | Mitigation |
|----|------|------|---|---|------------|
| R1 | Node.js | v20 drops Node 18; needs **20.19+** | M | M | Verify local/CI/Docker Node version |
| R2 | @angular-eslint | CLI 20 peer exclusion if left on v19 | H | M | Co-update schematics@20 with core/cli |
| R3 | Control flow | `ngIf`/`ngFor` deprecated (~60 template usages) | M | L | Defer schematic; still supported in v20 |
| R4 | TestBed.get | Removed in v20 | L | L | Grep shows no usages |
| R5 | Test errors | Uncaught listener errors rethrown in tests | M | M | Re-run `test:ci`; use `rethrowApplicationErrors: false` only if needed |
| R6 | NgRx | ng update may target v21+ | M | M | Pin `@ngrx/*@20` manually |
| R7 | ngx-* | spinner/mask/infinite-scroll v20 | M | M | npm install v20 + `--legacy-peer-deps` |
| R8 | Application builder | Opt-in migration during `ng update` | L | L | Decline / defer — keep `browser` builder |
| R9 | ng2-charts / ngx-image-zoom | Unchanged peers | M | H | Build + manual smoke |
| R10 | DOCUMENT token | Moved to `@angular/core` | L | L | Schematic migrates if present |

---

## 4. Dependency audit

| Package | v19 | v20 target |
|---------|-----|------------|
| @angular/* | 19.2.x | 20.2.x |
| @angular/material | 19.2.x | 20.2.x |
| @ngrx/* | 19.2.x | 20.x |
| typescript | 5.8.3 | 5.8+ |
| zone.js | 0.15.1 | per schematic |
| @angular-eslint/* | 19.8.x | 20.x |
| ngx-spinner/mask/infinite-scroll | 19.x | 20.x |

---

## 5. Code patterns reviewed

| Pattern | Found | v20 impact |
|---------|-------|------------|
| `TestBed.get` | No | None |
| `*ngIf`/`*ngFor` in templates | Yes (~22 HTML files) | Deprecated; defer control-flow migration |
| `standalone: false` | 36 files | Unchanged |
| Material M2 SCSS | Yes | Retain |
| `browser` builder | Yes | Keep (defer application builder) |
| Node in Docker | Check Dockerfile | Bump to Node 20.19+ if needed |

---

## 6. Recommendation to architect

1. Co-update `@angular-eslint/schematics@20` with core/cli  
2. Manual NgRx 20 + ngx 20  
3. **Skip** application-builder and control-flow optional migrations this version  
4. Update Docker/CI Node to 20.19+ if below threshold  
5. Full gate + smoke after dependency bump  

**Next:** [02-architect-strategy.md](./02-architect-strategy.md)
