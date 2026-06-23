# Release Notes — Angular 17

**Agent:** Paige 📚  
**Version:** 17.0.0  
**Branch:** `migration/angular-17`  
**Repository:** https://github.com/SanchitGade-eng/Angular-Ecommerce

---

## Summary

Enterprise E-Commerce upgrades from **Angular 16.2** to **Angular 17.3** with aligned Material, NgRx, ngx libraries, TypeScript 5.4, and zone.js 0.14. No application source changes were required beyond toolchain and dependency updates.

---

## Upgrade path

| From | To |
|------|-----|
| Tag `angular-16` | Tag `angular-17` |
| Angular 16.2.x | Angular 17.3.x |

---

## Highlights

| Area | Change |
|------|--------|
| Angular | 16.2 → 17.3 |
| TypeScript | 4.9 → 5.4 |
| zone.js | 0.13 → 0.14 |
| NgRx | 16 → 17 |
| @angular-eslint | 16 → 17.5 |
| ngx-spinner/mask/infinite-scroll | 16 → 17 |

---

## Deferred (unchanged)

- `browser` builder (not migrated to `application` esbuild builder)
- Template control flow (`@if` / `@for`) — optional future story
- ng2-charts 5.x, ngx-image-zoom replacement

---

## Platform requirements

- **Node.js:** 18.13+ (v17 drops Node 16)
- **npm:** `npm install --legacy-peer-deps` for ZXing peers

---

## Validation

- Build: ✅ production
- Tests: ✅ 28/28 Karma
- Lint: ✅ 0 errors

---

## After merge

```bash
git tag -a angular-17 -m "Angular 17 migration complete"
git push origin main angular-17
```

Docker: `npm run docker:build` → image `enterprise-ecommerce:17`
