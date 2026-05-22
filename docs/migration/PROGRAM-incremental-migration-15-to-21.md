# Migration Program: Angular 15 → 21 (Incremental)

**Owner:** Sanchit  
**Repo:** https://github.com/SanchitGade-eng/Angular-Ecommerce  
**Local root:** `enterprise-ecommerce/` (matches GitHub repo root)  
**Updated:** 2026-05-22

---

## 1. Program objective

Deliver **seven publishable states** on GitHub—one per Angular major version—with traceable documentation and BMAD agent ownership at each step, culminating in **MASTER-angular-15-to-21-migration.md**.

```
v15 (baseline) → v16 → v17 → v18 → v19 → v20 → v21
     main           merge   merge   merge   merge   merge   merge
     tag            tag     tag     tag     tag     tag     tag
```

---

## 2. Git & GitHub strategy

### 2.1 Branch model

| Branch | Purpose |
|--------|---------|
| `main` | Always the **latest successfully migrated** Angular version |
| `migration/angular-16` … `migration/angular-21` | Short-lived upgrade branches (one per version) |

**Do not** maintain long-running feature branches across multiple Angular versions.

### 2.2 Tag model

| Tag | When | Points to |
|-----|------|-----------|
| `angular-15-baseline` | Once (now) | Last commit before any v16 work |
| `angular-16` … `angular-21` | After each version merges to `main` | Merge commit on `main` |

Tags are **immutable milestones** for `git diff angular-15-baseline..angular-16` etc.

### 2.3 Push checklist (every version)

After gates pass on `migration/angular-NN`:

```bash
# From repo root (enterprise-ecommerce)
git add -A
git commit -m "chore: upgrade to Angular NN"

# Push branch (backup + PR)
git push -u origin migration/angular-NN

# Open PR on GitHub: migration/angular-NN → main
# After merge:
git checkout main
git pull origin main
git tag -a angular-NN -m "Angular NN migration complete"
git push origin main
git push origin angular-NN
```

### 2.4 What gets pushed each version

| Include | Exclude from migration PRs |
|---------|---------------------------|
| `package.json`, `package-lock.json` | Unrelated refactors |
| `angular.json`, `tsconfig*.json` | Standalone conversion (unless that version’s goal) |
| `src/**` (only if required by upgrade) | Drive-by formatting |
| `docs/migration/versions/vNN/**` | BMAD `_bmad/` unless you choose to version it |
| Updated `README.md` version section | |

**Recommendation:** Add `docs/migration/` to every migration PR so GitHub history shows docs + code together.

### 2.5 Baseline tag (do once before v16)

```bash
git checkout main
git pull origin main
git tag -a angular-15-baseline -m "Angular 15 baseline before incremental migration"
git push origin angular-15-baseline
```

Your [Angular-Ecommerce](https://github.com/SanchitGade-eng/Angular-Ecommerce) `main` branch already represents **v15** — this tag freezes it for diffs.

---

## 3. Per-version workflow (5 agents + gates)

Repeat for **N = 16, 17, 18, 19, 20, 21**.

```mermaid
flowchart TD
  A[Mary Analyst\nRisk report] --> B[Winston Architect\nStrategy + ADRs]
  B --> C[Amelia Dev\nng update + fixes]
  C --> D[Quinn QA\nTests + smoke]
  D --> E[Paige Docs\nRelease notes]
  E --> F[Merge + tag + push]
  F --> G[Update MASTER doc section]
```

### Step 1 — Analyst (Mary 📊)

**Skill:** `@enterprise-ecommerce/.agents/skills/bmad-agent-analyst/SKILL.md`

**Prompt template:**

> Analyze this Angular {N-1} project and identify Angular {N} migration risks. Output to `docs/migration/versions/v{N}/01-analyst-risk-report.md`. Focus on dependencies, breaking changes, and test impact.

**Deliverable:** `docs/migration/versions/v{N}/01-analyst-risk-report.md`

---

### Step 2 — Architect (Winston 🏗️)

**Skill:** `@enterprise-ecommerce/.agents/skills/bmad-agent-architect/SKILL.md`

**Prompt template:**

> Create a safe incremental migration strategy from Angular {N-1} to {N} for this repo. Include phased PRs, rollback, non-goals, and Git push steps to https://github.com/SanchitGade-eng/Angular-Ecommerce. Save to `docs/migration/versions/v{N}/02-architect-strategy.md`.

**Deliverable:** `docs/migration/versions/v{N}/02-architect-strategy.md`

---

### Step 3 — Developer (Amelia 💻)

**Skill:** `@enterprise-ecommerce/.agents/skills/bmad-agent-dev/SKILL.md`

**Prompt template:**

> Execute the v{N} migration strategy in `docs/migration/versions/v{N}/02-architect-strategy.md`. One version only. Log commands, package changes, and file edits in `docs/migration/versions/v{N}/03-dev-implementation-log.md`.

**Deliverable:**

- Working code on `migration/angular-{N}`
- `03-dev-implementation-log.md`

**Typical commands:**

```bash
ng update @angular/core@{N} @angular/cli@{N}
ng update @angular/material@{N}   # if used
ng update @ngrx/store             # align major with Angular
npm install --legacy-peer-deps
npm run build:prod && npm run test:ci && npm run lint
```

---

### Step 4 — QA (Quinn 🧪)

**Skills:**

- Manual: checklist in `04-qa-validation-report.md`
- Automated (optional): `@enterprise-ecommerce/.agents/skills/bmad-qa-generate-e2e-tests/SKILL.md`
- Review (optional): `bmad-code-review`

**Prompt template:**

> Validate Angular {N} migration per `docs/migration/versions/v{N}/02-architect-strategy.md`. Record build/test/lint results and manual smoke in `docs/migration/versions/v{N}/04-qa-validation-report.md`.

**Deliverable:** `04-qa-validation-report.md` with **PASS/FAIL** per gate

---

### Step 5 — Docs (Paige 📚)

**Skill:** `@enterprise-ecommerce/.agents/skills/bmad-agent-tech-writer/SKILL.md`

**Prompt template:**

> Write v{N} migration release notes and update README tech stack. Save to `docs/migration/versions/v{N}/05-docs-release-notes.md`. Append summary to `docs/migration/MASTER-angular-15-to-21-migration.md` section for v{N}.

**Deliverable:**

- `05-docs-release-notes.md`
- Updated `README.md` (version, deps, scripts)
- **MASTER doc** section filled for v{N-1}→v{N}

---

### Step 6 — Merge & publish

1. PR: `migration/angular-{N}` → `main`
2. Merge on GitHub
3. Tag `angular-{N}`, push `main` + tag
4. Confirm https://github.com/SanchitGade-eng/Angular-Ecommerce shows new `package.json` version

---

## 4. Documentation artifacts (per version)

```
docs/migration/versions/v{N}/
├── 01-analyst-risk-report.md
├── 02-architect-strategy.md
├── 03-dev-implementation-log.md
├── 04-qa-validation-report.md
└── 05-docs-release-notes.md
```

Copy templates from [templates/version-playbook-template.md](./templates/version-playbook-template.md).

---

## 5. Version-specific notes (high level)

| Step | Angular | Known focus (from baseline analysis) |
|------|---------|--------------------------------------|
| 1 | 15→16 | ngx-* v16, ng2-charts 5.x, ngx-image-zoom spike, ESLint 8, zone.js 0.13 |
| 2 | 16→17 | Control flow syntax optional; defer block; Material tweaks |
| 3 | 17→18 | Zoneless experimental; builder options |
| 4 | 18→19 | Material 3 defaults; signal APIs maturing |
| 5 | 19→20 | CLI/build changes; revisit test runner |
| 6 | 20→21 | Final LTS alignment; master doc sign-off |

*Each version gets its own analyst pass—do not reuse v16 risks blindly.*

---

## 6. MASTER document maintenance

After **each** merge, Paige (or you) updates:

**File:** [MASTER-angular-15-to-21-migration.md](./MASTER-angular-15-to-21-migration.md)

| Section | Updated when |
|---------|--------------|
| Executive summary | After v21 (or incrementally) |
| Version matrix | After each tag |
| Per-version chapter (×6) | After each merge |
| Appendix: dependency timeline | After each merge |
| Lessons learned | Continuous |

---

## 7. Timeline estimate

| Versions | Calendar (focused) |
|----------|-------------------|
| 15→16 | 4–5 days |
| 16→17 | 3–4 days |
| 17→18 | 3–4 days |
| 18→19 | 3–5 days |
| 19→20 | 3–5 days |
| 20→21 | 3–5 days |
| **Total** | **~20–28 days** |

Add buffer for `ngx-image-zoom`-class spikes once per major bump if peers break.

---

## 8. Success criteria (program complete)

- [ ] Tags `angular-15-baseline` through `angular-21` exist on GitHub
- [ ] `main` runs Angular 21, `npm run build:prod` green
- [ ] All `docs/migration/versions/v16` … `v21` folders have 5 artifacts each
- [ ] `MASTER-angular-15-to-21-migration.md` is complete and reviewable
- [ ] README on GitHub reflects Angular 21

---

## 9. Related artifacts

| Document | Location |
|----------|----------|
| v16 architect strategy (detailed) | `_bmad-output/planning-artifacts/angular-15-to-16-migration-strategy.md` |
| v16 version pack (docs) | `docs/migration/versions/v16/` |
| Agent prompt cheat sheet | `docs/migration/templates/agent-prompts.md` |
