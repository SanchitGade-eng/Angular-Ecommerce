import { createReducer, on } from '@ngrx/store';
import { CartItem } from '../../models';
import * as CartActions from './cart.actions';

export interface CartFeatureState {
  items: CartItem[];
  couponCode?: string;
  discountPercent: number;
  loading: boolean;
  error: string | null;
}

export const initialCartState: CartFeatureState = {
  items: [],
  discountPercent: 0,
  loading: false,
  error: null
};

function upsertItem(items: CartItem[], product: import('../../models').Product, quantity: number): CartItem[] {
  const idx = items.findIndex((i) => i.productId === product.id);
  const unitPrice = product.salePrice ?? product.price;
  if (idx >= 0) {
    const updated = [...items];
    updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
    return updated;
  }
  return [...items, { productId: product.id, product, quantity, unitPrice }];
}

export const cartReducer = createReducer(
  initialCartState,
  on(CartActions.loadCartSuccess, (state, { items, discountPercent, couponCode }) => ({
    ...state,
    items,
    discountPercent,
    couponCode
  })),
  on(CartActions.addToCart, (state, { product, quantity = 1 }) => ({
    ...state,
    items: upsertItem(state.items, product, quantity)
  })),
  on(CartActions.removeFromCart, (state, { productId }) => ({
    ...state,
    items: state.items.filter((i) => i.productId !== productId)
  })),
  on(CartActions.updateQuantity, (state, { productId, quantity }) => ({
    ...state,
    items: state.items.map((i) =>
      i.productId === productId ? { ...i, quantity: Math.max(1, quantity) } : i
    )
  })),
  on(CartActions.clearCart, () => initialCartState),
  on(CartActions.applyCouponSuccess, (state, { result }) => ({
    ...state,
    couponCode: result.code,
    discountPercent: result.discountPercent,
    error: null
  })),
  on(CartActions.applyCouponFailure, (state, { error }) => ({
    ...state,
    error
  }))
);
