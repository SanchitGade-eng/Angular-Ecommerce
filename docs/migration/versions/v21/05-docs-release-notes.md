# Release Notes — Angular 21

**Agent:** Paige 📚  
**Version:** 21.0.0

## Summary

Upgraded to **Angular 21.2** with Material/CDK 21, NgRx 21, TypeScript 5.9, and final program-level documentation closure for the 15→21 migration.

## Notable changes

- **Core/CLI:** Angular 20.3 → 21.2
- **Tooling:** TypeScript 5.8 → 5.9
- **State/libs:** NgRx 20.1 → 21.1; ngx-mask/infinite-scroll moved to 21 majors
- **Templates:** Angular control-flow migration applied across feature templates
- **Project versioning:** package/app Docker tag moved to `21.0.0` / `:21`

## Deferred changes (intentional)

- Zoneless runtime migration
- Application builder migration
- Karma → Vitest migration

## After merge

```bash
git tag -a angular-21 -m "Angular 21 migration complete"
git push origin main angular-21
```
