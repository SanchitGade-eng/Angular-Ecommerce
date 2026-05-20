import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of } from 'rxjs';
import { map, catchError, switchMap, withLatestFrom } from 'rxjs/operators';
import { OrderService } from '../../core/services/order.service';
import { PaymentService } from '../../core/services/payment.service';
import * as OrdersActions from './orders.actions';
import { selectCartItems, selectCartTotal } from '../cart/cart.selectors';
import { selectCurrentUser } from '../auth/auth.selectors';

@Injectable()
export class OrdersEffects {
  loadOrders$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrdersActions.loadOrders),
      switchMap(() =>
        this.orderService.getOrders().pipe(
          map((orders) => OrdersActions.loadOrdersSuccess({ orders })),
          catchError((err) => of(OrdersActions.loadOrdersFailure({ error: err.message })))
        )
      )
    )
  );

  placeOrder$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrdersActions.placeOrder),
      withLatestFrom(
        this.store.select(selectCartItems),
        this.store.select(selectCartTotal),
        this.store.select(selectCurrentUser)
      ),
      switchMap(([{ address, paymentMethod }, items, total, user]) =>
        this.orderService.createOrder({
          userId: user?.id || 'guest',
          items,
          total,
          address,
          paymentMethod
        }).pipe(
          map((order) => OrdersActions.placeOrderSuccess({ order })),
          catchError((err) => of(OrdersActions.placeOrderFailure({ error: err.message })))
        )
      )
    )
  );

  processPayment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(OrdersActions.processPayment),
      switchMap(({ amount }) =>
        this.paymentService.processRazorpayPayment(amount).pipe(
          map((result) => OrdersActions.processPaymentSuccess({ result })),
          catchError((err) => of(OrdersActions.processPaymentFailure({ error: err.message })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private orderService: OrderService,
    private paymentService: PaymentService,
    private store: Store
  ) {}
}
