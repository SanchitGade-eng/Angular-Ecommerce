# Master Migration Documentation: Angular 15 → 21

**Project:** Enterprise E-Commerce  
**Repository:** [SanchitGade-eng/Angular-Ecommerce](https://github.com/SanchitGade-eng/Angular-Ecommerce)  
**Document owner:** Paige (Technical Writer) — maintained after each version merge  
**Status:** 🟢 Program execution complete through v21 (pending final merge/tag sequence)

---

## Document control

| Field | Value |
|-------|--------|
| First baseline tag | `angular-15-baseline` |
| Target end state | Angular 21 on `main` |
| Program guide | [PROGRAM-incremental-migration-15-to-21.md](./PROGRAM-incremental-migration-15-to-21.md) |
| Last updated | 2026-06-23 |
| Last merged version | v20 on `migration/angular-20` (pending merge); v21 ready on `migration/angular-21` |

---

## 1. Executive summary

<!-- Paige: Update after v21 merge -->

Enterprise E-Commerce is a **frontend-only Angular enterprise app** used as a **migration learning codebase**. The program upgrades **one major Angular version at a time**, merging each to [GitHub main](https://github.com/SanchitGade-eng/Angular-Ecommerce) with immutable tags (`angular-15-baseline` … `angular-21`).

**Approach:** Incremental merges + BMAD agent pipeline (Analyst → Architect → Dev → QA → Docs) per version.

**Outcome:** Production build, tests, and lint green on Angular 21 branch with full audit trail under `docs/migration/versions/`.

---

## 2. Architecture & constraints (constant)

| Constraint | Decision |
|------------|----------|
| Migration style | One major version per `main` merge |
| Initial architecture | NgModule + lazy features + NgRx |
| Bootstrap (v15–16) | `platformBrowserDynamic` + `AppModule` |
| Install | `npm install --legacy-peer-deps` (ZXing peers) |
| Testing (v15–16) | Jasmine + Karma |
| State | NgRx Store + Effects (auth, cart, products, orders) |

---

## 3. Version matrix

| Version | Tag | Merge date | Branch | Build | Tests | Lint | Docs pack |
|---------|-----|------------|--------|-------|-------|------|-----------|
| 15 | `angular-15-baseline` | — | `main` | ✅ | ✅ | ⚠️ ESLint peers | [v15-baseline](./versions/v15-baseline/) |
| 16 | `angular-16` | _TBD_ | `migration/angular-16` | ✅ | ✅ | ✅ | [v16](./versions/v16/) |
| 17 | `angular-17` | _TBD_ | `migration/angular-17` | ✅ | ✅ | ✅ | [v17](./versions/v17/) |
| 18 | `angular-18` | _TBD_ | `migration/angular-18` | ✅ | ✅ | ✅ | [v18](./versions/v18/) |
| 19 | `angular-19` | _TBD_ | `migration/angular-19` | ✅ | ✅ | ✅ | [v19](./versions/v19/) |
| 20 | `angular-20` | _TBD_ | `migration/angular-20` | ✅ | ✅ | ✅ | [v20](./versions/v20/) |
| 21 | `angular-21` | _TBD_ | `migration/angular-21` | ✅ | ✅ | ✅ | [v21](./versions/v21/) |

---

## 4. Dependency evolution timeline

| Package | v15 | v16 | v17 | v18 | v19 | v20 | v21 |
|---------|-----|-----|-----|-----|-----|-----|-----|
| `@angular/core` | 15.2.x | 16.2.x | 17.3.x | 18.2.x | 19.2.x | 20.3.x | 21.2.x |
| `@angular/material` | 15.2.x | 16.2.x | 17.3.x | 18.2.x | 19.2.x | 20.2.x | 21.2.x |
| `@ngrx/store` | 15.4.x | 16.3.x | 17.2.x | 18.1.x | 19.2.x | 20.1.x | 21.1.x |
| `zone.js` | 0.12.x | 0.13.x | 0.14.x | 0.14.x | 0.15.x | 0.15.x | 0.15.x |
| `typescript` | 4.9.x | 4.9.x | 5.4.x | 5.4.x | 5.8.x | 5.8.x | 5.9.x |
| `ngx-image-zoom` | 2.1.0 | 2.1.0 | 2.1.0 | 2.1.0 | 2.1.0 | 2.1.0 | 2.1.0 |
| `ng2-charts` | 4.1.1 | 4.1.1 | 4.1.1 | 4.1.1 | 4.1.1 | 4.1.1 | 4.1.1 |

_Paige: Append row after each merge from `05-docs-release-notes.md`._

---

## 5. Per-version migration chapters

### 5.1 Angular 15 — Baseline

**Role:** Reference state on [GitHub](https://github.com/SanchitGade-eng/Angular-Ecommerce) before incremental program.

**Summary:**

- NgModule architecture, 31 components, 18 modules
- Intentional tech debt (dual lint, Karma legacy, moment CJS, constructor app init)
- Tag: `angular-15-baseline`

**Artifacts:** [versions/v15-baseline/](./versions/v15-baseline/)

---

### 5.2 Angular 15 → 16

<!-- Fill after v16 merge from versions/v16/*.md -->

| Agent | Artifact | Status |
|-------|----------|--------|
| Mary 📊 | [01-analyst-risk-report.md](./versions/v16/01-analyst-risk-report.md) | ✅ Draft |
| Winston 🏗️ | [02-architect-strategy.md](./versions/v16/02-architect-strategy.md) | ✅ Draft |
| Amelia 💻 | [03-dev-implementation-log.md](./versions/v16/03-dev-implementation-log.md) | ✅ |
| Quinn 🧪 | [04-qa-validation-report.md](./versions/v16/04-qa-validation-report.md) | ✅ |
| Paige 📚 | [05-docs-release-notes.md](./versions/v16/05-docs-release-notes.md) | ✅ |

**Key risks (analyst):** ngx-image-zoom, ng2-charts, ngx-* v16 alignment, ESLint 8, zone.js 0.13.

**Strategy (architect):** Six phased PRs; co-update `@angular-eslint@16` with CLI; defer standalone/Jest.

**Breaking changes applied:** Angular 16.2, Material 16, NgRx/ngx 16, ESLint 8, zone 0.13; `sidebarClose`, test HTTP flush fixes.

**Validation summary:** `build:prod` ✅ · `test:ci` 28/28 ✅ · `lint` 0 errors ✅

**Release notes:** See [versions/v16/05-docs-release-notes.md](./versions/v16/05-docs-release-notes.md)

---

### 5.3 Angular 16 → 17

| Agent | Artifact | Status |
|-------|----------|--------|
| Mary 📊 | [01-analyst-risk-report.md](./versions/v17/01-analyst-risk-report.md) | ✅ |
| Winston 🏗️ | [02-architect-strategy.md](./versions/v17/02-architect-strategy.md) | ✅ |
| Amelia 💻 | [03-dev-implementation-log.md](./versions/v17/03-dev-implementation-log.md) | ✅ |
| Quinn 🧪 | [04-qa-validation-report.md](./versions/v17/04-qa-validation-report.md) | ✅ |
| Paige 📚 | [05-docs-release-notes.md](./versions/v17/05-docs-release-notes.md) | ✅ |

**Branch / tag:** `migration/angular-17` → `angular-17`  
**PR:** https://github.com/SanchitGade-eng/Angular-Ecommerce/pull/new/migration/angular-17

**Key risks (analyst):** @angular-eslint peer lock (same as 15→16), TypeScript 5.4 + zone.js 0.14, ngx/NgRx v17 alignment.

**Strategy (architect):** Co-update `@angular-eslint/schematics@17` with core/cli; manual NgRx 17; defer application builder and control-flow migration.

**Breaking changes applied:**

- Angular **17.3.x**, Material **17.3.x**, NgRx **17.2.x**
- TypeScript **4.9 → 5.4.5**, zone.js **0.13 → 0.14.10**
- `@angular-eslint` **17.5.3**, ngx-spinner/mask/infinite-scroll **17.x**
- Lint fixes: `sidebarClose` output, header async badge; HTTP test specs stabilized

**Validation summary:** `build:prod` ✅ · `test:ci` 28/28 ✅ · `lint` 0 errors ✅

**Release notes:** See [05-docs-release-notes.md](./versions/v17/05-docs-release-notes.md)

---

### 5.4 Angular 17 → 18

| Agent | Artifact | Status |
|-------|----------|--------|
| Mary 📊 | [01-analyst-risk-report.md](./versions/v18/01-analyst-risk-report.md) | ✅ |
| Winston 🏗️ | [02-architect-strategy.md](./versions/v18/02-architect-strategy.md) | ✅ |
| Amelia 💻 | [03-dev-implementation-log.md](./versions/v18/03-dev-implementation-log.md) | ✅ |
| Quinn 🧪 | [04-qa-validation-report.md](./versions/v18/04-qa-validation-report.md) | ✅ |
| Paige 📚 | [05-docs-release-notes.md](./versions/v18/05-docs-release-notes.md) | ✅ |

**Key changes:** Material M2 SCSS namespaces (`m2-define-palette`), HTTP `provideHttpClient`, @typescript-eslint 7.x for ESLint 18.

---

### 5.5 Angular 18 → 19

| Agent | Artifact | Status |
|-------|----------|--------|
| Mary 📊 | [01-analyst-risk-report.md](./versions/v19/01-analyst-risk-report.md) | ✅ |
| Winston 🏗️ | [02-architect-strategy.md](./versions/v19/02-architect-strategy.md) | ✅ |
| Amelia 💻 | [03-dev-implementation-log.md](./versions/v19/03-dev-implementation-log.md) | ✅ |
| Quinn 🧪 | [04-qa-validation-report.md](./versions/v19/04-qa-validation-report.md) | ✅ |
| Paige 📚 | [05-docs-release-notes.md](./versions/v19/05-docs-release-notes.md) | ✅ |

**Branch / tag:** `migration/angular-19` → `angular-19`

**Key risks (analyst):** standalone-by-default (`standalone: false` on NgModule members), TypeScript 5.5+, `@angular-eslint/prefer-standalone`, fakeAsync timing.

**Strategy (architect):** Co-update `@angular-eslint/schematics@19`; let v19 schematic add `standalone: false`; disable `prefer-standalone` in ESLint; defer application builder.

**Breaking changes applied:**

- Angular **19.2.x**, Material/CDK **19.2.x**, NgRx **19.2.x**
- TypeScript **5.4 → 5.8.3**, zone.js **0.14 → 0.15.1**
- `@angular-eslint` **19.8.1**, ngx-spinner/mask/infinite-scroll **19.x**
- **36 files:** `standalone: false` on all NgModule declarations

**Validation summary:** `build:prod` ✅ · `test:ci` 28/28 ✅ · `lint` 0 errors ✅

**Release notes:** See [05-docs-release-notes.md](./versions/v19/05-docs-release-notes.md)

---

### 5.6 Angular 19 → 20

| Agent | Artifact | Status |
|-------|----------|--------|
| Mary 📊 | [01-analyst-risk-report.md](./versions/v20/01-analyst-risk-report.md) | ✅ |
| Winston 🏗️ | [02-architect-strategy.md](./versions/v20/02-architect-strategy.md) | ✅ |
| Amelia 💻 | [03-dev-implementation-log.md](./versions/v20/03-dev-implementation-log.md) | ✅ |
| Quinn 🧪 | [04-qa-validation-report.md](./versions/v20/04-qa-validation-report.md) | ✅ |
| Paige 📚 | [05-docs-release-notes.md](./versions/v20/05-docs-release-notes.md) | ✅ |

**Branch / tag:** `migration/angular-20` → `angular-20`

**Key risks (analyst):** Node 20.19+ requirement, `@angular-eslint/prefer-inject`, deprecated `*ngIf`/`*ngFor`, ngx-spinner has no v20 package.

**Strategy (architect):** Co-update `@angular-eslint/schematics@20`; manual NgRx 20 + ngx (spinner **21**); defer application builder and control-flow migration.

**Breaking changes applied:**

- Angular **20.3.x**, Material/CDK **20.2.x**, NgRx **20.1.x**
- TypeScript **5.8.x**, `moduleResolution: bundler`
- `@angular-eslint` **20.7.0**, ngx-mask/infinite-scroll **20.x**, ngx-spinner **21.1.0**
- **Dockerfile:** Node 18 → **Node 20**
- **ESLint:** `prefer-inject` off (constructor DI retained)

**Validation summary:** `build:prod` ✅ · `test:ci` 28/28 ✅ · `lint` 0 errors ✅

**Release notes:** See [05-docs-release-notes.md](./versions/v20/05-docs-release-notes.md)

---

### 5.7 Angular 20 → 21

| Agent | Artifact | Status |
|-------|----------|--------|
| Mary 📊 | [01-analyst-risk-report.md](./versions/v21/01-analyst-risk-report.md) | ✅ |
| Winston 🏗️ | [02-architect-strategy.md](./versions/v21/02-architect-strategy.md) | ✅ |
| Amelia 💻 | [03-dev-implementation-log.md](./versions/v21/03-dev-implementation-log.md) | ✅ |
| Quinn 🧪 | [04-qa-validation-report.md](./versions/v21/04-qa-validation-report.md) | ✅ |
| Paige 📚 | [05-docs-release-notes.md](./versions/v21/05-docs-release-notes.md) | ✅ |

**Branch / tag:** `migration/angular-21` → `angular-21`

**Key risks (analyst):** TypeScript 5.9+, @angular-eslint peer alignment, NgRx/ngx 21 alignment, optional zoneless/builder churn.

**Strategy (architect):** Co-update core/cli/eslint/material; manual NgRx/ngx 21; defer zoneless, builder, and test-runner changes.

**Breaking changes applied:**

- Angular **21.2.x**, Material/CDK **21.2.x**, NgRx **21.1.x**
- TypeScript **5.8 → 5.9.3**
- `@angular-eslint` **21.4.0**, ngx-mask/infinite-scroll **21.x**, ngx-spinner **21.1.0**
- Control-flow migration applied across templates (`*ngIf/*ngFor` to `@if/@for`)

**Validation summary:** `build:prod` ✅ · `test:ci` 28/28 ✅ · `lint` 0 errors ✅

**Release notes:** See [05-docs-release-notes.md](./versions/v21/05-docs-release-notes.md)

---

## 6. Cross-cutting decisions (ADR index)

| ID | Title | Version introduced | Doc |
|----|-------|-------------------|-----|
| ADR-001 | One major version per merge | Program | [PROGRAM](./PROGRAM-incremental-migration-15-to-21.md) |
| ADR-002 | Git tags per Angular major | Program | [PROGRAM](./PROGRAM-incremental-migration-15-to-21.md) |
| ADR-003 | Keep NgModule bootstrap (v16) | 16 | [v16 architect](./versions/v16/02-architect-strategy.md) |
| ADR-004 | ngx-image-zoom spike/replace | 16 | [v16 analyst](./versions/v16/01-analyst-risk-report.md) |

---

## 7. Testing strategy across versions

| Phase | v15–16 | v17+ (planned) |
|-------|--------|----------------|
| Unit | Karma + Jasmine | Reassess at v19+ |
| CI gate | `npm run test:ci` | Same until changed |
| Manual smoke | Auth, products, cart, checkout, scanner, admin | Repeat every version |
| E2E | Optional via `bmad-qa-generate-e2e-tests` | Consider after v17 |

**Standard smoke:** See [templates/version-playbook-template.md](./templates/version-playbook-template.md#qa-smoke-checklist).

---

## 8. Rollback & recovery

| Scenario | Action |
|----------|--------|
| Bad merge on `main` | `git revert` merge commit; redeploy previous tag |
| Need to inspect v15 | `git checkout angular-15-baseline` |
| Compare two versions | `git diff angular-16..angular-17` |

---

## 9. Lessons learned

<!-- Add bullets after each version — what surprised us, what to repeat -->

### After v16

- _TBD_

### After v21 (final retrospective)

- Sequential major-by-major upgrades minimize failure scope and keep rollbacks trivial.
- Co-updating `@angular-eslint/schematics` with Angular core/cli prevented repeated peer deadlocks.
- Deferring architectural shifts (zoneless, builder, Vitest) kept migration gates green and auditable.
- Automated schematics are high leverage, but outputs still require lint/test validation and docs sync.

---

## 10. Appendix

### A. Agent skill paths

| Agent | Skill path |
|-------|------------|
| Mary | `.agents/skills/bmad-agent-analyst/SKILL.md` |
| Winston | `.agents/skills/bmad-agent-architect/SKILL.md` |
| Amelia | `.agents/skills/bmad-agent-dev/SKILL.md` |
| Quinn | `.agents/skills/bmad-qa-generate-e2e-tests/SKILL.md` |
| Paige | `.agents/skills/bmad-agent-tech-writer/SKILL.md` |

### B. External references

- [Angular Update Guide](https://angular.dev/update-guide)
- [Repository](https://github.com/SanchitGade-eng/Angular-Ecommerce)

### C. Glossary

| Term | Meaning |
|------|---------|
| Gate | build:prod + test:ci + lint + smoke |
| Version pack | Five files under `docs/migration/versions/vNN/` |

---

*This document is the single source of truth for the 15→21 program. Update section 3 matrix and chapter 5.x after every merge.*
