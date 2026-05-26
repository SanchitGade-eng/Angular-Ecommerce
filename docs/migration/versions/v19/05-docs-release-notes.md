# Release Notes — Angular 19

**Agent:** Paige 📚  
**Version:** 19.0.0

## Summary

Upgraded to **Angular 19.2** with standalone-by-default migration (`standalone: false` on NgModule members), Material/CDK 19, NgRx/ngx 19, TypeScript 5.8, and zone.js 0.15.

## Notable changes

- **Standalone default:** v19 schematic set `standalone: false` on 36 components, directives, and pipes used in `@NgModule`s
- **TypeScript:** 5.4 → **5.8.3** (5.5+ required by Angular 19)
- **zone.js:** 0.14 → **0.15.1**
- **ESLint:** `@angular-eslint/prefer-standalone` turned off to preserve NgModule migration path until v20+
- **Dependencies:** NgRx 19.2, ngx-spinner/mask/infinite-scroll 19

## Non-goals (unchanged)

- Application builder / esbuild
- Standalone bootstrap
- Control-flow template rewrite

## After merge

```bash
git tag -a angular-19 -m "Angular 19 migration complete"
git push origin main angular-19
```
