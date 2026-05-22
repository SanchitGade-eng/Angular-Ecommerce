# Angular 15 — Baseline

**Git tag:** `angular-15-baseline`  
**GitHub:** [main @ Angular 15](https://github.com/SanchitGade-eng/Angular-Ecommerce)  
**package.json version:** `15.0.0`

## Purpose

Frozen reference before incremental migration. All diffs for v16+ compare against this tag.

## Create tag (once)

```bash
git checkout main
git pull origin main
git tag -a angular-15-baseline -m "Angular 15 baseline before 15→21 program"
git push origin angular-15-baseline
```

## Baseline characteristics

| Area | State |
|------|--------|
| Bootstrap | `platformBrowserDynamic` + `AppModule` |
| Modules | 18 NgModules, 31 components, 0 standalone |
| State | NgRx 15 (auth, cart, products, orders) |
| UI | Angular Material 15 (MDC imports) |
| Tests | Jasmine + Karma (legacy patterns) |
| Lint | ESLint + TSLint; ESLint 10 peer mismatch |
| Install | `npm install --legacy-peer-deps` |

## Intentional debt (training)

See [README.md](../../../README.md) — Migration Pain Points section.

## Next step

Start [v16 migration pack](../v16/) with Mary (analyst) → Winston (architect) → Amelia (dev).
