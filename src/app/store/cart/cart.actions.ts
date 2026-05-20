import { createAction, props } from '@ngrx/store';
import { CartItem, CouponResult } from '../../models';
import { Product } from '../../models';

export const loadCart = createAction('[Cart] Load Cart');
export const loadCartSuccess = createAction('[Cart] Load Cart Success', props<{ items: CartItem[]; discountPercent: number; couponCode?: string }>());

export const addToCart = createAction('[Cart] Add To Cart', props<{ product: Product; quantity?: number }>());
export const removeFromCart = createAction('[Cart] Remove From Cart', props<{ productId: string }>());
export const updateQuantity = createAction('[Cart] Update Quantity', props<{ productId: string; quantity: number }>());
export const clearCart = createAction('[Cart] Clear Cart');

export const applyCoupon = createAction('[Cart] Apply Coupon', props<{ code: string }>());
export const applyCouponSuccess = createAction('[Cart] Apply Coupon Success', props<{ result: CouponResult }>());
export const applyCouponFailure = createAction('[Cart] Apply Coupon Failure', props<{ error: string }>());

export const persistCart = createAction('[Cart] Persist Cart');
