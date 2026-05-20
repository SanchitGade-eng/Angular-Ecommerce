import { ActionReducerMap, MetaReducer } from '@ngrx/store';
import { environment } from '../../environments/environment';
import { authReducer, AuthState } from './auth/auth.reducer';
import { cartReducer, CartFeatureState } from './cart/cart.reducer';
import { productsReducer, ProductsState } from './products/products.reducer';
import { ordersReducer, OrdersState } from './orders/orders.reducer';

export interface AppState {
  auth: AuthState;
  cart: CartFeatureState;
  products: ProductsState;
  orders: OrdersState;
}

export const reducers: ActionReducerMap<AppState> = {
  auth: authReducer,
  cart: cartReducer,
  products: productsReducer,
  orders: ordersReducer
};

export const metaReducers: MetaReducer<AppState>[] = !environment.production ? [] : [];
