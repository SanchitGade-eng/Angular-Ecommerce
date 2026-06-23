# Angular Migration Documentation Hub

**Repository:** [SanchitGade-eng/Angular-Ecommerce](https://github.com/SanchitGade-eng/Angular-Ecommerce)  
**Program:** Incremental upgrade **Angular 15 → 21**  
**Baseline:** `main` @ Angular 15 (tag `angular-15-baseline`)

---

## How this folder is organized

| Path | Purpose |
|------|---------|
| [PROGRAM-incremental-migration-15-to-21.md](./PROGRAM-incremental-migration-15-to-21.md) | **Start here** — program rules, Git workflow, agent roster |
| [MASTER-angular-15-to-21-migration.md](./MASTER-angular-15-to-21-migration.md) | **Final deliverable** — consolidated migration bible (updated after each version) |
| [templates/](./templates/) | Reusable playbooks and Cursor agent prompts |
| [versions/](./versions/) | Per-version artifacts (analyst → architect → dev → QA → docs) |

---

## Incremental rule (non-negotiable)

1. **One Angular major version per merge** to `main`.
2. **Push working code** after each version passes gates — never skip a version on `main`.
3. **Tag every milestone** so you can diff `angular-15-baseline` … `angular-21`.
4. **Document before merge** — all five agent artifacts for that version must exist under `versions/vNN/`.

---

## Agent roster (BMAD skills)

| Role | Agent | Cursor skill | Primary output |
|------|-------|--------------|----------------|
| Analyst | Mary 📊 | `bmad-agent-analyst` | Risk & impact report |
| Architect | Winston 🏗️ | `bmad-agent-architect` | Migration strategy & ADRs |
| Developer | Amelia 💻 | `bmad-agent-dev` | Code upgrade + implementation log |
| QA | Quinn 🧪 | `bmad-qa-generate-e2e-tests` + manual checklist | Validation & test report |
| Docs | Paige 📚 | `bmad-agent-tech-writer` | Release notes + README updates |

Optional: `bmad-code-review` after dev, before merge.

---

## Version index

| Version | Branch | Tag (after merge) | Status |
|---------|--------|-------------------|--------|
| 15 | `main` (baseline) | `angular-15-baseline` | ✅ On GitHub |
| 16 | `migration/angular-16` | `angular-16` | ✅ Merged |
| 17 | `migration/angular-17` | `angular-17` | ✅ Merged |
| 18 | `migration/angular-18` | `angular-18` | ✅ Ready to merge |
| 19 | `migration/angular-19` | `angular-19` | ⏳ |
| 20 | `migration/angular-20` | `angular-20` | ⏳ |
| 21 | `migration/angular-21` | `angular-21` | ⏳ |

---

## Quick commands (per version)

```bash
git checkout main && git pull origin main
git checkout -b migration/angular-NN
# … upgrade work …
git tag angular-NN
git push origin migration/angular-NN
git push origin angular-NN
# After PR merge:
git push origin main
```

See [PROGRAM-incremental-migration-15-to-21.md](./PROGRAM-incremental-migration-15-to-21.md) for the full workflow.
