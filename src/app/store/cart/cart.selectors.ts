import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CartFeatureState } from './cart.reducer';

export const selectCartState = createFeatureSelector<CartFeatureState>('cart');

export const selectCartItems = createSelector(selectCartState, (s) => s.items);
export const selectCartItemCount = createSelector(selectCartItems, (items) =>
  items.reduce((sum, i) => sum + i.quantity, 0)
);
export const selectCartSubtotal = createSelector(selectCartItems, (items) =>
  items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
);
export const selectCartDiscount = createSelector(selectCartState, (s) => s.discountPercent);
export const selectCartCoupon = createSelector(selectCartState, (s) => s.couponCode);
export const selectCartTotal = createSelector(
  selectCartSubtotal,
  selectCartDiscount,
  (subtotal, discountPercent) => subtotal * (1 - discountPercent / 100)
);
export const selectCartError = createSelector(selectCartState, (s) => s.error);
