import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ProductsState } from './products.reducer';

export const selectProductsState = createFeatureSelector<ProductsState>('products');

export const selectProductList = createSelector(selectProductsState, (s) => s.list);
export const selectSelectedProduct = createSelector(selectProductsState, (s) => s.selected);
export const selectProductsLoading = createSelector(selectProductsState, (s) => s.loading);
export const selectProductsTotal = createSelector(selectProductsState, (s) => s.total);
export const selectProductFilter = createSelector(selectProductsState, (s) => s.filter);
export const selectWishlistIds = createSelector(selectProductsState, (s) => s.wishlist);
export const selectWishlistProducts = createSelector(
  selectProductList,
  selectWishlistIds,
  (products, ids) => products.filter((p) => ids.includes(p.id))
);
