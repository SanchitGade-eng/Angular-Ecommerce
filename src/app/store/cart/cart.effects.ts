import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { map, catchError, switchMap, withLatestFrom, tap } from 'rxjs/operators';
import { CartService } from '../../core/services/cart.service';
import * as CartActions from './cart.actions';
import { selectCartItems, selectCartDiscount } from './cart.selectors';

@Injectable()
export class CartEffects {
  loadCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.loadCart),
      switchMap(() => {
        const saved = this.cartService.loadFromStorage();
        return of(
          CartActions.loadCartSuccess({
            items: saved.items,
            discountPercent: saved.discountPercent,
            couponCode: saved.couponCode
          })
        );
      })
    )
  );

  applyCoupon$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.applyCoupon),
      switchMap(({ code }) =>
        this.cartService.validateCoupon(code).pipe(
          map((result) => CartActions.applyCouponSuccess({ result })),
          catchError((err) => of(CartActions.applyCouponFailure({ error: err.message })))
        )
      )
    )
  );

  persistCart$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(
          CartActions.addToCart,
          CartActions.removeFromCart,
          CartActions.updateQuantity,
          CartActions.clearCart,
          CartActions.applyCouponSuccess,
          CartActions.loadCartSuccess
        ),
        withLatestFrom(this.store.select(selectCartItems), this.store.select(selectCartDiscount)),
        tap(([, items, discount]) => {
          this.cartService.saveToStorage(items, discount);
        })
      ),
    { dispatch: false }
  );

  constructor(
    private actions$: Actions,
    private cartService: CartService,
    private store: Store
  ) {}
}
