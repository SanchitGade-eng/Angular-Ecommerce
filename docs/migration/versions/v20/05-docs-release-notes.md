# Release Notes — Angular 20

**Agent:** Paige 📚  
**Version:** 20.0.0

## Summary

Upgraded to **Angular 20.3** with Material/CDK 20, NgRx 20, TypeScript 5.8, Node 20 Docker baseline, and `moduleResolution: bundler`.

## Notable changes

- **Platform:** Node.js **20.19+** required (Node 18 dropped)
- **TypeScript:** `moduleResolution` set to `bundler` via CLI migration
- **ngx-spinner:** **21.1.0** (package skipped v20; peers target Angular 20+)
- **ESLint:** `@angular-eslint/prefer-inject` disabled — constructor DI retained intentionally
- **Deprecated (not migrated this step):** `*ngIf`/`*ngFor`/`*ngSwitch` — still compile in v20

## Non-goals (unchanged)

- Application builder / esbuild
- Control-flow template migration
- `inject()` migration schematic

## After merge

```bash
git tag -a angular-20 -m "Angular 20 migration complete"
git push origin main angular-20
```
