# BMAD Agent Prompts — Per Version

Copy-paste into Cursor. Replace `{N}` with target Angular version (16–21).

**Repository context:** https://github.com/SanchitGade-eng/Angular-Ecommerce  
**Docs output:** `docs/migration/versions/v{N}/`

---

## 1. Mary — Analyst 📊

```
@enterprise-ecommerce/.agents/skills/bmad-agent-analyst/SKILL.md

Analyze this Angular {N-1} enterprise-ecommerce project for migration to Angular {N}.
Identify risks: dependencies, breaking API changes, tests, Material, NgRx, ngx libraries.
Output a risk register to docs/migration/versions/v{N}/01-analyst-risk-report.md.
Do not implement code changes.
```

---

## 2. Winston — Architect 🏗️

```
@enterprise-ecommerce/.agents/skills/bmad-agent-architect/SKILL.md

Using docs/migration/versions/v{N}/01-analyst-risk-report.md, create a safe incremental
migration strategy for Angular {N-1} → {N}. Include phased PRs, Git workflow for
https://github.com/SanchitGade-eng/Angular-Ecommerce (branch migration/angular-{N},
tag angular-{N}), rollback, and explicit non-goals.
Save to docs/migration/versions/v{N}/02-architect-strategy.md.
```

---

## 3. Amelia — Developer 💻

```
@enterprise-ecommerce/.agents/skills/bmad-agent-dev/SKILL.md

Execute docs/migration/versions/v{N}/02-architect-strategy.md on branch migration/angular-{N}.
Upgrade only to Angular {N}. Log all commands and package changes in
docs/migration/versions/v{N}/03-dev-implementation-log.md.
Run: npm run build:prod, npm run test:ci, npm run lint.
```

---

## 4. Quinn — QA 🧪

```
Validate the Angular {N} migration on branch migration/angular-{N}.

1. Run automated gates (build:prod, test:ci, lint).
2. Complete manual smoke checklist from docs/migration/templates/version-playbook-template.md.
3. Optional: @enterprise-ecommerce/.agents/skills/bmad-qa-generate-e2e-tests/SKILL.md for critical flows.

Record results in docs/migration/versions/v{N}/04-qa-validation-report.md with PASS/FAIL verdict.
```

---

## 5. Paige — Docs 📚

```
@enterprise-ecommerce/.agents/skills/bmad-agent-tech-writer/SKILL.md

Write migration release notes for Angular {N} in docs/migration/versions/v{N}/05-docs-release-notes.md.
Update README.md tech stack and version. Append a summary chapter to
docs/migration/MASTER-angular-15-to-21-migration.md section 5.{chapter for N}.
Update docs/migration/README.md version index table.
```

---

## 6. Post-merge (you)

```bash
git checkout main && git pull
git tag -a angular-{N} -m "Angular {N} complete"
git push origin main && git push origin angular-{N}
```
