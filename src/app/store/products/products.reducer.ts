import { createReducer, on } from '@ngrx/store';
import { Product, ProductFilter } from '../../models';
import * as ProductsActions from './products.actions';

export interface ProductsState {
  list: Product[];
  selected: Product | null;
  total: number;
  page: number;
  pageSize: number;
  filter: ProductFilter;
  wishlist: string[];
  loading: boolean;
  detailLoading: boolean;
  error: string | null;
}

export const initialProductsState: ProductsState = {
  list: [],
  selected: null,
  total: 0,
  page: 1,
  pageSize: 8,
  filter: {},
  wishlist: [],
  loading: false,
  detailLoading: false,
  error: null
};

export const productsReducer = createReducer(
  initialProductsState,
  on(ProductsActions.loadProducts, (state) => ({ ...state, loading: true, error: null })),
  on(ProductsActions.loadProductsSuccess, (state, { response }) => ({
    ...state,
    list: response.items,
    total: response.total,
    page: response.page,
    pageSize: response.pageSize,
    loading: false
  })),
  on(ProductsActions.loadProductsFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  })),
  on(ProductsActions.loadProductDetail, (state) => ({ ...state, detailLoading: true })),
  on(ProductsActions.loadProductDetailSuccess, (state, { product }) => ({
    ...state,
    selected: product,
    detailLoading: false
  })),
  on(ProductsActions.setFilter, (state, { filter }) => ({
    ...state,
    filter: { ...state.filter, ...filter }
  })),
  on(ProductsActions.toggleWishlist, (state, { productId }) => {
    const exists = state.wishlist.includes(productId);
    return {
      ...state,
      wishlist: exists
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId]
    };
  }),
  on(ProductsActions.loadWishlist, (state) => {
    const stored = localStorage.getItem('ec_wishlist');
    return { ...state, wishlist: stored ? JSON.parse(stored) : [] };
  })
);
