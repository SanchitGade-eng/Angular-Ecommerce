import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { map, catchError, switchMap, withLatestFrom, tap } from 'rxjs/operators';
import { ProductService } from '../../core/services/product.service';
import * as ProductsActions from './products.actions';
import { selectProductFilter } from './products.selectors';

@Injectable()
export class ProductsEffects {
  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.loadProducts, ProductsActions.setFilter),
      withLatestFrom(this.store.select(selectProductFilter)),
      switchMap(([, filter]) =>
        this.productService.getProducts(filter).pipe(
          map((response) => ProductsActions.loadProductsSuccess({ response })),
          catchError((err) => of(ProductsActions.loadProductsFailure({ error: err.message })))
        )
      )
    )
  );

  loadProductDetail$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductsActions.loadProductDetail),
      switchMap(({ id }) =>
        this.productService.getProductById(id).pipe(
          map((product) => ProductsActions.loadProductDetailSuccess({ product })),
          catchError((err) => of(ProductsActions.loadProductDetailFailure({ error: err.message })))
        )
      )
    )
  );

  wishlistPersist$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(ProductsActions.toggleWishlist),
        tap(({ productId }) => {
          const stored = localStorage.getItem('ec_wishlist');
          let list: string[] = stored ? JSON.parse(stored) : [];
          if (list.includes(productId)) {
            list = list.filter((id) => id !== productId);
          } else {
            list.push(productId);
          }
          localStorage.setItem('ec_wishlist', JSON.stringify(list));
        })
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private productService: ProductService,
    private store: Store
  ) {}
}
