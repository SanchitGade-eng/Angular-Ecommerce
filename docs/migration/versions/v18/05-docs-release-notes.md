# Release Notes — Angular 18

**Agent:** Paige 📚  
**Version:** 18.0.0

## Summary

Upgraded to **Angular 18.2** with Material 18 M2 theming API, HTTP `provideHttpClient` migration, NgRx/ngx 18, and TypeScript 5.4.

## Notable changes

- **Material SCSS:** `mat.define-palette` → `mat.m2-define-palette` (see [Material 18 M2 theming](https://material.angular.io/guide/material-2-theming))
- **HTTP:** `HttpClientModule` replaced by `provideHttpClient(withInterceptorsFromDi())` in `CoreModule` and specs
- **Node:** 18.19+ required

## After merge

```bash
git tag -a angular-18 -m "Angular 18 migration complete"
git push origin main angular-18
```
