import { createAction, props } from '@ngrx/store';
import { Product, ProductFilter, ProductListResponse } from '../../models';

export const loadProducts = createAction('[Products] Load Products', props<{ filter?: ProductFilter }>());
export const loadProductsSuccess = createAction('[Products] Load Products Success', props<{ response: ProductListResponse }>());
export const loadProductsFailure = createAction('[Products] Load Products Failure', props<{ error: string }>());

export const loadProductDetail = createAction('[Products] Load Product Detail', props<{ id: string }>());
export const loadProductDetailSuccess = createAction('[Products] Load Product Detail Success', props<{ product: Product }>());
export const loadProductDetailFailure = createAction('[Products] Load Product Detail Failure', props<{ error: string }>());

export const setFilter = createAction('[Products] Set Filter', props<{ filter: ProductFilter }>());
export const toggleWishlist = createAction('[Products] Toggle Wishlist', props<{ productId: string }>());
export const loadWishlist = createAction('[Products] Load Wishlist');
