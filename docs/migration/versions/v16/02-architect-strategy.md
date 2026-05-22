# Architect Strategy — Angular 15 → 16

**Agent:** Winston 🏗️ (System Architect)  
**Date:** 2026-05-22  
**Inputs:** [01-analyst-risk-report.md](./01-analyst-risk-report.md)  
**Extended detail:** `_bmad-output/planning-artifacts/angular-15-to-16-migration-strategy.md`  
**GitHub:** https://github.com/SanchitGade-eng/Angular-Ecommerce

---

## 1. Goal & non-goals

### Goal

Upgrade to **Angular 16.2.x** on `main`, tag `angular-16`, all gates green.

### Non-goals (v16 only)

- Standalone / `bootstrapApplication`
- Functional guards/interceptors
- Karma → Jest
- TSLint removal
- `application` builder migration

---

## 2. Git workflow

| Item | Value |
|------|--------|
| Baseline tag | `angular-15-baseline` |
| Work branch | `migration/angular-16` |
| Post-merge tag | `angular-16` |
| PR target | `main` |

```bash
git checkout -b migration/angular-16
# … work …
git push -u origin migration/angular-16
# PR → merge → 
git tag -a angular-16 -m "Angular 16 migration complete"
git push origin main angular-16
```

---

## 3. Phased execution

| Phase | Scope | PR | Gate |
|-------|-------|-----|------|
| 0 | Tag baseline | — | Tag on GitHub |
| 1 | ESLint → 8 | `chore: eslint peers for ng16` | lint + build |
| 2 | `ng update` core/cli | `chore: angular 16 core` | build + test |
| 3 | Material 16 | `chore: angular 16 material` | smoke Material |
| 4 | NgRx 16 | `chore: ngrx 16` | auth/cart flows |
| 5 | ngx + charts + image zoom | `chore: angular 16 deps` | full smoke |
| 6 | README, Docker :16, docs | `chore: angular 16 release` | merge |

---

## 4. ADRs

| ID | Decision |
|----|----------|
| ADR-001 | One major per merge |
| ADR-002 | Keep NgModule bootstrap |
| ADR-003 | ESLint 8 before ng update |
| ADR-004 | ngx-image-zoom spike → replace if broken |
| ADR-005 | Keep `--legacy-peer-deps` |

---

## 5. Target versions

| Package | Target |
|---------|--------|
| @angular/* | 16.2.x |
| @ngrx/* | 16.x |
| zone.js | ~0.13.3 |
| typescript | ~4.9.5 |
| eslint | ^8.57.0 |
| @angular-eslint/* | 16.x |

---

## 6. Rollback

Revert merge commit or deploy Docker image `enterprise-ecommerce:15`. Restore lockfile from `angular-15-baseline`.

---

## 7. Commands reference

```bash
ng update @angular/core@16 @angular/cli@16
ng update @angular/material@16
ng update @ngrx/store
npm run build:prod && npm run test:ci && npm run lint
```

**Next:** Amelia → [03-dev-implementation-log.md](./03-dev-implementation-log.md)
