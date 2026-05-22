# Angular {FROM} → {TO} Migration Playbook

**Version pack:** `docs/migration/versions/v{TO}/`  
**Branch:** `migration/angular-{TO}`  
**Tag (post-merge):** `angular-{TO}`  
**Repository:** https://github.com/SanchitGade-eng/Angular-Ecommerce

---

## 1. Analyst — Risk report

**File:** `01-analyst-risk-report.md`  
**Agent:** Mary 📊 (`bmad-agent-analyst`)

### Risk register

| ID | Area | Risk | L | I | Mitigation |
|----|------|------|---|---|------------|
| R1 | | | | | |

### Dependency audit

| Package | Current | Target | Risk |
|---------|---------|--------|------|

### Code patterns to inspect

- [ ] Guards / resolvers / interceptors
- [ ] Third-party ngx libraries
- [ ] Material / CDK
- [ ] NgRx
- [ ] Tests

---

## 2. Architect — Strategy

**File:** `02-architect-strategy.md`  
**Agent:** Winston 🏗️ (`bmad-agent-architect`)

### Non-goals (this version only)

-

### Phases

| Phase | Scope | Gate |
|-------|-------|------|
| 0 | Baseline tag | |
| 1 | | |
| 2 | | |

### ADRs

| ID | Decision | Rationale |
|----|----------|-----------|

### Rollback

-

---

## 3. Developer — Implementation log

**File:** `03-dev-implementation-log.md`  
**Agent:** Amelia 💻 (`bmad-agent-dev`)

### Commands executed

```bash
# Log actual commands
```

### Package changes

| Package | Before | After |
|---------|--------|-------|

### Files changed (summary)

| File | Reason |
|------|--------|

### Issues encountered

| Issue | Resolution |
|-------|------------|

---

## 4. QA — Validation report

**File:** `04-qa-validation-report.md`  
**Agent:** Quinn 🧪 (`bmad-qa-generate-e2e-tests` + manual)

### Automated gates

| Gate | Command | Result | Date |
|------|---------|--------|------|
| Install | `npm ci --legacy-peer-deps` | | |
| Build | `npm run build:prod` | | |
| Test | `npm run test:ci` | | |
| Lint | `npm run lint` | | |

### QA smoke checklist

| # | Flow | Pass? | Notes |
|---|------|-------|-------|
| 1 | Login (admin) | | |
| 2 | Products list | | |
| 3 | Product detail + zoom | | |
| 4 | Cart + coupon | | |
| 5 | Checkout wizard | | |
| 6 | Scanner barcode | | |
| 7 | Admin dashboard / CRUD | | |
| 8 | Logout | | |

### Overall verdict

- [ ] **PASS** — ready to merge
- [ ] **FAIL** — blockers listed above

---

## 5. Docs — Release notes

**File:** `05-docs-release-notes.md`  
**Agent:** Paige 📚 (`bmad-agent-tech-writer`)

### Summary

One paragraph for GitHub release / PR description.

### User-visible changes

-

### Developer changes

-

### Known issues

-

### README updates

- [ ] Version badge / tech stack table
- [ ] Install instructions
- [ ] Docker tag `enterprise-ecommerce:{TO}`

---

## 6. Merge record

| Field | Value |
|-------|--------|
| PR URL | |
| Merge commit | |
| Tag pushed | `angular-{TO}` |
| MASTER doc updated | Section 5.x |
